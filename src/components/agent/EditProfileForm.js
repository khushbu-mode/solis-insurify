'use client';

import React from 'react';
import {  CustomTextInput } from '@components/custom/CustomInputs';

const EditProfileForm = ({ formData, handleSubmit, setFormData,profileImage, setProfileImage }) => {

    console.log("cvbghjkltersdfs", formData)



    const handleChange = (e) => {
        const { name, value } = e.target;
        console.log("name", name)
        console.log("value", value)

        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleProfileImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setProfileImage(e.target.files[0]);
        }
    };


    console.log("profileImage",profileImage)


    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto bg-white rounded-xl p-6 md:p-8"
        >
            {/* Profile Image */}
            <div className="flex flex-col gap-2 mb-6 border-b border-gray-300 pb-6">
                <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                    {profileImage ? (
                        <img
                            src={URL.createObjectURL(profileImage)}
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full"
                        />
                    ) : (
                        <span className="text-sm text-gray-500">No Photo</span>
                    )}
                </div>
                <label className="text-sm text-blue-600 cursor-pointer">
                    Change Photo
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleProfileImageChange}
                        className="hidden"
                    />
                </label>
            </div>

            {/* Form Fields */}
            <div className="space-y-4 text-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                    <CustomTextInput
                        label="First Name"
                        name="firstName"
                        type="text"
                        value={formData.firstName || ''}
                        onChange={handleChange}
                        placeholder="Enter first name"
                        required
                    />

                    <CustomTextInput
                        label="Last Name"
                        name="lastName"
                        type="text"
                        value={formData.lastName || ''}
                        onChange={handleChange}
                        placeholder="Enter last name"
                        required
                    />
                </div>

                <CustomTextInput
                    label="Mobile Number"
                    name="mobile"
                    type="text"
                    value={formData.mobile || ''}
                    disabled
                />

                <CustomTextInput
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email || ''}
                    onChange={handleChange}
                />

                <CustomTextInput
                    label="Address"
                    name="address"
                    type="text"
                    value={formData.address || ''}
                    onChange={handleChange}
                    placeholder="Enter your address"
                />

                <CustomTextInput
                    label="Pincode"
                    name="pincode"
                    type="text"
                    value={formData.pincode || ''}
                    onChange={handleChange}
                    placeholder="Enter pincode"
                />
            </div>

            {/* Submit Button */}
            <div className="mt-6">
                <button
                    type="submit"
                    className="bg-blue-600 w-full text-white px-5 py-2 rounded-md text-sm hover:bg-blue-700 transition"
                >
                    Save Changes
                </button>
            </div>
        </form>
    );
};

export default EditProfileForm;
