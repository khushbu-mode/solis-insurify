"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../layouts/Header";
import Sidebar from "../../layouts/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const ClaimForm = () => {
  const router = useRouter();
  const [selectedIncident, setSelectedIncident] = useState("Accident");

  const handleBack = () => {
    router.back();
  };

  const incidentTypes = [
    { id: "Accident", label: "Accident" },
    { id: "Fire", label: "Fire" },
    { id: "Natural_Disaster", label: "Natural Disaster" },
    { id: "Theft", label: "Theft" },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Header />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}

        {/* Main Content */}
        <main className="flex-1 ml-0 lg:ml-64 p-6">
          <div className="max-w-4xl">
            {/* Page Header with Back Button */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={handleBack}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-colors"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="text-gray-700" />
              </button>
              <h1 className="text-[24px] font-medium text-gray-900">Claims</h1>
            </div>

            {/* Form Container */}
            <div className="bg-white rounded-lg border border-gray-300 p-6">
              {/* Form Title */}
              <h2 className="text-[20px] font-semibold text-gray-900 mb-6">
                Let us know
              </h2>

              {/* Nature of Incident */}
              <div className="mb-6">
                <label className="block text-[15px] font-medium text-gray-900 mb-3">
                  Nature of incidence
                </label>
                <div className="flex flex-wrap gap-3">
                  {incidentTypes.map((incident) => (
                    <button
                      key={incident.id}
                      onClick={() => setSelectedIncident(incident.id)}
                      className={`px-4 py-2 rounded-full border transition-colors ${
                        selectedIncident === incident.id
                          ? "bg-[#FFE5D9] border-[#FF6B35] text-[#FF6B35]"
                          : "bg-white border-gray-300 text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      {selectedIncident === incident.id && (
                        <span className="mr-2">✓</span>
                      )}
                      {incident.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ClaimForm;
