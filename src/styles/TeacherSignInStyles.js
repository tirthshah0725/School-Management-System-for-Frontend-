// TeacherSignInStyles.js
import styled from "styled-components";
import { Link } from "react-router-dom";

export const TeacherSignInContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(45deg, #FF69B4, #FFA07A, #90EE90);
  padding: 20px;
`;

export const SignInBox = styled.div`
  width: 90%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: linear-gradient(45deg, #FF69B4, #FFA07A, #90EE90);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.4);

  @media screen and (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ImageSection = styled.div`
  background: url("https://media.istockphoto.com/id/1376131442/photo/teacher-with-students-around-explaining-or-teaching-from-book-on-classroom-concept-of-support.jpg?s=612x612&w=0&k=20&c=jLTImrcv12R-5NMTF_XtRwfVYvI62_sIJQJbXBddT3A=")
    center/cover no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;

  h1 {
    color: #ffffff;
    font-size: 32px;
    font-weight: 900;
    text-align: center;
    width: 80%;
  }

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const FormSection = styled.div`
  background: linear-gradient(45deg, #FF69B4, #FFA07A, #90EE90);
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Heading = styled.h2`
  font-size: 32px;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 10px;
`;

export const SubText = styled.p`
  font-size: 16px;
  color: #dce6ff;
  margin-bottom: 25px;
`;

export const InputField = styled.input`
  width: 100%;
  max-width: 360px;
  padding: 12px;
  margin: 10px 0;
  border-radius: 8px;
  border: none;
  outline: none;
  font-size: 15px;
`;

export const SubmitButton = styled(Link)`
  width: 100%;
  max-width: 360px;
  padding: 14px;
  margin-top: 20px;
  border-radius: 30px;
  background: white;
  font-size: 17px;
  font-weight: 700;
  color: linear-gradient(45deg, #FF69B4, #FFA07A, #90EE90);
  text-align: center;
  text-decoration: none;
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
  text-align: right;
  margin-top: 12px;

  a {
    color: #ffffff;
    font-size: 14px;
    margin-left: 10px;
    text-decoration: none;
  }
`;
