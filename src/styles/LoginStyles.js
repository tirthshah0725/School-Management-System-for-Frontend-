import styled from "styled-components";

export const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(45deg, #ff69b4, #ffa07a, #90ee90);
  padding: 20px;
`;

export const LoginBox = styled.div`
  width: 90%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: linear-gradient(45deg, #ff69b4, #ffa07a, #90ee90);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.4);

  @media screen and (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const LeftSide = styled.div`
  background: url("https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?cs=srgb&dl=pexels-pixabay-207692.jpg&fm=jpg")
    center/cover no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const QuoteText = styled.h2`
  color: #ffffff;
  font-size: 28px;
  font-weight: 800;
  text-align: center;
  width: 80%;
`;

export const RightSide = styled.div`
  background: linear-gradient(45deg, #ff69b4, #ffa07a, #90ee90);
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Title = styled.h1`
  font-size: 35px;
  color: #fff;
  font-weight: 900;
  margin-bottom: 15px;
  text-align: center;
`;

export const InputGroup = styled.div`
  width: 100%;
  max-width: 360px;
  margin-bottom: 12px;
`;

export const Label = styled.label`
  color: #fff;
  font-size: 14px;
`;

export const InputField = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  margin-top: 5px;
  border: none;
  outline: none;
  font-size: 15px;
`;

export const SelectField = styled.select`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  margin-top: 5px;
  outline: none;
  border: none;
  font-size: 15px;
  background: white;
`;

export const SubmitButton = styled.button`
  width: 100%;
  max-width: 360px;
  padding: 14px;
  margin-top: 20px;
  border-radius: 30px;
  background: white;
  font-size: 17px;
  font-weight: 700;
  color: #444;
  border: none;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    opacity: 0.85;
    transform: translateY(-2px);
  }
`;

export const ExtraLinks = styled.div`
  width: 100%;
  max-width: 360px;
  display: flex;
  justify-content: space-between;
  margin: 10px 0 15px 0;

  a {
    color: #fff;
    text-decoration: none;
    font-size: 14px;
  }

  a:hover {
    text-decoration: underline;
  }
`;
