'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '../../../../components/layouts/MainLayouts';

const GeneralTrainingCourse = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { id: 1, completed: true },
    { id: 2, completed: true },
    { id: 3, completed: true },
    { id: 4, completed: false },
  ];

  const handleStartExam = () => {
    // Navigate to exam page or start exam logic
    console.log('Starting exam...');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header with Back Button */}
          <div className="mb-6 flex items-center gap-4">
            <button
              onClick={handleBack}
              className="flex items-center text-gray-600 hover:text-gray-800"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Start Course
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        step.completed
                          ? 'bg-gray-400'
                          : 'bg-gray-200'
                      }`}
                    >
                      {step.completed ? (
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <span className="text-gray-400 font-medium">{step.id}</span>
                      )}
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 ${step.completed ? 'bg-gray-400' : 'bg-gray-200'}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-orange-50 rounded-lg p-8 mb-6">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Exam title</h2>
              <p className="text-gray-600 mb-8">
                Topics<br />
                <span className="inline-block mt-2 px-4 py-1 bg-orange-500 text-white text-sm font-medium rounded">
                  0% Completed
                </span>
              </p>
            </div>
          </div>

          {/* Start Exam Button */}
          <div className="text-center">
            <button
              onClick={handleStartExam}
              className="px-8 py-3 bg-indigo-600 text-white text-lg font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Start Exam
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default GeneralTrainingCourse;
