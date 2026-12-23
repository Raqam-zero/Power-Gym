import React from "react";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { SERVICE_PAGES } from "@/data/strongx";

export default function GymPage() {
  return <ServiceDetailPage content={SERVICE_PAGES.gym} />;
}
