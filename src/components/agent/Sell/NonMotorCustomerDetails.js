'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faUpload, faTimes } from '@fortawesome/free-solid-svg-icons';
import Header from '../../layouts/Header';

const NonMotorCustomerDetails = () => {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [gstCertificate, setGstCertificate] = useState(null);
  const [panCard, setPanCard] = useState(null);
  const [selectedInsurer, setSelectedInsurer] = useState('');
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const otpInputRefs = useRef([]);

  useEffect(() => {
    if (showOtpPopup && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [showOtpPopup, countdown]);

  const handleBack = () => {
    router.back();
  };

  const handleSubmit = () => {
    setShowOtpPopup(true);
    setCountdown(30);
  };

  const handleCloseOtpPopup = () => {
    setShowOtpPopup(false);
    setOtp(['', '', '', '', '', '']);
    setAgreedToTerms(false);
  };

  const handleOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        otpInputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpSubmit = () => {
    console.log('OTP submitted:', otp.join(''));
    // Handle OTP verification
  };

  const handleResendCode = () => {
    setCountdown(30);
    console.log('Resend code');
  };

  const handleGstUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setGstCertificate(file);
    }
  };

  const handlePanUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPanCard(file);
    }
  };

  return (
    <div className="flex h-screen bg-[#FAFAFA]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 p-8">
          <div className="max-w-3xl mx-auto">
            {/* Back Button and Title */}
            <div className="mb-6 flex items-center gap-3">
              <button
                onClick={handleBack}
                className="text-gray-600 hover:text-gray-900"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="text-[18px]" />
              </button>
              <h1 className="text-[24px] font-medium text-gray-900">
                Enter Customer Details
              </h1>
            </div>

            {/* Form Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              {/* Products Details */}
              <div className="mb-8">
                <h2 className="text-[16px] font-medium text-gray-900 mb-4">
                  Products Details
                </h2>
                <div className="mb-6">
                  <label className="block text-[14px] font-normal text-gray-900 mb-2">
                    Select Non Motor Products
                  </label>
                  <select
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Product</option>
                    <option value="fire">Fire Insurance</option>
                    <option value="marine">Marine Insurance</option>
                    <option value="health">Health Insurance</option>
                    <option value="travel">Travel Insurance</option>
                  </select>
                </div>
              </div>

              {/* Fill Insured Details */}
              <div className="mb-8">
                <h2 className="text-[16px] font-medium text-gray-900 mb-4">
                  Fill Insured Details
                </h2>

                {/* Business Name */}
                <div className="mb-6">
                  <label className="block text-[14px] font-normal text-gray-900 mb-2">
                    Business Name*
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Enter Business name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Pin code */}
                <div className="mb-6">
                  <label className="block text-[14px] font-normal text-gray-900 mb-2">
                    Pin code*
                  </label>
                  <input
                    type="text"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="Enter Business name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* First Name and Last Name */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      First Name*
                    </label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Enter name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      Last Name*
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="mb-6">
                  <label className="block text-[14px] font-normal text-gray-900 mb-2">
                    Mobile Number*
                  </label>
                  <input
                    type="text"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Enter number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Email Id */}
                <div className="mb-6">
                  <label className="block text-[14px] font-normal text-gray-900 mb-2">
                    Email Id*
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Upload GST Certificate */}
                <div className="mb-6">
                  <label className="block text-[14px] font-normal text-gray-900 mb-2">
                    Upload GST Certificate*
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="px-4 py-2.5 bg-gray-500 text-white rounded text-[14px] cursor-pointer hover:bg-gray-600 transition flex items-center gap-2">
                      <FontAwesomeIcon icon={faUpload} className="text-[14px]" />
                      Choose file
                      <input
                        type="file"
                        onChange={handleGstUpload}
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                    </label>
                    <span className="text-[13px] text-gray-600">
                      {gstCertificate
                        ? gstCertificate.name
                        : 'Certificate copy (PDF/Jpg/png 200kb Max)'}
                    </span>
                  </div>
                </div>

                {/* Upload Pan Card */}
                <div className="mb-6">
                  <label className="block text-[14px] font-normal text-gray-900 mb-2">
                    Upload Pan Card*
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="px-4 py-2.5 bg-gray-500 text-white rounded text-[14px] cursor-pointer hover:bg-gray-600 transition flex items-center gap-2">
                      <FontAwesomeIcon icon={faUpload} className="text-[14px]" />
                      Choose file
                      <input
                        type="file"
                        onChange={handlePanUpload}
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                    </label>
                    <span className="text-[13px] text-gray-600">
                      {panCard ? panCard.name : 'Pan card(PDF/Jpg/png 200kb Max)'}
                    </span>
                  </div>
                </div>

                {/* Select Insurer */}
                <div className="mb-6">
                  <label className="block text-[14px] font-normal text-gray-900 mb-2">
                    Select Insurer*
                  </label>
                  <select
                    value={selectedInsurer}
                    onChange={(e) => setSelectedInsurer(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select</option>
                    <option value="acko">Acko General Insurance</option>
                    <option value="bajaj">Bajaj Allianz</option>
                    <option value="bharti">Bharti AXA</option>
                    <option value="hdfc">HDFC ERGO</option>
                    <option value="icici">ICICI Lombard</option>
                  </select>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleBack}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-[15px] font-medium text-gray-700 hover:bg-gray-50 transition"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-6 py-3 bg-[#2D3691] text-white rounded-lg text-[15px] font-medium hover:bg-[#3B4CB8] transition"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* OTP Popup Modal */}
      {showOtpPopup && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 relative">
            {/* Close Button */}
            <button
              onClick={handleCloseOtpPopup}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <FontAwesomeIcon icon={faTimes} className="text-[20px]" />
            </button>

            {/* Title */}
            <h2 className="text-[20px] font-semibold text-gray-900 mb-2">
              Enter OTP
            </h2>

            {/* Description */}
            <p className="text-[14px] text-gray-600 mb-6">
              We sent the code your register mobile no XXXXXX8212
            </p>

            {/* OTP Label */}
            <label className="block text-[14px] font-medium text-gray-900 mb-3">
              Enter OTP
            </label>

            {/* OTP Input Boxes */}
            <div className="flex gap-3 mb-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (otpInputRefs.current[index] = el)}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="w-12 h-12 text-center text-[18px] text-black font-medium border-b-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                />
              ))}
            </div>

            {/* Resend Code */}
            <div className="mb-6">
              <button
                onClick={handleResendCode}
                disabled={countdown > 0}
                className={`text-[14px] ${
                  countdown > 0 ? 'text-[#FF6B35]' : 'text-blue-600 hover:underline'
                }`}
              >
                {countdown > 0 ? `Resend Code in 00:${countdown.toString().padStart(2, '0')}` : 'Resend Code'}
              </button>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-2 mb-6">
              <input
                type="checkbox"
                id="agreeTerms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-4 h-4 mt-0.5 border-gray-300 rounded text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="agreeTerms" className="text-[13px] text-gray-700">
                By clicking on "Submit" you confirm to have read and agree to the T&C and will be redirect to the Insurer's platform.
              </label>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleOtpSubmit}
              disabled={!agreedToTerms || otp.some(digit => !digit)}
              className={`w-full px-6 py-3 rounded-lg text-[15px] font-medium transition ${
                agreedToTerms && otp.every(digit => digit)
                  ? 'bg-[#2D3691] text-white hover:bg-[#3B4CB8]'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NonMotorCustomerDetails;
