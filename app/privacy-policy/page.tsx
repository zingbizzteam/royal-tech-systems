import React from "react";

export const metadata = {
  title: "Privacy Policy | eRoyal Tech Systems",
  description: "Privacy Policy for eRoyal Tech Systems",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-gray-600 mb-10 leading-relaxed text-lg">
            This Privacy Policy explains how Eroyal Tech Systems Private Limited
            collects, uses, stores, and protects your information when you use
            our website and services.
          </p>

          <div className="space-y-10">
            {/* Information We Collect */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                Information We Collect
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>Name</li>
                <li>Email Address</li>
                <li>Mobile Number</li>
                <li>Postal Address</li>
                <li>Company Information</li>
                <li>Service Related Information</li>
                <li>Any information voluntarily provided by you</li>
              </ul>
            </section>

            {/* How We Use Your Information */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                How We Use Your Information
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>Provide and manage services</li>
                <li>Customer support and communication</li>
                <li>Improve our products and services</li>
                <li>Send service updates and notifications</li>
                <li>Internal training and quality assurance</li>
                <li>Legal and regulatory compliance</li>
              </ul>
            </section>

            {/* Information Sharing */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                Information Sharing
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We may share information with authorized service providers,
                affiliates, auditors, legal advisors, and government authorities
                when required by law.
              </p>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                Cookies
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Our website may use cookies to improve user experience and
                website functionality. You may disable cookies through your
                browser settings if desired.
              </p>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                Your Rights
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>Review your personal information</li>
                <li>Request correction of inaccurate information</li>
                <li>Withdraw consent where applicable</li>
                <li>
                  Request deletion of information subject to legal requirements
                </li>
              </ul>
            </section>

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                Data Retention
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We retain information only for as long as necessary to provide
                services, comply with legal obligations, and resolve disputes.
              </p>
            </section>

            {/* Data Security */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                Data Security
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We implement commercially reasonable technical, administrative,
                and physical safeguards to protect your information.
              </p>
            </section>

            {/* Third-Party Websites */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                Third-Party Websites
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Our website may contain links to third-party websites. We are
                not responsible for their privacy practices or content.
              </p>
            </section>

            {/* Contact Us */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                Contact Us
              </h2>
              <address className="not-italic text-gray-600 space-y-1">
                <p className="font-medium text-gray-900">
                  Eroyal Tech Systems Private Limited
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:support@eroyal.in"
                    className="text-blue-600 hover:underline"
                  >
                    support@eroyal.in
                  </a>
                </p>
                <p>Chennai, Tamil Nadu, India</p>
              </address>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
