import React, { use, useState } from "react";
import {
  AdminSignInContainer,
  LoginBox,
  ImageSection,
  FormSection,
  Heading,
  SubText,
  InputField,
  SubmitButton,
  ExtraLinks,
} from "../styles/AdminSignInStyles";
import { useNavigate } from "react-router-dom";

const AdminSignIn = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();
  const baseurl = import.meta.env.VITE_BASEURL;

  const handleSignIn = () => {
  const featchuser = async() =>{
    try{
      const res = await fetch(`${baseurl}/api/v1/admin/signin/create`,{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          name:name,
          email:email,
          password:password,
          mobile:phone,
          age:age,
          usertype:"admin",
        }),
      });
      const data = await res.json();
       if(data.success === true){
        alert("Admin SignIn Successfully");
        navigate("/admin/dashboard");
      }
      else
      {
        alert("Admin SignIn Failed");
      }
      console.log(data);
    }
    catch(err){
      console.log(err);
    }
  };
  featchuser();
  }

return (
    <AdminSignInContainer>
      <LoginBox>
        <ImageSection>
          
        </ImageSection>

        <FormSection>
          <Heading>ADMIN Signin</Heading>
          <SubText>use your admin account</SubText>

          <InputField
            type="text"
            placeholder="Enter your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <InputField
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputField
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <InputField
            type="text"
            placeholder="Enter your Phone number"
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
            <a href="#">Forget Password?</a>
          </ExtraLinks> */}
        </FormSection>
      </LoginBox>
    </AdminSignInContainer>
  );
};

export default AdminSignIn;
