"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../layouts/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCalendar, faChevronDown } from "@fortawesome/free-solid-svg-icons";

const ClaimForm = () => {
  const router = useRouter();
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [selectedLossType, setSelectedLossType] = useState(null);
  const [incidentDateTime, setIncidentDateTime] = useState("");
  const [pincode, setPincode] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [incidentCity, setIncidentCity] = useState("");
  const [incidentDescription, setIncidentDescription] = useState("");
  const [vehicleParked, setVehicleParked] = useState("");
  const [driverType, setDriverType] = useState("");
  const [driverName, setDriverName] = useState("");
  const [driverContact, setDriverContact] = useState("");
  const [driverLicense, setDriverLicense] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [declarationChecked, setDeclarationChecked] = useState(false);

  const handleBack = () => {
    router.back();
  };

  const handleIncidentClick = (incidentId) => {
    setSelectedIncident(incidentId);
    setSelectedLossType(null); // Reset loss type when changing incident
  };

  const incidentTypes = [
    { id: "Accident", label: "Accident" },
    { id: "Fire", label: "Fire" },
    { id: "Natural_Disaster", label: "Natural Disaster" },
    { id: "Theft", label: "Theft" },
  ];

  const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ];

  // Nature of Loss options for each incident type (will be fetched from API)
  const lossTypesByIncident = {
    Accident: [
      { id: "OD_Hit_Object", label: "OD - Hit an object" },
      { id: "OD_Collision_Vehicle", label: "OD - Collision with vehicle" },
      { id: "OD_Hit_Animal", label: "OD - Hit an animal" },
    ],
    // Fire: [
    //   { id: "Fire_Vehicle", label: "Fire in vehicle" },
    //   { id: "Fire_External", label: "External fire damage" },
    // ],
    // Natural_Disaster: [
    //   { id: "Flood", label: "Flood" },
    //   { id: "Earthquake", label: "Earthquake" },
    //   { id: "Storm", label: "Storm" },
    // ],
    // Theft: [
    //   { id: "Complete_Theft", label: "Complete vehicle theft" },
    //   { id: "Partial_Theft", label: "Partial theft" },
    // ],
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Header />

      {/* Main Layout */}
      <div className="flex pt-16">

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
                      onClick={() => handleIncidentClick(incident.id)}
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

              {/* Nature of Loss - Shows when incident is selected */}
              {selectedIncident && lossTypesByIncident[selectedIncident] && (
                <div className="mb-6">
                  <label className="block text-[15px] font-medium text-gray-900 mb-3">
                    Nature of Loss
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {lossTypesByIncident[selectedIncident].map((lossType) => (
                      <button
                        key={lossType.id}
                        onClick={() => setSelectedLossType(lossType.id)}
                        className={`px-4 py-2 rounded-full border transition-colors ${
                          selectedLossType === lossType.id
                            ? "bg-[#FFE5D9] border-[#FF6B35] text-[#FF6B35]"
                            : "bg-white border-gray-300 text-gray-700 hover:border-gray-400"
                        }`}
                      >
                        {selectedLossType === lossType.id && (
                          <span className="mr-2">✓</span>
                        )}
                        {lossType.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Date and Time Input - Shows when loss type is selected */}
              {selectedLossType && (
                <div className="mb-6">
                  <label className="block text-[15px] font-medium text-gray-900 mb-3">
                    Enter Date and time of Incident
                  </label>
                  <div className="relative">
                    <input
                      type="datetime-local"
                      value={incidentDateTime}
                      onChange={(e) => setIncidentDateTime(e.target.value)}
                      className="w-[423px] px-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-5"
                      placeholder="04/12/2025 12:00 AM"
                    />
                    {/* <FontAwesomeIcon
                      icon={faCalendar}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    /> */}
                  </div>
                </div>
              )}

              {/* Pincode and State - Shows when date-time is filled */}
              {incidentDateTime && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {/* Enter Pincode */}
                  <div>
                    <label className="block text-[15px] font-medium text-gray-900 mb-3">
                      Enter Pincode
                    </label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="122102"
                      className="w-[423px] px-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Select State */}
                  <div>
                    <label className="block text-[15px] font-medium text-gray-900 mb-3">
                      Select State
                    </label>
                    <div className="relative">
                      <select
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                        className="w-full px-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                      >
                        <option value="">Select state</option>
                        {states.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* City and Description - Shows when pincode or state is filled */}
              {(pincode || selectedState) && (
                <div>
                  {/* Enter City and Cashless Garages Row */}
                  <div className="flex items-center justify-between mb-6">
                    {/* Enter City where Incident happen */}
                    <div>
                      <label className="block text-[15px] font-medium text-gray-900 mb-3">
                        Enter City where Incident happen
                      </label>
                      <input
                        type="text"
                        value={incidentCity}
                        onChange={(e) => setIncidentCity(e.target.value)}
                        placeholder="Enter Pincode"
                        className="w-[423px] px-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* Cashless Garages Section */}
                    <div className="ml-auto text-center">
                      <p className="text-[15px] text-gray-900 mb-1">Cashless Garages</p>
                      <a href="#" className="text-[#FF6B35] text-[15px] font-medium underline hover:text-[#ff8555]">
                        Available
                      </a>
                    </div>
                  </div>

                  {/* Can you describe the incidence? */}
                  <div className="mb-6">
                    <label className="block text-[15px] font-medium text-gray-900 mb-3">
                      Can you describe the incidence?
                    </label>
                    <textarea
                      value={incidentDescription}
                      onChange={(e) => setIncidentDescription(e.target.value)}
                      placeholder="speed"
                      rows={4}
                      className="w-[423px] px-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  </div>

                  {/* Was the vehicle parked? - Shows when city or description is filled */}
                  {(incidentCity || incidentDescription) && (
                    <div className="mb-6">
                      <label className="block text-[15px] font-medium text-gray-900 mb-3">
                        Was the vehicle parked?
                      </label>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="vehicleParked"
                            value="yes"
                            checked={vehicleParked === "yes"}
                            onChange={(e) => setVehicleParked(e.target.value)}
                            className="w-4 h-4 text-[#F26422] border-[#F26422] focus:ring-[#F26422]"
                          />
                          <span className="text-[15px] text-gray-700">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="vehicleParked"
                            value="no"
                            checked={vehicleParked === "no"}
                            onChange={(e) => setVehicleParked(e.target.value)}
                            className="w-4 h-4 text-[#FF6B35] border-gray-300 focus:ring-[#FF6B35]"
                          />
                          <span className="text-[15px] text-gray-700">No</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Who was driving the car - Shows when vehicle was not parked (no) */}
                  {vehicleParked === "no" && (
                    <div className="mb-6">
                      <label className="block text-[15px] font-medium text-gray-900 mb-3">
                        Who was driving the car?
                      </label>
                      <div className="flex items-center gap-3">
                        {["Policyholder", "Relative", "Friend", "Paid driver", "Employee"].map((type) => (
                          <button
                            key={type}
                            onClick={() => setDriverType(type)}
                            className={`px-4 py-2 rounded-full border transition-colors ${
                              driverType === type
                                ? "bg-[#FFE5D9] border-[#FF6B35] text-[#FF6B35]"
                                : "bg-white border-gray-300 text-gray-700 hover:border-gray-400"
                            }`}
                          >
                            {driverType === type && (
                              <span className="mr-2">✓</span>
                            )}
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Driver Details - Shows when driver type is selected AND vehicle was not parked */}
                  {vehicleParked === "no" && driverType && (
                    <div className="space-y-6 mb-6">
                      {/* Driver Name */}
                      <div>
                        <label className="block text-[15px] font-medium text-gray-900 mb-3">
                          Driver name
                        </label>
                        <input
                          type="text"
                          value={driverName}
                          onChange={(e) => setDriverName(e.target.value)}
                          placeholder="Mr.Rohit"
                          className="w-[423px] px-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* Driver Contact Number */}
                      <div>
                        <label className="block text-[15px] font-medium text-gray-900 mb-3">
                          Driver contact number
                        </label>
                        <input
                          type="text"
                          value={driverContact}
                          onChange={(e) => setDriverContact(e.target.value)}
                          placeholder="Mr.Rohit"
                          className="w-[423px] px-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* Driver License */}
                      <div>
                        <label className="block text-[15px] font-medium text-gray-900 mb-3">
                          Driver license
                        </label>
                        <input
                          type="text"
                          value={driverLicense}
                          onChange={(e) => setDriverLicense(e.target.value)}
                          placeholder="Driver license"
                          className="w-[423px] px-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  )}

                  {/* Whom should we contact - Shows when vehicle was parked (yes) OR when driver type is selected for no */}
                  {(vehicleParked === "yes" || (vehicleParked === "no" && driverType)) && (
                    <div className="mb-6">
                      <label className="block text-[15px] font-medium text-gray-900 mb-3">
                        Whom should we contact for further assistance?
                      </label>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="contactPerson"
                            value="dp"  
                            checked={contactPerson === "dp"}
                            onChange={(e) => setContactPerson(e.target.value)}
                            className="w-4 h-4 text-[#FF6B35] border-gray-300 focus:ring-[#FF6B35]"
                          />
                          <span className="text-[15px] text-gray-700">DP</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="contactPerson"
                            value="customer"
                            checked={contactPerson === "customer"}
                            onChange={(e) => setContactPerson(e.target.value)}
                            className="w-4 h-4 text-[#FF6B35] border-gray-300 focus:ring-[#FF6B35]"
                          />
                          <span className="text-[15px] text-gray-700">Customer</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Declaration Checkbox - Shows when contact person is selected */}
                  {contactPerson && (
                    <div className="mb-6">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={declarationChecked}
                          onChange={(e) => setDeclarationChecked(e.target.checked)}
                          className="w-5 h-5 mt-0.5 text-[#FF6B35] border-gray-300 rounded focus:ring-[#FF6B35] cursor-pointer"
                        />
                        <span className="text-[14px] text-gray-700 leading-relaxed">
                          I hereby declare that the information that is furnished above is true & correct to the best of my knowledge and belief. If I have made any false or untrue statement, suppression or concealment of any material fact with respect to questions asked in relation to this claim, our right to claim settlement shall be forfeited.
                        </span>
                      </label>
                    </div>
                  )}

                  {/* Submit and Cancel Buttons - Shows when contact person is selected */}
                  {contactPerson && (
                    <div className="flex gap-4">
                      <button
                        onClick={handleBack}
                        className="flex-1 px-6 py-3 bg-[#E5E5E5] text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        disabled={!declarationChecked}
                        className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
                          declarationChecked
                            ? "bg-[#2D3691] text-white hover:bg-indigo-700 cursor-pointer"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Submit
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ClaimForm;
