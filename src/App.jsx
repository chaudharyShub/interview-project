import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`app ${collapsed ? "app--collapsed" : "app--expanded"}`}>
      <Sidebar collapsed={collapsed} />
      <div className="app__main">
        <TopBar onToggleSidebar={() => setCollapsed((c) => !c)} />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
