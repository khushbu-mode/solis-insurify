'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

export default function LifeTrainingCourse() {
    const router = useRouter();
    const playerRef = useRef(null);
    const [videoProgress, setVideoProgress] = useState(0);
    const [isVideoCompleted, setIsVideoCompleted] = useState(false);
    const [player, setPlayer] = useState(null);

    // YouTube video ID
    const youtubeVideoId = "E1lLhmDwPT4";

    // Load YouTube iframe API
    useEffect(() => {
        // Load YouTube iframe API script
        if (!window.YT) {
            const tag = document.createElement('script');
            tag.src = 'https://www.youtube.com/iframe_api';
            const firstScriptTag = document.getElementsByTagName('script')[0];
            firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        }

        // Initialize player when API is ready
        window.onYouTubeIframeAPIReady = () => {
            const ytPlayer = new window.YT.Player('youtube-player', {
                videoId: youtubeVideoId,
                playerVars: {
                    autoplay: 0,
                    controls: 1,
                    rel: 0,
                    modestbranding: 1,
                },
                events: {
                    onReady: onPlayerReady,
                    onStateChange: onPlayerStateChange,
                },
            });
            setPlayer(ytPlayer);
        };

        // If API is already loaded
        if (window.YT && window.YT.Player) {
            const ytPlayer = new window.YT.Player('youtube-player', {
                videoId: youtubeVideoId,
                playerVars: {
                    autoplay: 0,
                    controls: 1,
                    rel: 0,
                    modestbranding: 1,
                },
                events: {
                    onReady: onPlayerReady,
                    onStateChange: onPlayerStateChange,
                },
            });
            setPlayer(ytPlayer);
        }
    }, []);

    // Update progress every second while video is playing
    useEffect(() => {
        if (!player) return;

        const interval = setInterval(() => {
            if (player && player.getCurrentTime && player.getDuration) {
                const currentTime = player.getCurrentTime();
                const duration = player.getDuration();

                if (duration > 0) {
                    const progress = Math.round((currentTime / duration) * 100);
                    setVideoProgress(progress);

                    if (progress >= 100) {
                        setIsVideoCompleted(true);
                    }
                }
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [player]);

    const onPlayerReady = (event) => {
        console.log('Player is ready');
    };

    const onPlayerStateChange = (event) => {
        // YT.PlayerState.ENDED = 0
        if (event.data === 0) {
            setVideoProgress(100);
            setIsVideoCompleted(true);
        }
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gray-50 p-4 lg:p-8 mt-16">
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
                                <div
                                    id="youtube-player"
                                    className="absolute top-0 left-0 w-full h-full"
                                ></div>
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
        </>
    );
};
