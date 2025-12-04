import React, { useState } from "react";
import {
  TeacherSignInContainer,
  SignInBox,
  ImageSection,
  FormSection,
  Heading,
  SubText,
  InputField,
  SubmitButton,
  ExtraLinks,
  
} from "../styles/TeacherSignInStyles";

import { useNavigate } from "react-router-dom";

const TeachersSignIn = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const baseurl = import.meta.env.VITE_BASEURL;
  const navigate = useNavigate();
  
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
            usertype: "teachers",
          }),
        }
      );

      const data = await res.json();
      console.log(data);

      if (data.success === true) {
        alert("Teacher Registered Successfully!");
        navigate("/loging");
      } else {
        alert(data.message || "Teacher Sign-In Failed");
      }
    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <TeacherSignInContainer>
      <SignInBox>
        <ImageSection>
          
        </ImageSection>

        <FormSection>
          <Heading>Teacher Sign In</Heading>
          <SubText>Create your teacher account</SubText>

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

      
        </FormSection>
      </SignInBox>
    </TeacherSignInContainer>
  );
};

export default TeachersSignIn;


