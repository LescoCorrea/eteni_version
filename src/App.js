import Accueil from './Pages/Accueil/Accueil';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Offre from './Pages/Offres/Offre';

function App() {
  return (
    <div>
     <Router>
        <Routes>
          <Route path='/' element={<Accueil />} />
          <Route path='/offres' element={<Offre />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
