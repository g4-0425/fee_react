import {
    Link,
    Routes,
    Route,
    Navigate,
    useNavigate
} from "react-router-dom";

import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";

function Dashboard({ user, onLogout }) {

    const navigate = useNavigate();

    function handleLogout() {
        onLogout();
        navigate("/");
    }

    return (

        <div className="dashboard">

            <header className="navbar dashboard-navbar">

                <h2 className="logo">
                    <span className="logo-icon">D</span>
                    DisplayApp
                </h2>

                <nav className="nav-links">

                    <Link to="/dashboard/page1">Page 1</Link>

                    <Link to="/dashboard/page2">Page 2</Link>

                    <Link to="/dashboard/page3">Page 3</Link>

                </nav>

                <div className="user-section">

                    <span className="username">{user}</span>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </header>

            <main className="dashboard-content">

                <Routes>

                    <Route
                        index
                        element={
                            <h1 className="display-heading">
                                Display
                            </h1>
                        }
                    />

                    <Route path="page1" element={<Page1 />} />

                    <Route path="page2" element={<Page2 />} />

                    <Route path="page3" element={<Page3 />} />

                    <Route
                        path="*"
                        element={<Navigate to="/dashboard" />}
                    />

                </Routes>

            </main>

        </div>

    );
}

export default Dashboard;