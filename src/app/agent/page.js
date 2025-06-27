'use client';
import MainLayout from "../../components/layouts/MainLayouts";
import Dashboard from "../../components/agent/Dashboard";


const AgentDashboard = () => {

    return (
        <MainLayout sellFunc={()=>{}}>
            <Dashboard />
        </MainLayout>
    );
};

export default AgentDashboard;
