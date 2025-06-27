'use client'
import { Check } from 'lucide-react';
import {
  CustomAutocompleteInput,
  CustomCheckbox,
  CustomDatePicker,
  CustomTextInput,
  CustomRadioGroup,
  CustomDropdown
} from '../custom/CustomInputs';
import { useState } from 'react';

const steps = [
  'Bike registration information',
  'Your bike details',
  'Save your quote now',
];

const WithoutRegistration = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    city: '',
    bikeMake: '',
    bikeModel: '',
    variant: '',
    fuelType: '',
    purchaseYear: ''
  });

  const [firstStepData, setFirstStepData] = useState({
    haveRegistration: false
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="grid grid-cols-1 md:grid-cols-10 gap-6">
        <div className="md:col-span-3 flex justify-center pt-10">
          <QuoteStepper currentStep={currentStep} setCurrentStep={setCurrentStep} />
        </div>

        <div className="md:col-span-7">
          <div className="border-b border-gray-300 mb-5 pb-2">
            <h1 className="text-lg font-semibold text-center md:text-left">
              Create a quote for two-wheeler
            </h1>
          </div>

          {currentStep === 0 && (
            <QuoteFormStepOne
              formData={formData}
              setFormData={setFormData}
              onNext={() => setCurrentStep(currentStep + 1)}
              firstStepData={firstStepData}
              setFirstStepData={setFirstStepData}
            />
          )}

          {(currentStep === 1 || currentStep === 2) && (
            <QuoteFormStepTwo
              formData={formData}
              setFormData={setFormData}
              onNext={() => setCurrentStep(currentStep + 1)}
              currentStep={currentStep}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const QuoteFormStepOne = ({ formData, setFormData, onNext, firstStepData, setFirstStepData }) => {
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

  return (
    <div className="rounded-sm shadow-sm p-6 bg-white w-[70%]">
      <div className="flex items-center gap-2 mb-6">
        <img src="/categories/moto.png" alt="Bike" className="w-auto h-10 object-contain" />
        <h2 className="text-md font-semibold text-gray-800">Bike registration information</h2>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <CustomAutocompleteInput
          label="Registration Location"
          name="city"
          value={formData?.city || ''}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          options={locations}
        />

        <p className="text-sm text-orange-600 font-semibold underline cursor-pointer mt-1"
          onClick={() => setFirstStepData((prev) => ({ ...prev, haveRegistration: !prev.haveRegistration }))}
        >
          I have registration number
        </p>

        {firstStepData?.city && (
          <>
            <CustomDatePicker
              label="Registration Date"
              name="registrationDate"
              value={formData?.registrationDate || ''}
              onChange={(e) =>
                setFormData({ ...formData, registrationDate: e.target.value })
              }
              disabled={formData?.noRegistrationDate}
            />
            <CustomCheckbox
              label="I don't have registration date, it's a new vehicle"
              checked={formData?.noRegistrationDate || false}
              onChange={handleCheckboxChange}
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <button className="border border-blue-700 text-blue-700 px-6 py-2 text-sm rounded-md hover:bg-blue-50">Back</button>
        <button
          className={`px-6 py-2 text-sm rounded-md ${formData.city
            ? 'bg-[#2D3691] hover:bg-[#2D3691] text-white'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
          disabled={!formData.city}
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

const QuoteFormStepTwo = ({ formData, setFormData, onNext, currentStep }) => {
  const manufacturingYears = Array.from({ length: 20 }, (_, i) => `${new Date().getFullYear() - i}`);
  const variants = ['Drum', 'Disc', 'Drum Alloy', 'Disc ABS'];

  return (
    <div className="rounded-sm shadow-sm p-6 bg-white w-[70%]">
      <div className="flex items-center gap-2 mb-6">
        <img src="/categories/moto.png" alt="Bike" className="w-auto h-10 object-contain" />
        <h2 className="text-md font-semibold text-gray-800">Your bike details</h2>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <CustomTextInput
          label="Bike Make"
          name="bikeMake"
          value={formData?.bikeMake || ''}
          onChange={(e) => setFormData({ ...formData, bikeMake: e.target.value })}
          placeholder="Eg. Honda"
        />

        {formData?.bikeMake && (
          <CustomTextInput
            label="Bike Model"
            name="bikeModel"
            value={formData?.bikeModel || ''}
            onChange={(e) => setFormData({ ...formData, bikeModel: e.target.value })}
            placeholder="Eg. Shine"
          />
        )}

        {formData?.bikeModel && (
          <CustomDropdown
            label="Manufacturing Year"
            name="purchaseYear"
            options={manufacturingYears}
            value={formData?.purchaseYear || ''}
            onChange={(e) => setFormData({ ...formData, purchaseYear: e.target.value })}
            placeholder="Select year"
            required
          />
        )}

        {(formData?.purchaseYear || currentStep === 2) && (
          <CustomRadioGroup
            label="Fuel Type"
            name="fuelType"
            options={['Petrol', 'Electric']}
            value={formData?.fuelType || ''}
            onChange={(val) => setFormData({ ...formData, fuelType: val })}
            required
          />
        )}

        {(formData?.fuelType || currentStep === 2) && (
          <CustomDropdown
            label="Variant"
            name="variant"
            options={variants}
            value={formData?.variant || ''}
            onChange={(e) => setFormData({ ...formData, variant: e.target.value })}
            placeholder="Select variant"
            required
          />
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <button className="border border-blue-700 text-blue-700 px-6 py-2 text-sm rounded-md hover:bg-blue-50">Back</button>
        <button
          className={`px-6 py-2 text-sm rounded-md ${formData.bikeMake && formData.bikeModel && formData.fuelType && formData.purchaseYear
            ? 'bg-[#2D3691] hover:bg-[#2D3691] text-white'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
          disabled={!(formData.bikeMake && formData.bikeModel && formData.fuelType && formData.purchaseYear)}
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

const QuoteStepper = ({ currentStep = 0, setCurrentStep }) => {
  return (
    <div className="relative p-6 rounded-md w-72 bg-white">
      {steps.map((title, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isLastStep = index === steps.length - 1;

        return (
          <div key={index} className="relative">
            <div className="flex items-start mb-6">
              <div
                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer ${isCompleted || isActive ? "bg-green-500" : "bg-gray-300"}`}
                onClick={() => setCurrentStep(index)}
              >
                {isCompleted ? (
                  <Check size={14} className="text-white" />
                ) : (
                  <span className={`w-2 h-2 rounded-full ${isActive ? "bg-white" : "bg-gray-200"}`} />
                )}
              </div>
              <div
                className={`ml-4 cursor-pointer ${isCompleted || isActive ? "text-gray-800" : "text-gray-500"}`}
                onClick={() => setCurrentStep(index)}
              >
                <span className="text-base">{title}</span>
              </div>
            </div>
            {!isLastStep && (
              <div className={`absolute left-3 top-6 w-0.5 h-6 -translate-x-1/2 ${isCompleted ? "bg-green-500" : "bg-gray-300"}`}></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default WithoutRegistration;
