'use client';

import React, { useState } from 'react';
import Header from '../../layouts/Header';

export default function StartAssessment() {
  // ----- STATIC QUESTIONS -----
  const questions = [
    {
      id: 1,
      question: "Life insurance primarily protects against:",
      options: [
        "Property loss",
        "Human life risk",
        "Marine risk",
        "Fire risk"
      ]
    },
    {
      id: 2,
      question: "Which policy provides coverage for a fixed term?",
      options: [
        "Whole life insurance",
        "Endowment plan",
        "Term insurance",
        "Pension plan"
      ]
    },
    {
      id: 3,
      question: "Premium depends on:",
      options: [
        "Age",
        "Sum assured",
        "Policy term",
        "All of the above"
      ]
    },
    {
      id: 4,
      question: "Which is NOT a type of life insurance?",
      options: [
        "Term plan",
        "ULIP",
        "Crop insurance",
        "Endowment plan"
      ]
    },
    {
      id: 5,
      question: "Life insurance is useful for:",
      options: [
        "Financial protection",
        "Long-term savings",
        "Tax benefits",
        "All of the above"
      ]
    },
    // ----- ADD 10 MORE STATIC QUESTIONS -----
    ...Array.from({ length: 10 }, (_, i) => ({
      id: i + 6,
      question: `Demo question number ${i + 6}?`,
      options: ["Option A", "Option B", "Option C", "Option D"]
    }))
  ];

  const totalQuestions = questions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState("");
  const [showResultModal, setShowResultModal] = useState(false);
  const [examPassed, setExamPassed] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);
  const [examCompleted, setExamCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];

  // ----- HANDLE OPTION SELECT -----
  const handleSelect = (option) => {
    setSelectedOption(option);
    setAnswers({ ...answers, [currentQuestion.id]: option });
  };

  // ----- NEXT -----
  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(answers[questions[currentIndex + 1].id] || "");
    }
  };

  // ----- PREVIOUS -----
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedOption(answers[questions[currentIndex - 1].id] || "");
    }
  };

  // ----- SUBMIT TEST -----
  const handleSubmit = () => {
    console.log("Submitted Answers:", answers);

    // For now, always show success modal (API will handle pass/fail logic later)
    // To test failure modal, change 'true' to 'false' below
    const passed = true; // Change to false to test failure modal

    // Calculate correct answers (this will be replaced with actual API logic)
    const answeredCount = Object.keys(answers).length;
    setCorrectAnswers(answeredCount);

    // Mark exam as completed
    setExamCompleted(true);

    // Show modal
    setExamPassed(passed);
    setShowResultModal(true);

    // API Integration (uncomment when ready):
    // const response = await submitExamAPI(answers);
    // setExamPassed(response.passed);
    // setCorrectAnswers(response.correctCount);
    // setShowResultModal(true);
  };

  // ----- CLOSE MODAL -----
  const handleCloseModal = () => {
    setShowResultModal(false);
  };

  // ----- RETRY EXAM -----
  const handleRetryExam = () => {
    setShowResultModal(false);
    setCurrentIndex(0);
    setAnswers({});
    setSelectedOption("");
  };

  // ----- VIEW CERTIFICATE -----
  const handleViewCertificate = () => {
    setShowCertificate(true);
    setShowResultModal(false);
  };

  // ----- START SELLING -----
  const handleStartSelling = () => {
    console.log("Starting selling");
    // Navigate to selling page
    // router.push('/agent/dashboard');
  };

  // ----- CLOSE CERTIFICATE -----
  const handleCloseCertificate = () => {
    setShowCertificate(false);
  };

  // ----- DOWNLOAD CERTIFICATE -----
  const handleDownloadCertificate = () => {
    // For now, just show the certificate modal
    // In the future, this will trigger actual PDF download
    setShowCertificate(true);
    console.log("Downloading certificate...");
  };

  return (
    <>
      <Header />
      <div className="max-w-4xl mx-auto p-6 mt-20">

      {/* PROGRESS BAR */}
      <div className="mb-4">
        <p className="text-sm font-medium text-[#1A1A1A]">
          Question {currentIndex + 1} / {totalQuestions}
        </p>
        <div className="w-full bg-gray-200 h-2 rounded mt-1">
          <div
            className="bg-orange-500 h-2 rounded"
            style={{
              width: `${((currentIndex + 1) / totalQuestions) * 100}%`,
              transition: "0.3s"
            }}
          ></div>
        </div>

        <p className="text-right text-xs mt-1 text-[#1A1A1A]">
          {Math.round(((currentIndex + 1) / totalQuestions) * 100)}% Complete
        </p>
      </div>

      {/* QUESTION CARD */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-[#1A1A1A]">
          <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm text-[#1A1A1A]">
            {currentQuestion.id}
          </span>
          {currentQuestion.question}
        </h2>

        {currentQuestion.options.map((option, i) => (
          <div
            key={i}
            onClick={() => handleSelect(option)}
            className={`flex items-center gap-3 border p-4 rounded-lg mb-3 cursor-pointer transition-all ${
              selectedOption === option
                ? 'border-orange-500 bg-orange-50'
                : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          >
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
              selectedOption === option
                ? 'border-orange-500'
                : 'border-gray-400'
            }`}>
              {selectedOption === option && (
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              )}
            </div>
            <span className="text-gray-800">{option}</span>
          </div>
        ))}

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-6">

          {/* PREVIOUS */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 transition-all ${
              currentIndex === 0
                ? "bg-white text-gray-300 border-gray-200 cursor-not-allowed"
                : "bg-white text-[#2D3691] border-[#2D3691] hover:bg-indigo-50"
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Previous
          </button>

          {/* PAGINATION */}
          <div className="flex items-center gap-1">
            {/* Left Arrow for Pagination */}
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`w-9 h-9 flex items-center justify-center rounded border transition-all ${
                currentIndex === 0
                  ? "bg-gray-100 text-gray-300 border-gray-200 cursor-not-allowed"
                  : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Page Numbers */}
            {questions.map((q, idx) => {
              // Show first 3, last 3, current and neighbors, with ellipsis
              const showPage =
                idx < 3 ||
                idx >= totalQuestions - 3 ||
                Math.abs(idx - currentIndex) <= 1;

              const showEllipsisBefore = idx === 3 && currentIndex > 4;
              const showEllipsisAfter = idx === totalQuestions - 4 && currentIndex < totalQuestions - 5;

              if (showEllipsisBefore) {
                return (
                  <span key={`ellipsis-before-${idx}`} className="px-2 text-gray-400">...</span>
                );
              }

              if (showEllipsisAfter) {
                return (
                  <span key={`ellipsis-after-${idx}`} className="px-2 text-gray-400">...</span>
                );
              }

              if (!showPage) return null;

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setSelectedOption(answers[q.id] || "");
                  }}
                  className={`w-9 h-9 rounded border text-sm font-medium transition-all ${
                    idx === currentIndex
                      ? "bg-orange-500 text-white border-orange-500"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}

            {/* Right Arrow for Pagination */}
            <button
              onClick={handleNext}
              disabled={currentIndex === totalQuestions - 1}
              className={`w-9 h-9 flex items-center justify-center rounded border transition-all ${
                currentIndex === totalQuestions - 1
                  ? "bg-gray-100 text-gray-300 border-gray-200 cursor-not-allowed"
                  : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* NEXT / SUBMIT */}
          {currentIndex === totalQuestions - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={!selectedOption}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
                selectedOption
                  ? "bg-[#2D3691] text-white hover:bg-[#2D3691]"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Submit Test
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!selectedOption}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
                selectedOption
                  ? "bg-[#2D3691] text-white hover:bg-indigo-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Next
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* VIEW AND DOWNLOAD CERTIFICATE BUTTON - Shows after exam completion */}
      {examCompleted && examPassed && !showResultModal && (
        <div className="fixed bottom-8 right-8 z-40">
          <button
            onClick={handleDownloadCertificate}
            className="flex items-center gap-2 px-6 py-3 bg-[#2D3691] text-white rounded-lg shadow-lg hover:bg-indigo-700 transition-all font-medium"
          >
            View and Download Certificate
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        </div>
      )}

      {/* RESULT MODAL */}
      {showResultModal && (
        <div className="fixed inset-1 backdrop-blur-sm bg-white/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {examPassed ? (
              /* SUCCESS MODAL */
              <div className="text-center">
                <h3 className="text-xl font-bold text-green-600 mb-4">Congratulations!</h3>
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Exam Passed Successfully!</h4>
                <p className="text-gray-600 mb-6">
                  You have successfully passed the certification exam and are now eligible to sell insurance policies.
                </p>

                <div className="flex gap-3 justify-center">
                  <button
                    onClick={handleViewCertificate}
                    className="px-5 py-2.5 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all font-medium"
                  >
                    View Certificate
                  </button>
                  <button
                    onClick={handleStartSelling}
                    className="px-5 py-2.5 bg-[#2D3691] text-white rounded-lg hover:bg-[#2D3691] transition-all font-medium"
                  >
                    Start Selling
                  </button>
                </div>
              </div>
            ) : (
              /* FAILURE MODAL */
              <div className="text-center">
                <h3 className="text-xl font-bold text-red-600 mb-4">Test Failed</h3>
                <p className="text-gray-600 mb-6">
                  You need to pass {8} questions to complete the exam.
                </p>

                <div className="flex gap-3 justify-center">
                  <button
                    onClick={handleCloseModal}
                    className="px-5 py-2.5 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all font-medium"
                  >
                    Exit
                  </button>
                  <button
                    onClick={handleRetryExam}
                    className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium"
                  >
                    Retry Exam
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CERTIFICATE MODAL */}
      {showCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-xl w-full relative my-4">
            {/* Header with Share and Download Icons */}
            <div className="absolute top-4 right-4 flex items-center gap-3 z-10">
              <button
                className="text-gray-600 hover:text-gray-800 transition-colors"
                title="Share"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <button
                className="text-gray-600 hover:text-gray-800 transition-colors"
                title="Download"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>

            {/* Certificate Content */}
            <div className="p-4 bg-gradient-to-br from-orange-50 to-white">
              {/* Decorative Corners */}
              <div className="border-4 border-orange-300 rounded-lg p-4 relative">
                {/* Corner Decorations */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-orange-500"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-orange-500"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-orange-500"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-orange-500"></div>

                {/* Logo */}
                <div className="flex justify-center mb-3">
                  <div className="text-center">
                    <h1 className="text-lg font-bold">
                      <span className="text-orange-500">✓ SOLIS</span>
                      <span className="text-indigo-600"> INSURify</span>
                    </h1>
                  </div>
                </div>

                {/* Certificate Title */}
                <h2 className="text-center text-lg font-bold text-gray-800 mb-1">
                  CERTIFICATE OF COMPLETION
                </h2>
                <p className="text-center text-xs text-gray-500 mb-4 uppercase tracking-wider">
                  This is to certify that
                </p>

                {/* User Name */}
                <h3 className="text-center text-2xl font-serif text-gray-900 mb-1">
                  John Doe
                </h3>
                <p className="text-center text-xs text-orange-600 mb-4">
                  Has Requested to enroll as a Point of Sales (POS)
                </p>

                {/* Description */}
                <p className="text-center text-xs text-gray-600 leading-relaxed mb-4 px-4">
                  This is to confirm that you have successfully completed the prescribed training and have also passed the examination specified for Point of Sales conducted by Solis Insurify IMF Pvt. Ltd. under the Guidelines on Point of Sales Person for Non-life Insurance. Your personal details are as under:
                </p>

                {/* PAN Number */}
                <p className="text-center text-xs text-gray-700 mb-4">
                  <span className="font-semibold">PAN:</span> BSWPS8382S
                </p>

                {/* Authorization Text */}
                <p className="text-center text-xs text-gray-600 leading-relaxed mb-4 px-6">
                  This letter authorizes you to act as Point of Sales Person for Solis Insurify IMF Pvt. Ltd. to market products categorized and identified under the Guidelines only. In case you wish to work for another company, you are required to obtain a fresh letter from the new insurer/ insurance intermediary in order to act as Point of Sales for that entity.
                </p>

                {/* Date and Signature Section */}
                <div className="flex justify-between items-end px-4 mb-3">
                  <div className="text-center">
                    <p className="text-xs text-gray-700 mb-1">02/12/2025</p>
                    <div className="border-t border-gray-400 pt-1">
                      <p className="text-[10px] text-gray-600 uppercase">Date</p>
                    </div>
                  </div>

                  {/* Seal/Badge */}
                  <div className="flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg">
                      <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center border-2 border-orange-300">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-xs text-gray-700 mb-1">RAHUL KOUL</p>
                    <div className="border-t border-gray-400 pt-1">
                      <p className="text-[10px] text-gray-600 uppercase">Principal Officer</p>
                    </div>
                  </div>
                </div>

                {/* Footer Address */}
                <div className="text-center text-[10px] text-gray-600 space-y-0.5">
                  <p>PLOT NO 127, SECTOR 44, GURUGRAM, HARYANA 122003</p>
                  <p className="font-semibold">Solis Insurify IMF Pvt. Ltd.</p>
                  <p>IRDAI LICENSE NO: IMF0948992025050842</p>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <div className="p-4 text-center border-t">
              <button
                onClick={handleCloseCertificate}
                className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
