
import React from "react";
import {
  ContactContainer,
  ContactCard,
  PageTitle,
  SubTitle,
  ContactInfo,
  Form,
  FormGroup,
  Label,
  Input,
  TextArea,
  SubmitButton,
  Header,
  Logo,
  NavMenu
} from "../styles/ContactStyles";

import logoImage from "../assets/bg1.png"; 

const ContactUs = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We will respond within 24 hours.");
  };

  return (
    <>
      <Header>
        
        <Logo src={logoImage} alt="School Logo" />
        <NavMenu>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
        </NavMenu>
      </Header>

      <ContactContainer>
        <ContactCard>
          <PageTitle>Contact Us 💬</PageTitle>
          
          <ContactInfo>
            <SubTitle>Get in Touch with Our Team</SubTitle>
            <p>📧 Email: <a href="mailto:school@gmail.com">school@gmail.com</a></p>
            <p>📞 Phone: +91 98765 43210</p>
            <p>📍 Address: HigherSchool near Vashnti Postoffice,Nikol,Ahemdabad City</p>
          </ContactInfo>

          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="name">Your Name</Label>
              <Input type="text" id="name" placeholder="Enter your full name" required />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="email">Email Address</Label>
              <Input type="email" id="email" placeholder="name@example.com" required />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="subject">Subject</Label>
              <Input type="text" id="subject" placeholder="e.g., Technical Support, Partnership Inquiry" required />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="message">Your Message</Label>
              <TextArea id="message" placeholder="Type your detailed message here..." required />
            </FormGroup>

            <SubmitButton type="submit">Submit Inquiry</SubmitButton>
          </Form>
        </ContactCard>
      </ContactContainer>
    </>
  );
};

export default ContactUs;