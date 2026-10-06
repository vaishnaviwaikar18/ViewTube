import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Navbar onSearch={setSearchTerm} />

      <div className="app-layout">
        <Sidebar />
        <Home searchTerm={searchTerm} />
      </div>
    </>
  );
}

export default App;