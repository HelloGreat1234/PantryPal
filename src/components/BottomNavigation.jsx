import { NavLink } from 'react-router-dom';

const BottomNavigation = () => {
  const getNavClass = ({ isActive }) => {
    return isActive
      ? "flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-6 py-2 transition-all"
      : "flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-highest rounded-xl px-4 py-2 transition-all";
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface shadow-lg rounded-t-lg">
      <NavLink to="/" className={getNavClass}>
        <span className="material-symbols-outlined">inventory_2</span>
        <span className="font-label-md text-label-md mt-1">Pantry</span>
      </NavLink>
      <NavLink to="/scan" className={getNavClass}>
        <span className="material-symbols-outlined">qr_code_scanner</span>
        <span className="font-label-md text-label-md mt-1">Scan</span>
      </NavLink>
      <NavLink to="/recipes" className={getNavClass}>
        <span className="material-symbols-outlined">receipt_long</span>
        <span className="font-label-md text-label-md mt-1">Recipes</span>
      </NavLink>
      <NavLink to="/list" className={getNavClass}>
        <span className="material-symbols-outlined">list_alt</span>
        <span className="font-label-md text-label-md mt-1">List</span>
      </NavLink>
    </nav>
  );
};

export default BottomNavigation;
