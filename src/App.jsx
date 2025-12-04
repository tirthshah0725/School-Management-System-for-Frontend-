import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from '../src/components/Home.jsx';
import ChooseUesr from '../src/components/ChooesUser.jsx';
import Login from './components/Loging.jsx';
import AdminSignIn from './components/AdminSignin.jsx';
import TeacherSignIn from './components/TeachersSignin.jsx';
import StudentSignIn from './components/StudentsSignin.jsx';
import AboutUs from './components/About.jsx';
import ContactUs from './components/Contact.jsx';
import Forgotpassword from './components/Forgotpassword.jsx';

// This is import All Dashboard.
import AdminDashboard from './pages/Admin/Dashboard.jsx';
import StudentDashboard from './pages/Students/Dashboard.jsx';
import TeacherDashboard from './pages/Teachers/Dashboard.jsx';

//This is import Admin All File.
import Classes from './pages/Admin/Classes.jsx';
import Exam from './pages/Admin/Exam.jsx';
import Attendance from './pages/Admin/Attendance.jsx';
import Performance from './pages/Admin/Performance.jsx';
import Teachers from './pages/Admin/Teachers.jsx';
import Students from './pages/Admin/Students.jsx';
import Assignments from './pages/Admin/Assigment.jsx';
import Library from './pages/Admin/Library.jsx';
import EventCalender from './pages/Admin/EventCalender.jsx';
import SettingsProfile from './pages/Admin/SettingsProfile.jsx';
import Announcement from './pages/Admin/Announcement.jsx';

//This is import Student All File.
import StudentAssignments from './pages/Students/Assigment.jsx';
import AnnouncementSection from './pages/Students/Announcement.jsx';
import ExamSection from './pages/Students/Exam.jsx';
import PerformanceSection from './pages/Students/Performance.jsx';
import ProfileSection from './pages/Students/Profile.jsx';
import LibrarySection from './pages/Students/Library.jsx';
import AttendanceSection from './pages/Students/Attendance.jsx';

//This is import Teacher All File.
import CheckAnnouncementSection from './pages/Teachers/Announcement.jsx';
import ClassSection from './pages/Teachers/Classes.jsx';
import StudentSection from './pages/Teachers/Students.jsx';
import TeacherSection from './pages/Teachers/Teachers.jsx';
import CheckPerformanceSection from './pages/Teachers/Performance.jsx';
import EventSection from './pages/Teachers/Event.jsx';
import TeacherProfileSection from './pages/Teachers/Profile.jsx';
import AssignmentSection from './pages/Teachers/Assigment.jsx';
import CheckAttendanceSection from './pages/Teachers/Attendance.jsx';
import CheckExamSection from './pages/Teachers/Exam.jsx';


function App() {
  return (
   <Router>
    <Routes>
      <Route path='/' element = {<Home/>}/>
      <Route path='/choose-user' element = {<ChooseUesr/>}/>
      <Route path='/loging' element = {<Login/>}/>
      <Route path='/about' element = {<AboutUs/>}/>
      <Route path='/contact' element = {<ContactUs/>}/>
      <Route path='/forgotpassword' element = {<Forgotpassword/>}/>

      {/* All the sigin page */}
      <Route exact path='/admin-signIn' element = {<AdminSignIn/>}/>
      <Route exact path='/teacher-signIn' element = {<TeacherSignIn/>}/>
      <Route exact path='/student-signIn' element = {<StudentSignIn/>}/>

      {/* All the dashboard section */}
      <Route exact path='/admin/dashboard' element = {<AdminDashboard/>}/>
      <Route exact path='/student/dashboard' element = {<StudentDashboard/>}/>
      <Route exact path='/teacher/dashboard' element = {<TeacherDashboard/>}/>

      {/* Admin sections here */}
      <Route exact path='/admin/classes' element = {<Classes/>}/>
      <Route exact path='/admin/exams' element = {<Exam />}/>
      <Route exact path='/admin/attendance' element = {< Attendance/>}/>
      <Route exact path='/admin/performance' element = {<Performance/>}/>
      <Route exact path='/admin/teachers' element = {<Teachers/>}/>
      <Route exact path='/admin/students' element = {<Students/>}/>
      <Route exact path='/admin/assignments' element = {<Assignments/>}/>
      <Route exact path='/admin/library' element = {<Library/>}/>
      <Route exact path='/admin/communication' element = {<Announcement/>}/>
      <Route exact path='/admin/events' element = {<EventCalender/>}/>
      <Route exact path='/admin/settings' element = {<SettingsProfile/>}/>

      {/* Students Section */}
      <Route exact path="/student/assignments" element={<StudentAssignments />} />
      <Route exact path="/student/exams" element={<ExamSection />} />
      <Route exact path="/student/performance" element={<PerformanceSection />} />
      <Route exact path="/student/attendance" element={<AttendanceSection />} />
      <Route exact path="/student/library" element={<LibrarySection />} />
      <Route exact path="/student/communication" element={<AnnouncementSection/>} />
      <Route exact path="/student/settings" element={<ProfileSection />} />

      {/* Teachers sections here */}
      <Route exact path="/teacher/classes" element={<ClassSection />} />
      <Route exact path="/teacher/students" element={<StudentSection />} />
      <Route exact path="/teacher/teachers" element={<TeacherSection />} />
      <Route exact path="/teacher/assignments" element={<AssignmentSection />} />
      <Route exact path="/teacher/exams" element={<CheckExamSection />} />
      <Route exact path="/teacher/performance" element={<CheckPerformanceSection />} />
      <Route exact path="/teacher/attendance" element={<CheckAttendanceSection />} />
      <Route exact path="/teacher/communication" element={<CheckAnnouncementSection />} />
      <Route exact path="/teacher/events" element={<EventSection />} />
      <Route exact path="/teacher/settings" element={<TeacherProfileSection/>} />

    </Routes>
   </Router>
  )
}

export default App;

