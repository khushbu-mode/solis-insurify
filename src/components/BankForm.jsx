import React, { useState } from 'react';
import { CustomDropdown, CustomTextInput } from './custom/CustomInputs';
import { useRouter } from 'next/navigation';

const BankForm = ({ setActiveTab, bankDetails, setBankDetails }) => {
  const [documentName, setDocumentName] = useState('');
  const [showBankOptions, setShowBankOptions] = useState(false);
  const router = useRouter();


  const bankOptions = [
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Punjab National Bank',
    'Bank of Baroda'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBankDetails({
      ...bankDetails,
      [name]: value
    });
  };

  const handleSelectBank = (bank) => {
    setBankDetails({
      ...bankDetails,
      selectedBank: bank
    });
    setShowBankOptions(false);
  };

  const handleSubmit = () => {
    // Validate and submit bank details
    if (
      !bankDetails.accountHolderName ||
      !bankDetails.selectedBank ||
      !bankDetails.accountNumber ||
      !bankDetails.reTypeAccountNumber ||
      !bankDetails.ifscCode ||
      !bankDetails.branchAddress
    ) {
      alert('Please fill all required fields');
      return;
    }

    if (bankDetails.accountNumber !== bankDetails.reTypeAccountNumber) {
      alert('Account numbers do not match');
      return;
    }

    // Submit logic here
    console.log('Bank details submitted:', bankDetails);
    setActiveTab('profile'); // Navigate back to profile tab after submission
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="mb-8">
            <h3 className="font-semibold text-gray-800 mb-2">Link Bank Account</h3>
            <p className="text-gray-600 mb-6">
              Submitting correct bank details is important before carrying out any transactions on the platform
            </p>
            <div className="space-y-6 text-gray-900!">
              <CustomTextInput
                label="Account Holder Name"
                name="accountHolderName"
                value={bankDetails.accountHolderName}
                onChange={handleInputChange}
                placeholder="Enter name"
                required
              />


              <CustomDropdown
                label="Select Bank"
                name="selectedBank"
                value={bankDetails.selectedBank}
                onChange={handleInputChange}
                options={[
                  'State Bank of India',
                  'HDFC Bank',
                  'ICICI Bank',
                  'Axis Bank',
                  'Punjab National Bank',
                  'Bank of Baroda'
                ]}
                required
              />

              <CustomTextInput
                label="Account Number"
                name="accountNumber"
                value={bankDetails.accountNumber}
                onChange={handleInputChange}
                placeholder="Enter account number"
                required
              />

              <CustomTextInput
                label="Re-Type Account Number"
                name="reTypeAccountNumber"
                value={bankDetails.reTypeAccountNumber}
                onChange={handleInputChange}
                placeholder="Re-enter account number"
                required
              />

              <CustomTextInput
                label="IFSC Code"
                name="ifscCode"
                value={bankDetails.ifscCode}
                onChange={handleInputChange}
                placeholder="SBIN0058662"
                required
              />

              <CustomTextInput
                label="Branch Address"
                name="branchAddress"
                value={bankDetails.branchAddress}
                onChange={handleInputChange}
                placeholder="Phase 7 Gurgaon"
                required
              />
            </div>
          </div>

          {/* Upload Documents Section */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Upload Documents</h2>
            <p className="text-gray-600 mb-6">
              Please verify your identity to make changes to your bank information
            </p>
            <div className="border border-gray-300 rounded-md p-6 mb-8">
              <div className="mb-4 flex items-center">
                <i className="fas fa-file-alt text-gray-600 mr-2"></i>
                <span className="text-sm font-medium text-gray-700">
                  Cancel Cheque / Bank Passbook / Bank Statement<span className="text-red-500">*</span>
                </span>
              </div>

              <div className="flex items-center space-x-2 text-gray-700">
                <CustomTextInput
                  name="documentName"
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                  placeholder="Enter account name"
                />

                <button className="!rounded-button whitespace-nowrap bg-indigo-100 text-indigo-700 px-4 py-2 rounded-md text-sm font-medium flex items-center cursor-pointer">
                  <i className="fas fa-lock mr-2"></i>
                  Digi Locker
                </button>

                <button className="!rounded-button whitespace-nowrap bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center cursor-pointer">
                  <i className="fas fa-upload mr-2"></i>
                  Upload
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <button
              onClick={() => {
                router.push('/agent/profile');
              }}
              className="!rounded-button whitespace-nowrap px-8 py-3 border border-gray-300 rounded-md text-gray-600 font-medium cursor-pointer hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!bankDetails.accountHolderName || !bankDetails.selectedBank || !bankDetails.accountNumber || !bankDetails.reTypeAccountNumber || !bankDetails.ifscCode || !bankDetails.branchAddress}
              className="!rounded-button whitespace-nowrap px-8 py-3 bg-gray-400 text-white rounded-md font-medium cursor-pointer hover:bg-gray-500"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankForm;
