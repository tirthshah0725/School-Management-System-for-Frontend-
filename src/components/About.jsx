// AboutUs.js
import React from "react";
import {
  AboutContainer,
  AboutCard,
  PageTitle,
  SubTitle,
  AboutText,
  HighlightText,
  MissionSection,
  List,
  Header,
  Logo,
  NavMenu
} from "../styles/AboutUsStyles";

import logoImage from "../assets/bg1.png"; 

const AboutUs = () => {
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

      <AboutContainer>
        <AboutCard>
          <PageTitle>About Us</PageTitle>

          <AboutText>
            Welcome to our <HighlightText>School Management System</HighlightText> —
            a digital platform designed to improve education and administration
            through modern technology.
          </AboutText>

          <SubTitle>Why We Exist ✨</SubTitle>
          <AboutText>
            We help schools shift from paperwork to automation, ensuring smooth
            communication and better performance tracking.
          </AboutText>

          <MissionSection>
            <SubTitle>Our Key Features 🚀</SubTitle>
            <List>
              <li>🛠 Powerful Admin Dashboard</li>
              <li>👩‍🏫 Teacher tools for grading & attendance</li>
              <li>🎓 Student portal for assignments & progress</li>
              <li>📱 Simple & user-friendly interface</li>
              <li>🔐 100% Secure academic records</li>
            </List>
          </MissionSection>

          <AboutText>
            We are committed to creating a connected and modern school
            environment.
          </AboutText>

          <AboutText>
            ➤ Together, we shape a brighter digital learning future!
          </AboutText>
        </AboutCard>
      </AboutContainer>
    </>
  );
};

export default AboutUs;
