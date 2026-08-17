import React from "react";

export const metadata = {
  title: "Terms and Conditions | eRoyal Tech Systems",
  description: "Terms and Conditions for eRoyal Tech Systems",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Terms and Conditions
          </h1>
          <p className="text-gray-600 mb-10 leading-relaxed text-lg">
            These Terms and Conditions constitute a legally binding agreement
            between Eroyal Tech Systems Private Limited and users of this
            website.
          </p>

          <div className="space-y-10">
            {/* 1. User Information */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                1. User Information
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Users must provide accurate information while using our
                services.
              </p>
            </section>

            {/* 2. Service Disclaimer */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                2. Service Disclaimer
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We do not guarantee the completeness, suitability or accuracy of
                information provided on this website.
              </p>
            </section>

            {/* 3. Intellectual Property */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                3. Intellectual Property
              </h2>
              <p className="text-gray-600 leading-relaxed">
                All content, logos, software, designs and materials belong to
                Eroyal Tech Systems Private Limited.
              </p>
            </section>

            {/* 4. User Responsibilities */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                4. User Responsibilities
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>Provide accurate information.</li>
                <li>Maintain account security.</li>
                <li>Use services lawfully.</li>
              </ul>
            </section>

            {/* 5. Refund Policy */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                5. Refund Policy
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Refunds are subject to service-specific policies.
              </p>
            </section>

            {/* 6. Third Party Links */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                6. Third Party Links
              </h2>
              <p className="text-gray-600 leading-relaxed">
                External websites are governed by their own terms and privacy
                policies.
              </p>
            </section>

            {/* 7. Governing Law */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                7. Governing Law
              </h2>
              <p className="text-gray-600 leading-relaxed">
                These terms are governed by the laws of India.
              </p>
            </section>

            {/* 8. Jurisdiction */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2">
                8. Jurisdiction
              </h2>
              <p className="text-gray-600 leading-relaxed">
                All disputes shall be subject to Chennai, Tamil Nadu courts.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
