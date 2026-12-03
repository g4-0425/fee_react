import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {

    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e) {

        e.preventDefault();

        if (onLogin(name, password)) {
            navigate("/dashboard");
        }

    }

    return (
        <div className="login-page">

            <form className="login-card" onSubmit={handleSubmit}>

                <h1>Sign In</h1>

                <p className="login-subtitle">
                    Enter your account details
                </p>

                <label>Name</label>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" className="submit-btn">
                    Sign In
                </button>

            </form>

        </div>
    );
}

export default Login;