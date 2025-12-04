
import styled from "styled-components";

// --- Header/Navigation Styles ---

export const Header = styled.header`
  width: 100%;
  background-color: #123a78;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 40px; /* Increased padding */
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
`;

export const Logo = styled.img`
  width: 55px;
  height: 55px;
  border-radius: 50%; /* Added style */
`;

export const NavMenu = styled.nav`
  display: flex;
  gap: 40px;
  margin-right:100px;
  a {
    font-size: 18px;
    font-weight: 700;
    text-decoration: none;
    color: black; /* Changed color for better contrast on dark header */
    transition: 0.3s ease-in-out;

    &:hover {
      color: #ffea00;
      transform: scale(1.1);
    }
  }
`;

// --- Shared Content Centering Styles ---
// Renamed to be more general for both About and Contact pages

export const ContentContainer = styled.div`
  /* This is the key to centering */
  display: flex;
  justify-content: center;
  align-items: center;
  background: background: linear-gradient(135deg, #add8e6, #87ceeb, #4682b4); /* Default background */
  min-height: 100vh;
  padding: 120px 20px 20px; /* space for fixed navbar */
`;

export const ContentCard = styled.div`
  width: 90%;
  max-width: 750px; /* Default max width */
  background: #ffffff;
  padding: 30px 35px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  text-align: center;
`;

// --- About Us Specific Styles ---

export const AboutContainer = styled(ContentContainer)``; // Alias for About

export const AboutCard = styled(ContentCard)`
  /* Custom styles for About Card if needed */
`;

export const PageTitle = styled.h1`
  font-size: 36px;
  font-weight: 900;
  margin-bottom: 15px;
  color: #FF4500;
`;

export const SubTitle = styled.h3`
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 10px;
  color: #222;
`;

export const AboutText = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: #444;
  margin-bottom: 15px;
`;

export const HighlightText = styled.span`
  font-weight: 900;
  color: #0a4b0a;
`;

export const MissionSection = styled.div`
  margin-top: 25px;
  text-align: left;
`;

export const List = styled.ul`
  margin-top: 10px;
  text-align: left;
  padding-left: 20px;

  li {
    margin: 8px 0;
    font-size: 16px;
  }
`;

// --- Contact Us Specific Styles (New) ---

export const ContactContainer = styled(ContentContainer)`
  /* Different background for Contact page */
  background: linear-gradient(135deg, #add8e6, #87ceeb, #4682b4);
`;

export const ContactCard = styled(ContentCard)`
  max-width: 500px; /* A bit smaller for the form */
  text-align: left;
`;

export const ContactInfo = styled.div`
  margin-bottom: 25px;
  text-align: center;
  
  p {
    margin: 5px 0;
    font-size: 18px;
    color: #123a78;
    font-weight: 500;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 5px;
  color: #333;
`;

export const Input = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
`;

export const TextArea = styled.textarea`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
  resize: vertical;
  min-height: 100px;
`;

export const SubmitButton = styled.button`
  background-color: #123a78;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 6px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s ease;
  margin-top: 10px;

  &:hover {
    background-color: #0d264f;
  }
`;