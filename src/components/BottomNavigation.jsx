import { NavLink } from 'react-router-dom';

const BottomNavigation = () => {
  const getNavClass = ({ isActive }) => {
    return isActive
      ? "flex flex-col items-center justify-center text-green-500 bg-green-500/10 rounded-xl px-3 py-1 shadow-[0_0_15px_rgba(34,197,94,0.2)] scale-90 transition-all duration-200"
      : "flex flex-col items-center justify-center text-zinc-500 hover:text-green-400 transition-colors";
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#121212]/90 backdrop-blur-lg border-t border-zinc-800/50 shadow-[0_-4px_20px_rgba(34,197,94,0.05)]">
      <NavLink to="/" className={getNavClass}>
        <span className="material-symbols-outlined">inventory_2</span>
        <span className="font-['Lexend'] text-[10px] font-semibold uppercase tracking-wider">Pantry</span>
      </NavLink>
      <NavLink to="/scan" className={getNavClass}>
        <span className="material-symbols-outlined">qr_code_scanner</span>
        <span className="font-['Lexend'] text-[10px] font-semibold uppercase tracking-wider">Scan</span>
      </NavLink>
      <NavLink to="/recipes" className={getNavClass}>
        <span className="material-symbols-outlined">receipt_long</span>
        <span className="font-['Lexend'] text-[10px] font-semibold uppercase tracking-wider">Recipes</span>
      </NavLink>
      <NavLink to="/list" className={getNavClass}>
        <span className="material-symbols-outlined">list_alt</span>
        <span className="font-['Lexend'] text-[10px] font-semibold uppercase tracking-wider">List</span>
      </NavLink>
    </nav>
  );
};

export default BottomNavigation;
