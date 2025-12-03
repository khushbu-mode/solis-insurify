// 'use client';

// import React, { useState, useEffect } from 'react';
// import { CustomTextInput, CustomFilePicker } from './custom/CustomInputs';
// import { useSubmitBankDetailsMutation, useUpdateBankDetailsMutation } from '../redux/api/agentApi';
// import { useGetProfileAgentQuery } from '../redux/api/profileApi';
// import toast from 'react-hot-toast';
// import { useRouter } from 'next/navigation';

// const BankForm = ({ setActiveTab, bankDetails, setBankDetails }) => {
//   const [submitBankDetails, { isLoading: isSubmitting }] = useSubmitBankDetailsMutation();
//   const [updateBankDetails, { isLoading: isUpdating }] = useUpdateBankDetailsMutation();
//   const [bankDocument, setBankDocument] = useState(null);
//   const [documentName, setDocumentName] = useState('');
//   const [retypeError, setRetypeError] = useState('');
//   const [changedFields, setChangedFields] = useState([]);
//   const [isExistingUser, setIsExistingUser] = useState(false);

//   const router = useRouter();
//   const { data, refetch } = useGetProfileAgentQuery();

//   const sanitizeValue = (val) => {
//     if (!val || val === "string" || val === "null" || val === "undefined") return "";
//     return val;
//   };


//   // Prefill from profile
//  useEffect(() => {
//   if (data) {
//     const {
//       bankName,
//       accountHolderName,
//       accountNumber,
//       ifscCode,
//       branchAddress,
//       bankDocument,
//     } = data;

//     const hasExistingData =
//       bankName || accountHolderName || accountNumber || ifscCode || branchAddress || bankDocument;
//     setIsExistingUser(!!hasExistingData);

//     // ✅ Sanitize all fields
//     setBankDetails({
//       selectedBank: sanitizeValue(bankName),
//       accountHolderName: sanitizeValue(accountHolderName),
//       accountNumber: sanitizeValue(accountNumber),
//       reTypeAccountNumber: sanitizeValue(accountNumber),
//       ifscCode: sanitizeValue(ifscCode),
//       branchAddress: sanitizeValue(branchAddress),
//     });

//     if (bankDocument && bankDocument !== "string") {
//       setDocumentName(bankDocument.split("/").pop() || "Uploaded Document");
//     }
//   }
// }, [data, setBankDetails]);

//   // Validate retype account number
//   useEffect(() => {
//     if (!bankDetails?.reTypeAccountNumber) {
//       setRetypeError('');
//       return;
//     }
//     if (bankDetails.accountNumber === bankDetails.reTypeAccountNumber) {
//       setRetypeError('');
//     } else {
//       setRetypeError('Account numbers do not match');
//     }
//   }, [bankDetails.accountNumber, bankDetails.reTypeAccountNumber]);

//   // Track changed fields
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setBankDetails((prev) => ({ ...prev, [name]: value || '' }));
//     if (!changedFields.includes(name)) {
//       setChangedFields((prev) => [...prev, name]);
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       if (file.size > 200 * 1024) {
//         toast.error('File size should not exceed 200 KB');
//         return;
//       }
//       setBankDocument(file);
//       setDocumentName(file.name);
//       if (!changedFields.includes('bankDocument')) {
//         setChangedFields((prev) => [...prev, 'bankDocument']);
//       }
//     }
//   };

//   // Validation for submit
//   const isFormValid =
//     bankDetails.accountHolderName &&
//     bankDetails.selectedBank &&
//     bankDetails.accountNumber &&
//     bankDetails.reTypeAccountNumber &&
//     bankDetails.ifscCode &&
//     bankDetails.branchAddress &&
//     bankDetails.accountNumber === bankDetails.reTypeAccountNumber &&
//     (bankDocument || data?.bankDocument);

//   // Validation for update (only enabled if a change is detected)
//   const isUpdateValid =
//     isExistingUser &&
//     changedFields.length > 0 &&
//     bankDetails.accountHolderName &&
//     bankDetails.selectedBank &&
//     bankDetails.accountNumber &&
//     bankDetails.reTypeAccountNumber &&
//     bankDetails.ifscCode &&
//     bankDetails.branchAddress &&
//     bankDetails.accountNumber === bankDetails.reTypeAccountNumber &&
//     (bankDocument || data?.bankDocument);

//   // Create partial form data
//   const createPartialFormData = () => {
//     const formData = new FormData();
//     changedFields.forEach((field) => {
//       if (field === 'bankDocument' && bankDocument) {
//         formData.append('bankDocument', bankDocument);
//       } else if (bankDetails[field]) {
//         formData.append(field, bankDetails[field]);
//       }
//     });
//     return formData;
//   };

//   // Submit (POST)
//   const handleSubmit = async () => {
//     if (!isFormValid) {
//       toast.error('Please fill all required fields and upload document');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('bankName', bankDetails.selectedBank);
//     formData.append('accountNumber', bankDetails.accountNumber);
//     formData.append('ifscCode', bankDetails.ifscCode);
//     formData.append('accountHolderName', bankDetails.accountHolderName);
//     formData.append('branchAddress', bankDetails.branchAddress);
//     if (bankDocument) formData.append('bankDocument', bankDocument);

//     try {
//       await submitBankDetails(formData).unwrap();
//       toast.success('Bank details submitted successfully ✅');
//       await refetch();
//       setChangedFields([]);
//       setIsExistingUser(true);

//       // ✅ Redirect to Profile
//       setTimeout(() => {
//         router.push('/agent-profile');
//       }, 1500);
//     } catch (err) {
//       console.error('Bank submission failed:', err);
//       toast.error(err?.data?.message || 'Failed to submit bank details');
//     }
//   };

//   // Update (PATCH)
//   const handleUpdate = async () => {
//     if (changedFields.length === 0) {
//       toast('No changes detected');
//       return;
//     }

//     const formData = createPartialFormData();
//     try {
//       await updateBankDetails(formData).unwrap();
//       toast.success('Bank details updated successfully ✏️');
//       await refetch();
//       setChangedFields([]); // reset after update

//       // ✅ Redirect to Profile after update
//       setTimeout(() => {
//         router.push('/agent-profile');
//       }, 1500);
//     } catch (err) {
//       console.error('Bank update failed:', err);
//       toast.error(err?.data?.message || 'Failed to update bank details');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="mx-auto">
//         <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
//           <h3 className="font-semibold text-gray-800 mb-2">Link Bank Account</h3>
//           <p className="text-gray-600 mb-6">
//             Submitting correct bank details is important before carrying out any transactions on the platform.
//           </p>

//           <div className="space-y-6 text-gray-900">
//             <CustomTextInput
//               label="Account Holder Name"
//               name="accountHolderName"
//               value={bankDetails.accountHolderName || ''}
//               onChange={handleInputChange}
//               placeholder="Enter name"
//               required
//             />
//             <CustomTextInput
//               label="Select Bank"
//               name="selectedBank"
//               value={bankDetails.selectedBank || ''}
//               onChange={handleInputChange}
//               placeholder="Enter Bank Name"
//               required
//             />
//             <CustomTextInput
//               label="Account Number"
//               name="accountNumber"
//               value={bankDetails.accountNumber || ''}
//               onChange={handleInputChange}
//               placeholder="Enter account number"
//               required
//             />
//             <div>
//               <CustomTextInput
//                 label="Re-Type Account Number"
//                 name="reTypeAccountNumber"
//                 value={bankDetails.reTypeAccountNumber || ''}
//                 onChange={handleInputChange}
//                 placeholder="Re-enter account number"
//                 required
//               />
//               {retypeError && <p className="text-sm text-red-600 mt-1">{retypeError}</p>}
//             </div>
//             <CustomTextInput
//               label="IFSC Code"
//               name="ifscCode"
//               value={bankDetails.ifscCode || ''}
//               onChange={handleInputChange}
//               placeholder="SBIN0058662"
//               required
//             />
//             <CustomTextInput
//               label="Branch Address"
//               name="branchAddress"
//               value={bankDetails.branchAddress || ''}
//               onChange={handleInputChange}
//               placeholder="Phase 7 Gurgaon"
//               required
//             />
//           </div>

//           {/* Upload Section */}
//           <div className="mt-8">
//             <h2 className="text-xl font-semibold text-gray-800 mb-2">Upload Documents</h2>
//             <p className="text-gray-600 mb-4">
//               Please verify your identity to make changes to your bank information.
//             </p>
//             <div className="border border-gray-300 rounded-md p-6">
//               <div className="mb-2 flex items-center text-sm font-medium text-gray-700">
//                 Cancel Cheque / Bank Passbook / Bank Statement <span className="text-red-500">*</span>
//               </div>
//               {data?.bankDocument && (
//                 <div className="mb-3">
//                   <a
//                     href={data.bankDocument}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-indigo-600 underline"
//                   >
//                     View Uploaded Document
//                   </a>
//                 </div>
//               )}
//               <CustomFilePicker
//                 label={documentName ? `Change (${documentName})` : 'Upload Document'}
//                 name="bankDocument"
//                 accept=".pdf, .jpeg, .jpg, .png"
//                 onChange={handleFileChange}
//               />
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex justify-end mt-6 gap-4">
//             {/* Submit */}
//             <button
//               onClick={handleSubmit}
//               disabled={!isFormValid || isSubmitting}
//               className={`px-8 py-3 rounded-md font-medium transition ${isFormValid
//                   ? 'bg-green-600 text-white hover:bg-green-700'
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//                 }`}
//             >
//               {isSubmitting ? 'Submitting...' : 'Submit'}
//             </button>

//             {/* Update */}
//             <button
//               onClick={handleUpdate}
//               disabled={!isUpdateValid || isUpdating}
//               className={`px-8 py-3 rounded-md font-medium transition ${isUpdateValid
//                   ? 'bg-indigo-600 text-white hover:bg-indigo-700'
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//                 }`}
//             >
//               {isUpdating ? 'Updating...' : 'Update'}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BankForm;
