import { router, publicProcedure } from "./trpc";
import { prisma } from "./db";
import { fetchAndStorePatients, clearDatabase } from "./patient-service";

export const appRouter = router({
  
  getPatients: publicProcedure.query(async () => {
    // Check if database has data; if not, fetch initial data
    const count = await prisma.patient.count();
    if (count === 0) {
      await fetchAndStorePatients();
    }

    const patients = await prisma.patient.findMany({
      include: {
        records: {
          orderBy: { dateTesting: "asc" },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return patients;
  }),

  /**
   * Reset: Clear all data and re-fetch fresh data.
   */
  reset: publicProcedure.mutation(async () => {
    await clearDatabase();
    await fetchAndStorePatients();

    const patients = await prisma.patient.findMany({
      include: {
        records: {
          orderBy: { dateTesting: "asc" },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return patients;
  }),

  /**
   * Add new data: Fetch additional patients and add to existing data.
   */
  addNewData: publicProcedure.mutation(async () => {
    await fetchAndStorePatients();

    const patients = await prisma.patient.findMany({
      include: {
        records: {
          orderBy: { dateTesting: "asc" },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return patients;
  }),
});

// Export type for client-side usage
export type AppRouter = typeof appRouter;
