import type { Metadata } from "next";
import { LegalPage } from "@/components/sites/spector/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy — Spector" };

export default function PrivacyPolicyPage() {
  return <LegalPage slug="privacy-policy" />;
}
