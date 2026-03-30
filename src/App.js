import Accueil from './Pages/Accueil/Accueil';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div>
     <Router>
        <Routes>
          <Route path='/' element={<Accueil />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
