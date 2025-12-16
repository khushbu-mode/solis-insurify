"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../../components/layouts/Header";
import Sidebar from "../../../components/layouts/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faSync,
  faStar,
  faChartLine,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

const Business = () => {
  const router = useRouter();

  const businessItems = [
    {
      icon: faBriefcase,
      title: "Insurance Sales",
      description: "Life, Health, Motor, Non-Motor & Other Policy",
      link: "/business/insurance-sales",
    },
    {
      icon: faSync,
      title: "Renewal Business",
      description: "Manage your all renewals",
      link: "/business/renewal-business",
    },
    {
      icon: faStar,
      title: "Activity Points",
      description: "Track your monthly points",
      link: "/business/activity-points",
    },
    {
      icon: faChartLine,
      title: "Performance report",
      description: "Track your performance",
      link: "/business/performance-report",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Header />

      {/* Main Layout */}
      <div className="flex pt-16">
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 ml-0 lg:ml-64 p-6">
          <div className="max-w-4xl">
            {/* Page Title */}
            <h1 className="text-[28px] font-medium text-gray-900 mb-8">Business</h1>

            {/* Business Items */}
            <div className="space-y-4">
              {businessItems.map((item, index) => (
                <div
                  key={index}
                  onClick={() => item.link !== "#" && router.push(item.link)}
                  className="bg-white rounded-lg border border-gray-300 p-6 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={item.icon}
                        className="text-gray-700 text-xl"
                      />
                    </div>

                    {/* Text Content */}
                    <div>
                      <h3 className="text-[16px] font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-[14px] font-regular text-gray-600">{item.description}</p>
                    </div>
                  </div>

                  {/* Arrow Icon */}
                  <FontAwesomeIcon
                    icon={faChevronRight}
                    className="text-gray-400 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Business;
