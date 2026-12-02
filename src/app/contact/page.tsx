import type { Metadata } from "next";

import { SiteFrame } from "@/components/sites/spector/SiteFrame";
import { PageIntro } from "@/components/sites/spector/PageIntro";
import { ContactForm } from "@/components/sites/spector/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Spector",
  description: "Every project begins with a free discovery call. No commitment, no pressure.",
};

export default function ContactPage() {
  return (
    <SiteFrame>
      <div className="sp-page contact-page">
        <PageIntro
          kicker="New business"
          title={["LET'S CONNECT"]}
          sub="We don't pitch. We have a conversation. Every project begins with a free discovery call — no commitment, no pressure."
        />

        <div className="sp-wrap sp-pad contact-grid">
          <ContactForm />

          <aside className="contact-card sp-reveal" data-reveal>
            <div className="contact-card-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sites/spector/images/founder.jpg" alt="Vera Milo" />
            </div>
            <div className="contact-card-body">
              <span className="sp-display contact-card-name">Vera Milo</span>
              <span className="sp-t-12 sp-up contact-card-role">Client Services Manager</span>
              <a href="mailto:studio@spector.design" className="contact-card-mail">
                studio@spector.design
              </a>
              <p className="sp-t-12 contact-card-address">
                35 Mercer Street
                <br />
                New York, NY 10013
              </p>
            </div>
          </aside>
        </div>
      </div>
    </SiteFrame>
  );
}
