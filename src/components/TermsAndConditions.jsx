import React from 'react';
import styled from 'styled-components';

const TermsContainer = styled.div`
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

const TermsAndConditions = () => {
  return (
    <TermsContainer>
      <Header>
        <Title>Terms and Conditions</Title>
        <Subtitle>Last Updated: September 22, 2024</Subtitle>
      </Header>

      <Section>
        <Paragraph>
          Welcome to <Highlight>TrucksWheel</Highlight> ("we," "our," or "us"). These Terms and Conditions ("Terms") govern your use of our website, mobile applications, and related services (collectively, the "Platform"). By accessing or using the Platform, you agree to be bound by these Terms. If you do not agree, please do not use the Platform.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>1. Eligibility</SectionTitle>
        <Paragraph>
          You must be at least 18 years old and legally capable of entering into contracts to use our Platform. By using the Platform, you represent and warrant that you meet these requirements.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>2. Our Services</SectionTitle>
        <Paragraph>
          <Highlight>TrucksWheel</Highlight> is an online platform where users can list, browse, and inquire about vehicles for sale. We are not a dealership and do not own, inspect, or guarantee any vehicles listed by users.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>3. User Accounts</SectionTitle>
        <List>
          <ListItem>You may need to create an account to use certain features.</ListItem>
          <ListItem>You are responsible for maintaining the confidentiality of your login credentials.</ListItem>
          <ListItem>You agree to provide accurate, current, and complete information.</ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>4. Listing Vehicles</SectionTitle>
        <List>
          <ListItem>Users may list vehicles for sale subject to our posting rules.</ListItem>
          <ListItem>All information provided (vehicle details, price, condition, etc.) must be accurate and not misleading.</ListItem>
          <ListItem>You agree not to post any illegal, stolen, or prohibited vehicles.</ListItem>
          <ListItem>We reserve the right to remove or edit listings at our sole discretion.</ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>5. Fees</SectionTitle>
        <Paragraph>
          Some features may be free, while others may require payment. All fees are non-refundable unless otherwise stated.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>6. Prohibited Conduct</SectionTitle>
        <Paragraph>You agree not to:</Paragraph>
        <List>
          <ListItem>Post false, misleading, or fraudulent information.</ListItem>
          <ListItem>Use the Platform for illegal activities.</ListItem>
          <ListItem>Interfere with the operation or security of the Platform.</ListItem>
          <ListItem>Collect information about other users without their consent.</ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>7. Transactions Between Users</SectionTitle>
        <Paragraph>
          All transactions are strictly between buyers and sellers. <Highlight>TrucksWheel</Highlight> does not:
        </Paragraph>
        <List>
          <ListItem>Verify the identity of buyers or sellers.</ListItem>
          <ListItem>Guarantee the quality, safety, or legality of vehicles listed.</ListItem>
          <ListItem>Mediate disputes between users.</ListItem>
        </List>
        <Paragraph>
          Users should exercise caution and perform their own due diligence before completing any transaction.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>8. Intellectual Property</SectionTitle>
        <Paragraph>
          All content, trademarks, and software on the Platform belong to <Highlight>TrucksWheel</Highlight> or its licensors. You may not copy, reproduce, or distribute our content without our permission.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>9. Privacy</SectionTitle>
        <Paragraph>
          Your use of the Platform is also governed by our <a href="/privacy-policy" style={{color: '#0066cc', textDecoration: 'none'}}>Privacy Policy</a>.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>10. Limitation of Liability</SectionTitle>
        <Paragraph>
          To the maximum extent permitted by law, <Highlight>TrucksWheel</Highlight> is not liable for any damages, losses, or disputes arising from your use of the Platform or transactions between users.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>11. Indemnification</SectionTitle>
        <Paragraph>
          You agree to indemnify and hold <Highlight>TrucksWheel</Highlight>, its employees, and affiliates harmless from any claims, damages, or expenses arising from your use of the Platform or violation of these Terms.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>12. Termination</SectionTitle>
        <Paragraph>
          We may suspend or terminate your access to the Platform at any time, without notice, for conduct we believe violates these Terms or is harmful to others.
        </Paragraph>
      </Section>

      <Section>
        <Paragraph style={{ textAlign: 'center', fontStyle: 'italic', color: '#666' }}>
          If you have any questions about these Terms, please contact us at support@truckswheel.com
        </Paragraph>
      </Section>
    </TermsContainer>
  );
};

export default TermsAndConditions;