import  Allen from "./assets/Components/Allen";
import Courses from "./assets/Components/Courses";
import Scholarships from "./assets/Components/Scholarships";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbars from "./assets/Components/Navbars";
import Aboutus from "./assets/Components/Aboutus";
import TestSeries from "./assets/Components/TestSeries"
import Studymaterials from "./assets/Components/Studymaterials"
import Login from "./assets/Components/Login";
import Talktous from "./assets/Components/Talktous";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navbars />}>
            <Route index element={<Allen />} />
            <Route path="/Courses" element={<Courses />} />
            <Route path="/Scholarships" element={<Scholarships />} />
            <Route path="/Studymaterials" element={<Studymaterials />} />
            <Route path="/TestSeries" element={<TestSeries />} />
            <Route path="/Aboutus" element={<Aboutus />} />
            <Route path="/Talktous" element={<Talktous />} />
            <Route path="/Login" element={<Login />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;