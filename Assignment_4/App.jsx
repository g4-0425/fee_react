import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./Home";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {

    const [user, setUser] = useState(null);

    function handleLogin(name, password) {

        if (name.trim() !== "" && password.trim() !== "") {
            setUser(name);
            return true;
        }

        return false;
    }

    function handleLogout() {
        setUser(null);
    }

    return (
        <Routes>

            <Route path="/" element={<Home />} />

            <Route
                path="/login"
                element={
                    user ?
                    <Navigate to="/dashboard" /> :
                    <Login onLogin={handleLogin} />
                }
            />

            <Route
                path="/dashboard/*"
                element={
                    user ?
                    <Dashboard user={user} onLogout={handleLogout} /> :
                    <Navigate to="/login" />
                }
            />

        </Routes>
    );
}

export default App;