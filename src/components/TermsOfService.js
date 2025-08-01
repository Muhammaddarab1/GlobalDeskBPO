import React from 'react';
import { motion } from 'framer-motion';
import './LegalPages.css';

const TermsOfService = () => {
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
            <h1>Terms of Service</h1>
            <p className="last-updated">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="legal-body">
            <section className="legal-section">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using GlobalDeskBPO's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section className="legal-section">
              <h2>2. Service Description</h2>
              <p>
                GlobalDeskBPO provides comprehensive Business Process Outsourcing (BPO) services including but not limited to:
              </p>
              <ul>
                <li>Customer Support Services</li>
                <li>Technical Support</li>
                <li>Data Entry and Processing</li>
                <li>Virtual Assistant Services</li>
                <li>Lead Generation</li>
                <li>Live Chat Support</li>
                <li>Back Office Support</li>
                <li>Content Moderation</li>
                <li>Quality Assurance</li>
                <li>Other related business process services</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>3. Service Agreement and Scope</h2>
              <h3>3.1 Service Engagement</h3>
              <p>
                All services are provided based on a mutually agreed Service Level Agreement (SLA) that outlines:
              </p>
              <ul>
                <li>Scope of work and deliverables</li>
                <li>Performance metrics and quality standards</li>
                <li>Timeline and milestones</li>
                <li>Pricing and payment terms</li>
                <li>Communication protocols</li>
              </ul>
              
              <h3>3.2 Service Modifications</h3>
              <p>
                We reserve the right to modify, suspend, or discontinue any aspect of our services with reasonable notice to clients. Material changes to ongoing services will be communicated in advance.
              </p>
            </section>

            <section className="legal-section">
              <h2>4. Client Responsibilities</h2>
              <p>As our client, you agree to:</p>
              <ul>
                <li>Provide accurate and complete information necessary for service delivery</li>
                <li>Grant necessary access to systems, data, and resources required for service execution</li>
                <li>Respond promptly to requests for clarification or additional information</li>
                <li>Maintain confidentiality of any proprietary information shared by GlobalDeskBPO</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Pay all fees according to agreed payment terms</li>
                <li>Provide feedback and participate in quality improvement processes</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>5. Payment Terms</h2>
              <h3>5.1 Pricing</h3>
              <p>
                Service pricing is based on the agreed SLA and may include:
              </p>
              <ul>
                <li>Fixed monthly fees</li>
                <li>Per-transaction pricing</li>
                <li>Hourly rates</li>
                <li>Performance-based pricing</li>
                <li>Custom pricing models</li>
              </ul>
              
              <h3>5.2 Payment Schedule</h3>
              <p>
                Unless otherwise agreed, payments are due within 30 days of invoice date. Late payments may incur additional charges as specified in the service agreement.
              </p>
              
              <h3>5.3 Disputes</h3>
              <p>
                Any billing disputes must be raised within 30 days of invoice date. We will work collaboratively to resolve any discrepancies.
              </p>
            </section>

            <section className="legal-section">
              <h2>6. Confidentiality and Data Protection</h2>
              <h3>6.1 Confidential Information</h3>
              <p>
                Both parties acknowledge that they may have access to confidential information. We commit to:
              </p>
              <ul>
                <li>Maintain strict confidentiality of all client data</li>
                <li>Use information solely for service delivery purposes</li>
                <li>Implement appropriate security measures</li>
                <li>Limit access to authorized personnel only</li>
                <li>Return or destroy confidential information upon request</li>
              </ul>
              
              <h3>6.2 Data Security</h3>
              <p>
                We implement industry-standard security measures including encryption, access controls, regular security audits, and compliance with relevant data protection regulations.
              </p>
            </section>

            <section className="legal-section">
              <h2>7. Service Level Agreements</h2>
              <p>
                Our commitment to quality includes:
              </p>
              <ul>
                <li><strong>Availability:</strong> 99.5% uptime for critical services</li>
                <li><strong>Response Time:</strong> Initial response within agreed timeframes</li>
                <li><strong>Quality Standards:</strong> Minimum accuracy levels as defined in SLA</li>
                <li><strong>Escalation Procedures:</strong> Clear processes for issue resolution</li>
                <li><strong>Reporting:</strong> Regular performance reports and analytics</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>8. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law:
              </p>
              <ul>
                <li>Our total liability shall not exceed the fees paid for the specific service in question</li>
                <li>We are not liable for indirect, incidental, or consequential damages</li>
                <li>We are not responsible for losses due to factors beyond our reasonable control</li>
                <li>Clients are responsible for maintaining appropriate insurance coverage</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>9. Intellectual Property</h2>
              <h3>9.1 Client IP</h3>
              <p>
                All intellectual property rights in client data, processes, and materials remain with the client.
              </p>
              
              <h3>9.2 GlobalDeskBPO IP</h3>
              <p>
                Our methodologies, tools, templates, and proprietary processes remain our intellectual property.
              </p>
              
              <h3>9.3 Work Product</h3>
              <p>
                Unless otherwise agreed, work products created specifically for clients become client property upon full payment.
              </p>
            </section>

            <section className="legal-section">
              <h2>10. Termination</h2>
              <h3>10.1 Termination for Convenience</h3>
              <p>
                Either party may terminate services with 30 days written notice, subject to completion of ongoing work and payment of outstanding fees.
              </p>
              
              <h3>10.2 Termination for Cause</h3>
              <p>
                Either party may terminate immediately for material breach, including:
              </p>
              <ul>
                <li>Non-payment of fees</li>
                <li>Breach of confidentiality</li>
                <li>Violation of applicable laws</li>
                <li>Failure to meet critical service requirements</li>
              </ul>
              
              <h3>10.3 Post-Termination</h3>
              <p>
                Upon termination, we will:
              </p>
              <ul>
                <li>Complete work in progress as agreed</li>
                <li>Transfer all client data and materials</li>
                <li>Return or destroy confidential information</li>
                <li>Provide transition assistance as needed</li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>11. Force Majeure</h2>
              <p>
                Neither party shall be liable for delays or failures in performance resulting from acts beyond reasonable control, including natural disasters, government actions, labor disputes, or other unforeseeable circumstances.
              </p>
            </section>

            <section className="legal-section">
              <h2>12. Governing Law and Dispute Resolution</h2>
              <p>
                These terms are governed by the laws of the United Kingdom. Any disputes will be resolved through:
              </p>
              <ol>
                <li>Good faith negotiations</li>
                <li>Mediation if negotiations fail</li>
                <li>Binding arbitration as a last resort</li>
              </ol>
            </section>

            <section className="legal-section">
              <h2>13. Amendments and Updates</h2>
              <p>
                We may update these terms from time to time. Material changes will be communicated to active clients with reasonable notice. Continued use of services constitutes acceptance of updated terms.
              </p>
            </section>

            <section className="legal-section">
              <h2>14. Contact Information</h2>
              <p>For questions about these Terms of Service, please contact us:</p>
              <div className="contact-details">
                <p><strong>GlobalDeskBPO</strong></p>
                <p>Email: legal@globaldeskbpo.com</p>
                <p>Phone: +44 7458 676864</p>
                <p>WhatsApp: <a href="https://wa.me/447458676864" target="_blank" rel="noopener noreferrer">+44 7458 676864</a></p>
              </div>
            </section>

            <section className="legal-section">
              <h2>15. Severability</h2>
              <p>
                If any provision of these terms is found to be unenforceable, the remaining provisions will continue in full force and effect.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;