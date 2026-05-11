const Recipes = () => {
  return (
    <div className="bg-background min-h-screen pb-32 text-on-background font-body-base">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-[#050505]/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/30">
            <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA3sO_KSnPiFkP2TH8tHgHUgW75RmshwtKujv-JcWaZnKThOfqyk9XVrPcZNbQZwjiEQrv1qX2cS6l6jM51LDofvpCYBJn3scBpIJxh9wyaIgO0wVS_heQZXLOevOI0DFAeo9BDtwAz0c3eVT1scTeTeaRWgQXSsKzqhMvTm-ewIYRLu5DX3GEpKL2JveY7xSQvEdig2BsNGSoMgHTv8jVlcgfXEybJZqpxxVvYhYzdhYhFRaEXixfsjZl8mwU4UBxk2sDeNEsea2R"/>
          </div>
          <h1 className="text-green-500 font-['Lexend'] font-bold text-xl tracking-tight">PantryPal</h1>
        </div>
        <button className="text-zinc-400 hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      {/* Main Content Canvas */}
      <main className="pt-24 px-4 max-w-md mx-auto">
        {/* Search & Filter Bar */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">search</span>
              <input className="w-full bg-[#121212] border border-[#262626] rounded-xl py-3 pl-10 pr-4 text-body-sm focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all" placeholder="Search ingredients..." type="text"/>
            </div>
            <button className="p-3 bg-[#121212] border border-[#262626] rounded-xl text-primary active:scale-95 transition-all">
              <span className="material-symbols-outlined">tune</span>
            </button>
          </div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline-md text-on-surface text-lg">Recommended for You</h2>
            <span className="text-primary text-body-sm font-medium">View All</span>
          </div>
        </div>

        {/* Recipe Suggestions Section */}
        <div className="space-y-6">
          {/* Recipe Card 1 */}
          <div className="glass-card rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5 relative group">
            <div className="h-48 w-full relative overflow-hidden">
              <img alt="Green Power Bowl" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9QiaKfIBtdlVjkubFGr0hMlsimBnVJzWboS-xxfQ0_Nm-6nnOm86yka6TSRJhAkqmDQ4lS_O3aHWrmi_02On4t7RMDFkzxAYBYwCAhJhJhhLpW67NspI0GfZ-xvMMZBnvaeKbpSCUBPlmxEhqLv3LsqH-SAIT38scNM81DIJ86k-0mfAQuHnh0NMrl8K4t1JXB5E-t-7i8zFuaq9o0y-s-w7QewX594_7EfjBgJeSxz-zPOLjnk6DWcwSUUhPhXcHGpPqxwBxL6Vh"/>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-primary/20">
                <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                <span className="font-label-caps text-[10px] text-primary">98% MATCH</span>
              </div>
            </div>
            <div className="p-6 -mt-10 relative z-10">
              <h3 className="font-headline-md text-2xl text-on-surface mb-2">Green Power Bowl</h3>
              <div className="flex items-center gap-4 text-zinc-400 text-body-sm mb-4">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 15 min</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">local_fire_department</span> 420 kcal</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[11px] font-label-caps">Kale</span>
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[11px] font-label-caps">Quinoa</span>
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[11px] font-label-caps">Avocado</span>
                <span className="bg-zinc-800/50 text-zinc-500 border border-zinc-700 px-3 py-1 rounded-full text-[11px] font-label-caps">Pumpkin Seeds</span>
              </div>
              <button className="w-full bg-primary text-on-primary font-label-caps py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(34,197,94,0.15)]">
                START COOKING
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Recipe Card 2 */}
          <div className="glass-card rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/5 relative group">
            <div className="h-48 w-full relative overflow-hidden">
              <img alt="Greek Yogurt Parfait" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDq4cb0lJiMVPP4nkWO78QBXMCeg0wuF2TYWnLZcIhoumP0UsHHQpDn9_AuJsnP5DTUaLbiO4TTrkfZ2ocXW2aDOzvt3byCSCcKTEcMajkHyQoswX07YuMegY1FOJ56XEhvA-I1SM8gK3Y6KdUPQV8FjZDO5aAP8zPo8CqsqBHHFkQzRWKmBfRVZgqDz-482ZLCW1d7pbC1Bhuoi3Ofz38NUwST1rDQKcyb-2MMqEMDSZ-fKl_GmqfzMBmOr68q296HGhy_Y8kgiL3W"/>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-primary/20">
                <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                <span className="font-label-caps text-[10px] text-primary">85% MATCH</span>
              </div>
            </div>
            <div className="p-6 -mt-10 relative z-10">
              <h3 className="font-headline-md text-2xl text-on-surface mb-2">Greek Yogurt Parfait</h3>
              <div className="flex items-center gap-4 text-zinc-400 text-body-sm mb-4">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 5 min</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">local_fire_department</span> 310 kcal</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[11px] font-label-caps">Greek Yogurt</span>
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[11px] font-label-caps">Honey</span>
                <span className="bg-zinc-800/50 text-zinc-500 border border-zinc-700 px-3 py-1 rounded-full text-[11px] font-label-caps">Granola</span>
                <span className="bg-zinc-800/50 text-zinc-500 border border-zinc-700 px-3 py-1 rounded-full text-[11px] font-label-caps">Blueberries</span>
              </div>
              <button className="w-full bg-[#121212] text-primary border border-primary/30 font-label-caps py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/5 active:scale-[0.98] transition-all">
                VIEW RECIPE
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </div>

          {/* Bento Metric Highlight */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4 rounded-2xl border-l-2 border-primary">
              <span className="text-[10px] font-label-caps text-zinc-500 block mb-1">TOTAL PROTEIN</span>
              <span className="text-2xl font-metric-xl text-primary">84g</span>
              <span className="text-[10px] text-zinc-400 block mt-1">Daily Target Met</span>
            </div>
            <div className="glass-card p-4 rounded-2xl border-l-2 border-secondary">
              <span className="text-[10px] font-label-caps text-zinc-500 block mb-1">RECIPES AVAIL.</span>
              <span className="text-2xl font-metric-xl text-secondary">24</span>
              <span className="text-[10px] text-zinc-400 block mt-1">From Your Pantry</span>
            </div>
          </div>
        </div>
      </main>

      <button className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-[0_8px_24px_rgba(34,197,94,0.4)] flex items-center justify-center active:scale-90 transition-all z-40">
        <span className="material-symbols-outlined">add_shopping_cart</span>
      </button>
    </div>
  );
};

export default Recipes;
