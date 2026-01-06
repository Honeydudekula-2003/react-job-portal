import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import JobDetails from "./Pages/Jobdetails";
import ApplyJob from "./Pages/Applyjob";
import Navbar from "./Components/Navbar";

function App() {
  return (
    <>
    <Navbar />
    <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/job/:id" element={<JobDetails />} />
     <Route path="/apply/:id" element={<ApplyJob />} />
     </Routes>
    </>
  );
}

export default App;