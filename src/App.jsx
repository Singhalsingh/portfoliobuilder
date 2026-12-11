import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import HomePage from "./homepage";
import CreatePortfolio from "./create";
import Login from "./login";
import Register from "./register";
import Dashboard from "./dashboard";
import Templates from "./templates";
import Editor from "./editor";
import MyPortfolio from "./myportfolio";
import PublicPortfolio from "./publicPortfolio";
import QualityScore from "./components/QualityScore";
import ResumeBuilder from "./ResumeBuilder";
import JobMatcher from "./jobMatcher"; // ✅ Fixed casing: 'j' is small
import Analytics from "./analytics"; // ✅ Fixed casing: 'a' is small
import Settings from "./settings";
import PortfolioForm from "./PortfolioForm"; // ✅ Fixed casing: 'F' is capital

// ================= PROTECTED ROUTE =================

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

// ================= MAIN APP =================

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* PUBLIC ROUTES */}
                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/portfolio/:username"
                    element={<PublicPortfolio />}
                />

                {/* PUBLIC BROWSING ROUTES */}
                <Route
                    path="/create"
                    element={<CreatePortfolio />}
                />

                <Route
                    path="/templates"
                    element={<Templates />}
                />

                <Route
                    path="/template"
                    element={<Navigate to="/templates" replace />}
                />

                {/* PROTECTED ROUTES */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/form"
                    element={
                        <ProtectedRoute>
                            <PortfolioForm />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/editor"
                    element={
                        <ProtectedRoute>
                            <Editor />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/myportfolio"
                    element={
                        <ProtectedRoute>
                            <MyPortfolio />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/qualityscore"
                    element={
                        <ProtectedRoute>
                            <QualityScore />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/resume-builder"
                    element={
                        <ProtectedRoute>
                            <ResumeBuilder />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/job-matcher"
                    element={
                        <ProtectedRoute>
                            <JobMatcher />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/analytics"
                    element={
                        <ProtectedRoute>
                            <Analytics />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/settings"
                    element={
                        <ProtectedRoute>
                            <Settings />
                        </ProtectedRoute>
                    }
                />

                {/* 404 PAGE */}
                <Route
                    path="*"
                    element={
                        <div
                            style={{
                                padding: "40px",
                                color: "#e5e7eb",
                                background: "#020304",
                                minHeight: "100vh"
                            }}
                        >
                            <h1>404 - Page Not Found</h1>
                            <a
                                href="/"
                                style={{ color: "#38bdf8" }}
                            >
                                Return Home
                            </a>
                        </div>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
