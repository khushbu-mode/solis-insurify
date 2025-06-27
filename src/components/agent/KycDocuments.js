'use client'
import {
    faArrowRight,
    faArrowUp,
    faCreditCard,
    faFileAlt,
    faIdCard,
    faIndianRupeeSign,
    faInfoCircle,
    faTimes,
    faUserCircle
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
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

    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setProfileData((prev) => ({
            ...prev,
            [name]: value
        }));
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
        try {
            await axios.post('http://localhost:8080/agent/update', {
                // Add all the data you want to send
                // userId: "c70402ce-7c6c-49dd-b2b1-29c202caf8ee",
                // address1: profileData.address1,
                // address2: profileData.address2,
                // pincode: profileData.pincode,
                // city: profileData.city,
                // district: profileData.district,
                // state: profileData.state,
                // marksheet: '',
                // aadhaar: '',
                // passport: '',
                // pan: '',
                // Add other fields as needed

                "userId": userData?.id,
                "address_line_1": profileData.address1,
                "address_line_2": profileData.address2,
                "city": profileData.city,
                "state": profileData.state,
                "country": "India",
                "postal_code": profileData.pincode,
                "aadhar_front_url": "https://example.com/aadhar-front.jpg",
                "aadhar_back_url": "https://example.com/aadhar-back.jpg",
                "pan_card_url": "https://example.com/pan.jpg",
                "selfie_url": "https://example.com/selfie.jpg",
                "bank_name": bankDetails.selectedBank,
                "account_number": bankDetails.accountNumber,
                "ifsc_code": bankDetails.ifscCode,
                "account_holder_name": bankDetails.accountHolderName

            });
            alert('Documents submitted successfully');
            setKycStatus('pending'); // Reset status to pending after submission

        } catch (err) {
            console.error('Failed to submit documents', err);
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

            <div>

                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-gray-800">Agent Profile</h1>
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
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                />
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
                                    placeholder="Enter Aadhaar No."
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                />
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
                                    placeholder="Name"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm mb-3"
                                />
                                <input
                                    type="text"
                                    placeholder="PAN No."
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                />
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
    );
};

export default ProfileForm;