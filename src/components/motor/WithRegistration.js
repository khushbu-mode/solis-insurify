'use client'
import { Bike, Check, check } from 'lucide-react';
import { CustomAutocompleteInput, CustomCheckbox, CustomDatePicker, CustomTextInput, CustomRadioGroup, CustomDropdown } from '../custom/CustomInputs';
import { useState } from 'react';

const steps = [
    'Bike registration information',
    'Your Car detail',
    'Save your quote now',
];

const WithRegistration = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({ location: '' });

    const [firstStepData, setFirstStepData] = useState({
        haveRegistration: false
    })


    const locations = [
        'DL01 - North Delhi',
        'DL02 - South Delhi',
        'MH01 - Mumbai',
        'KA01 - Bangalore',
        'TN01 - Chennai',
        'GJ01 - Ahmedabad',
        'RJ01 - Jaipur',
        'UP01 - Lucknow',
    ];


    const handleCheckboxChange = () => {
        setFormData({
            ...formData,
            noRegistrationDate: !formData.noRegistrationDate,
            registrationDate: !formData.noRegistrationDate ? '' : formData.registrationDate,
        });
    };

    const handleRegistartionNumber = () => {
        setFirstStepData((prev) => ({ ...prev, haveRegistration: !prev?.haveRegistration }))
    }



    return (
        <>
            <div className="min-h-screen bg-gray-50 p-6">
                <div className="w-full flex justify-center">
                    <div className="w-[60%]" >
                        <div className="border-b border-gray-300 mb-5 pb-2">
                            <h1 className="text-lg font-semibold text-center md:text-left">
                                Create a quotes for two wheeler
                            </h1>
                        </div>
                        <div className=''>
                            <CardTwo formData={formData} setFormData={setFormData} />

                            {/* <CardOne
                                formData={formData}
                                setFormData={setFormData}
                                currentStep={currentStep}
                                onNext={() => setCurrentStep(currentStep + 1)}
                                firstStepData={firstStepData}
                                setFirstStepData={setFirstStepData}
                            /> */}
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
};

const CardOne = ({ formData, setFormData, onNext }) => {
    return (
        <div className='w-full flex justify-center flex-col items-center'>
            <div className="rounded-sm shadow-sm p-6 bg-white w-[70%]">
                {/* Header */}
                <div className="flex items-center gap-2 mb-6">
                    <div>
                        <img
                            src="/categories/moto.png"
                            alt="Bike"
                            className="w-auto h-10 object-contain"
                        />
                    </div>
                    <h2 className="text-md font-semibold text-gray-800">
                        Bike registration information
                    </h2>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 gap-4">
                    <CustomTextInput
                        label="Have the vehicle number?"
                        name="vehicleNumber"
                        value={formData?.vehicleNumber || ''}
                        onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                        placeholder="Eg. DL5SAK9294"
                    />
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                    <button
                        className="border border-blue-700 text-blue-700 px-6 py-2 text-sm rounded-md hover:bg-blue-50"
                    >
                        Back
                    </button>
                    <button
                        className={`${formData.vehicleNumber
                            ? 'bg-orange-500 hover:bg-orange-600 text-white'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            } px-6 py-2 text-sm rounded-md`}
                        disabled={!formData.vehicleNumber}
                        onClick={onNext}
                    >
                        Next
                    </button>
                </div>

                {/* Divider Note */}
                <div className='border-t border-gray-300 p-2 mt-10'>
                    <p className="block mb-1 text-sm font-medium text-gray-700">
                        Quotes without vehicle number
                    </p>
                </div>
            </div>

            {/* Chat Support Box */}
            <div className="rounded-sm shadow-sm bg-white w-[70%] mt-5 cursor-pointer">
                <div className='p-4'>
                    <p className="block text-sm font-medium text-gray-700">
                        Get help on chat
                    </p>
                </div>
            </div>
        </div>
    );
};


const CardTwo = ({ formData, setFormData }) => {
    const variants = ["0%", "20%", "30%", "35%", "40%", "45%", "50%"];

    const isuranceCompany = [
        "Acko General insurance",
        "Bajaj Allianz",
        "Bharti AXA",
        "COCO DHFL",
        "Cholamandalam MS",
    ];

    const handleCheckboxChange = () => {
        setFormData({
            ...formData,
            policyExpired90Days: !formData.policyExpired90Days,
            policyExpireDate: !formData.policyExpired90Days ? '' : formData.policyExpireDate,
        });
    };

    return (
        <div className='flex justify-center'>
            <div className="rounded-md shadow-sm p-6 bg-white border border-gray-200 w-full max-w-[600px]">
                {/* Vehicle Summary */}
                <p className="text-sm text-gray-700 mb-1">
                    Give us the following to provide accurate quotes for
                </p>
                <p className="text-sm font-semibold text-gray-900 mb-2">
                    Hero Honda Pro Self Start Wheel (110 CC)
                </p>
                <p className="text-sm text-orange-600 underline font-medium mb-6 cursor-pointer">
                    Not the right vehicle?
                </p>

                <div className="grid grid-cols-1 gap-4">
                    {/* Policy Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            What type of policy do you want to buy?
                        </label>
                        <CustomRadioGroup
                            name="policyType"
                            options={['Comprehensive', 'Third Party']}
                            value={formData.policyType}
                            onChange={(val) => setFormData({ ...formData, policyType: val })}
                        />
                    </div>

                    {/* Policy Expire Date */}
                    <div>
                        <CustomDatePicker
                            label="Choose policy expire date"
                            name="policyExpireDate"
                            value={formData?.policyExpireDate || ''}
                            onChange={(e) =>
                                setFormData({ ...formData, policyExpireDate: e.target.value })
                            }
                            disabled={formData?.policyExpired90Days}
                        />
                    </div>

                    {/* Policy Expired Checkbox */}
                    <div>
                        <CustomCheckbox
                            label="Previous policy expired more than 90 days"
                            checked={formData?.policyExpired90Days || false}
                            onChange={handleCheckboxChange}
                        />
                    </div>

                    {/* Fuel Type */}
                    <div>
                        <CustomRadioGroup
                            label="Fuel Type"
                            name="fuelType"
                            options={['Petrol', 'Electric']}
                            value={formData?.fuelType || ''}
                            onChange={(fuel) => setFormData({ ...formData, fuelType: fuel })}
                            required
                        />
                    </div>

                    {/* Lead Name */}
                    <div>
                        <CustomTextInput
                            label="Lead Name"
                            name="leadName"
                            value={formData?.leadName || ''}
                            onChange={(e) => setFormData({ ...formData, leadName: e.target.value })}
                            placeholder="Auto fetch lead name"
                        />
                    </div>

                    {/* Previous Policy Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Previous policy type
                        </label>
                        <CustomRadioGroup
                            name="previousPolicyType"
                            options={['Comprehensive', 'Third Party']}
                            value={formData.previousPolicyType}
                            onChange={(val) => setFormData({ ...formData, previousPolicyType: val })}
                        />
                    </div>

                    {/* Claims in Previous Year */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Made any claims in previous year
                        </label>
                        <CustomRadioGroup
                            name="previousClaims"
                            options={['No', 'Yes']}
                            value={formData.previousClaims}
                            onChange={(val) => setFormData({ ...formData, previousClaims: val })}
                        />
                    </div>

                    {/* NCB Dropdown */}
                    <div>
                        <CustomDropdown
                            label="Previous policy NCB (No Claim Bonus)"
                            name="ncb"
                            options={variants}
                            value={formData?.ncb || ''}
                            onChange={(e) => setFormData({ ...formData, ncb: e.target.value })}
                            placeholder="Select NCB"
                            required
                        />
                    </div>

                    {/* Previous Insurer */}
                    <div>
                        <CustomDropdown
                            label="Previous policy insurer"
                            name="previousInsurer"
                            options={isuranceCompany}
                            value={formData?.previousInsurer || ''}
                            onChange={(e) => setFormData({ ...formData, previousInsurer: e.target.value })}
                            placeholder="Select insurer"
                            required
                        />
                    </div>

                    {/* Reference Name */}
                    <div>
                        <CustomTextInput
                            label="Reference Name"
                            name="referenceName"
                            value={formData?.referenceName || ''}
                            onChange={(e) => setFormData({ ...formData, referenceName: e.target.value })}
                            placeholder="Enter reference name"
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                    <button
                        className="border border-blue-700 text-blue-700 px-6 py-2 text-sm rounded-md hover:bg-blue-50"
                    >
                        Back
                    </button>
                    <button
                        disabled={!formData.policyType}
                        className={`px-6 py-2 text-sm rounded-md ${formData.policyType
                            ? 'bg-orange-500 hover:bg-orange-600 text-white'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WithRegistration;
