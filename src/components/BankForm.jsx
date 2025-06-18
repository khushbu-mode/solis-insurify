import React, { useState } from 'react';
const BankForm= ({ setActiveTab, bankDetails, setBankDetails }) => {

  const [documentName, setDocumentName] = useState('');
  const [showBankOptions, setShowBankOptions] = useState(false);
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
  return (
    <div className="min-h-screen bg-gray-50">
      <div className=" mx-auto">
        {/* Breadcrumb Navigation */}
        <div className="text-sm text-gray-500 mb-8">
          <span className="cursor-pointer hover:text-gray-700">Agent Profile</span>
          <span className="mx-2">/</span>
          <span className="text-gray-800 font-medium">Add Bank Details</span>
        </div>
        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          {/* Bank Details Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Bank Details</h2>
            <p className="text-gray-600 mb-6">
              Submitting correct bank details is important before carrying out any transactions on the platform
            </p>
            <div className="space-y-6">
              {/* Account Holder Name */}
              <div>
                <label htmlFor="accountHolderName" className="block text-sm font-medium text-gray-700 mb-1">
                  Account Holder Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="accountHolderName"
                  name="accountHolderName"
                  placeholder="Enter name"
                  value={bankDetails.accountHolderName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
              {/* Select Bank */}
              <div className="relative">
                <label htmlFor="selectBank" className="block text-sm font-medium text-gray-700 mb-1">
                  Select Bank<span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowBankOptions(!showBankOptions)}
                    className="!rounded-button whitespace-nowrap w-full px-4 py-3 text-left border border-gray-300 rounded-md bg-white text-sm cursor-pointer flex justify-between items-center"
                  >
                    <span className="text-gray-500">
                      {bankDetails.selectedBank || 'Select'}
                    </span>
                    <i className={`fas fa-chevron-${showBankOptions ? 'up' : 'down'} text-gray-400`}></i>
                  </button>
                  
                  {showBankOptions && (
                    <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-sm">
                      {bankOptions.map((bank, index) => (
                        <div
                          key={index}
                          onClick={() => handleSelectBank(bank)}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        >
                          {bank}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {/* Account Number */}
              <div>
                <label htmlFor="accountNumber" className="block text-sm font-medium text-gray-700 mb-1">
                  Account Number<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="accountNumber"
                  name="accountNumber"
                  placeholder="Enter account number"
                  value={bankDetails.accountNumber}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
              {/* Re-Type Account Number */}
              <div>
                <label htmlFor="reTypeAccountNumber" className="block text-sm font-medium text-gray-700 mb-1">
                  Re-Type Account Number<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="reTypeAccountNumber"
                  name="reTypeAccountNumber"
                  placeholder="Enter account number"
                  value={bankDetails.reTypeAccountNumber}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
              {/* IFSC Code */}
              <div>
                <label htmlFor="ifscCode" className="block text-sm font-medium text-gray-700 mb-1">
                  IFSC Code<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="ifscCode"
                  name="ifscCode"
                  placeholder="SBIN0058662"
                  value={bankDetails.ifscCode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
              {/* Branch Address */}
              <div>
                <label htmlFor="branchAddress" className="block text-sm font-medium text-gray-700 mb-1">
                  Branch Address<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="branchAddress"
                  name="branchAddress"
                  placeholder="Phase 7 Gurgaon"
                  value={bankDetails.branchAddress}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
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
              
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Enter account name"
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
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
            <button onClick={() => setActiveTab('profile')} className="!rounded-button whitespace-nowrap px-8 py-3 border border-gray-300 rounded-md text-gray-600 font-medium cursor-pointer hover:bg-gray-50">
              Cancel
            </button>
            <button onClick={() => setActiveTab('profile')} className="!rounded-button whitespace-nowrap px-8 py-3 bg-gray-400 text-white rounded-md font-medium cursor-pointer hover:bg-gray-500">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default BankForm;
