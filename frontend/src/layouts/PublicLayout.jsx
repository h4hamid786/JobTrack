import { Outlet } from "react-router-dom"
import Navbar from "../public/Navbar.jsx";
import Footer from "../public/Footer.jsx";

function PublicLayout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default PublicLayout
