'use client';

import React, { useState } from "react";
import { ArrowLeft, Search, Plus, Send, Paperclip } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import Header from "../../layouts/Header";
import { useRouter } from "next/navigation";

export default function PolicyBondPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("ongoing");
  const [searchQuery, setSearchQuery] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: "Hi john doe, how may we help you?",
      time: "12:03 PM"
    }
  ]);

  // Static responses for different keywords
  const staticResponses = {
    hello: "Hello! How can I assist you with your policy today?",
    hi: "Hi there! What can I help you with?",
    policy: "I can help you with policy-related queries. Please provide more details about your policy bond.",
    claim: "For claim-related assistance, please provide your policy number and I'll guide you through the process.",
    help: "I'm here to help! You can ask me about policies, claims, renewals, or any other insurance-related questions.",
    default: "Thank you for your message. Our support team will assist you shortly. Is there anything specific you'd like to know about your policy bond?"
  };

  const handleBack = () => {
    router.push("/help");
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      const userMessage = {
        id: chatMessages.length + 1,
        type: "user",
        text: message.trim(),
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };

      // Add user message
      setChatMessages(prev => [...prev, userMessage]);

      // Find matching response
      const lowerMessage = message.toLowerCase();
      let responseText = staticResponses.default;

      for (const [key, response] of Object.entries(staticResponses)) {
        if (lowerMessage.includes(key)) {
          responseText = response;
          break;
        }
      }

      // Add bot response after a short delay
      setTimeout(() => {
        const botMessage = {
          id: chatMessages.length + 2,
          type: "bot",
          text: responseText,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };
        setChatMessages(prev => [...prev, botMessage]);
      }, 500);

      setMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <Header />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 ml-0 lg:ml-64 p-6">
          <div className="max-w-7xl">
            {/* Page Title */}
            <h1 className="text-[24px] font-bold text-gray-900 mb-6">Help & Support</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                <div className="text-4xl font-bold text-[#2D3691] mb-2">01</div>
                <div className="text-sm text-gray-600">Total Tickets</div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                <div className="text-4xl font-bold text-[#F97316] mb-2">01</div>
                <div className="text-sm text-gray-600">Pending Tickets</div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                <div className="text-4xl font-bold text-[#10B981] mb-2">00</div>
                <div className="text-sm text-gray-600">Resolved Tickets</div>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Sidebar - Policy Bond */}
              <div className="lg:col-span-3">
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden w-[300px] h-[600px]">
                  {/* Back Button with Policy Bond Title */}
                  <div className="p-4 border-b border-gray-200">
                    <button
                      onClick={handleBack}
                      className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      <span className="font-semibold text-base">Policy Bond</span>
                    </button>
                  </div>

                  {/* Search Bar */}
                  <div className="p-4 border-b border-gray-200">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-black text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-gray-200">
                    <button
                      onClick={() => setActiveTab("ongoing")}
                      className={`flex-1 px-4 py-3 text-sm font-medium transition ${
                        activeTab === "ongoing"
                          ? "text-[#2D3691] border-b-2 border-[#2D3691]"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      Ongoing
                    </button>
                    <button
                      onClick={() => setActiveTab("past")}
                      className={`flex-1 px-4 py-3 text-sm font-medium transition ${
                        activeTab === "past"
                          ? "text-[#2D3691] border-b-2 border-[#2D3691]"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      Past
                    </button>
                  </div>

                  {/* Ticket List */}
                  <div className="p-4 min-h-[400px] relative">
                    {/* Add Ticket Button */}
                    {!isChatOpen && (
                      <button
                        onClick={() => setIsChatOpen(true)}
                        className="absolute bottom-4 right-4 w-12 h-12 bg-[#2D3691] text-white rounded-full flex items-center justify-center hover:bg-[#4338CA] transition shadow-lg"
                      >
                        <Plus className="w-6 h-6" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Content - No Conversion Found or Chat */}
              <div className="lg:col-span-9">
                {!isChatOpen ? (
                  /* No Conversion Found */
                  <div className="bg-white rounded-lg border border-gray-200 p-12 flex flex-col items-center justify-center min-h-[600px]">
                    {/* Illustration */}
                    <div className="mb-6">
                      <img src='/images/helpEmptyIcon.svg' alt="help-icon" className="w-48 h-48" />
                    </div>

                    <p className="text-lg text-gray-600 font-medium">No Conversion Found</p>
                  </div>
                ) : (
                  /* Chat Interface */
                  <div className="bg-white rounded-lg border border-gray-200 p-6 h-[600px] flex flex-col justify-between">
                    {/* Chat Messages */}
                    <div className="overflow-y-auto scroll-hidden space-y-4 max-h-[480px]">
                      {chatMessages.map((msg) => (
                        <div key={msg.id} className={`flex items-start gap-2 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                          {msg.type === 'bot' ? (
                            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                              </svg>
                            </div>
                          ) : (
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                              </svg>
                            </div>
                          )}
                          <div className="flex flex-col">
                            <div className={`rounded-lg p-3 max-w-md ${msg.type === 'bot' ? 'bg-gray-100' : 'bg-blue-500 text-white'}`}>
                              <p className={`text-sm ${msg.type === 'bot' ? 'text-gray-800' : 'text-white'}`}>{msg.text}</p>
                            </div>
                            <span className={`text-xs text-gray-500 mt-1 ${msg.type === 'user' ? 'text-right' : ''}`}>{msg.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Input Area */}
                    <div className="border-t border-gray-200 pt-4 mt-4">
                      <div className="relative flex items-center bg-[#F4F4F4] border border-gray-300 rounded-md">
                        <input
                          type="text"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                          placeholder=""
                          className="flex-1 px-4 py-5 bg-transparent text-black text-sm focus:outline-none"
                        />
                        <div className="flex items-center gap-2 pr-3">
                          <span className="text-xs text-gray-400">{message.length}/2000</span>
                          <button className="p-1 hover:bg-gray-200 rounded transition">
                            <Paperclip className="w-5 h-5 text-gray-600" />
                          </button>
                          <button
                            onClick={handleSendMessage}
                            className="px-3 py-2 bg-[#C5C5C5] hover:bg-gray-300 rounded transition flex items-center gap-1"
                          >
                            <Send className="w-4 h-4 text-gray-700" />
                            <span className="text-sm text-gray-700">Send</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
