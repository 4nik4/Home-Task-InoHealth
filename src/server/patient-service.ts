import { prisma } from "./db";

const MOCK_API_URL = "https://mockapi-furw4tenlq-ez.a.run.app/data";

const PATIENT_COUNT = parseInt(process.env.PATIENT_COUNT || "10", 10);

interface MockApiRecord {
  client_id: string;
  date_testing: string;
  date_birthdate: string;
  gender: number;
  ethnicity: number;
  creatine: number;
  chloride: number;
  fasting_glucose: number;
  potassium: number;
  sodium: number;
  total_calcium: number;
  total_protein: number;
}

async function fetchOnePatient(): Promise<MockApiRecord[]> {
  const response = await fetch(MOCK_API_URL);
  if (!response.ok) {
    throw new Error(`Mock API error: ${response.status}`);
  }
  return response.json();
}


export async function fetchAndStorePatients(count: number = PATIENT_COUNT) {
  // Fetch all patients in parallel
  const results = await Promise.allSettled(
    Array.from({ length: count }, () => fetchOnePatient())
  );

  for (const result of results) {
    if (result.status === "rejected") continue;

    const records = result.value;

    // Skip patients with zero or one timepoints (as per assignment note)
    if (!records || records.length < 2) continue;

    const firstRecord = records[0];

    // Create patient with all their records in one transaction
    await prisma.patient.create({
      data: {
        clientId: firstRecord.client_id,
        dateBirthdate: firstRecord.date_birthdate,
        gender: firstRecord.gender,
        ethnicity: firstRecord.ethnicity,
        records: {
          create: records.map((r) => ({
            dateTesting: r.date_testing,
            creatine: r.creatine,
            chloride: r.chloride,
            fastingGlucose: r.fasting_glucose,
            potassium: r.potassium,
            sodium: r.sodium,
            totalCalcium: r.total_calcium,
            totalProtein: r.total_protein,
          })),
        },
      },
    });
  }
}


export async function clearDatabase() {
  // Delete records first due to foreign key, or use cascade
  await prisma.record.deleteMany();
  await prisma.patient.deleteMany();
}
