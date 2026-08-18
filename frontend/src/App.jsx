import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome/Welcome";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import CustomerHome from "./pages/CustomerHome/CustomerHome";
import ProfessionalProfile from "./pages/ProfessionalProfile/ProfessionalProfile";
import Booking from "./pages/Booking/Booking";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Welcome />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/customer" element={<CustomerHome />} />

        <Route
          path="/professional"
          element={<ProfessionalProfile />}
        />

        <Route
          path="/booking"
          element={<Booking />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;