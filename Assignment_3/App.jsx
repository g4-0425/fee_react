
import { useState } from "react";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import Article from "./Article";
import Footer from "./Footer";

import "./App.css";

function App() {
  const [dark, setDark] = useState(false);

  function toggleDark() {
    setDark(!dark);
  }

  return (
    <div className={`app ${dark ? "dark" : ""}`}>

      <Sidebar />

      <Navbar
        dark={dark}
        onDarkToggle={toggleDark}
      />

      <MainContent />

      <Article />

      <Footer />

    </div>
  );
}

export default App;
