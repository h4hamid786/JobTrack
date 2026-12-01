import { Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout.jsx";
import Home from "./publicPages/Home.jsx"
import Login from "./publicPages/Login.jsx";
import Register from "./publicPages/Register.jsx";
import Dashboard from "./protectedPages/Dashboard.jsx"
import ProtectedLayout from "./layouts/ProtectedLayout.jsx"
import ProtectedRoute from "./layouts/ProtectedRoute.jsx";
import PublicRoute from "./layouts/PublicRoute.jsx";
import AllApplication from "./protectedPages/AllApplication.jsx";
import AddApplication from "./protectedPages/AddApplication.jsx"
import UpdateApplication from "./protectedPages/UpdateApplication.jsx";
import ForgotPassword from "./publicPages/ForgotPassword.jsx";
import VerifyOTP from "./publicPages/VerifyOTP.jsx";
import ResetPassword from "./publicPages/ResetPassword.jsx";
function App() {
  return (
    <div>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route element={<PublicRoute/>}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/verify-otp" element = {<VerifyOTP />} />
            <Route path="reset-password" element = {<ResetPassword />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<ProtectedLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="all-application" element={<AllApplication />} />
            <Route path="add-application" element={<AddApplication />} />
            <Route path="update-application/:id" element={<UpdateApplication />} />

          </Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App
