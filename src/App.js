import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <nav style={{ padding: '1em', background: '#333' }}>
        <Link to="/" style={{ margin: '1em', color: '#fff' }}>Home</Link>
        <Link to="/about" style={{ margin: '1em', color: '#fff' }}>About</Link>
        <Link to="/contact" style={{ margin: '1em', color: '#fff' }}>Contact</Link>
      </nav>
      <div style={{ padding: '2em' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
