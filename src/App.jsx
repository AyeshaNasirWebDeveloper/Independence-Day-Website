import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Quotes from './components/Quotes';
import Celebration from './components/Celebration';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Header />
      <Hero />
      <Timeline />
      <Gallery />
      <Quotes />
      <Celebration />
      <Footer />
    </div>
  );
}

export default App;