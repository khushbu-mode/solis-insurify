"use client";

import MainLayout from "../../components/layouts/MainLayouts";
import LeadsPage from '../../components/agent/LeadsPage';

export default function LeadsPageRoute() {
  return (
    <MainLayout sellFunc={() => {}}>
      <LeadsPage />
    </MainLayout>
  );
}
