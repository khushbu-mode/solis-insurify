'use client'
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
import BankForm from '../BankForm';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import InnerCompHeader from './InnerCompHeader';



const BankDetails = () => {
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
          <div className="min-h-screen bg-gray-100 flex justify-center mt-15">
            <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">

                <InnerCompHeader heading={"Bank Details"} />
                <BankForm setActiveTab={setActiveTab} bankDetails={bankDetails} setBankDetails={setBankDetails} />
              
            </div>
        </div>
    );
};

export default BankDetails;