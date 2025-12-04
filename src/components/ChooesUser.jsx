import { PageTitle, ChooseUserContainer, CardWrapper, Card, IconBox, Title, Button, Overlay } from "../styles/ChooseUserStyles";
import { FaUserShield, FaChalkboardTeacher, FaUserGraduate } from "react-icons/fa";


const ChooseUser = () => {
  return (
    <>
      

      <Overlay />

      <ChooseUserContainer>
        <PageTitle>Signin Portal</PageTitle>

        <CardWrapper>

        

          <Card>
            <IconBox>
              <FaChalkboardTeacher />
            </IconBox>
            <Title>Teacher</Title>
            <Button to="/teacher-signIn">Signin As Teacher</Button>
          </Card>

          <Card>
            <IconBox>
              <FaUserGraduate />
            </IconBox>
            <Title>Student</Title>
            <Button to="/student-signIn">Signin As Student</Button>
          </Card>

        </CardWrapper>
      </ChooseUserContainer>
    </>
  );
};

export default ChooseUser;
