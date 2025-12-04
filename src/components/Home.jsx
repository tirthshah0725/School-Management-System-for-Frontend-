
import { Navbar, Logo, NavigationLinks, NavLink, ButtonsContainer, LoginButton, GuestButton, HomeContainer, SchoolInfo, SchoolImage, Title, LoremTextContainer, AdminRegisterLink} 
from '../styles/styles'
import { LoremIpsum } from 'lorem-ipsum';
import bg from "../assets/bg.png";
import bg1 from "../assets/bg1.png";
import { Link, useNavigate } from 'react-router-dom'; 
import bgvid from "../assets/bgvid.mp4";



const lorem = new LoremIpsum();

const Home = () => {
    const navigate = useNavigate();
    const LoremText = lorem.generateParagraphs(1)
    
    const handleLogingclick = () =>{
        navigate('/choose-user')
    }
    const handleLogingclickforloging = () =>{
        navigate('/loging')
    }
    return(
        <>
        <video
        autoPlay
        loop
        muted
        id="bgVideo"
        style={{
          position: "fixed",
          right: 0,
          bottom: 0,
          minWidth: "100%",
          minHeight: "100%",
          zIndex: -1,
          objectFit: "cover"
        }}
      >
        <source src={bgvid} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
        <Navbar>
            <Logo src={bg1} alt='Logo'/>
            <NavigationLinks>
                <NavLink href="/about">About Us</NavLink>
                <NavLink href="/contact">Contact Us</NavLink>
            </NavigationLinks>
            <ButtonsContainer>
                <LoginButton onClick={handleLogingclick}>Sign In</LoginButton>
                <GuestButton onClick={handleLogingclickforloging }>Login</GuestButton>
            </ButtonsContainer>
        </Navbar>
        <HomeContainer>
            <SchoolInfo>
                <Title>School Managment System</Title>
                <LoremTextContainer>
                    <p>{LoremText}</p>
                </LoremTextContainer>
                
            </SchoolInfo>
        
        </HomeContainer>
        </>
    )
}

export default Home;