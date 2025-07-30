import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { BarChart2, ArrowUpRight } from 'lucide-react';
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import { PieChart, Pie, Cell, Legend } from 'recharts';



const StatCard = ({ label, value, highlight }) => (
    <Card className="flex-1 text-center">
        <CardContent className="p-4">
            <p className={`text-2xl font-semibold text-black`}>{value}</p>
            <p className={`text-sm mt-2  ${highlight ? 'text-red-600' : 'text-gray-900'}`}>{label}</p>
        </CardContent>
    </Card>
);

const ActivityCard = ({ name, type, info, tag }) => (
    <div className="border-b py-3">
        <div className="flex justify-between items-center">
            <div>
                <p className="font-semibold text-sm">{name}</p>
                <p className="text-xs text-gray-500">{type} • {info}</p>
                <p className="text-sm text-gray-800 mt-1">Proposal in Progress</p>
            </div>
            <div className="text-xs text-white bg-gray-800 px-2 py-1 rounded-full mr-2">{tag}</div>
            <ArrowUpRight className="text-orange-500" />
        </div>
    </div>
);

const performanceData = [
    { month: 'Jan', premium: 12000 },
    { month: 'Feb', premium: 7000 },
    { month: 'Mar', premium: 50000 },
    { month: 'Apr', premium: 20000 },
    { month: 'May', premium: 2000 },
    { month: 'Jun', premium: 1000 },
    { month: 'Jul', premium: 1500 },
    { month: 'Aug', premium: 1800 },
    { month: 'Sep', premium: 1600 },
    { month: 'Oct', premium: 1700 },
    { month: 'Nov', premium: 1900 },
    { month: 'Dec', premium: 1750 }
];

const donutData = [
  { name: 'Life Insurance', value: 50, color: '#3b82f6' },        // blue
  { name: 'Motor Insurance', value: 40, color: '#f97316' },       // orange
  { name: 'Health Insurance', value: 50, color: '#10b981' },      // green
  { name: 'Non-Motor Insurance', value: 30, color: '#facc15' },   // yellow
  { name: 'Personal Insurance', value: 35, color: '#059669' },    // teal
  { name: 'Group Insurance', value: 20, color: '#a78bfa' },       // purple
];



const Dashboard = () => {

    const { data: profile, isLoading, error } = useGetProfileAgentQuery();

    console.log("data check", profile)

    return (
        <div className="p-4 space-y-3 min-h-screen mt-10">

            <div className='flex justify-between'>
                <div>
                    <h2 className="text-lg font-semibold mb-2 text-gray-700">Current Month Overview</h2>

                </div>
                <div className="flex items-center justify-end text-gray-700">
                    <input type="date" className="px-2 py-1 bg-white rounded text-sm" />
                </div>
            </div>


            {/* Current Month Overview */}
            <div className=''>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    <StatCard label="Total NOP" value="10" />
                    <StatCard label="Total Issued NOP" value="7" />
                    <StatCard label="Total Pending NOP" value="2" />
                    <StatCard label="Cancelled" value="1" highlight />
                    <StatCard label="Issued Premium" value="2,00,000" highlight />

                </div>
            </div>

            {/* Business Overview */}
            <div>
                <h2 className="text-lg font-semibold mb-2 text-gray-700">Business Overview</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    <StatCard label="Total NOP - Till Date" value="102" />
                    <StatCard label="Total Issued NOP" value="99" />
                    <StatCard label="Total Premium" value="3,00,000" />
                    <StatCard label="Total Issued Premium" value="2,60,000" />
                    <StatCard label="Total Cancel Premium" value="40,000" highlight />
                </div>
            </div>

            {/* Performance and Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Performance */}
                <div className="lg:col-span-2 bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold text-gray-700">Overall Performance</h2>
                        <select className="border px-2 py-1 text-sm rounded text-gray-700">
                            <option>Month</option>
                            <option>Quarter</option>
                        </select>
                    </div>

                    <div className="flex justify-between items-end mb-2">
                        <div>
                            <p className="text-2xl font-bold text-gray-700">1288</p>
                            <p className="text-sm text-gray-500">No. of Policies</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-700">50 k</p>
                            <p className="text-sm text-gray-500">Total Premium</p>
                        </div>
                        <div className="text-green-500 text-sm">↑ 2.1% vs last month</div>
                    </div>

                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="premium" fill="#0F172A" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>


                {/* Activity */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex gap-6 border-b pb-2 mb-2">
                        <div className="text-orange-500 border-b-2 border-orange-500 pb-1">Recent</div>
                        <div className="text-gray-400">Leads</div>
                        <div className="text-gray-400">Claims</div>
                    </div>
                    <ActivityCard name="Rajat Singh" type="Car Insurance" info="Premium Due in 26 days" tag="Motor" />
                    <ActivityCard name="Rahul" type="Health" info="Age 45" tag="Health" />
                    <ActivityCard name="Vishal" type="Life" info="Age 32" tag="Life" />
                </div>
            </div>
             <div className="bg-white rounded-xl p-6 shadow-sm mt-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Premium by Product Type</h2>
      <div className="flex flex-col md:flex-row items-center justify-between">
        {/* Donut Chart */}
        <div className="w-full md:w-1/2 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {donutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-2 mt-6 md:mt-0 md:pl-6 text-sm">
          {donutData.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-gray-700">{item.name}</span>
              <span className="ml-auto text-gray-700 font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
        </div>
    );
};

export default Dashboard;
