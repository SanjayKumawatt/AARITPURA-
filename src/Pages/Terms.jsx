import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <div className="bg-slate-950 min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Terms & Conditions</h1>
          

          <div className="space-y-8 text-slate-300 leading-relaxed">
            
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
              <p>
                These Terms and Conditions ('Terms') constitute a legally binding agreement between you ('Client', 'User', or 'you') and AARITAURA PRIVATE LIMITED, a company incorporated under the Companies Act, 2013 ('AARITAURA', 'we', 'our', or 'us'). By accessing our website (aaritaurahms.in) or using our hotel management software platform and associated services (collectively, the 'Services'), you agree to be bound by these Terms.
              </p>
              <p className="mt-3">
                If you are entering into these Terms on behalf of a company or other legal entity, you represent that you have the authority to bind such entity.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Description of Services</h2>
              <p>
                AARITAURA provides a cloud-based hotel management software platform offering modules for front office management, reservations, billing, housekeeping, channel management, point-of-sale operations, guest relationship management, and analytics. The specific features available depend on the subscription plan selected.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Account Registration & Eligibility</h2>
              <p>
                To access the Services, you must create an account and provide accurate, complete, and current information. You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You must promptly notify us of any unauthorized use of your account. Users must be at least 18 years of age and legally authorized to enter into contracts under applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Subscription Plans & Payment</h2>
              <p>
                Our Services are offered on a subscription basis. By subscribing, you agree to pay the applicable fees for your selected plan. Fees are billed in advance on an annual or monthly basis, as selected at the time of subscription. All fees are non-refundable unless expressly stated otherwise in our refund policy. AARITAURA reserves the right to modify subscription pricing with reasonable prior notice.
              </p>
              <p className="mt-3">
                All prices are in Indian Rupees (INR) and are exclusive of applicable taxes. GST will be charged as applicable under Indian law.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Free Trial</h2>
              <p>
                If you initiate a free trial, you will have access to the designated plan's features for the specified trial duration at no charge. At the end of the trial, your account will require a paid subscription to continue access. We reserve the right to terminate free trials at any time and for any reason.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Intellectual Property</h2>
              <p>
                All content, software, trademarks, logos, and intellectual property associated with the AARITAURA platform and website are the exclusive property of AARITAURA PRIVATE LIMITED or its licensors. Nothing in these Terms transfers any intellectual property rights to you. You are granted a limited, non-exclusive, non-transferable license to use the Services solely for your internal business operations during the active subscription period.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Client Data & Data Processing</h2>
              <p>
                You retain ownership of all data you or your staff upload, input, or generate through the platform ('Client Data'). By using the Services, you grant AARITAURA a limited license to process Client Data solely for the purpose of delivering and improving the Services. AARITAURA will not access, use, or share Client Data except as required to provide the Services or as described in our Privacy Policy. Our Data Processing Agreement (DPA) governs the processing of any personal data of guests or staff.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">8. Acceptable Use Policy</h2>
              <p className="mb-3">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the Services for any unlawful purpose or in violation of applicable law</li>
                <li>Attempt to gain unauthorized access to any portion of the platform or related systems</li>
                <li>Reverse engineer, decompile, or disassemble any part of the software</li>
                <li>Upload or transmit viruses, malware, or any harmful code</li>
                <li>Use the Services to infringe on the intellectual property rights of any third party</li>
                <li>Resell, sublicense, or otherwise make the Services available to third parties without written authorization</li>
                <li>Engage in any conduct that unreasonably burdens or interferes with the platform's infrastructure</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">9. Service Availability & Support</h2>
              <p>
                AARITAURA endeavors to ensure platform availability in accordance with the Service Level Agreement (SLA) applicable to your subscription plan. Scheduled maintenance windows will be communicated in advance. We do not guarantee uninterrupted or error-free access to the Services and will not be liable for downtime resulting from factors outside our reasonable control.
              </p>
              <p className="mt-3">
                Support is provided according to the terms of your subscription plan. Support inquiries may be submitted at <a href="mailto:support@aaritaurahms.in" className="text-indigo-400 hover:underline">support@aaritaurahms.in</a>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">10. Confidentiality</h2>
              <p>
                Both parties agree to keep confidential all proprietary and non-public information disclosed in connection with the Services ('Confidential Information'). This obligation does not apply to information that is publicly available, independently developed, or required to be disclosed by law. The confidentiality obligations survive the termination of these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">11. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by applicable law, AARITAURA shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Services - including but not limited to loss of revenue, data loss, or business interruption - even if advised of the possibility of such damages. Our total aggregate liability to you in connection with these Terms shall not exceed the total fees paid by you in the three months preceding the event giving rise to the claim.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">12. Disclaimer of Warranties</h2>
              <p>
                The Services are provided 'as is' and 'as available' without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the Services will be error-free, secure, or continuously available.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">13. Termination</h2>
              <p>
                Either party may terminate these Terms upon written notice if the other party materially breaches any provision and fails to cure such breach within 30 days of written notice. AARITAURA may immediately suspend or terminate your access to the Services if you violate the Acceptable Use Policy, fail to pay applicable fees, or if required by applicable law. Upon termination, your right to use the Services ceases, and your data will be handled in accordance with our Data Retention policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">14. Governing Law & Jurisdiction</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Varanasi, Uttar Pradesh, India.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">15. Dispute Resolution</h2>
              <p>
                In the event of any dispute, the parties shall first attempt to resolve the matter through good-faith negotiation. If the dispute cannot be resolved amicably within 30 days, it shall be submitted to binding arbitration under the Arbitration and Conciliation Act, 1996, with the seat of arbitration in Varanasi, Uttar Pradesh.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">16. Amendments</h2>
              <p>
                AARITAURA reserves the right to update or modify these Terms at any time. We will provide at least 30 days' notice of material changes via email or a prominent website notice. Your continued use of the Services after the effective date of the revised Terms constitutes your acceptance of the changes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">17. Entire Agreement</h2>
              <p>
                These Terms, together with our Privacy Policy, Data Processing Agreement, and any applicable Order Form or Subscription Agreement, constitute the entire agreement between you and AARITAURA regarding your use of the Services and supersede all prior agreements, representations, and understandings.
              </p>
            </section>

            <section className="bg-white/[0.02] border border-white/10 p-6 rounded-2xl mt-8">
              <h2 className="text-xl font-bold text-white mb-3">18. Contact Information</h2>
              <p className="mb-2">For questions or concerns regarding these Terms, please contact us at:</p>
              <address className="not-italic text-slate-400">
                <strong className="text-white">AARITAURA PRIVATE LIMITED</strong><br />
                C/o Rita Singh, Kali Devi<br />
                Mirzapur Road, Gopiganj, Sant Ravidas Nagar,<br />
                Gyanpur, Uttar Pradesh, India – 221303<br />
                Email: <a href="mailto:info@aaritaurahms.in" className="text-indigo-400 hover:underline">info@aaritaurahms.in</a><br />
                Website: <a href="https://www.aaritaurahms.in" className="text-indigo-400 hover:underline" target="_blank" rel="noreferrer">www.aaritaurahms.in</a>
              </address>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;