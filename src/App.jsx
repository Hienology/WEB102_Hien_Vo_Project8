import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Garage from './pages/Garage';
import CreateDriver from './pages/CreateDriver';
import DriverDetail from './pages/DriverDetail';
import EditDriver from './pages/EditDriver';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-neutral-950">
        <Navbar />
        <main className="ml-56 flex-1">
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
