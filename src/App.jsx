import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navigation />
      <Hero />
      <Experience />
      <Skills />
      <Education />
      <Contact />

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Kirana JP. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
