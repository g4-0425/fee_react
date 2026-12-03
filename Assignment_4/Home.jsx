import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    return (
        <div className="home-page">

            <header className="navbar">

                <h2 className="logo">
                    <span className="logo-icon">D</span>
                    DisplayApp
                </h2>

                <button
                    className="login-btn"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>

            </header>

            <main className="home-content">

                <h1>This is Home Page</h1>
                <p>Welcome to DisplayApp</p>

            </main>

        </div>
    );
}

export default Home;