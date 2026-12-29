import "./App.css";
import Footer from "./MyComponents/Footer";
import Progress from "./MyComponents/Progress";
import Header from "./MyComponents/Header";
import Subject from "./MyComponents/Subject";
import Company from "./MyComponents/Company";
import Login from "./MyComponents/Login";
import Signin from "./MyComponents/Signin";
import ProblemTracker from "./MyComponents/ProblemTracker";
import { useState, useEffect } from "react";
import { Navigate ,BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardStats from "./MyComponents/DashboardStats ";
import ProtectedRoutes from "./MyComponents/ProtectedRoute";
function App() {
  const [overallProgress, setOverallProgress] = useState(0);
  const [username, setUsername] = useState(
    localStorage.getItem("username") || "",
  );
  const updateOverallProgress = (value) => {
    setOverallProgress(value);
  };
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/health`)
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((error) => console.log(error));
  }, []);
  const [statsRefresh, setStatsRefresh]=useState(0);
  const refreshDashboardStats=()=>{
    setStatsRefresh((prev)=>prev+1);
  }
  // useEffect(()=>{
  //   localStorage.setItem("overallProgress",JSON.stringify(updateOverallProgress))
  //   console.log(updateOverallProgress)
  // },[updateOverallProgress])
  return (
    <>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Signin />
                {/* <Login/> */}
                <Footer />
              </>
            }
          />
          <Route
            path="/login"
            element={
              <>
                {/* <Signin/> */}
                <Login updateUsername={setUsername} />
                <Footer />
              </>
            }
          />
          <Route
            path="/problem"
            element={
              <ProtectedRoutes>
              <>
                <Header username={username} updateUsername={setUsername} />
                <ProblemTracker />
                <Footer />
              </>
              </ProtectedRoutes>
            }
          />
          <Route
            path="/loggedin"
            element={
              <ProtectedRoutes>
              <>
                <Header username={username} updateUsername={setUsername} />
                <DashboardStats refresh={statsRefresh}/>
                <Progress p={overallProgress} />
                <Subject updateOverallProgress={updateOverallProgress} refreshDashboardStats={refreshDashboardStats} />
                <Company refreshDashboardStats={refreshDashboardStats}/>
                <Footer />
              </>
             </ProtectedRoutes>
            }
          />
          <Route
            path="/company"
            element={
              <ProtectedRoutes>
              <>
                <Header username={username} updateUsername={setUsername} />
                <Company />
              </>
              </ProtectedRoutes>
            }
          />
          <Route
            path="/subject"
            element={
              <ProtectedRoutes>
              <>
                <Header username={username} updateUsername={setUsername} />
                <Subject updateOverallProgress={updateOverallProgress} />
              </>
              </ProtectedRoutes>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
