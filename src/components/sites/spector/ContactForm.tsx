"use client";

import { useState } from "react";

const BUDGETS = ["Under $15K", "$15K–$40K", "$40K–$80K", "$80K+"];

export function ContactForm() {
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [sent, setSent] = useState(false);

  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="contact-fields">
        <label className="contact-field">
          <span className="sp-t-12 sp-up">Name</span>
          <input type="text" name="name" required placeholder="Your name" />
        </label>
        <label className="contact-field">
          <span className="sp-t-12 sp-up">Email</span>
          <input type="email" name="email" required placeholder="you@studio.com" />
        </label>
      </div>

      <label className="contact-field">
        <span className="sp-t-12 sp-up">Company</span>
        <input type="text" name="company" placeholder="Studio or brand" />
      </label>

      <fieldset className="contact-budget">
        <legend className="sp-t-12 sp-up">Your budget range</legend>
        <div className="budget-pills">
          {BUDGETS.map((option) => (
            <button
              key={option}
              type="button"
              className="budget-pill"
              data-active={budget === option}
              aria-pressed={budget === option}
              onClick={() => setBudget(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="contact-field">
        <span className="sp-t-12 sp-up">Project</span>
        <textarea name="message" rows={4} required placeholder="Tell us what you are building" />
      </label>

      <div className="contact-submit">
        <button type="submit" className="sp-btn">
          <span>{sent ? "Message sent" : "Submit"}</span>
          <span className="sp-btn-dot" aria-hidden="true" />
        </button>
        <p className="contact-legal sp-t-12">
          By submitting, you agree to our <a href="/terms-of-service">Terms of Service.</a>
        </p>
      </div>
    </form>
  );
}
