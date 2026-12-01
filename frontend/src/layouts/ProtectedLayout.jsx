import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/AuthProvider.jsx";
import { logoutUser } from "../services/auth.js";
import "../assets/Dashboard.css";

function ProtectedLayout() {

    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser();
        setUser(null);
        navigate("/login", { replace: true });
    };

    return (
        <div className="dashboard-layout">

            <aside className="dashboard-sidebar">

                <div className="sidebar-brand">
                    <div className="brand-icon">J</div>
                    <h2>JobTracker</h2>
                </div>

                <div className="sidebar-section">
                    <p className="sidebar-heading">MENU</p>

                    <nav className="sidebar-nav">

                        <NavLink
                            to="/dashboard"
                            end
                            className={({ isActive }) =>
                                isActive ? "nav-link active" : "nav-link"
                            }
                        >
                            <span>▦</span>
                            Overview
                        </NavLink>

                        <NavLink
                            to="/dashboard/all-application"
                            className={({ isActive }) =>
                                isActive ? "nav-link active" : "nav-link"
                            }
                        >
                            <span>▤</span>
                            All Applications
                        </NavLink>

                        <NavLink
                            to="/dashboard/add-application"
                            className={({ isActive }) =>
                                isActive ? "nav-link active" : "nav-link"
                            }
                        >
                            <span>＋</span>
                            Add Application
                        </NavLink>

                    </nav>
                </div>

                <div className="sidebar-bottom">
                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <span>↪</span>
                        Logout
                    </button>
                </div>

            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Manage and track your job applications</p>
                    </div>
                </header>

                <section className="dashboard-content">
                    <Outlet />
                </section>

            </main>

        </div>
    );
}

export default ProtectedLayout;
