import type { Metadata } from "next";
import { LegalPage } from "@/components/sites/spector/LegalPage";

export const metadata: Metadata = { title: "Disclaimer — Spector" };

export default function DisclaimerPage() {
  return <LegalPage slug="disclaimer" />;
}
