import {lazy,StrictMode,Suspense} from "react" ; 
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import { AuthSessionInitializer } from "./session.jsx";
import {SignIn} from "./SignIn.jsx";
import {SignUp} from "./SignUp.jsx";

const Home = lazy(() => import("./Home"));
const Students = lazy(() => import("./Students"));
// const AddForm = lazy(() => import("./AddForm"));
// const UpdateForm = lazy(() => import("./UpdateForm"));

import {Protected} from "./Protected.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Router>
            <AuthSessionInitializer/>
            <ToastContainer
                position="top-right"
                autoClose={2500}
                theme="colored"
               hideProgressBar={true}
            />

            <Suspense fallback={<p>Loading...</p>}>
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/login" element={<Students />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route element={<Protected />} >
                     <Route path="/students" element={<Students />} />
                       </Route>

                    {/* <Route path="/add" element={<AddForm />} />
                    <Route path="/update/:id" element={<UpdateForm />} /> */}

                    <Route path="/logout" element={<Home />} />
                </Routes>
            </Suspense>
        </Router>
    </StrictMode>
);