import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './Pages/home';
import { DiscussionsPage } from './Pages/Discussions';
import { DownloadsPage } from './Pages/Downloads';

export function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-950 font-iceland">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/discussions" element={<DiscussionsPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
