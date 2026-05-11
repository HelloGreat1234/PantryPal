import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import BottomNavigation from './components/BottomNavigation';
import Dashboard from './pages/Dashboard';
import ScanAdd from './pages/ScanAdd';
import Recipes from './pages/Recipes';
import ItemDetails from './pages/ItemDetails';

const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="w-full h-full min-h-screen"
    >
      {children}
    </motion.div>
  );
};

const AppContent = () => {
  const location = useLocation();

  return (
    <div className="App dark bg-background min-h-screen overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Dashboard /></PageTransition>} />
          <Route path="/scan" element={<PageTransition><ScanAdd /></PageTransition>} />
          <Route path="/recipes" element={<PageTransition><Recipes /></PageTransition>} />
          <Route path="/list" element={<PageTransition><ItemDetails /></PageTransition>} />
        </Routes>
      </AnimatePresence>
      <BottomNavigation />
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App;
