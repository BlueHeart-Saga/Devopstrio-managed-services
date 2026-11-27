import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/seo/Schemas";
import { AccordionFaqSection, FaqItemWithTags } from "@/components/ui/AccordionFaqSection";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy & Data Privacy Standards | Devopstrio",
  description:
    "How and why Devopstrio uses cookies on this website: strictly necessary, analytics and preference cookies, and how to manage or disable them in your browser.",
  path: "/cookie-policy",
  section: "Legal",
  keywords: ["Devopstrio cookie policy", "cookies", "manage cookies", "analytics cookies", "cookie consent"],
});

const cookieFaqs: FaqItemWithTags[] = [
  {
    question: "Why does Devopstrio use cookies?",
    answer: "We use cookies to maintain secure sessions, remember user interface preferences, analyse traffic flow to optimise platform performance, and support contact forms.",
  },
  {
    question: "What is a cookie?",
    answer: "A cookie is a small text file containing an identifier that a web server sends to your browser. Your browser stores it on your computer or mobile device and sends it back to the server each time it requests a page.",
  },
  {
    question: "What is the difference between session and persistent cookies?",
    answer: "Session cookies are temporary and expire when you close your browser. Persistent cookies are stored by your browser and remain valid until their set expiry date, unless you delete them sooner.",
  },
  {
    question: "What are strictly necessary cookies?",
    answer: "Strictly necessary cookies are essential for the site to work properly. They enable secure page navigation, CSRF protection and responsive viewport sizing.",
  },
  {
    question: "Do you use analytics or performance cookies?",
    answer: "Yes. Performance and analytics cookies let us count visits and traffic sources so we can measure and improve site performance, such as identifying popular guides and measuring load speeds.",
  },
  {
    question: "What do functional and preference cookies do?",
    answer: "Functional and preference cookies provide enhanced functionality and personalisation, such as remembering your selected region or calculator inputs.",
  },
  {
    question: "Can I manage or disable cookies?",
    answer: "Yes. You can manage or block cookies through your browser settings (Chrome, Firefox, Safari and Edge all offer this) without affecting your access to core service information. Blocking all cookies may affect some interactive features.",
  },
  {
    question: "Who can I contact with questions about cookies?",
    answer: "Email the Devopstrio Privacy Team at info@devopstrioglobal.com or call our UK office on +44 1784 640216.",
  },
];

export default function CookiePolicyPage() {
  const sections = [
    {
      id: "cookies-intro",
      title: "Introduction",
      content: (
        <div className="space-y-4">
          <p>
            This Cookie Policy explains how Devopstrio (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) uses cookies and similar tracking technologies (such as web beacons, pixels, and local storage) when you visit our website (devopstrio.co.uk).
          </p>
          <p>
            We believe in complete transparency regarding data practices. This policy outlines what cookies are, how and why we employ them, the specific categories of cookies we implement, and the options you have to configure or restrict their deployment. Learn more in our{" "}
            <Link href="/privacy-policy" className="text-white hover:underline font-medium transition-colors">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      ),
    },
    {
      id: "what-are-cookies",
      title: "What Are Cookies?",
      content: (
        <div className="space-y-4">
          <p>
            A cookie is a small text file containing an identifier (a string of letters and numbers) that is sent by a web server to a web browser and is stored by the browser on your computer or mobile device. The identifier is then sent back to the server each time the browser requests a page from the server.
          </p>
          <p>Cookies can be either &ldquo;persistent&rdquo; cookies or &ldquo;session&rdquo; cookies:</p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li>
              <strong className="text-white">Persistent Cookies:</strong> Stored by your web browser and remain valid until their set expiry date, unless deleted by the user before that date.
            </li>
            <li>
              <strong className="text-white">Session Cookies:</strong> Temporary cookies that expire at the end of the user session, when the web browser is closed.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "categories-of-cookies",
      title: "Categories of Cookies We Use",
      content: (
        <div className="space-y-4">
          <p>We classify the cookies utilized on our site into the following operational groups:</p>
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-medium text-white mb-1">Strictly Necessary Cookies</h3>
              <p className="text-zinc-400">
                These cookies are essential for the site to function properly, enabling secure page navigation, CSRF protection, and responsive viewport sizing.
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-white mb-1">Performance &amp; Analytics Cookies</h3>
              <p className="text-zinc-400">
                These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site, identifying popular guides and calculating load speeds.
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-white mb-1">Functional &amp; Preference Cookies</h3>
              <p className="text-zinc-400">
                These enable the website to provide enhanced functionality and personalization, such as remembering selected region preferences or calculator inputs.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "cookies-list",
      title: "Cookies & Storage We Use",
      content: (
        <div className="space-y-4">
          <p>These are the items this website currently stores on your device:</p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr><th>Name</th><th>Type</th><th>Purpose</th><th>Duration</th></tr>
              </thead>
              <tbody>
                <tr><td className="font-mono text-xs text-white">cookie_consent</td><td>Cookie (necessary)</td><td>Records your cookie choice</td><td>180 days</td></tr>
                <tr><td className="font-mono text-xs text-white">devopstrio-cookie-consent</td><td>Local storage (necessary)</td><td>Remembers your cookie choice</td><td>180 days</td></tr>
                <tr><td className="font-mono text-xs text-white">devopstrio-cookie-consent-dismissed</td><td>Session storage (necessary)</td><td>Hides the banner after you close it</td><td>Browser session</td></tr>
                <tr><td className="font-mono text-xs text-white">msp_assistant_chat</td><td>Session storage (functional)</td><td>Keeps your chat with the AI Assistant while you browse</td><td>Browser session</td></tr>
                <tr><td className="font-mono text-xs text-white">msp_assistant_dismissed</td><td>Session storage (functional)</td><td>Remembers that you closed the assistant</td><td>Browser session</td></tr>
              </tbody>
            </table>
          </div>
          <p>If we add analytics or other non-essential cookies, they will be listed here and only set after you choose Accept.</p>
        </div>
      ),
    },
    {
      id: "your-choices",
      title: "Your Cookie Choices",
      content: (
        <div className="space-y-4">
          <p>When you first visit our website, a cookie banner asks for your choice:</p>
          <ul className="list-disc pl-6 space-y-2 marker:text-zinc-500">
            <li><strong className="text-white">Accept:</strong> allows strictly necessary and non-essential (analytics and preference) cookies.</li>
            <li><strong className="text-white">Reject:</strong> only strictly necessary cookies are used.</li>
            <li><strong className="text-white">Close (&times;):</strong> no choice is recorded and no non-essential cookies are set. We will ask again on your next visit.</li>
          </ul>
          <p>Your choice is stored for 180 days. To change it sooner, clear this website&apos;s cookies and site data in your browser and the banner will appear again.</p>
        </div>
      ),
    },
    {
      id: "managing-cookies",
      title: "Managing & Disabling Cookies",
      content: (
        <div className="space-y-4">
          <p>
            Most modern browsers allow you to refuse to accept cookies and to delete cookies already stored. The methods for doing so vary from browser to browser:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-zinc-300 marker:text-zinc-500">
            <li><strong className="text-white">Chrome:</strong> Settings &gt; Privacy and security &gt; Cookies and other site data</li>
            <li><strong className="text-white">Firefox:</strong> Options &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
            <li><strong className="text-white">Safari:</strong> Preferences &gt; Privacy &gt; Manage Website Data</li>
            <li><strong className="text-white">Edge:</strong> Settings &gt; Cookies and site permissions &gt; Manage and delete cookies</li>
          </ul>
          <p className="text-zinc-400">
            Please note that blocking all cookies may impact the usability of certain interactive features on our site.
          </p>
        </div>
      ),
    },
    {
      id: "changes",
      title: "Changes to This Policy",
      content: (
        <div className="space-y-4">
          <p>We will update this page whenever the cookies we use change. The &ldquo;last updated&rdquo; date at the top shows when it was last revised.</p>
        </div>
      ),
    },
    {
      id: "contact",
      title: "Questions Regarding Cookies",
      content: (
        <div className="space-y-4">
          <p>If you have any questions about our use of cookies or other tracking technologies, please email us:</p>
          <div className="space-y-2 pt-2">
            <p className="font-semibold text-white">Devopstrio Privacy Team</p>
            <p className="text-zinc-300">
              Email:{" "}
              <a href="mailto:info@devopstrioglobal.com" className="text-white hover:underline font-mono">
                info@devopstrioglobal.com
              </a>
            </p>
            <p className="text-zinc-300">UK Office Phone: +44 1784 640216</p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Legal", url: "/cookie-policy" },
          { name: "Cookie Policy", url: "/cookie-policy" },
        ]}
      />
      <LegalPageLayout
        title="Cookie Policy"
        subtitle="Which cookies this website uses, why we use them, and how to control them."
        lastUpdated="November 2026"
        summary={[
          "Strictly necessary cookies keep the website working and secure.",
          "Non-essential cookies are only set if you choose Accept.",
          "Your choice is remembered for 180 days and can be changed at any time.",
          "We do not use cookies to sell your data or show third-party advertising.",
        ]}
        sections={sections}
        faq={<AccordionFaqSection topic="cookies on our website" items={cookieFaqs} fill={false} className="!bg-transparent" />}
      />
    </>
  );
}
