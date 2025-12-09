'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function LifeTrainingCourse() {
    const router = useRouter();
    const videoRef = useRef(null);
    const [videoProgress, setVideoProgress] = useState(0);
    const [isVideoCompleted, setIsVideoCompleted] = useState(false);

    // Insurance training video URL
    // Note: YouTube videos cannot be embedded directly in <video> tag
    // YouTube videos available:
    // - https://youtu.be/fDv2WfdbkFI (Life Insurance video)
    // - https://youtu.be/3uI1rmZ1iTk (Insurance training video)
    // Using sample video for now - replace with actual MP4 URL when available
    const videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

    // Track video progress
    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const progress =
                (videoRef.current.currentTime / videoRef.current.duration) * 100;
            const rounded = Math.round(progress);

            setVideoProgress(rounded);

            if (rounded >= 100) {
                setIsVideoCompleted(true);
            }
        }
    };

    const handleSeeking = () => {
        if (videoRef.current) {
            const progress =
                (videoRef.current.currentTime / videoRef.current.duration) * 100;
            const rounded = Math.round(progress);

            setVideoProgress(rounded);

            if (rounded >= 100) {
                setIsVideoCompleted(true);
            }
        }
    };

    const handleVideoEnded = () => {
        setVideoProgress(100);
        setIsVideoCompleted(true);
    };

    const handleStartAssessment = () => {
        if (isVideoCompleted) {
            console.log("Starting assessment...");
            // router.push('/agent/training/life/assessment');
        }
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 lg:p-8 mt-12">
            <div className="max-w-4xl mx-auto">

                {/* Back Button */}
                <div className="mb-6 flex items-center gap-4">
                    <button
                        onClick={handleBack}
                        className="flex items-center text-gray-600 hover:text-gray-800"
                    >
                        <svg
                            className="w-6 h-6"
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
                        Start Course
                    </button>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">

                    {/* HEADER WITH PROGRESS INSIDE BADGE */}
                    <div className="bg-orange-50 px-6 py-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-gray-800">
                                Exam title
                            </h2>

                            <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center gap-3">
                                    <span className="text-gray-700 font-medium">Topics</span>

                                    {/* Badge Acts as Progress Bar */}
                                    <span
                                        className="px-4 py-1 text-sm font-medium rounded relative overflow-hidden"
                                        style={{
                                            background: `linear-gradient(to right, #f97316 ${videoProgress}%, #e5e7eb ${videoProgress}%)`,
                                            color: videoProgress > 50 ? "white" : "black",
                                            transition: "all 0.3s ease"
                                        }}
                                    >
                                        {videoProgress}% Completed
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Video Section */}
                    <div className="p-0">
                        <div
                            className="relative w-full bg-black"
                            style={{ paddingBottom: "56.25%" }}
                        >
                            <video
                                ref={videoRef}
                                className="absolute top-0 left-0 w-full h-full"
                                controls
                                onTimeUpdate={handleTimeUpdate}
                                onEnded={handleVideoEnded}
                                onSeeking={handleSeeking}
                                onSeeked={handleSeeking}
                                controlsList="nodownload"
                            >
                                <source src={videoUrl} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>

                    {/* Start Assessment Button */}
                    <div className="px-6 pb-6 text-center mt-10">
                        <button
                          onClick={() => {
                                        if (isVideoCompleted) router.push("/agent/training/life/start-assessment");
                            }}   
                             disabled={!isVideoCompleted}
                            className={`px-8 py-3 text-lg font-medium rounded-lg transition-all ${isVideoCompleted
                                    ? "bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer shadow-md"
                                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                }`}
                        >
                            Start Assessment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

