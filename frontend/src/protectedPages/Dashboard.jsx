import { useContext } from "react";
import {UserContext} from "../context/AuthProvider.jsx";

function Dashboard() {

    const { user } = useContext(UserContext);

    return (
        <div>
            <h1>Welcome to User Dashboard</h1>

            {user && (
                <div>
                    <h2>Welcome, {user.name}</h2>
                    <p>Email: {user.email}</p>
                </div>
            )}
        </div>
    )
}

export default Dashboard;
