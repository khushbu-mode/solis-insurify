'use client';

import React, { useState, useEffect } from 'react';
import { CustomFilePicker, CustomTextInput } from '@components/custom/CustomInputs';
import { useUploadKycMutation, useSubmitKycMutation } from '../../redux/api/agentApi';
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';




const KycUploadForm = () => {
  const { data: profileData } = useGetProfileAgentQuery();
  const router = useRouter();

  const [uploadKyc, { isLoading: isUploading }] = useUploadKycMutation();
  const [submitKyc, { isLoading: isSubmitting }] = useSubmitKycMutation();

  const [formData, setFormData] = useState({
    fullName: '',
    panNumber: '',
    aadhaarNumber: '',
  });

  const [files, setFiles] = useState({
    profilePhoto: null,
    panCard: null,
    aadhaarCardFront: null,
    aadhaarCardBack: null,
  });

  const [documentUrls, setDocumentUrls] = useState({
    profilePhoto: '',
    panCard: '',
    aadhaarCardFront: '',
    aadhaarCardBack: '',
  });

  // Prefill profile details
  useEffect(() => {
    if (profileData) {
      const { user, ...rest } = profileData;
      const all = { ...user, ...rest };

      setFormData({
        ...all,
        fullName: String(all.firstName ?? ''),
      });

      if (profileData.documents) {
        setDocumentUrls({
          profilePhoto: profileData.documents.profilePhoto || '',
          panCard: profileData.documents.panCard || '',
          aadhaarCardFront: profileData.documents.aadhaarCardFront || '',
          aadhaarCardBack: profileData.documents.aadhaarCardBack || '',
        });
      }
    }
  }, [profileData]);

  // PAN handler
  const handlePanChange = (e) => {
    let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (value.length > 10) value = value.slice(0, 10);
    setFormData((prev) => ({ ...prev, panNumber: value }));
  };

  // Aadhaar handler with auto-format
  const handleAadhaarChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 12) value = value.slice(0, 12);
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setFormData((prev) => ({ ...prev, aadhaarNumber: formatted }));
  };

  // Text input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: String(value ?? '') }));
  };

  // File change handler
  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;
    if (selectedFiles?.[0]) {
      const MAX_SIZE = 200 * 1024; // 200KB
      if (selectedFiles[0].size > MAX_SIZE) {
        toast.error(`${name} must be less than 200KB`);
        return;
      }
      setFiles((prev) => ({ ...prev, [name]: selectedFiles[0] }));
    }
  };

  // ✅ Submit handler
  const handleSubmit = async () => {
    const { panNumber, aadhaarNumber, fullName } = formData;
    const { profilePhoto, panCard, aadhaarCardFront, aadhaarCardBack } = files;

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    const aadhaarRegex = /^\d{12}$/;

    const safeName = String(fullName ?? '').trim();
    const plainAadhaar = aadhaarNumber.replace(/\s/g, '');

    // 1️⃣ Basic validation
    if (!safeName) return toast.error('Please enter your name');
    if (!panNumber) return toast.error('Please enter PAN number');
    if (!aadhaarNumber) return toast.error('Please enter Aadhaar number');

    // 2️⃣ PAN & Aadhaar validation
    if (!panRegex.test(panNumber))
      return toast.error('Invalid PAN Number — must be 10 characters (e.g., ABCDE1234F)');
    if (!aadhaarRegex.test(plainAadhaar))
      return toast.error('Invalid Aadhaar Number — must be 12 digits (e.g., 1234 5678 9123)');

    // 3️⃣ File validation
    const fileValidationMap = {
      profilePhoto: 'Profile photo',
      panCard: 'PAN Card image',
      aadhaarCardFront: 'Aadhaar Front image',
      aadhaarCardBack: 'Aadhaar Back image',
    };

    for (let [key, file] of Object.entries(files)) {
      const existingUrl = documentUrls[key];
      const label = fileValidationMap[key];
      if (!file && !existingUrl) return toast.error(`Please upload ${label}`);
      if (file && file.size > 200 * 1024)
        return toast.error(`${label} must be less than 200KB`);
    }

    // ✅ Prepare FormData for upload
    const form = new FormData();
    form.append('panNumber', panNumber);
    form.append('aadhaarNumber', plainAadhaar);
    if (profilePhoto) form.append('profilePhoto', profilePhoto);
    if (panCard) form.append('panCard', panCard);
    if (aadhaarCardFront) form.append('aadhaarCardFront', aadhaarCardFront);
    if (aadhaarCardBack) form.append('aadhaarCardBack', aadhaarCardBack);

    try {
      const uploadRes = await uploadKyc(form).unwrap();
      toast.success('KYC documents uploaded successfully');

      const urls = uploadRes?.data?.documents || documentUrls;
      setDocumentUrls(urls);

      // ✅ Final payload (without fullName)
      const payload = {
        panNumber,
        aadhaarNumber: plainAadhaar,
        kycStatus: 'PENDING',
        documents: {
          profilePhoto: urls.profilePhoto,
          panCard: urls.panCard,
          aadhaarCardFront: urls.aadhaarCardFront,
          aadhaarCardBack: urls.aadhaarCardBack,
        },
      };

      await submitKyc(payload).unwrap();
      toast.success('KYC submitted successfully');

      setTimeout(() => router.push('/agent/profile'), 2000);
    } catch (err) {
      console.error('KYC process failed:', err?.data || err);
      toast.error(err?.data?.message || err?.message || 'KYC upload/submit failed');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-semibold mb-1 text-gray-700">Upload Document</h2>
      <p className="text-sm text-gray-600 mb-6">Please upload your documents for KYC verification</p>

      {/* Profile Section */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-20 h-20 min-w-[90px] min-h-[90px] rounded-full bg-gray-200 flex items-center justify-center text-sm text-gray-500 overflow-hidden">
          {files.profilePhoto ? (
            <img src={URL.createObjectURL(files.profilePhoto)} alt="Profile" className="w-full h-full object-cover rounded-full" />
          ) : documentUrls.profilePhoto ? (
            <img src={documentUrls.profilePhoto} alt="Profile Preview" className="w-full h-full object-cover rounded-full" />
          ) : (
            'No Photo'
          )}
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 items-end text-gray-700">
          <CustomTextInput
            label="Name"
            name="fullName"
            type="text"
            value={formData.fullName || ''}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
          <CustomFilePicker
            label="Profile Image"
            name="profilePhoto"
            accept=".pdf, .jpeg, .jpg, .png"
            maxSize="200kb"
            onChange={handleFileChange}
            file={files.profilePhoto}
            defaultUrl={documentUrls.profilePhoto}
          />
        </div>
      </div>

      {/* Inline validation for profile photo */}
      {!files.profilePhoto && !documentUrls.profilePhoto && (
        <p className="text-xs text-red-500 mt-1">Profile photo is required</p>
      )}

      {/* PAN Section */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4 items-end text-gray-700">
        <CustomTextInput
          label="PAN Number"
          name="panNumber"
          value={formData.panNumber}
          onChange={handlePanChange}
          placeholder="Enter your PAN"
          maxLength={10}
          required
        />
        <CustomFilePicker
          label="Upload PAN Card"
          name="panCard"
          accept=".pdf, .jpeg, .jpg, .png"
          maxSize="200kb"
          onChange={handleFileChange}
          file={files.panCard}
          defaultUrl={documentUrls.panCard}
        />
      </div>

      {/* Aadhaar Section */}
      <div className="mb-6 text-gray-700">
        <CustomTextInput
          label="Aadhaar Number"
          name="aadhaarNumber"
          value={formData.aadhaarNumber}
          onChange={handleAadhaarChange}
          placeholder="Enter Aadhaar number"
          maxLength={14} // includes spaces
          required
        />
        <CustomFilePicker
          label="Upload Aadhaar Front"
          name="aadhaarCardFront"
          accept=".pdf, .jpeg, .jpg, .png"
          maxSize="200kb"
          onChange={handleFileChange}
          file={files.aadhaarCardFront}
          defaultUrl={documentUrls.aadhaarCardFront}
        />
        <CustomFilePicker
          label="Upload Aadhaar Back"
          name="aadhaarCardBack"
          accept=".pdf, .jpeg, .jpg, .png"
          maxSize="200kb"
          onChange={handleFileChange}
          file={files.aadhaarCardBack}
          defaultUrl={documentUrls.aadhaarCardBack}
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => router.push('/agent/profile')}
          className="flex items-center text-sm text-gray-700 hover:underline"
        >
          Back Profile
        </button>
        <button
          onClick={handleSubmit}
          disabled={isUploading || isSubmitting}
          className="bg-indigo-600 text-white px-5 py-2 rounded-md text-sm hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {isUploading || isSubmitting ? 'Uploading...' : 'Save and Update'}
        </button>
      </div>
    </div>
  );
};

export default KycUploadForm;
