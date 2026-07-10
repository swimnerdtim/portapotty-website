import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Norfolk from './pages/Norfolk';
import VirginiaBeach from './pages/VirginiaBeach';
import Chesapeake from './pages/Chesapeake';
import Suffolk from './pages/Suffolk';
import Construction from './pages/Construction';
import Events from './pages/Events';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/norfolk" element={<Norfolk />} />
            <Route path="/virginia-beach" element={<VirginiaBeach />} />
            <Route path="/chesapeake" element={<Chesapeake />} />
            <Route path="/suffolk" element={<Suffolk />} />
            <Route path="/construction" element={<Construction />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
