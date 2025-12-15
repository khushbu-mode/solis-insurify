"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../../layouts/Header";

const ContactDetails = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [firstName] = useState("Rahul Pal");
  const [lastName, setLastName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [alternateMobile, setAlternateMobile] = useState("");
  const [emailId, setEmailId] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("Male");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [sameAsRegistered, setSameAsRegistered] = useState(false);
  const [nomineeRelationship, setNomineeRelationship] = useState("");
  const [nomineeName, setNomineeName] = useState("");
  const [nomineeDOB, setNomineeDOB] = useState("");

  if (!isOpen) return null;

  const steps = [
    { number: 1, title: "Contact Details", completed: false, active: true },
    { number: 2, title: "Personal Details", completed: false, active: false },
    { number: 3, title: "Vehicle Details", completed: false, active: false },
    { number: 4, title: "Previous Policy Details", completed: false, active: false },
    { number: 5, title: "Payments", completed: false, active: false },
  ];

  const handleNext = () => {
    // Navigate to Personal Details page
    router.push("/checkout/personal-details");
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto">
      <div className="min-h-screen">
        <Header />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-8 mt-16">
          {/* Checkout Header */}
          <div className="mb-6">
            <h1 className="text-[24px] font-medium text-gray-900 mb-2">Checkout</h1>
            <p className="text-[16px] font-regular text-[#4D4D4D]">
              Important: Refer to your RC and current policy copy to provide accurate data to ensure easier claim settlement process.
            </p>
          </div>

          <div className="flex gap-6">
            {/* Left Side - Steps and Form */}
            <div className="flex-1">
              <div className="flex gap-6">
                {/* Steps Sidebar */}
                <div className="w-56">
                  {steps.map((step, index) => (
                    <div key={step.number} className="relative">
                      <div className="flex items-center gap-3 mb-2 cursor-pointer">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 ${step.completed
                              ? "bg-[#00A619] border-[#00A619] text-white"
                              : step.active
                                ? "bg-black border-black text-white"
                                : "bg-[#E8E8E8] border-[#E8E8E8] text-[#9E9E9E]"
                            }`}
                        >
                          {step.completed ? (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className={`text-[14px] ${step.completed
                            ? "font-medium text-[#00A619]"
                            : step.active
                              ? "font-medium text-black"
                              : "text-[#BDBDBD]"
                          }`}>
                          {step.title}
                        </span>
                      </div>
                      {/* Connecting Line */}
                      {index < steps.length - 1 && (
                        <div
                          className={`w-0.5 h-10 ml-[17px] mb-1 ${step.completed ? "bg-[#00A619]" : "bg-[#E8E8E8]"
                            }`}
                        ></div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Form Section */}
                <div className="flex-1 bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-[21px] font-medium text-gray-900 mb-6">Contact Details</h2>

                  {/* Title */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <select
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Mr.</option>
                      <option value="Mrs">Mrs.</option>
                      <option value="Ms">Ms.</option>
                    </select>
                  </div>

                  {/* Name Fields */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>

                      <input
                        type="text"
                        name="rahul"
                        value={firstName}
                        disabled
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md
               text-gray-700 bg-gray-100 cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input
                        type="text"
                        placeholder="Pal"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Mobile Numbers */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                      <input
                        type="text"
                        placeholder="Enter Mobile No"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Alternate Mobile Number</label>
                      <input
                        type="text"
                        placeholder="Enter Mobile No"
                        value={alternateMobile}
                        onChange={(e) => setAlternateMobile(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Email ID */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email ID</label>
                    <input
                      type="email"
                      placeholder="Enter Email ID"
                      value={emailId}
                      onChange={(e) => setEmailId(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Date of Birth */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                    <input
                      type="text"
                      placeholder="dd/mm/yyyy"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Gender */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                    <div className="flex gap-6">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          value="Male"
                          checked={gender === "Male"}
                          onChange={(e) => setGender(e.target.value)}
                          className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Male</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          value="Female"
                          checked={gender === "Female"}
                          onChange={(e) => setGender(e.target.value)}
                          className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Female</span>
                      </label>
                    </div>
                  </div>

                  {/* Address Details */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Address Details</h3>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address line 1</label>
                    <input
                      type="text"
                      placeholder="Enter Floor/House/Street"
                      value={addressLine1}
                      onChange={(e) => setAddressLine1(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address line 2</label>
                    <input
                      type="text"
                      placeholder="Enter Area/Sector/Town"
                      value={addressLine2}
                      onChange={(e) => setAddressLine2(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Mumbai">Gurgaon</option>

                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Maharashtra">Maharashtra</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pin Code</label>
                    <input
                      type="text"
                      placeholder="Enter Email ID"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Correspondence Address */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Correspondence Address</h3>

                  <div className="mb-6">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameAsRegistered}
                        onChange={(e) => setSameAsRegistered(e.target.checked)}
                        className="w-4 h-4 text-[#2D3691] border-gray-300 rounded focus:ring-[#2D3691]"
                      />
                      <span className="ml-2 text-sm text-[#2D3691]">Same as Registered address</span>
                    </label>
                  </div>

                  {/* Nominee Details - Only show if checkbox is checked */}
                  {sameAsRegistered && (
                    <>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Nominee Details</h3>

                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nominee Relationship</label>
                        <select
                          value={nomineeRelationship}
                          onChange={(e) => setNomineeRelationship(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Name</option>
                          <option value="Father">Father</option>
                          <option value="Mother">Mother</option>
                          <option value="Spouse">Spouse</option>
                          <option value="Child">Child</option>
                        </select>
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nominee Name</label>
                        <input
                          type="text"
                          placeholder="Enter Nominee Name"
                          value={nomineeName}
                          onChange={(e) => setNomineeName(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nominee Date of Birth</label>
                        <input
                          type="text"
                          placeholder="dd/mm/yyyy"
                          value={nomineeDOB}
                          onChange={(e) => setNomineeDOB(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </>
                  )}

                  {/* Next Button */}
                  <button
                    onClick={handleNext}
                    className="w-[306px] bg-[#2D3691] text-white py-3 rounded-md font-medium hover:bg-indigo-700 transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side - Order Summary */}
            <div className="w-96">
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden sticky top-24">
                <div className="flex items-start gap-3 p-5 border-b border-gray-100">
                  <div className="w-20 h-16 bg-white rounded flex items-center justify-center border border-gray-200">
                    <span className="text-2xl font-bold text-black">digit</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold text-gray-900 mb-0.5">Honda Activa 125</p>
                    <p className="text-[13px] text-gray-500">2021, Petrol, Smart</p>
                    <p className="text-[13px] text-gray-500">OBD2B BSVI (125 CC)</p>
                  </div>
                </div>

                <div className="p-5 space-y-3.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">Order Id</span>
                    <span className="text-[14px] font-medium text-gray-900">MHL3LETYKET</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">IDV Amount</span>
                    <span className="text-[14px] font-medium text-gray-900">₹ 40,105</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">Policy Type</span>
                    <span className="text-[14px] font-medium text-gray-900">1 Year old</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">Add-ons</span>
                    <span className="text-[14px] font-medium text-gray-900">MHL3LETYKET</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">Digit CPA cover</span>
                    <span className="text-[14px] font-medium text-gray-900"></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">GST Tax (@ 18%)</span>
                    <span className="text-[14px] font-medium text-gray-900">₹92</span>
                  </div>
                </div>

                <div className="bg-[#2D3691] text-white py-4 px-5 flex items-center justify-between">
                  <span className="text-[16px] font-medium">Total Premium</span>
                  <span className="text-[18px] font-bold">₹ 604</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
