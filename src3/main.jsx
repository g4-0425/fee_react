
import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

import { AuthSessionInitializer } from "./session.jsx";
import { SignIn } from "./SignIn.jsx";
import { SignUp } from "./SignUp.jsx";
import { Protected } from "./Protected.jsx";
import { useAuthStore } from "./useAuthStore";

const Home = lazy(() => import("./Home"));
const StudentsApp = lazy(() => import("./studentsApp"));
const AddForm = lazy(() => import("./AddForm"));
const UpdateForm = lazy(() => import("./UpdateForm"));

function AdminOnly() {
    const user = useAuthStore((state) => state.user);
    const isAdmin = user?.app_metadata?.role === "admin";

    return isAdmin
        ? <Outlet />
        : <Navigate to="/students" replace />;
}

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Router>
            <AuthSessionInitializer />

            <ToastContainer
                position="top-right"
                autoClose={2500}
                theme="colored"
                hideProgressBar={true}
            />

            <Suspense fallback={<p>Loading...</p>}>
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />

                    <Route element={<Protected />}>
                        <Route
                            path="/students"
                            element={<StudentsApp />}
                        />

                        <Route element={<AdminOnly />}>
                            <Route path="/add" element={<AddForm />} />
                            <Route
                                path="/update/:id"
                                element={<UpdateForm />}
                            />
                        </Route>
                    </Route>

                    <Route
                        path="/login"
                        element={<Navigate to="/signin" replace />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>
            </Suspense>
        </Router>
    </StrictMode>
);
