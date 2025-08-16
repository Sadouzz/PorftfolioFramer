  //import './App.css'
  import { useState, useEffect } from 'react'
  import HeaderBootstrap from './Comps/HeaderBootstrap';
  import HeaderNotFixed from './Comps/HeaderNotFixed';
  import SidebarBootstrap from './Comps/SidebarBootstrap';
  import './styles/main.scss';
  import 'bootstrap/dist/css/bootstrap.min.css';
  //import 'bootstrap/dist/css/bootstrap-utilities.min.css';
  import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
  import Home from './pages/Home';
  import About from './pages/About';
  import StartIntro from './Comps/StartIntro';

  function App() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [headerGoTop, setHeaderGoTop] = useState(() => {
      // Récupération de la valeur sauvegardée au démarrage
      const saved = localStorage.getItem('headerGoTop');
      return saved === 'true'; // convertit "true" en boolean true
    });

    // Sauvegarder dans localStorage à chaque changement
    useEffect(() => {
      localStorage.setItem('headerGoTop', headerGoTop);
    }, [headerGoTop]);

    function setHeaderOnHomePosition() {
      setHeaderGoTop(false);
    }

    function unSetHeaderOnHomePosition() {
      setHeaderGoTop(true);
    }
    return (
      <>
        <div className={sidebarOpen ? 'toggle-sidebar' : ''}>
          <Router>
            <StartIntro />
            <HeaderNotFixed setHeaderOnHomePosition={setHeaderOnHomePosition} unSetHeaderOnHomePosition={unSetHeaderOnHomePosition} boolHeader={headerGoTop} headerGoTop={() => setHeaderGoTop(!headerGoTop)} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
            <SidebarBootstrap setHeaderOnHomePosition={setHeaderOnHomePosition} unSetHeaderOnHomePosition={unSetHeaderOnHomePosition} />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              {
                headerGoTop &&
                (
                  <>
                  </>
                )
              }
            </Routes>
          </Router>

        </div>
      </>
    )
  }

  export default App
