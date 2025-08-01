import React from 'react';
import { motion } from 'framer-motion';
import './LegalPages.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <div className="legal-background">
        <div className="legal-pattern"></div>
      </div>
      
      <div className="container">
        <motion.div 
          className="legal-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="legal-header">
            <h1>Privacy Policy</h1>
            <p className="last-updated">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="legal-body">
            <section className="legal-section">
              <h2>1. Information We Collect</h2>
              <p>
                At GlobalDeskBPO, we collect information you provide directly to us, such as when you:
              </p>
              <ul>
                <li>Fill out our contact forms or request quotes</li>
                <li>Subscribe to our newsletters or marketing communications</li>
                <li>Participate in surveys or provide feedback</li>
                <li>Contact us via phone, email, or WhatsApp</li>
                <li>Use our website and services</li>
              </ul>
              
              <h3>Types of Information:</h3>
              <ul>
                <li><strong>Personal Information:</strong> Name, email address, phone number, company name, job title</li>
                <li><strong>Business Information:</strong> Company size, industry, service requirements</li>
                <li><strong>Technical Information:</strong> IP address, browser type, device information, usage data</li>
                <li><strong>Communication Data:</strong> Records of our communications with you</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Provide, maintain, and improve our BPO services</li>
                <li>Process and respond to your inquiries and service requests</li>
                <li>Send you technical notices, updates, and administrative messages</li>
                <li>Provide customer support and assistance</li>
                <li>Communicate with you about our services, promotions, and industry insights</li>
                <li>Analyze usage patterns to enhance user experience</li>
                <li>Comply with legal obligations and protect our rights</li>
                <li>Prevent fraud and ensure security</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>3. Information Sharing and Disclosure</h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described below:
              </p>
              <ul>
                <li><strong>Service Providers:</strong> We may share information with trusted third-party service providers who assist us in operating our business</li>
                <li><strong>Legal Requirements:</strong> We may disclose information when required by law or to protect our rights and safety</li>
                <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets</li>
                <li><strong>Consent:</strong> With your explicit consent for specific purposes</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>4. Data Security</h2>
              <p>
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul>
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security assessments and updates</li>
                <li>Access controls and authentication procedures</li>
                <li>Employee training on data protection</li>
                <li>Secure data storage and backup systems</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>5. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer need your information, we will securely delete or anonymize it.
              </p>
            </section>

            <section className="legal-section">
              <h2>6. Your Rights and Choices</h2>
              <p>Depending on your location, you may have the following rights:</p>
              <ul>
                <li><strong>Access:</strong> Request access to your personal information</li>
                <li><strong>Correction:</strong> Request correction of inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                <li><strong>Portability:</strong> Request a copy of your data in a portable format</li>
                <li><strong>Objection:</strong> Object to certain processing of your information</li>
                <li><strong>Restriction:</strong> Request restriction of processing</li>
                <li><strong>Withdrawal:</strong> Withdraw consent where processing is based on consent</li>
              </ul>
              <p>
                To exercise these rights, please contact us at privacy@globaldeskbpo.com or +44 7458 676864.
              </p>
            </section>

            <section className="legal-section">
              <h2>7. Cookies and Tracking Technologies</h2>
              <p>
                Our website uses cookies and similar tracking technologies to enhance your browsing experience. These technologies help us:
              </p>
              <ul>
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Provide personalized content and advertisements</li>
                <li>Improve website functionality and performance</li>
              </ul>
              <p>
                You can control cookie settings through your browser preferences. However, disabling cookies may affect website functionality.
              </p>
            </section>

            <section className="legal-section">
              <h2>8. International Data Transfers</h2>
              <p>
                As a global BPO provider, we may transfer your information to countries outside your residence. We ensure appropriate safeguards are in place to protect your information during such transfers, including:
              </p>
              <ul>
                <li>Adequacy decisions by relevant authorities</li>
                <li>Standard contractual clauses</li>
                <li>Binding corporate rules</li>
                <li>Certification schemes</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>9. Children's Privacy</h2>
              <p>
                Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child, we will take steps to delete such information promptly.
              </p>
            </section>

            <section className="legal-section">
              <h2>10. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by posting the updated policy on our website and updating the "Last updated" date.
              </p>
            </section>

            <section className="legal-section">
              <h2>11. Contact Information</h2>
              <p>If you have any questions about this Privacy Policy or our privacy practices, please contact us:</p>
              <div className="contact-details">
                <p><strong>GlobalDeskBPO</strong></p>
                <p>Email: privacy@globaldeskbpo.com</p>
                <p>Phone: +44 7458 676864</p>
                <p>WhatsApp: <a href="https://wa.me/447458676864" target="_blank" rel="noopener noreferrer">+44 7458 676864</a></p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;