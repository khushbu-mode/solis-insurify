import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faPen,
    faInfoCircle,
    faCircle,
    faChevronDown,
    faFileAlt,
    faArrowRight,
    faArrowUp,
    faIdCard,
    faCreditCard,
    faUniversity,
    faChevronRight,
    faUserPlus,
    faCopy,
    faTimes,
    faUserCircle,
    faRupeeSign,
    faRupee,
    faIndianRupeeSign
} from '@fortawesome/free-solid-svg-icons';
import { useEffect, useRef, useState } from 'react';
import BankForm from './BankForm';
import axios from 'axios';
import { useRouter } from 'next/navigation';
const ProfileForm = () => {
    // ...other code...
    const [activeTab, setActiveTab] = useState('profile');
    const [kycStatus, setKycStatus] = useState('rejected'); // 'pending', 'approved', 'rejected'
    const [userData, setUserData] = useState();
    const [alert, setAlert] = useState(true);
    const router = useRouter();


    // useEffect(() => {
    //     const user = JSON.parse(localStorage.getItem('user') || '{}');
    //     if (user && user.name) {
    //         setUserData(user);
    //     }
    // }, []);

    const [bankDetails, setBankDetails] = useState({
        accountHolderName: '',
        selectedBank: '',
        accountNumber: '',
        reTypeAccountNumber: '',
        ifscCode: '',
        branchAddress: ''
    });
    // console.log('Bank Details:', bankDetails);
    const fileInputRef = useRef(null);
    const [uploadedMarksheet, setUploadedMarksheet] = useState('');

    const handleMarksheetChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setUploadedMarksheet(file.name);
            // You can add your upload logic here
        }
    };

    const handleMarksheetUpload = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click(); // open file dialog
        }
    };
    // Add this function to handle cancel
    const handleCancelMarksheet = () => {
        setUploadedMarksheet('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };
    // Aadhaar
    const aadhaarInputRef = useRef(null);
    const [uploadedAadhaar, setUploadedAadhaar] = useState([]);
    const [aadhaarFiles, setAadhaarFiles] = useState([]);

    const handleAadhaarChange = (e) => {
        const files = Array.from(e.target.files);
        setAadhaarFiles(files);
        setUploadedAadhaar(files.map(file => file.name));
    };

    const handleAadhaarUpload = () => {
        if (aadhaarInputRef.current) {
            aadhaarInputRef.current.click();
        }
    };

    const handleCancelAadhaar = (index) => {
        const newFiles = aadhaarFiles.filter((_, i) => i !== index);
        const newNames = uploadedAadhaar.filter((_, i) => i !== index);
        setAadhaarFiles(newFiles);
        setUploadedAadhaar(newNames);
        if (aadhaarInputRef.current) {
            aadhaarInputRef.current.value = '';
        }
    };

    // PAN
    const panInputRef = useRef(null);
    const [uploadedPan, setUploadedPan] = useState('');
    const [panFile, setPanFile] = useState(null);

    const handlePanChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setUploadedPan(file.name);
            setPanFile(file);
        }
    };

    const handlePanUpload = () => {
        if (panInputRef.current) {
            panInputRef.current.click();
        }
    };

    const handleCancelPan = () => {
        setUploadedPan('');
        setPanFile(null);
        if (panInputRef.current) {
            panInputRef.current.value = '';
        }
    };
    const passportInputRef = useRef(null);
    const [uploadedPassport, setUploadedPassport] = useState('');
    const [passportFile, setPassportFile] = useState(null);
    const [profileData, setProfileData] = useState({
        address1: '',
        address2: '',
        pincode: '',
        city: '',
        district: '',
        state: ''
    });

    // Form validation states
    const [formData, setFormData] = useState({
        aadhaarNumber: '',
        panName: '',
        panNumber: '',
        marksheetRegNo: ''
    });

    const [errors, setErrors] = useState({});

    const handleProfileChange = (e) => {
        const { name, value } = e.target;

        // Real-time validation for pincode - only 6 digits
        if (name === 'pincode') {
            if (value === '' || (/^\d*$/.test(value) && value.length <= 6)) {
                setProfileData((prev) => ({
                    ...prev,
                    [name]: value
                }));
                setErrors((prev) => ({ ...prev, [name]: '' }));
            }
            return;
        }

        setProfileData((prev) => ({
            ...prev,
            [name]: value
        }));
        setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    // Handle form data changes with validation
    const handleFormDataChange = (name, value) => {
        switch (name) {
            case 'aadhaarNumber':
                // Only allow digits, max 12 characters
                if (value === '' || (/^\d*$/.test(value) && value.length <= 12)) {
                    setFormData((prev) => ({ ...prev, [name]: value }));
                    setErrors((prev) => ({ ...prev, [name]: '' }));
                }
                break;

            case 'panNumber':
                // PAN format: 5 letters + 4 digits + 1 letter (ABCDE1234F)
                const panValue = value.toUpperCase();
                if (value === '' || (/^[A-Z0-9]*$/.test(panValue) && panValue.length <= 10)) {
                    setFormData((prev) => ({ ...prev, [name]: panValue }));
                    setErrors((prev) => ({ ...prev, [name]: '' }));
                }
                break;

            case 'panName':
                // Only allow alphabets and spaces
                if (value === '' || /^[a-zA-Z\s]*$/.test(value)) {
                    setFormData((prev) => ({ ...prev, [name]: value }));
                    setErrors((prev) => ({ ...prev, [name]: '' }));
                }
                break;

            case 'marksheetRegNo':
                // Allow alphanumeric
                if (value === '' || /^[a-zA-Z0-9]*$/.test(value)) {
                    setFormData((prev) => ({ ...prev, [name]: value }));
                    setErrors((prev) => ({ ...prev, [name]: '' }));
                }
                break;

            default:
                setFormData((prev) => ({ ...prev, [name]: value }));
                setErrors((prev) => ({ ...prev, [name]: '' }));
                break;
        }
    };

    // Validation function
    const validateForm = () => {
        let newErrors = {};

        // Address validation
        if (!profileData.address1.trim()) {
            newErrors.address1 = "Address 1 is required.";
        } else if (profileData.address1.trim().length < 5) {
            newErrors.address1 = "Address should be at least 5 characters long.";
        }

        // Pincode validation - exactly 6 digits
        if (!profileData.pincode.trim()) {
            newErrors.pincode = "Pincode is required.";
        } else if (!/^\d{6}$/.test(profileData.pincode)) {
            newErrors.pincode = "Pincode should be exactly 6 digits.";
        }

        // City validation
        if (!profileData.city.trim()) {
            newErrors.city = "City is required.";
        } else if (profileData.city.trim().length < 2) {
            newErrors.city = "City name should be at least 2 characters long.";
        }

        // District validation
        if (!profileData.district) {
            newErrors.district = "Please select a district.";
        }

        // State validation
        if (!profileData.state) {
            newErrors.state = "Please select a state.";
        }

        // Aadhaar validation - exactly 12 digits
        if (formData.aadhaarNumber) {
            if (!/^\d{12}$/.test(formData.aadhaarNumber)) {
                newErrors.aadhaarNumber = "Aadhaar number should be exactly 12 digits.";
            }
        }

        // PAN validation - 5 letters + 4 digits + 1 letter
        if (formData.panNumber) {
            if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)) {
                newErrors.panNumber = "Invalid PAN format (e.g., ABCDE1234F).";
            }
        }

        // PAN Name validation
        if (formData.panNumber && !formData.panName.trim()) {
            newErrors.panName = "Name is required for PAN card.";
        } else if (formData.panName && formData.panName.trim().length < 3) {
            newErrors.panName = "Name should be at least 3 characters long.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };



    const handlePassportChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setUploadedPassport(file.name);
            setPassportFile(file);
        }
    };

    const handlePassportUpload = () => {
        if (passportInputRef.current) {
            passportInputRef.current.click();
        }
    };

    const handleCancelPassport = () => {
        setUploadedPassport('');
        setPassportFile(null);
        if (passportInputRef.current) {
            passportInputRef.current.value = '';
        }
    };
    const handleSubmitDocuments = async (e) => {
        e.preventDefault();

        // Validate form before submission
        if (!validateForm()) {
            alert('Please fix all validation errors before submitting.');
            return;
        }

        try {
            await axios.post('http://localhost:8080/agent/update', {
                "userId": userData?.id,
                "address_line_1": profileData.address1,
                "address_line_2": profileData.address2,
                "city": profileData.city,
                "state": profileData.state,
                "country": "India",
                "postal_code": profileData.pincode,
                "aadhar_number": formData.aadhaarNumber,
                "aadhar_front_url": "https://example.com/aadhar-front.jpg",
                "aadhar_back_url": "https://example.com/aadhar-back.jpg",
                "pan_card_url": "https://example.com/pan.jpg",
                "pan_number": formData.panNumber,
                "pan_name": formData.panName,
                "selfie_url": "https://example.com/selfie.jpg",
                "bank_name": bankDetails.selectedBank,
                "account_number": bankDetails.accountNumber,
                "ifsc_code": bankDetails.ifscCode,
                "account_holder_name": bankDetails.accountHolderName
            });
            alert('Documents submitted successfully');
            setKycStatus('pending');
        } catch (err) {
            console.error('Failed to submit documents', err);
            alert('Failed to submit documents. Please try again.');
        }
    };
    const infoItems = [
        {
            label: 'Mobile No.',
            value: userData?.phone || 'John Doe',
        },
        {
            label: 'Email',
            value: userData?.email || 'john@example.com',
        },
        {
            label: 'Manager Name',
            value: (
                <div className="flex items-center">
                    <p className="text-sm font-medium text-gray-500">Not assigned yet</p>
                    <button className="ml-2 text-gray-400 cursor-pointer">
                        <FontAwesomeIcon icon={faInfoCircle} />
                    </button>
                </div>
            ),
        },
        {
            label: 'Refer and Earn',
            value: (
                <div className="flex items-center">
                    <div className="flex items-center gap-2 mr-4">
                        <FontAwesomeIcon icon={faUserCircle} />
                        <span className="text-sm">0</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                        <span className="flex items-center justify-center w-4 h-4  text-[10px]">
                            <FontAwesomeIcon icon={faIndianRupeeSign} className=' px-1' />
                        </span>
                        <span>0</span>
                    </div>

                </div>
            ),
        },
    ];

    return (

        <>
            {
                activeTab === 'profile' && (
                    <>
                        <div>
                            {kycStatus == "pending" && (
                                <div
                                    onClick={() => router.push('/agent/kyc')}
                                    className={`mb-4 px-4 py-3 rounded bg-[#FFFECB] text-[#E0AF12] border border-[#E0AF12]'
                                        flex items-center justify-between`}
                                    role="alert"
                                >
                                    <span>KYC Under Process</span>
                                    <button
                                        className="ml-4 text-lg font-bold focus:outline-none"
                                        onClick={() => router.push('/kyc')}
                                        aria-label="Close"
                                    >
                                        &times;
                                    </button>
                                </div>
                            )}
                            <div className="mb-6">
                                <h1 className="text-2xl font-semibold text-gray-800">Agent Profile</h1>
                            </div>

                            {/* Profile Section */}
                            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                                <div className="flex flex-wrap">
                                    <div className="flex items-start">
                                        <div className="relative">
                                            <div className="w-24 h-24 bg-gray-400 rounded-full overflow-hidden">
                                                {/* Profile image would go here */}
                                            </div>
                                            <button className="absolute bottom-0 right-0 bg-primary-grey rounded-full shadow-md cursor-pointer">
                                                <FontAwesomeIcon icon={faPen} className="text-gray-600 text-[10px] px-2 pt-1" />
                                            </button>
                                        </div>
                                        <div className="ml-6 flex gap-3">
                                            <div>

                                                <h2 className="text-xl font-semibold">{userData?.name || "John Doe"}</h2>
                                                <p className="text-sm text-gray-500">Agent Code: {userData?.temp_id || "93930"}</p>
                                            </div>
                                            <div>
                                                <span className="inline-block mt-2 px-3 py-1 orange-primary text-xs font-medium rounded-full">
                                                    KYC Pending
                                                </span>
                                            </div>
                                            
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                                    {infoItems.map((item, index) => (
                                        <div key={index}>
                                            <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                                            {typeof item.value === 'string' ? (
                                                <p className="text-sm font-medium">{item.value}</p>
                                            ) : (
                                                item.value
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Address Section */}
                            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                                <h2 className="text-lg font-semibold mb-4">Address</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Address 1*
                                        </label>
                                        <input
                                            type="text"
                                            name="address1"
                                            placeholder="Enter address 1"
                                            value={profileData.address1}
                                            onChange={handleProfileChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                        />
                                        {errors.address1 && <p className="text-red-500 text-xs mt-1">{errors.address1}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Address 2
                                        </label>
                                        <input
                                            type="text"
                                            name="address2"
                                            placeholder="Enter address 2"
                                            value={profileData.address2}
                                            onChange={handleProfileChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Pincode*
                                        </label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            placeholder="eg: 151201"
                                            value={profileData.pincode}
                                            onChange={handleProfileChange}
                                            maxLength={6}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                        />
                                        {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                                        {!errors.pincode && profileData.pincode && (
                                            <p className="text-gray-500 text-xs mt-1">{profileData.pincode.length}/6 digits</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            City*
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="Enter city name"
                                                name="city"
                                                value={profileData.city}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                            />
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                                <i className="fas fa-chevron-down text-gray-400 text-xs"></i>
                                            </div>
                                        </div>
                                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            District*
                                        </label>
                                        <div className="relative">
                                            <select
                                                name="district"
                                                value={profileData.district}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm appearance-none">
                                                <option value="">Select</option>
                                                <option value="district1">District 1</option>
                                                <option value="district2">District 2</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                                <i className="fas fa-chevron-down text-gray-400 text-xs"></i>
                                            </div>
                                        </div>
                                        {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            State*
                                        </label>
                                        <div className="relative">
                                            <select
                                                name="state"
                                                value={profileData.state}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm appearance-none">
                                                <option value="">Select</option>
                                                <option value="state1">State 1</option>
                                                <option value="state2">State 2</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                                <i className="fas fa-chevron-down text-gray-400 text-xs"></i>
                                            </div>
                                        </div>
                                        {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                                    </div>
                                </div>
                            </div>


                            {/* Document Upload Section */}
                            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                                <h2 className="text-lg font-semibold mb-4">Document Upload for KYC*</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Marksheets */}

                                    <div className="border border-gray-200 rounded-lg p-4">
                                        <div className="flex items-center mb-4">
                                            <FontAwesomeIcon icon={faFileAlt} className="text-gray-500 mr-2" />
                                            <span className="text-sm font-medium">Marksheets</span>
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Marksheet Reg. No."
                                                value={formData.marksheetRegNo}
                                                onChange={(e) => handleFormDataChange('marksheetRegNo', e.target.value)}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                            />
                                            {errors.marksheetRegNo && <p className="text-red-500 text-xs mt-1">{errors.marksheetRegNo}</p>}
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="file"
                                                hidden
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                ref={fileInputRef}
                                                onChange={handleMarksheetChange}
                                            />
                                        </div>
                                        <div className="flex justify-end space-x-2">
                                            <button
                                                type="button"
                                                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                                            >
                                                Digi Locker <FontAwesomeIcon icon={faArrowRight} className="ml-1 text-xs" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleMarksheetUpload}
                                                className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                                            >
                                                Upload <FontAwesomeIcon icon={faArrowUp} className="ml-1 text-xs" />
                                            </button>
                                        </div>
                                        {uploadedMarksheet && (
                                            <div className="bg-gray-100 text-xs w-fit px-2 py-1 rounded flex items-center mr-2">
                                                <span>{uploadedMarksheet}</span>
                                                <FontAwesomeIcon onClick={handleCancelMarksheet} icon={faTimes} className="ml-2 text-gray-500 cursor-pointer" />
                                            </div>
                                        )}
                                    </div>
                                    {/* Passport Photo */}
                                    <div className="border border-gray-200 rounded-lg p-4">
                                        <div className="flex items-center mb-4">
                                            <FontAwesomeIcon icon={faIdCard} className="text-gray-500 mr-2" />
                                            <span className="text-sm font-medium">Upload Passport size Photo</span>
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="file"
                                                hidden
                                                accept=".jpg,.jpeg,.png"
                                                ref={passportInputRef}
                                                onChange={handlePassportChange}
                                            />
                                        </div>
                                        <div className="flex justify-end space-x-2 mt-12">
                                            <button
                                                type="button"
                                                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                                            >
                                                Digi Locker <FontAwesomeIcon icon={faArrowRight} className="ml-1 text-xs" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handlePassportUpload}
                                                className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                                            >
                                                Upload <FontAwesomeIcon icon={faArrowUp} className="ml-1 text-xs" />
                                            </button>
                                        </div>
                                        {uploadedPassport && (
                                            <div className="bg-gray-100 text-xs w-fit px-2 py-1 rounded flex items-center mr-2 mt-2">
                                                <span>{uploadedPassport}</span>
                                                <FontAwesomeIcon onClick={handleCancelPassport} icon={faTimes} className="ml-2 text-gray-500 cursor-pointer" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Aadhaar Card */}
                                    <div className="border border-gray-200 rounded-lg p-4">
                                        <div className="flex items-center mb-2">
                                            <FontAwesomeIcon icon={faIdCard} className="text-gray-500 mr-2" />
                                            <span className="text-sm font-medium">Aadhaar Card</span>
                                        </div>
                                        <p className="text-xs text-gray-500 mb-4">Upload both side</p>
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Enter Aadhaar No. (12 digits)"
                                                value={formData.aadhaarNumber}
                                                onChange={(e) => handleFormDataChange('aadhaarNumber', e.target.value)}
                                                maxLength={12}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                            />
                                            {errors.aadhaarNumber && <p className="text-red-500 text-xs mt-1">{errors.aadhaarNumber}</p>}
                                            {!errors.aadhaarNumber && formData.aadhaarNumber && (
                                                <p className="text-gray-500 text-xs mt-1">{formData.aadhaarNumber.length}/12 digits</p>
                                            )}
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="file"
                                                hidden
                                                multiple
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                ref={aadhaarInputRef}
                                                onChange={handleAadhaarChange}
                                            />
                                        </div>
                                        <div className="flex justify-end space-x-2">
                                            <button
                                                type="button"
                                                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                                            >
                                                Digi Locker <FontAwesomeIcon icon={faArrowRight} className="ml-1 text-xs" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleAadhaarUpload}
                                                className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                                            >
                                                Upload <FontAwesomeIcon icon={faArrowUp} className="ml-1 text-xs" />
                                            </button>
                                        </div>
                                        {uploadedAadhaar.length > 0 && (
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {uploadedAadhaar.map((name, idx) => (
                                                    <div key={idx} className="bg-gray-100 text-xs w-fit px-2 py-1 rounded flex items-center">
                                                        <span>{name}</span>
                                                        <FontAwesomeIcon
                                                            onClick={() => handleCancelAadhaar(idx)}
                                                            icon={faTimes}
                                                            className="ml-2 text-gray-500 cursor-pointer"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    {/* PAN Card */}
                                    <div className="border border-gray-200 rounded-lg p-4">
                                        <div className="flex items-center mb-4">
                                            <FontAwesomeIcon icon={faCreditCard} className="text-gray-500 mr-2" />
                                            <span className="text-sm font-medium">PAN Card</span>
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                placeholder="Name (as per PAN)"
                                                value={formData.panName}
                                                onChange={(e) => handleFormDataChange('panName', e.target.value)}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm mb-3"
                                            />
                                            {errors.panName && <p className="text-red-500 text-xs mb-3">{errors.panName}</p>}
                                            <input
                                                type="text"
                                                placeholder="PAN No. (e.g., ABCDE1234F)"
                                                value={formData.panNumber}
                                                onChange={(e) => handleFormDataChange('panNumber', e.target.value)}
                                                maxLength={10}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                            />
                                            {errors.panNumber && <p className="text-red-500 text-xs mt-1">{errors.panNumber}</p>}
                                            {!errors.panNumber && formData.panNumber && (
                                                <p className="text-gray-500 text-xs mt-1">{formData.panNumber.length}/10 characters</p>
                                            )}
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="file"
                                                hidden
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                ref={panInputRef}
                                                onChange={handlePanChange}
                                            />
                                        </div>
                                        <div className="flex justify-end space-x-2">
                                            <button
                                                type="button"
                                                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                                            >
                                                Digi Locker <FontAwesomeIcon icon={faArrowRight} className="ml-1 text-xs" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handlePanUpload}
                                                className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                                            >
                                                Upload <FontAwesomeIcon icon={faArrowUp} className="ml-1 text-xs" />
                                            </button>
                                        </div>
                                        {uploadedPan && (
                                            <div className="bg-gray-100 text-xs w-fit px-2 py-1 rounded flex items-center mr-2 mt-2">
                                                <span>{uploadedPan}</span>
                                                <FontAwesomeIcon onClick={handleCancelPan} icon={faTimes} className="ml-2 text-gray-500 cursor-pointer" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Bank Details & Refer Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h2 className="text-lg font-semibold mb-4">Bank Details</h2>
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                                            <FontAwesomeIcon icon={faUniversity} className="text-gray-500" />

                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Bank Name</p>
                                            <p className="text-xs text-gray-500">Account Number</p>
                                        </div>
                                        <button onClick={() => setActiveTab('bank')} className="ml-auto px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm !rounded-button whitespace-nowrap cursor-pointer">
                                            Add
                                        </button>
                                        <button className="ml-2 text-gray-400 cursor-pointer">
                                            <FontAwesomeIcon icon={faChevronRight} />

                                        </button>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-lg font-semibold">Refer and Earn Points</h2>
                                        <button className="text-gray-500 text-sm cursor-pointer">T&C</button>
                                    </div>
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                                            <FontAwesomeIcon icon={faUserPlus} className="text-gray-500" />

                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Referral Code: AA524
                                                <FontAwesomeIcon icon={faCopy} className="ml-1 text-gray-500 cursor-pointer" />

                                            </p>
                                            <p className="text-xs text-gray-500">Earn: 0</p>
                                        </div>
                                        <button className="ml-auto px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm !rounded-button whitespace-nowrap cursor-pointer">
                                            Share
                                        </button>
                                        <button className="ml-2 text-gray-400 cursor-pointer">
                                            <FontAwesomeIcon icon={faChevronRight} />

                                        </button>
                                    </div>
                                </div>
                            </div>
                            {/* Submit Button */}
                            <div className="flex justify-center mb-8">
                                <button
                                    onClick={handleSubmitDocuments}
                                    className="px-6 py-3 bg-gray-300 text-gray-700 rounded-md text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer">
                                    Submit Documents <FontAwesomeIcon icon={faArrowRight} className="ml-1" />
                                </button>
                            </div>

                        </div>

                    </>
                )
            }
            {
                activeTab === 'bank' && (
                    <BankForm setActiveTab={setActiveTab} bankDetails={bankDetails} setBankDetails={setBankDetails} />
                )
            }



        </>
    );
};

export default ProfileForm;