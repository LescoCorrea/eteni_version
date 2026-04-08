import Accueil from './Pages/Accueil/Accueil';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Offre from './Pages/Offres/Offre';
import Marche from './Pages/Marche/Marche';
import Charte from './Pages/Chartes/Charte';
import Faq from './Pages/FAQ/Faq';
import Propos from './Pages/Propos/Propos';
import Contact from './Pages/Contact/Contact';
import Login from './Pages/Login/Login';
import Signup from './Pages/Inscription/Signup';

function App() {
  return (
    <div>
     <Router>
        <Routes>
          <Route path='/' element={<Accueil />} />
          <Route path='/offres' element={<Offre />} />
          <Route path='/comment-ca-marche' element={<Marche />} />
          <Route path='/charte' element={<Charte />} />
          <Route path='/faq' element={<Faq />} />
          <Route path='/a-propos' element={<Propos />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/connexion' element={<Login />} />
          <Route path='/inscription' element={<Signup />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
