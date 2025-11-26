'use client';
import React, { useState } from 'react';
import { FaCamera } from 'react-icons/fa';
import InnerCompHeader from "../agent/InnerCompHeader";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useSubmitTrainingMaterialMutation } from "../../redux/api/pospApi";

const educationLevels = [
  { label: 'High-School', value: 'High-School' },
  { label: 'Intermediate', value: 'Intermediate' },
  { label: 'Graduation', value: 'Graduation' },
  { label: 'Post Graduation', value: 'Post Graduation' },
];

const EducationDetailsForm = () => {
  const [education, setEducation] = useState('');
  const [marksheet, setMarksheet] = useState(null);
  const [submitTraining, { isLoading }] = useSubmitTrainingMaterialMutation();
  const router = useRouter();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // ✅ Validate file size (200 KB)
      if (file.size > 200 * 1024) {
        toast.error("File size should not exceed 200 KB");
        return;
      }
      setMarksheet(file);
    }
  };

  const handleSubmit = async () => {
    if (!education || !marksheet) {
      toast.error("Please provide both education level and marksheet!");
      return;
    }
    const formData = new FormData();
    formData.append('educationLevel', education);
    formData.append('marksheet', marksheet);

    try {
      const result = await submitTraining(formData).unwrap();
      toast.success(result?.message || "Training material info submitted successfully!");
      router.push("/agent-profile");
    } catch (error) {
      toast.error(error?.data?.message || "Submission failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center mt-15">
      <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">

        <InnerCompHeader heading={"Education"} />

        <div className="bg-gray-100 rounded-none border-b border-gray-200 px-2 py-3 mb-5">
          <div className="text-[21px] font-semibold mb-1 text-gray-700">Education Details</div>
          <div className="text-sm text-gray-600">
            IRDAI mandates that minimum SSC (10th) level of education is required to become a POSP.
          </div>
        </div>

        <div className="mb-5">
          <select
            className="w-full border border-gray-300 rounded-lg py-3 px-4 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400 text-base"
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          >
            <option value="">Select Education Level</option>
            {educationLevels.map((level) => (
              <option value={level.value} key={level.value}>
                {level.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[17px] font-semibold text-gray-900 mb-2">
            Upload Marksheet Card Image
          </label>
          <div className="flex flex-col items-start">
            <label className="w-32 h-32 flex flex-col items-center justify-center rounded-xl bg-gray-100 border border-gray-100 shadow-sm cursor-pointer hover:shadow transition">
              {marksheet ? (
                <img
                  src={URL.createObjectURL(marksheet)}
                  alt="Marksheet Preview"
                  className="w-full h-full object-contain rounded-lg"
                />
              ) : (
                <>
                  <div className="border-2 border-dashed border-gray-400 rounded p-2 mb-1 mt-2 flex items-center justify-center">
                    <FaCamera className="text-black text-2xl" />
                  </div>
                  <span className="mt-1 text-gray-600 text-sm font-medium mb-2">Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </>
              )}
            </label>
          </div>
        </div>

        <button
          className={`w-full py-3 mt-6 font-semibold rounded-lg text-base ${
            education && marksheet && !isLoading
              ? "bg-[#FF5500] text-white cursor-pointer"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
          disabled={!(education && marksheet) || isLoading}
          onClick={handleSubmit}
        >
          {isLoading ? "Submitting..." : "Save and Proceed"}
        </button>
      </div>
    </div>
  );
};

export default EducationDetailsForm;