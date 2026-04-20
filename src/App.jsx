import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Garage from './pages/Garage';
import CreateDriver from './pages/CreateDriver';
import DriverDetail from './pages/DriverDetail';
import EditDriver from './pages/EditDriver';

export default function App() {
  const spaTrackImage =
    'https://www.autohebdo.fr/app/uploads/2025/07/DPPI_00123028_319.jpg';

  return (
    <BrowserRouter>
      <div className="relative flex min-h-screen overflow-hidden bg-neutral-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-56 right-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${spaTrackImage})` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-56 right-0 bg-gradient-to-br from-neutral-950/70 via-neutral-900/35 to-neutral-950/70"
        />
        <Navbar />
        <main className="relative z-10 ml-56 flex-1 border-l border-white/10 bg-neutral-900/20 backdrop-blur-md shadow-[-16px_0_30px_rgba(0,0,0,0.35)]">
          <Routes>
            <Route path="/" element={<Garage />} />
            <Route path="/create" element={<CreateDriver />} />
            <Route path="/driver/:id" element={<DriverDetail />} />
            <Route path="/edit/:id" element={<EditDriver />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
