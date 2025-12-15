"use client";

import LeadDetailsView from "../../../components/agent/Leads/LeadDetailsView";
import Header from "../../../components/layouts/Header";
import { useRouter, useSearchParams } from "next/navigation";

export default function LeadDetailsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get lead data from URL params or state
  const leadData = {
    id: searchParams.get("id") || 1,
    name: searchParams.get("name") || "Rahul Kumar",
    vehicleNumber: searchParams.get("vehicleNumber") || "HR26FD0285",
    vehicleInfo: searchParams.get("vehicleInfo") || "Honda Activa",
    type: searchParams.get("type") || "Bike Insurance",
    icon: searchParams.get("icon") || "/icons/moto.svg",
    amount: searchParams.get("amount") || "Rs. 450",
  };

  const handleClose = () => {
    router.push("/leads");
  };

  return (
    <>
      <Header />
      <LeadDetailsView lead={leadData} onClose={handleClose} />
    </>
  );
}
