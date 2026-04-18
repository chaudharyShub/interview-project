import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Dashboard from "./components/Dashboard";
import SearchModal from "./components/SearchModal";
import "./App.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className={`app ${collapsed ? "app--collapsed" : "app--expanded"}`}>
      <Sidebar collapsed={collapsed} />
      <div className="app__main">
        <TopBar
          onToggleSidebar={() => setCollapsed((c) => !c)}
          onOpenSearch={() => setSearchOpen(true)}
        />
        <Dashboard />
      </div>
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </div>
  );
}

export default App;
