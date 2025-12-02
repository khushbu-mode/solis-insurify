'use client';

import React, { useState, useEffect } from 'react';
import { CustomFilePicker, CustomTextInput } from '@components/custom/CustomInputs';
import { useUploadKycMutation } from '../../redux/api/agentApi';
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';




const KycUploadForm = () => {
  const { data: profileData } = useGetProfileAgentQuery();
  const router = useRouter();

  const [uploadKyc, { isLoading: isUploading }] = useUploadKycMutation();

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

  // Form validation errors
  const [errors, setErrors] = useState({
    fullName: '',
    panNumber: '',
    aadhaarNumber: '',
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

  // Full Name handler with validation
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'fullName') {
      // Only allow alphabets and spaces
      if (value === '' || /^[a-zA-Z\s]*$/.test(value)) {
        setFormData((prev) => ({ ...prev, [name]: String(value ?? '') }));

        // Validate on change
        if (value.trim().length < 3 && value.trim().length > 0) {
          setErrors((prev) => ({ ...prev, fullName: 'Name should be at least 3 characters long.' }));
        } else {
          setErrors((prev) => ({ ...prev, fullName: '' }));
        }
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: String(value ?? '') }));
    }
  };

  // PAN handler with real-time validation
  const handlePanChange = (e) => {
    let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (value.length > 10) value = value.slice(0, 10);
    setFormData((prev) => ({ ...prev, panNumber: value }));

    // Validate PAN format on change
    if (value.length > 0 && value.length < 10) {
      setErrors((prev) => ({ ...prev, panNumber: 'PAN number should be 10 characters.' }));
    } else if (value.length === 10 && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)) {
      setErrors((prev) => ({ ...prev, panNumber: 'Invalid PAN format (e.g., ABCDE1234F).' }));
    } else {
      setErrors((prev) => ({ ...prev, panNumber: '' }));
    }
  };

  // Aadhaar handler with auto-format and validation
  const handleAadhaarChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 12) value = value.slice(0, 12);
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setFormData((prev) => ({ ...prev, aadhaarNumber: formatted }));

    // Validate Aadhaar on change
    if (value.length > 0 && value.length < 12) {
      setErrors((prev) => ({ ...prev, aadhaarNumber: 'Aadhaar number should be 12 digits.' }));
    } else {
      setErrors((prev) => ({ ...prev, aadhaarNumber: '' }));
    }
  };

  // File change handler with validation
  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;
    if (selectedFiles?.[0]) {
      const file = selectedFiles[0];
      const MAX_SIZE = 200 * 1024; // 200KB

      // Validate file size
      if (file.size > MAX_SIZE) {
        setErrors((prev) => ({ ...prev, [name]: 'File size must be less than 200KB.' }));
        toast.error(`${name} must be less than 200KB`);
        return;
      }

      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({ ...prev, [name]: 'Only PDF, JPEG, JPG, PNG files are allowed.' }));
        toast.error('Invalid file type. Only PDF, JPEG, JPG, PNG are allowed.');
        return;
      }

      setFiles((prev) => ({ ...prev, [name]: file }));
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // ✅ Submit handler with comprehensive validation
  const handleSubmit = async () => {
    const { panNumber, aadhaarNumber, fullName } = formData;
    const { profilePhoto, panCard, aadhaarCardFront, aadhaarCardBack } = files;

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    const aadhaarRegex = /^\d{12}$/;

    const safeName = String(fullName ?? '').trim();
    const plainAadhaar = aadhaarNumber.replace(/\s/g, '');

    let validationErrors = {};

    // 1️⃣ Name validation
    if (!safeName) {
      validationErrors.fullName = 'Name is required.';
      toast.error('Please enter your name');
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }
    if (safeName.length < 3) {
      validationErrors.fullName = 'Name should be at least 3 characters long.';
      toast.error('Name should be at least 3 characters long');
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }
    if (!/^[a-zA-Z\s]+$/.test(safeName)) {
      validationErrors.fullName = 'Name should contain only alphabets.';
      toast.error('Name should contain only alphabets and spaces');
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }

    // 2️⃣ PAN validation
    if (!panNumber) {
      validationErrors.panNumber = 'PAN number is required.';
      toast.error('Please enter PAN number');
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }
    if (!panRegex.test(panNumber)) {
      validationErrors.panNumber = 'Invalid PAN format (e.g., ABCDE1234F).';
      toast.error('Invalid PAN Number — must be 10 characters (e.g., ABCDE1234F)');
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }

    // 3️⃣ Aadhaar validation
    if (!aadhaarNumber) {
      validationErrors.aadhaarNumber = 'Aadhaar number is required.';
      toast.error('Please enter Aadhaar number');
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }
    if (!aadhaarRegex.test(plainAadhaar)) {
      validationErrors.aadhaarNumber = 'Aadhaar number should be exactly 12 digits.';
      toast.error('Invalid Aadhaar Number — must be 12 digits (e.g., 1234 5678 9123)');
      setErrors((prev) => ({ ...prev, ...validationErrors }));
      return;
    }

    // 4️⃣ File validation
    const fileValidationMap = {
      profilePhoto: 'Profile photo',
      panCard: 'PAN Card image',
      aadhaarCardFront: 'Aadhaar Front image',
      aadhaarCardBack: 'Aadhaar Back image',
    };

    for (let [key, file] of Object.entries(files)) {
      const existingUrl = documentUrls[key];
      const label = fileValidationMap[key];
      if (!file && !existingUrl) {
        validationErrors[key] = `${label} is required.`;
        toast.error(`Please upload ${label}`);
        setErrors((prev) => ({ ...prev, ...validationErrors }));
        return;
      }
      if (file && file.size > 200 * 1024) {
        validationErrors[key] = 'File size must be less than 200KB.';
        toast.error(`${label} must be less than 200KB`);
        setErrors((prev) => ({ ...prev, ...validationErrors }));
        return;
      }
    }

    // Clear all errors if validation passes
    setErrors({
      fullName: '',
      panNumber: '',
      aadhaarNumber: '',
      profilePhoto: '',
      panCard: '',
      aadhaarCardFront: '',
      aadhaarCardBack: '',
    });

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
      toast.success('KYC submitted successfully');

      const urls = uploadRes?.data?.documents || documentUrls;
      setDocumentUrls(urls);

      setTimeout(() => router.push('/agent-profile'), 2000);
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
          <div>
            <CustomTextInput
              label="Name"
              name="fullName"
              type="text"
              value={formData.fullName || ''}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
            {errors.fullName && (
              <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>
            )}
            {formData.fullName && (
              <p className="text-xs text-gray-500 mt-1">
                {formData.fullName.trim().length} characters (min 3)
              </p>
            )}
          </div>
          <div>
            <CustomFilePicker
              label="Profile Image"
              name="profilePhoto"
              accept=".pdf, .jpeg, .jpg, .png"
              maxSize="200kb"
              onChange={handleFileChange}
              file={files.profilePhoto}
              defaultUrl={documentUrls.profilePhoto}
            />
            {errors.profilePhoto && (
              <p className="text-xs text-red-500 mt-1">{errors.profilePhoto}</p>
            )}
          </div>
        </div>
      </div>

      {/* PAN Section */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4 items-end text-gray-700">
        <div>
          <CustomTextInput
            label="PAN Number"
            name="panNumber"
            value={formData.panNumber}
            onChange={handlePanChange}
            placeholder="Enter your PAN"
            maxLength={10}
            required
          />
          {errors.panNumber && (
            <p className="text-xs text-red-500 mt-1">{errors.panNumber}</p>
          )}
          {formData.panNumber && (
            <p className="text-xs text-gray-500 mt-1">
              {formData.panNumber.length}/10 (Format: ABCDE1234F)
            </p>
          )}
        </div>
        <div>
          <CustomFilePicker
            label="Upload PAN Card"
            name="panCard"
            accept=".pdf, .jpeg, .jpg, .png"
            maxSize="200kb"
            onChange={handleFileChange}
            file={files.panCard}
            defaultUrl={documentUrls.panCard}
          />
          {errors.panCard && (
            <p className="text-xs text-red-500 mt-1">{errors.panCard}</p>
          )}
        </div>
      </div>

      {/* Aadhaar Section */}
      <div className="mb-6 text-gray-700">
        <div className="mb-4">
          <CustomTextInput
            label="Aadhaar Number"
            name="aadhaarNumber"
            value={formData.aadhaarNumber}
            onChange={handleAadhaarChange}
            placeholder="Enter Aadhaar number"
            maxLength={14} // includes spaces
            required
          />
          {errors.aadhaarNumber && (
            <p className="text-xs text-red-500 mt-1">{errors.aadhaarNumber}</p>
          )}
          {formData.aadhaarNumber && (
            <p className="text-xs text-gray-500 mt-1">
              {formData.aadhaarNumber.replace(/\s/g, '').length}/12 digits
            </p>
          )}
        </div>
        <div className="mb-4">
          <CustomFilePicker
            label="Upload Aadhaar Front"
            name="aadhaarCardFront"
            accept=".pdf, .jpeg, .jpg, .png"
            maxSize="200kb"
            onChange={handleFileChange}
            file={files.aadhaarCardFront}
            defaultUrl={documentUrls.aadhaarCardFront}
          />
          {errors.aadhaarCardFront && (
            <p className="text-xs text-red-500 mt-1">{errors.aadhaarCardFront}</p>
          )}
        </div>
        <div>
          <CustomFilePicker
            label="Upload Aadhaar Back"
            name="aadhaarCardBack"
            accept=".pdf, .jpeg, .jpg, .png"
            maxSize="200kb"
            onChange={handleFileChange}
            file={files.aadhaarCardBack}
            defaultUrl={documentUrls.aadhaarCardBack}
          />
          {errors.aadhaarCardBack && (
            <p className="text-xs text-red-500 mt-1">{errors.aadhaarCardBack}</p>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => router.push('/agent-profile')}
          className="flex items-center text-sm text-gray-700 hover:underline"
        >
          Back Profile
        </button>
        <button
          onClick={handleSubmit}
          disabled={isUploading}
          className="bg-indigo-600 text-white px-5 py-2 rounded-md text-sm hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {isUploading ? 'Uploading...' : 'Save and Update'}
        </button>
      </div>
    </div>
  );
};

export default KycUploadForm;
