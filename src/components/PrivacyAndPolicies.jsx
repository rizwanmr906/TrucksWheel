import React from 'react';
import styled from 'styled-components';

const PrivacyContainer = styled.div`
  background-color: #fffde7; /* Pale yellow background */
  color: #333;
  line-height: 1.6;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Arial', sans-serif;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0e68c;
`;

const Title = styled.h1`
  color: #2c3e50;
  font-size: 2.2rem;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: #555;
`;

const Section = styled.section`
  margin-bottom: 2rem;
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const SectionTitle = styled.h2`
  color: #2c3e50;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #f0e68c;
`;

const Paragraph = styled.p`
  margin-bottom: 1rem;
`;

const List = styled.ul`
  margin: 1rem 0;
  padding-left: 1.5rem;
`;

const ListItem = styled.li`
  margin-bottom: 0.5rem;
`;

const Highlight = styled.span`
  font-weight: bold;
  color: #2c3e50;
`;

const PrivacyPolicy = () => {
  return (
    <PrivacyContainer>
      <Header>
        <Title>Privacy Policy</Title>
        <Subtitle>Effective Date: September 22, 2024</Subtitle>
      </Header>

      <Section>
        <Paragraph>
          <Highlight>TrucksWheel</Highlight> ("we," "our," or "us") respects your privacy and is committed to protecting it through this Privacy Policy. This Policy explains how we collect, use, disclose, and protect your information when you use our website, mobile applications, and related services (collectively, the "Platform").
        </Paragraph>
        <Paragraph>
          By using the Platform, you agree to the terms of this Privacy Policy. If you do not agree, please do not use the Platform.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>1. Information We Collect</SectionTitle>
        <Paragraph>We may collect the following types of information:</Paragraph>
        <Paragraph><strong>a) Information You Provide</strong></Paragraph>
        <List>
          <ListItem>Name, email address, phone number, and other contact details.</ListItem>
          <ListItem>Account login information (username, password).</ListItem>
          <ListItem>Vehicle listing information (make, model, year, photos, price).</ListItem>
          <ListItem>Payment details (if you purchase premium listings or services).</ListItem>
        </List>
        
        <Paragraph><strong>b) Information Collected Automatically</strong></Paragraph>
        <List>
          <ListItem>IP address, browser type, device type, and operating system.</ListItem>
          <ListItem>Pages visited, time spent, and actions taken on the Platform.</ListItem>
          <ListItem>Cookies and similar tracking technologies (see Section 7).</ListItem>
        </List>
        
        <Paragraph><strong>c) Information from Third Parties</strong></Paragraph>
        <Paragraph>We may receive information from third-party services if you choose to link your account or log in via third-party platforms.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>2. How We Use Your Information</SectionTitle>
        <Paragraph>We use your information to:</Paragraph>
        <List>
          <ListItem>Provide and improve our services.</ListItem>
          <ListItem>Create and manage your account.</ListItem>
          <ListItem>Display and manage your vehicle listings.</ListItem>
          <ListItem>Send you updates, promotions, and service-related notices.</ListItem>
          <ListItem>Prevent fraud, abuse, or illegal activities.</ListItem>
          <ListItem>Comply with legal obligations.</ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>3. How We Share Your Information</SectionTitle>
        <Paragraph>We do not sell your personal data. We may share your information:</Paragraph>
        <List>
          <ListItem>With other users (e.g., contact details for vehicle inquiries).</ListItem>
          <ListItem>With service providers who help us operate the Platform (hosting, analytics, payment processing).</ListItem>
          <ListItem>To comply with laws, regulations, or legal requests.</ListItem>
          <ListItem>In the event of a merger, acquisition, or sale of assets.</ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>4. User Communications</SectionTitle>
        <Paragraph>When you use the Platform to contact other users (such as sellers or buyers), your name and contact details may be shared with them for the purpose of completing the transaction.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>5. Data Security</SectionTitle>
        <Paragraph>We use appropriate technical and organizational measures to protect your information. However, no system is completely secure, and we cannot guarantee absolute security of your data.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>6. Your Rights</SectionTitle>
        <Paragraph>Depending on your location, you may have the right to:</Paragraph>
        <List>
          <ListItem>Access, correct, or delete your personal data.</ListItem>
          <ListItem>Object to or restrict certain processing.</ListItem>
          <ListItem>Withdraw your consent (if applicable).</ListItem>
          <ListItem>Request a copy of your data (data portability).</ListItem>
        </List>
        <Paragraph>To exercise these rights, contact us at <a href="mailto:privacy@truckswheel.com" style={{color: '#0066cc', textDecoration: 'none'}}>privacy@truckswheel.com</a>.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>7. Cookies and Tracking Technologies</SectionTitle>
        <Paragraph>We use cookies and similar technologies to improve your experience, analyze usage, and deliver personalized content. You can manage or disable cookies through your browser settings, but some features may not work properly.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>8. Third-Party Links</SectionTitle>
        <Paragraph>Our Platform may contain links to third-party websites or services. We are not responsible for their privacy practices. We encourage you to review their policies.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>9. Data Retention</SectionTitle>
        <Paragraph>We retain your personal data as long as necessary to provide our services and comply with legal obligations. When no longer needed, we securely delete or anonymize your data.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>10. Children's Privacy</SectionTitle>
        <Paragraph>Our Platform is not directed to children under 18. We do not knowingly collect personal data from minors. If we learn that a minor has provided us information, we will delete it promptly.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>11. Changes to This Privacy Policy</SectionTitle>
        <Paragraph>We may update this Policy from time to time. Any changes will be posted on this page with an updated "Effective Date." Continued use of the Platform after changes indicates your acceptance of the new Policy.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>12. Contact Us</SectionTitle>
        <Paragraph>If you have any questions about this Privacy Policy, please contact us at:</Paragraph>
        <List>
          <ListItem>Email: <a href="mailto:privacy@truckswheel.com" style={{color: '#0066cc', textDecoration: 'none'}}>privacy@truckswheel.com</a></ListItem>
          <ListItem>Phone: +1 (555) 123-4567</ListItem>
        </List>
      </Section>
    </PrivacyContainer>
  );
};

export default PrivacyPolicy;
