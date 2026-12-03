import "./App.css";
import Footer from "./MyComponents/Footer";
import Progress from "./MyComponents/Progress";
import Header from "./MyComponents/Header";
import Subject from "./MyComponents/Subject";
import Company from "./MyComponents/Company";
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
  const [overallProgress, setOverallProgress] = useState(0);
  const updateOverallProgress = (value) => {
    setOverallProgress(value);
  };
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
                <Header />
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
