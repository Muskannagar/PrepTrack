import "./App.css";
import Footer from "./MyComponents/Footer";
import Progress from "./MyComponents/Progress";
import Header from "./MyComponents/Header";
import Subject from "./MyComponents/Subject";
import Company from "./MyComponents/Company";
import Login from "./MyComponents/Login";
import Signin from "./MyComponents/Signin";
import { useState , useEffect} from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
  const [overallProgress, setOverallProgress] = useState(0);
  const [username, setUsername]=useState("");
  const updateOverallProgress = (value) => {
    setOverallProgress(value);
  };
  useEffect(()=>{
    fetch("http://localhost:5000/api/health")
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((error) => console.log(error));
  }, []
  );
  
  // useEffect(()=>{
  //   localStorage.setItem("overallProgress",JSON.stringify(updateOverallProgress))
  //   console.log(updateOverallProgress)
  // },[updateOverallProgress])
  return (
    <>
      <Router>
        <Routes>
          <Route path="/"
           element={
              <>
                <Signin/>
                {/* <Login/> */}
                <Footer />
              </>
            } />
          <Route path="/login"
           element={
              <>
                {/* <Signin/> */}
                <Login updateUsername={setUsername}/>
                <Footer />
              </>
            } />
        <Route path="/loggedin"
           element={
              <>
                <Header username={username} /> 
                <Progress p={overallProgress} />
                <Subject updateOverallProgress={updateOverallProgress} />
                <Company />
                <Footer />
              </>
            } />
            <Route path="/company"
           element={
             <>
             <Header />
                <Company />
              </>
            } />
            <Route path="/subject"
           element={
             <>
             <Header />
              <Subject updateOverallProgress={updateOverallProgress} />
                
              </>
            } />
            </Routes>
      </Router>
    </>
  );
}

export default App;
