// AboutUsStyles.js
import styled from "styled-components";

export const Header = styled.header`
  width: 100%;
  background-color: #123a78;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 1px;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  
`;

export const Logo = styled.img`
  width: 55px;
  height: 55px;
`;

export const NavMenu = styled.nav`
  display: flex;
  gap: 40px;
  margin-right:100px;
  a {
    font-size: 18px;
    font-weight: 700;
    text-decoration: none;
    color: black;
    transition: 0.3s ease-in-out;

    &:hover {
      color: #ffea00;
      transform: scale(1.1);
    }
  }
`;

export const AboutContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #add8e6, #87ceeb, #4682b4);
  min-height: 100vh;
  padding: 120px 20px 20px; /* space for fixed navbar */
`;

export const AboutCard = styled.div`
  width: 90%;
  max-width: 750px;
  background: #ffffff;
  padding: 30px 35px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  text-align: center;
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
