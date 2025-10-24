import { useState } from "react";
import { BookOpen, Code2, Lightbulb, Menu, X } from "lucide-react";
import "./App.css";
import SOLIDPrinciples from "./components/SOLIDPrinciples";
import CleanCodePatterns from "./components/CleanCodePatterns";
import RealCases from "./components/RealCases";
import Introduction from "./components/Introduction";

type Section = "intro" | "solid" | "patterns" | "cases";

function App() {
  const [activeSection, setActiveSection] = useState<Section>("intro");
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = [
    { id: "intro" as Section, label: "Introducción", icon: BookOpen },
    { id: "solid" as Section, label: "SOLID", icon: Code2 },
    { id: "patterns" as Section, label: "Patrones", icon: Lightbulb },
    { id: "cases" as Section, label: "Casos Reales", icon: Lightbulb },
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <img src="/logo.png" alt="SpeedLearningWeek Logo" className="company-logo" />
            <div className="header-titles">
              <div className="company-name">SpeedLearningWeek</div>
              <h1 className="logo">
                <Code2 size={24} />
                <span>Clean Code & SOLID</span>
              </h1>
            </div>
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <div className="container">
        <nav className={`sidebar ${menuOpen ? "open" : ""}`}>
          <ul className="nav-list">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <li key={section.id}>
                  <button
                    className={`nav-button ${activeSection === section.id ? "active" : ""}`}
                    onClick={() => {
                      setActiveSection(section.id);
                      setMenuOpen(false);
                    }}
                  >
                    <Icon size={20} />
                    <span>{section.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className="main-content">
          {activeSection === "intro" && <Introduction />}
          {activeSection === "solid" && <SOLIDPrinciples />}
          {activeSection === "patterns" && <CleanCodePatterns />}
          {activeSection === "cases" && <RealCases />}
        </main>
      </div>
    </div>
  );
}

export default App;
