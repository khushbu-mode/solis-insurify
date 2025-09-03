'use client';

import React, { useState, useEffect } from 'react';
import { Upload, ArrowLeft } from 'lucide-react';
import { CustomFilePicker, CustomTextInput } from '@components/custom/CustomInputs';
import { useUploadKycMutation, useSubmitKycMutation } from '../../redux/api/agentApi';
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';
import Loader from '@components/Loader';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const KycUploadForm = () => {
    const { data: profileData, error } = useGetProfileAgentQuery();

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

    const router = useRouter();

    const [uploadKyc] = useUploadKycMutation();
    const [submitKyc, { isLoading }] = useSubmitKycMutation();

    useEffect(() => {
    if (profileData) {
        const { user, ...rest } = profileData;
        const all = { ...user, ...rest };

        setFormData({
            ...all,
            fullName: all.firstName || '', // use only firstName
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


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const { name, files: selectedFiles } = e.target;
        if (selectedFiles?.[0]) {
            setFiles((prev) => ({ ...prev, [name]: selectedFiles[0] }));
        }
    };

    const handleSubmit = async () => {
        const { panNumber, aadhaarNumber } = formData;
        const { profilePhoto, panCard, aadhaarCardFront, aadhaarCardBack } = files;

        if (!panNumber || !aadhaarNumber || !profilePhoto || !panCard || !aadhaarCardFront || !aadhaarCardBack) {
            toast.error('Please fill all fields and upload all required documents');
            return;
        }

        const form = new FormData();
        form.append('panNumber', panNumber);
        form.append('aadhaarNumber', aadhaarNumber);
        form.append('profilePhoto', profilePhoto);
        form.append('panCard', panCard);
        form.append('aadhaarCardFront', aadhaarCardFront);
        form.append('aadhaarCardBack', aadhaarCardBack);

        try {
            const uploadRes = await uploadKyc(form).unwrap();
            toast.success('KYC documents uploaded');

            const urls = uploadRes?.data?.documents;
            setDocumentUrls(urls);

            const payload = {
                panNumber,
                aadhaarNumber,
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

            setTimeout(() => {
                router.push('/agent/profile');
            }, 2000);
        } catch (err) {
            console.error('KYC process failed:', err);
            toast.error(err?.data?.message || 'KYC upload/submit failed');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-xl p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-semibold mb-1 text-gray-700">Upload Document</h2>
            <p className="text-sm text-gray-600 mb-6">Please upload your document for the KYC verification</p>

            <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 min-w-[90px] min-h-[90px] rounded-full bg-gray-200 flex items-center justify-center text-sm text-gray-500 overflow-hidden">
                    {files.profilePhoto ? (
                        <img
                            src={URL.createObjectURL(files.profilePhoto)}
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full"
                        />
                    ) : documentUrls.profilePhoto ? (
                        <img
                            src={documentUrls.profilePhoto}
                            alt="Profile Preview"
                            className="w-full h-full object-cover rounded-full"
                        />
                    ) : (
                        'No Photo'
                    )}
                </div>
                <div className="wmb-6 text-gray-700 grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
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

            <div className="mb-6 text-gray-700 grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                <CustomTextInput
                    label="PAN Number"
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleChange}
                    placeholder="Enter your PAN"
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

            <div className="mb-6 text-gray-700">
                <CustomTextInput
                    label="Aadhaar Number"
                    name="aadhaarNumber"
                    value={formData.aadhaarNumber}
                    onChange={handleChange}
                    placeholder="Enter Aadhaar number"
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

            <div className="flex justify-between items-center mt-6">
                <button
                    onClick={() => router.push('/agent/profile')}
                    className="flex items-center text-sm text-gray-700 hover:underline"
                >
                    {/* <ArrowLeft className="w-4 h-4 mr-2" /> */}
                    {/* Back Profile */}
                </button>
                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="bg-indigo-600 text-white px-5 py-2 rounded-md text-sm hover:bg-indigo-700 transition disabled:opacity-50"
                >
                    {isLoading ? 'Uploading...' : 'Save and Proceed'}
                </button>
            </div>
        </div>
    );
};

export default KycUploadForm;