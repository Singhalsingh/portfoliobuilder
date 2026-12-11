import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./style.css";
import { GoogleOAuthProvider } from '@react-oauth/google'; // Google Provider Import Kiya

ReactDOM.createRoot(document.getElementById("app")).render(
  <React.StrictMode>
    {/* 🔑 Secure Google OAuth Client ID Wrapper */}
    <GoogleOAuthProvider clientId="488520859951-q0jgirdek0ii4kq2s65jjir09d1qno6n.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);
