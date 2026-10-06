import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import VideoDetails from "./pages/VideoDetails";

import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <BrowserRouter>
      <Navbar onSearch={setSearchTerm} />

      <div className="app-layout">
        <Sidebar />

        <Routes>
          <Route
            path="/"
            element={<Home searchTerm={searchTerm} />}
          />

          <Route
            path="/video/:videoId"
            element={<VideoDetails />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;