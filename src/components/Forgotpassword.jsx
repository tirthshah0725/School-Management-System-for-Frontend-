import React, { useState } from "react";
import {
  LoginContainer,
  LoginBox,
  LeftSide,
  RightSide,
  Title,
  QuoteText,
  InputGroup,
  InputField,
  Label,
  SelectField,
  SubmitButton,
  ExtraLinks,
} from "../styles/LoginStyles";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setcPassword] = useState("");

  const naviget = useNavigate();
  const baseurl = import.meta.env.VITE_BASEURL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || !cpassword) {
      alert("Please fill all fields!");
      return;
    }
    if(password !== cpassword){
      alert("Password and Confirm Password do not match!");
      return;
    }

    console.log({ email, password, cpassword });

    try {
      const res = await fetch(
        `${baseurl}/api/v1/admin/signin/forgotpassword`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            password,
            cpassword,
          }),
        }
      );

      const text = await res.json();

      if(text.success){
        alert("Password Update Successful!");
        naviget('/loging');
      }
      else{
        alert(text.message);
      }

     

    } catch (err) {
      console.error("Fetch Error:", err);
      alert("Network Error. Check backend server.");
    }
  };

  return (
    <LoginContainer>
      <LoginBox>
        <LeftSide>
          <QuoteText></QuoteText>
        </LeftSide>

        <RightSide>
          <Title>ForgotPassword</Title>

          <p style={{ textAlign: "center", marginBottom: "20px", color: "#fff" }}>
            or use your email account
          </p>

          <form onSubmit={handleSubmit}>
            <InputGroup>
              <Label>Email:</Label>
              <InputField
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </InputGroup>

            <InputGroup>
              <Label>Password:</Label>
              <InputField
                type="password"
                placeholder="Enter your new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </InputGroup>
            <InputGroup>
              <Label>Confirm Password:</Label>
              <InputField
                type="password"
                placeholder="Enter your confirm password"
                value={cpassword}
                onChange={(e) => setcPassword(e.target.value)}
              />
            </InputGroup>

          

            <ExtraLinks>
              <a href="/loging">Remember A Password</a>
              
            </ExtraLinks>

            <SubmitButton type="submit">ENTER</SubmitButton>
          </form>
        </RightSide>
      </LoginBox>
    </LoginContainer>
  );
};

export default Login;
