import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <div className="bg-slate-950 min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          

          <div className="space-y-8 text-slate-300 leading-relaxed">
            
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Introduction</h2>
              <p>
                AARITAURA PRIVATE LIMITED ('AARITAURA', 'we', 'our', or 'us') is committed to protecting the privacy and security of your personal information. This Privacy Policy describes how we collect, use, disclose, store, and protect personal data when you access or use our website (aaritaurahms.in), our hotel management software platform, and any related services (collectively, the 'Services').
              </p>
              <p className="mt-3">
                By using our Services, you acknowledge that you have read and understood this Privacy Policy. If you do not agree with any part of this Policy, please discontinue use of our Services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Information We Collect</h2>
              
              <h3 className="text-lg font-semibold text-slate-200 mt-4 mb-2">2.1 Information You Provide Directly</h3>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Account registration details: name, email address, phone number, company name, property name</li>
                <li>Billing and payment details submitted during subscription setup</li>
                <li>Communication records when you contact us via email, phone, or web forms</li>
                <li>Demo request and inquiry data submitted through our contact forms</li>
              </ul>

              <h3 className="text-lg font-semibold text-slate-200 mt-4 mb-2">2.2 Information Collected Automatically</h3>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Log data: IP address, browser type, operating system, pages visited, time spent</li>
                <li>Device information: hardware model, operating system version, unique device identifiers</li>
                <li>Usage data: feature interactions, session duration, error logs within the platform</li>
                <li>Cookies and similar tracking technologies (see Section 7)</li>
              </ul>

              <h3 className="text-lg font-semibold text-slate-200 mt-4 mb-2">2.3 Information from Hotel Clients' Guest Data</h3>
              <p>
                When hospitality businesses use AARITAURA HMS to manage their operations, guest data (including names, identity documents, contact details, and stay records) may be processed through our platform. In this context, AARITAURA acts as a data processor on behalf of the hotel operator, who is the data controller. We process such data strictly in accordance with our Data Processing Agreement (DPA) and applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>To provide, maintain, and improve our Services</li>
                <li>To process transactions and manage your subscription</li>
                <li>To communicate with you regarding your account, updates, and support</li>
                <li>To send product updates, security alerts, and administrative notices</li>
                <li>To personalize your experience and improve platform usability</li>
                <li>To analyze usage trends and optimize platform performance</li>
                <li>To comply with legal obligations under applicable Indian law, including the IT Act, 2000 and its amendments</li>
                <li>To detect, prevent, and respond to fraudulent activity or security incidents</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Legal Basis for Processing (Indian Law)</h2>
              <p>
                We process personal data in accordance with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (DPDPA), to the extent applicable. We process data based on contractual necessity, your consent (where required), our legitimate business interests, and legal compliance obligations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Data Sharing and Disclosure</h2>
              <p className="mb-3">AARITAURA does not sell, rent, or trade your personal data. We may share information only in the following circumstances:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Service Providers:</strong> Trusted third-party vendors who assist us in delivering our Services (e.g., cloud infrastructure, payment processing, email delivery) under strict confidentiality agreements.</li>
                <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, personal data may be transferred as part of the transaction, with prior notice provided.</li>
                <li><strong>Legal Compliance:</strong> When required by applicable law, court order, or regulatory authority.</li>
                <li><strong>Safety & Security:</strong> To protect the rights, property, or safety of AARITAURA, our clients, or the public.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Data Retention</h2>
              <p>
                We retain personal data for as long as necessary to fulfil the purposes outlined in this Policy, maintain our Services, comply with legal obligations, resolve disputes, and enforce our agreements. Upon termination of a subscription, client data is retained for a defined period (communicated in the service agreement) before secure deletion.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Cookies Policy</h2>
              <p>
                Our website uses cookies and similar technologies to enhance your browsing experience. These include essential cookies (required for site functionality), analytical cookies (to understand usage patterns), and preference cookies (to remember your settings). You may manage cookie preferences through your browser settings. Note that disabling certain cookies may affect platform functionality.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">8. Data Security</h2>
              <p>
                We implement industry-standard technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. These include data encryption in transit (TLS/SSL), encryption at rest, access controls, regular security audits, and employee data handling training. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">9. Your Rights</h2>
              <p className="mb-3">Subject to applicable Indian data protection law, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 mb-3">
                <li>Access the personal data we hold about you</li>
                <li>Correct inaccurate or incomplete personal data</li>
                <li>Request deletion of your personal data (subject to legal retention requirements)</li>
                <li>Withdraw consent for processing where consent is the legal basis</li>
                <li>Lodge a complaint with the appropriate data protection authority</li>
              </ul>
              <p>To exercise these rights, please contact us at <a href="mailto:info@aaritaurahms.in" className="text-indigo-400 hover:underline">info@aaritaurahms.in</a>.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">10. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites or services. AARITAURA is not responsible for the privacy practices of such third parties. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">11. Children's Privacy</h2>
              <p>
                Our Services are not directed to individuals under the age of 18. We do not knowingly collect personal data from minors. If we become aware that a minor has provided us with personal data, we will take steps to delete it promptly.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">12. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices or applicable law. We will notify you of material changes via email or a prominent notice on our website. Your continued use of our Services following such notice constitutes acceptance of the updated Policy.
              </p>
            </section>

            <section className="bg-white/[0.02] border border-white/10 p-6 rounded-2xl mt-8">
              <h2 className="text-xl font-bold text-white mb-3">13. Contact for Privacy Queries</h2>
              <p className="mb-2">For questions, concerns, or requests related to this Privacy Policy, please contact:</p>
              <address className="not-italic text-slate-400">
                <strong className="text-white">AARITAURA PRIVATE LIMITED</strong><br />
                C/o Rita Singh, Kali Devi<br />
                Mirzapur Road, Gopiganj, Sant Ravidas Nagar,<br />
                Gyanpur, Uttar Pradesh, India – 221303<br />
                Email: <a href="mailto:info@aaritaurahms.in" className="text-indigo-400 hover:underline">info@aaritaurahms.in</a>
              </address>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;