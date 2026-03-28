import React from "react";
import StudentDash from "./pages/Student/StudentDash";
import Navcondition from "./components/navbar/Navcondition";
import { Routes, Route } from "react-router-dom";
import TeacherDash from "./pages/Teacher/TeacherDash";
import ErrorPage from "./pages/otherPage/ErrorPage";
import Students from "./pages/otherPage/Students";
import Faculty from "./pages/otherPage/Faculty";
import PeendingClass from "./pages/otherPage/PeendingClass";
import Extraclass from "./pages/otherPage/Extraclass";
import TodayClass from "./pages/otherPage/TodayClass";
import LogIn from "./pages/login/login";
import { useLocation } from "react-router-dom";

const App = () => {
  const location = useLocation();
  const islogin = location.pathname === "/";

  return (
    <>
      {islogin ? (
        <div className="h-screen flex  justify-center bg-radial bg-center from-white via-blue-500 to-blue-900 to-90% items-center w-screen ">
          <div className="w-screen relative h-full lg:w-220 lg:h-170 md:w-screen md:h-screen sm:w-screen sm:h-full  flex flex-col  items-center  bg-yellow-50 overflow-hidden sm-rounded-0 lg:rounded-2xl border-0   rounded-0">
            <Routes>
              <Route path="/" element={<LogIn />} />
            </Routes>
          </div>
        </div>
      ) : (
        <div className="h-screen flex justify-center bg-radial bg-center from-white via-blue-500 to-blue-900 to-90% items-center w-screen ">
          <div className="w-screen relative h-full lg:w-220 lg:h-170 md:w-screen md:h-screen sm:w-screen sm:h-full  flex   bg-gray-300 overflow-hidden sm-rounded-0 md:rounded-2xl border-0 lg:border-2 lg:border-gray-300 rounded-0">
            <Navcondition></Navcondition>
            <Routes>
              <Route path="/" element={<LogIn />} />
              <Route path="/studentDash" element={<StudentDash />} />
              <Route path="/teacherDash" element={<TeacherDash />} />
              <Route path="/students" element={<Students />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/pending_class" element={<PeendingClass />} />
              <Route path="/extra_class" element={<Extraclass />} />
              <Route path="/today_class" element={<TodayClass />} />

              <Route path="*" element={<ErrorPage />} />
            </Routes>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
