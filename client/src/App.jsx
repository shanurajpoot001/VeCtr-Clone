import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import PageTransition from './components/PageTransition';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Industries from './pages/Industries';
import OurMission from './pages/OurMission';
import RequestCrew from './pages/RequestCrew';
import Apply from './pages/Apply';

function AppRoutes() {
  const location = useLocation();

  return (
    <PageTransition>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/our-mission" element={<OurMission />} />
        <Route path="/request-crew" element={<RequestCrew />} />
        <Route path="/apply" element={<Apply />} />
      </Routes>
    </PageTransition>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <AppRoutes />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}
