import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css"; // 🔥 BẮT BUỘC

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(<App />);
