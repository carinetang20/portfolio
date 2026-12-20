import Home from "./Home";
import Contact from "./Contact";
import Project from "./Project";
import Techstack from "./Techstack";

function App() {
  return (
    <div className="app-shell app-shell--single">
      <main>
        <Home />
        <Techstack />
        <Project />
        <Contact />
      </main>
    </div>
  );
}

export default App;
