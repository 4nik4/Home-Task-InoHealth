"use client";

import { PatientTable } from "@/components/PatientTable";

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Patient Monitoring Dashboard
      </h1>
      <p className="text-gray-600 mb-8">
        Time series data of patient lab results
      </p>
      <PatientTable />
    </main>
  );
}
