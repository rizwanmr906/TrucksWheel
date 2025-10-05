import React from 'react';
import styled from 'styled-components';

const DisclaimerContainer = styled.div`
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

const Disclaimer = () => {
  return (
    <DisclaimerContainer>
      <Header>
        <Title>Disclaimer</Title>
        <Subtitle>Last Updated: September 22, 2024</Subtitle>
      </Header>

      <Section>
        <Paragraph>
          The information provided on <Highlight>TrucksWheel</Highlight> ("we," "our," or "us") is for general information purposes only. While we strive to ensure that all content is accurate and up to date, we make no guarantees regarding the completeness, accuracy, reliability, suitability, or availability of any information, products, services, or related graphics displayed on the Platform.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>1. No Dealership or Ownership</SectionTitle>
        <Paragraph>
          <Highlight>TrucksWheel</Highlight> is an online platform that allows users to list and browse vehicles. We do not own, buy, or sell vehicles listed by users. We do not act as a dealer, broker, or agent for any user.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>2. No Warranty</SectionTitle>
        <Paragraph>All vehicle information, descriptions, images, and prices are provided by the sellers. We make no representations or warranties of any kind, express or implied, about:</Paragraph>
        <List>
          <ListItem>The condition, quality, safety, legality, or availability of any vehicle listed.</ListItem>
          <ListItem>The accuracy or truthfulness of any user-submitted content.</ListItem>
        </List>
        <Paragraph>Any reliance you place on such information is strictly at your own risk.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>3. Independent Transactions</SectionTitle>
        <Paragraph>Any transaction between buyers and sellers is conducted solely between those parties. <Highlight>TrucksWheel</Highlight> is not responsible for and will not be held liable for:</Paragraph>
        <List>
          <ListItem>Payments, refunds, or delivery of vehicles.</ListItem>
          <ListItem>Disputes, claims, losses, or damages arising out of transactions.</ListItem>
        </List>
        <Paragraph>We strongly recommend conducting due diligence and using safe payment methods.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>4. Third-Party Links</SectionTitle>
        <Paragraph>Our Platform may contain links to third-party websites. We do not control and are not responsible for their content or privacy practices. Accessing third-party websites is at your own risk.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>5. Limitation of Liability</SectionTitle>
        <Paragraph>In no event shall <Highlight>TrucksWheel</Highlight>, its owners, employees, or affiliates be liable for any loss or damage, including without limitation indirect or consequential loss or damage, arising from your use of the Platform or reliance on any information provided.</Paragraph>
      </Section>

      <Section>
        <SectionTitle>6. Contact Us</SectionTitle>
        <Paragraph>If you have any questions about this Disclaimer, please contact us at:</Paragraph>
        <List>
          <ListItem>Email: <a href="mailto:legal@truckswheel.com" style={{color: '#0066cc', textDecoration: 'none'}}>legal@truckswheel.com</a></ListItem>
          <ListItem>Phone: +1 (555) 123-4567</ListItem>
        </List>
      </Section>
    </DisclaimerContainer>
  );
};

export default Disclaimer;
