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
  const [usertype, setUsertype] = useState("");
  const naviget = useNavigate();
  const baseurl = import.meta.env.VITE_BASEURL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || !usertype) {
      alert("Please fill all fields!");
      return;
    }

    console.log({ email, password, usertype });

    try {
      const res = await fetch(
        `${baseurl}/api/v1/admin/signin/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            password,
            usertype,
          }),
        }
      );

      const text = await res.json();
      if(text.success){
        alert("Login Successful!");
        const loggedInUser = text.user;
        sessionStorage.setItem('sessionUser', JSON.stringify({
            _id: loggedInUser._id,
            usertype: loggedInUser.usertype,
        }));
        const navigationState = { state: { user: loggedInUser } };
        if(loggedInUser.usertype === "admin"){
          naviget('/admin/dashboard', navigationState);
        }
        if(loggedInUser.usertype === "teachers"){
          naviget('/teacher/dashboard', navigationState);
        }
        if(loggedInUser.usertype === "students"){
          naviget('/student/dashboard', navigationState);
        }
        console.log("Login Success:", loggedInUser);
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
          <Title>Login</Title>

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
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </InputGroup>

            <InputGroup>
              <Label>User Type:</Label>
              <SelectField
                value={usertype}
                onChange={(e) => setUsertype(e.target.value)}
              >
                <option value="">Select User Type</option>
                <option value="students">Students</option>
                <option value="admin">Admin</option>
                <option value="teachers">Teachers</option>
              </SelectField>
            </InputGroup>

            <ExtraLinks>
              <a href="/forgotpassword">Forget password?</a>
              <a href="/choose-user">Not registered yet?</a>
            </ExtraLinks>

            <SubmitButton type="submit">ENTER</SubmitButton>
          </form>
        </RightSide>
      </LoginBox>
    </LoginContainer>
  );
};

export default Login;
