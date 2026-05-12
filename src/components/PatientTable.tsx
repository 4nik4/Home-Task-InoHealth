"use client";

import { trpc } from "@/lib/trpc";

export function PatientTable() {
  // Fetch patients on component mount (triggers initialization if DB is empty)
  const patientsQuery = trpc.getPatients.useQuery(undefined, {
    refetchOnWindowFocus: false,
  });

  const resetMutation = trpc.reset.useMutation({
    onSuccess: (data) => {
      // Update the query cache with new data
      patientsQuery.refetch();
    },
  });

  const addNewDataMutation = trpc.addNewData.useMutation({
    onSuccess: () => {
      patientsQuery.refetch();
    },
  });

  const isLoading =
    patientsQuery.isLoading ||
    resetMutation.isPending ||
    addNewDataMutation.isPending;

  return (
    <div>
      {/* Action Buttons */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => resetMutation.mutate()}
          disabled={isLoading}
          className="px-5 py-2.5 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {resetMutation.isPending ? "Resetting..." : "Reset"}
        </button>
        <button
          onClick={() => addNewDataMutation.mutate()}
          disabled={isLoading}
          className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {addNewDataMutation.isPending ? "Adding..." : "Add New Data"}
        </button>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-12">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-r-transparent"></div>
          <p className="mt-3 text-gray-600">Loading patient data...</p>
        </div>
      )}

      {/* Error State */}
      {patientsQuery.isError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          Error loading data: {patientsQuery.error.message}
        </div>
      )}

      {/* Patient Data Table */}
      {!isLoading && patientsQuery.data && (
        <div className="space-y-6">
          <p className="text-sm text-gray-500">
            Showing {patientsQuery.data.length} patients |{" "}
            {patientsQuery.data.reduce((sum, p) => sum + p.records.length, 0)}{" "}
            total records
          </p>

          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Patient ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Birth Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Gender
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Test Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Creatine
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Chloride
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Fasting Glucose
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Potassium
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Sodium
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Total Calcium
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Total Protein
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {patientsQuery.data.map((patient) =>
                  patient.records.map((record, index) => (
                    <tr
                      key={record.id}
                      className={
                        index === 0 ? "border-t-2 border-gray-300" : ""
                      }
                    >
                      {/* Show patient info only on first row */}
                      {index === 0 ? (
                        <>
                          <td
                            className="px-4 py-2 text-sm font-medium text-gray-900"
                            rowSpan={patient.records.length}
                          >
                            {patient.clientId}
                          </td>
                          <td
                            className="px-4 py-2 text-sm text-gray-600"
                            rowSpan={patient.records.length}
                          >
                            {patient.dateBirthdate}
                          </td>
                          <td
                            className="px-4 py-2 text-sm text-gray-600"
                            rowSpan={patient.records.length}
                          >
                            {patient.gender === 1 ? "Male" : "Female"}
                          </td>
                        </>
                      ) : null}
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {record.dateTesting}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {record.creatine.toFixed(2)}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {record.chloride.toFixed(2)}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {record.fastingGlucose.toFixed(2)}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {record.potassium.toFixed(2)}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {record.sodium.toFixed(2)}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {record.totalCalcium.toFixed(2)}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {record.totalProtein.toFixed(2)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
