import React, { useState } from "react";
import {
  StudentSignInContainer,
  LoginBox,
  ImageSection,
  FormSection,
  Heading,
  SubText,
  InputField,
  SubmitButton,
  ExtraLinks,
} from "../styles/StudentSignInStyles";

import { useNavigate } from "react-router-dom";

const StudentsSignIn = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");

  const navigate = useNavigate();
  const baseurl = import.meta.env.VITE_BASEURL;
  const handleSignIn = async () => {
    try {
      const res = await fetch(
        `${baseurl}/api/v1/admin/signin/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
            mobile: phone,
            age,
            usertype: "students",
          }),
        }
      );

      const data = await res.json();
      console.log(data);

      if (data.success === true) {
        alert("Student Registered Successfully!");
        navigate("/loging");
      } else {
        alert(data.message || "Student Sign-In Failed");
      }
    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <StudentSignInContainer>
      <LoginBox>
        <ImageSection>
         
        </ImageSection>

        <FormSection>
          <Heading>Student Sign In</Heading>
          <SubText>Create your student account</SubText>

          <InputField
            type="text"
            placeholder="Enter your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <InputField
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputField
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <InputField
            type="text"
            placeholder="Enter your Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <InputField
            type="number"
            placeholder="Enter your Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <SubmitButton to="" onClick={handleSignIn}>
            SIGN IN
          </SubmitButton>

          {/* <ExtraLinks>
            <a href="#">Forgot Password?</a>
          </ExtraLinks> */}
        </FormSection>
      </LoginBox>
    </StudentSignInContainer>
  );
};

export default StudentsSignIn;
