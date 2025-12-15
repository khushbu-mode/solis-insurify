"use client";

import MainLayout from "../../components/layouts/MainLayouts";
import LeadsPage from '../../components/agent/Leads/LeadsPage';

export default function LeadsPageRoute() {
  return (
    <MainLayout sellFunc={() => {}}>
      <LeadsPage />
    </MainLayout>
  );
}
