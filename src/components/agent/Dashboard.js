import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/button';
import { BarChart2, ArrowUpRight } from 'lucide-react';
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';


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

const Dashboard = () => {

        const { data: profile, isLoading, error } = useGetProfileAgentQuery();

        console.log("data check",profile)

    return (
        <div className="p-4 space-y-3 min-h-screen mt-10">

            <div className='flex justify-between'>
                <div>
                    <h2 className="text-lg font-semibold mb-2">Current Month Overview</h2>

                </div>
                <div className="flex items-center justify-end">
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
                <h2 className="text-lg font-semibold mb-2">Business Overview</h2>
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
                    <div className="flex justify-between items-center mb-2">
                        <div>
                            <p className="text-2xl font-bold">1288</p>
                            <p className="text-sm text-gray-500">No. of Policies</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">50 k</p>
                            <p className="text-sm text-gray-500">Total Premium</p>
                        </div>
                        <div className="text-green-500 text-sm">↑ 2.1% vs last month</div>
                        <select className="border px-2 py-1 text-sm rounded">
                            <option>Month</option>
                            <option>Quarter</option>
                        </select>
                    </div>
                    <div className="h-48 bg-gray-100 flex items-center justify-center text-gray-400">
                        <BarChart2 className="w-12 h-12" />
                        <span className="ml-2">[Graph Placeholder]</span>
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
        </div>
    );
};

export default Dashboard;
