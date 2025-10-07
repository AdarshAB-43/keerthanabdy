import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CursorTrail from './components/CursorTrail';
import Landing from './pages/Landing';
import Countdown from './pages/Countdown';
import Memories from './pages/Memories';
import Wish from './pages/Wish';
import Surprise from './pages/Surprise';

function App() {
  return (
    <Router>
      <div className="App">
        <CursorTrail />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/countdown" element={<Countdown />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/wish" element={<Wish />} />
          <Route path="/surprise" element={<Surprise />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;