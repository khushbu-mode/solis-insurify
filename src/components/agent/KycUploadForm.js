'use client';

import React, { useRef, useState } from 'react';
import { Upload, ArrowLeft } from 'lucide-react';
import { CustomFilePicker, CustomTextInput } from '@components/custom/CustomInputs'

const KycUploadForm = () => {
    const [profileImage, setProfileImage] = useState(null);
    const [panNumber, setPanNumber] = useState('');
    const [aadhaarNumber, setAadhaarNumber] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        age: '',
    });


    const profileRef = useRef();
    const panRef = useRef();
    const aadhaarFrontRef = useRef();
    const aadhaarBackRef = useRef();

    const handleFileChange = () => {

    }

    const handleChange = () => {

    }

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-xl p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-semibold mb-1">Upload Document</h2>
            <p className="text-sm text-gray-600 mb-6">Please upload your document for the KYC verification</p>

            <div className="flex items-center gap-4 mb-6">
                {/* Profile Picture Placeholder */}
                <div className="w-20 h-20 min-w-[90px] min-h-[90px] rounded-full bg-gray-200 flex items-center justify-center text-sm text-gray-500 overflow-hidden">
                    {profileImage ? (
                        <img
                            src={URL.createObjectURL(profileImage)}
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full"
                        />
                    ) : (
                        'No Photo'
                    )}
                </div>

                <div className='w-[100%]'>
                    <div className="w-full mb-2">
                        <CustomTextInput
                            label="Name"
                            name="age"
                            type="number"
                            value={formData.age}
                            onChange={handleChange}
                            placeholder="Enter your age"
                            required={true}
                        />
                    </div>
                    <div className="w-full">
                        <CustomFilePicker
                            label="Profile Image"
                            accept=".pdf, .jpeg, .jpg, .png"
                            maxSize="200kb"
                            name="image"
                            onChange={handleFileChange}
                        />
                    </div>
                </div>
            </div>

            {/* PAN */}
            <div className="mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                    <div className="w-full">
                        <CustomTextInput
                            label="Pan Card"
                            name="pan"
                            type="number"
                            value={formData.pan}
                            onChange={handleChange}
                            placeholder="Enter your pan no."
                            required={true}

                        />
                    </div>
                    <div className="w-full">
                        <CustomFilePicker
                            label="Pan Card"
                            accept=".pdf, .jpeg, .jpg, .png"
                            maxSize="200kb"
                            name="aadhaarFront"
                            onChange={handleFileChange}
                        />
                    </div>
                </div>
            </div>


            {/* Aadhaar */}
            <div className="mb-6">

                <div className='w-full'>
                    <div className="w-full mb-2">
                        <CustomTextInput
                            label="Adhaar Card"
                            name="age"
                            type="number"
                            value={formData.age}
                            onChange={handleChange}
                            placeholder="Enter your adhaar"
                            required={true}
                        />
                    </div>
                    <div className="w-full mb-2">
                        <CustomFilePicker
                            label="Front Aadhaar"
                            accept=".pdf, .jpeg, .jpg, .png"
                            maxSize="200kb"
                            name="aadhaarFront"
                            onChange={handleFileChange}
                        />
                    </div>
                    <div className="w-full">
                        <CustomFilePicker
                            label="Back Aadhaar"
                            accept=".pdf, .jpeg, .jpg, .png"
                            maxSize="200kb"
                            name="aadhaarFront"
                            onChange={handleFileChange}
                        />
                    </div>
                </div>
            </div>

            {/* Bottom Buttons */}
            <div className="flex justify-between items-center mt-6">
                <button className="flex items-center text-sm text-gray-700">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back Profile
                </button>
                <button
                    disabled
                    className="bg-gray-200 text-gray-500 px-5 py-2 rounded-md text-sm cursor-not-allowed"
                >
                    Saved and Proceed
                </button>
            </div>
        </div>
    );
};

export default KycUploadForm;
