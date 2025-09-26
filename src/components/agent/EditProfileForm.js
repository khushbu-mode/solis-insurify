'use client';

import React, { useState } from 'react';
import { CustomTextInput } from '@components/custom/CustomInputs';
import { useUpdateProfileMutation } from '../../redux/api/profileApi';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const EditProfileForm = ({ formData, handleSubmit, setFormData, profileImage, setProfileImage }) => {
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const [errors, setErrors] = useState({}); // ✅ store validation errors
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "pincode") {
      // ✅ Keep only digits
      let numericValue = value.replace(/\D/g, "");

      // ✅ Limit to 6 digits
      if (numericValue.length > 6) {
        numericValue = numericValue.slice(0, 6);
      }

      setFormData((prev) => ({ ...prev, [name]: numericValue }));

      // ✅ Validate length
      if (numericValue.length !== 6) {
        setErrors((prev) => ({ ...prev, pincode: "Pincode must be exactly 6 digits" }));
      } else {
        setErrors((prev) => {
          const { pincode, ...rest } = prev;
          return rest;
        });
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };


  const handleProfileImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfileImage(e.target.files[0]);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    // ✅ Block submit if pincode invalid
    if (formData.pincode && formData.pincode.length !== 6) {
      toast.error("Please enter a valid 6-digit pincode");
      return;
    }

    try {
      const data = new FormData();
      data.append('firstName', formData.firstName || '');
      data.append('lastName', formData.lastName || '');
      data.append('address', formData.address || '');
      data.append('pincode', formData.pincode || '');
      data.append('email', formData.email || '');

      if (profileImage) {
        data.append('profilePhoto', profileImage);
      }

      await updateProfile(data).unwrap();
      toast.success('Profile updated successfully');
      setTimeout(() => {
        router.push('/agent/profile');
      }, 2000);
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error('Failed to update profile');
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-2xl mx-auto bg-white rounded-xl p-6 md:p-8"
    >
      {/* Profile Image */}
      <div className="flex flex-col items-start gap-2 mb-6 border-b border-gray-300 pb-6">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <div className="absolute w-28 h-28 rounded-full bg-blue-100 -z-10" />
          <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden border border-gray-300 shadow flex items-center justify-center">
            {profileImage ? (
              <img
                src={URL.createObjectURL(profileImage)}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            ) : formData.profilePhoto ? (
              <img
                src={formData.profilePhoto}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <span className="text-sm text-gray-500">No Photo</span>
            )}
          </div>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

        <div>
          <CustomTextInput
            label="Pincode"
            name="pincode"
            type="text"
            value={formData.pincode || ''}
            onChange={handleChange}
            placeholder="Enter pincode"
            maxLength={6} // ✅ extra safety
            inputMode="numeric" // ✅ mobile keypad shows digits
          />
          {errors.pincode && (
            <p className="text-sm text-red-600 mt-1">{errors.pincode}</p>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 w-full text-white px-5 py-2 rounded-md text-sm hover:bg-blue-700 transition disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

export default EditProfileForm;