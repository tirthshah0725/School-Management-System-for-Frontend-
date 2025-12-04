import styled from "styled-components";
import { Link } from "react-router-dom";

export const PageTitle = styled.h1`
  font-size: 42px;
  font-weight: 900;
  background: linear-gradient(90deg, #ff8800, #ff004c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 40px;
  text-align: center;

  @media screen and (max-width: 768px) {
    font-size: 30px;
  }
`;

export const ChooseUserContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100%;
  position: relative;
  z-index: 3;
  padding: 20px;
  background: linear-gradient(45deg, #ff69b4, #ffa07a, #90ee90);
`;

export const CardWrapper = styled.div`
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
  justify-content: center;
`;

export const Card = styled.div`
  background: linear-gradient(45deg, #ff69b4, #ffa07a, #90ee90);
  backdrop-filter: blur(12px);
  padding: 35px 25px;
  border-radius: 18px;
  width: 260px;
  text-align: center;
  border: 2px solid linear-gradient(45deg, #ff69b4, #ffa07a, #90ee90);
  box-shadow: 0 0 15px linear-gradient(45deg, #ff69b4, #ffa07a, #90ee90);
  transition: all 0.35s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-12px);
    box-shadow: 0 0 25px #ff8800, 0 0 40px #ff004c;
  }
`;

export const IconBox = styled.div`
  font-size: 60px;
  color: #fff;
  margin-bottom: 15px;
`;

export const Title = styled.h2`
  font-size: 26px;
  font-weight: bold;
  margin-bottom: 18px;
  color: #fff;
`;

export const Button = styled(Link)`
  background: linear-gradient(45deg, #ff0040, #ff7a00);
  color: white;
  padding: 12px 22px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 16px;
  font-weight: 700;
  box-shadow: 0 0 10px rgba(255, 120, 0, 0.5);

  &:hover {
    background: linear-gradient(45deg, #ff7a00, #ff0040);
  }
`;

export const Overlay = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.55);
  z-index: 1;
`;
