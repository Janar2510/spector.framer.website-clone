import type { Metadata } from "next";
import { LegalPage } from "@/components/sites/spector/LegalPage";

export const metadata: Metadata = { title: "Terms of Service — Spector" };

export default function TermsPage() {
  return <LegalPage slug="terms-of-service" />;
}
