import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/site/legal-page";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service — ResumeIQ",
  description: "The terms for using ResumeIQ.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms apply when you use ResumeIQ. By creating an account or
        using the service, you agree to them. If you don&apos;t agree,
        please don&apos;t use ResumeIQ.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You must be at least 18 years old.</li>
        <li>
          Keep your password secure. You&apos;re responsible for what happens
          under your account.
        </li>
        <li>Give an email address you can access, and keep it current.</li>
      </ul>

      <h2>Your content</h2>
      <p>
        You keep ownership of the resumes and other content you add. You give us permission to store and process that content only
        as needed to run the service for you, as described in our{" "}
        <Link href="/privacy">Privacy Policy</Link>. Only add content you
        have the right to use.
      </p>

      <h2>Scores and suggestions</h2>
      <p>
        The ATS score and suggestions come from a fixed set of rules. They can
        be incomplete or wrong for your situation, and they don&apos;t guarantee any
        outcome with an employer or applicant tracking system. Review
        everything before you use it, and make sure your resume stays
        accurate. You&apos;re responsible for what you submit to employers.
      </p>

      <h2>Fair use</h2>
      <p>Don&apos;t:</p>
      <ul>
        <li>create accounts or use automation to get around limits;</li>
        <li>
          try to access other people&apos;s data or interfere with the
          service;
        </li>
        <li>add malware, or content that&apos;s unlawful or not yours;</li>
        <li>resell or redistribute the service.</li>
      </ul>
      <p>
        We may suspend or close accounts that break these terms.
      </p>

      <h2>Availability and changes</h2>
      <p>
        ResumeIQ is currently provided free of charge. We may change, limit,
        or discontinue features at any time, and may update these terms.
        We&apos;ll update the date at the top when we do. If you keep using
        ResumeIQ after a change, the new terms apply.
      </p>

      <h2>Ending your use</h2>
      <p>
        You can stop using ResumeIQ and delete your account at any time from{" "}
        <Link href="/dashboard/settings">Settings</Link>.
      </p>

      <h2>Disclaimers and liability</h2>
      <p>
        ResumeIQ is provided &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo;, without warranties of any kind, to the extent the
        law allows. To the extent the law allows, we&apos;re not liable for
        indirect or consequential losses, or for any loss of opportunity,
        employment, or data arising from your use of the service.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India. Disputes are subject to
        the jurisdiction of the courts of India.
      </p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalPage>
  );
}
