const Recipes = () => {
  return (
    <div className="bg-background min-h-screen pb-32 text-on-surface font-body-base">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-surface-container shadow-md rounded-b-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary-container">
            <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA3sO_KSnPiFkP2TH8tHgHUgW75RmshwtKujv-JcWaZnKThOfqyk9XVrPcZNbQZwjiEQrv1qX2cS6l6jM51LDofvpCYBJn3scBpIJxh9wyaIgO0wVS_heQZXLOevOI0DFAeo9BDtwAz0c3eVT1scTeTeaRWgQXSsKzqhMvTm-ewIYRLu5DX3GEpKL2JveY7xSQvEdig2BsNGSoMgHTv8jVlcgfXEybJZqpxxVvYhYzdhYhFRaEXixfsjZl8mwU4UBxk2sDeNEsea2R"/>
          </div>
          <h1 className="text-secondary font-headline-sm text-headline-sm tracking-tight">PantryPal</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-secondary hover:bg-surface-variant transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="pt-24 px-4 max-w-[1200px] mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
              <input className="w-full bg-surface-container-lowest border-none beveled-border rounded-full py-4 pl-12 pr-4 text-body-md focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all pillow-shadow" placeholder="Search ingredients..." type="text"/>
            </div>
            <button className="w-14 h-14 bg-surface-container-lowest beveled-border rounded-full text-secondary active:scale-95 transition-all pillow-shadow flex items-center justify-center hover:bg-surface-container-highest">
              <span className="material-symbols-outlined">tune</span>
            </button>
          </div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline-md text-on-surface text-lg">Recommended for You</h2>
            <span className="text-secondary text-label-md font-medium cursor-pointer hover:underline">View All</span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden pillow-shadow beveled-border relative group">
            <div className="h-56 w-full relative overflow-hidden">
              <img alt="Green Power Bowl" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9QiaKfIBtdlVjkubFGr0hMlsimBnVJzWboS-xxfQ0_Nm-6nnOm86yka6TSRJhAkqmDQ4lS_O3aHWrmi_02On4t7RMDFkzxAYBYwCAhJhJhhLpW67NspI0GfZ-xvMMZBnvaeKbpSCUBPlmxEhqLv3LsqH-SAIT38scNM81DIJ86k-0mfAQuHnh0NMrl8K4t1JXB5E-t-7i8zFuaq9o0y-s-w7QewX594_7EfjBgJeSxz-zPOLjnk6DWcwSUUhPhXcHGpPqxwBxL6Vh"/>
              <div className="absolute top-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 beveled-border">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary"></span>
                <span className="font-label-md text-xs text-on-surface">98% MATCH</span>
              </div>
            </div>
            <div className="p-8 relative z-10">
              <h3 className="font-headline-md text-2xl text-on-surface mb-2">Green Power Bowl</h3>
              <div className="flex items-center gap-4 text-on-surface-variant text-body-md mb-6">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 15 min</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">local_fire_department</span> 420 kcal</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="bg-tertiary-container text-on-tertiary-container px-4 py-2 rounded-full text-xs font-label-md">Kale</span>
                <span className="bg-tertiary-container text-on-tertiary-container px-4 py-2 rounded-full text-xs font-label-md">Quinoa</span>
                <span className="bg-tertiary-container text-on-tertiary-container px-4 py-2 rounded-full text-xs font-label-md">Avocado</span>
                <span className="bg-surface-container-high text-on-surface-variant px-4 py-2 rounded-full text-xs font-label-md">Pumpkin Seeds</span>
              </div>
              <button className="w-full bg-secondary text-on-secondary font-label-md py-4 rounded-full flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all pillow-shadow">
                START COOKING
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden pillow-shadow beveled-border relative group">
            <div className="h-56 w-full relative overflow-hidden">
              <img alt="Greek Yogurt Parfait" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDq4cb0lJiMVPP4nkWO78QBXMCeg0wuF2TYWnLZcIhoumP0UsHHQpDn9_AuJsnP5DTUaLbiO4TTrkfZ2ocXW2aDOzvt3byCSCcKTEcMajkHyQoswX07YuMegY1FOJ56XEhvA-I1SM8gK3Y6KdUPQV8FjZDO5aAP8zPo8CqsqBHHFkQzRWKmBfRVZgqDz-482ZLCW1d7pbC1Bhuoi3Ofz38NUwST1rDQKcyb-2MMqEMDSZ-fKl_GmqfzMBmOr68q296HGhy_Y8kgiL3W"/>
              <div className="absolute top-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 beveled-border">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary-container"></span>
                <span className="font-label-md text-xs text-on-surface">85% MATCH</span>
              </div>
            </div>
            <div className="p-8 relative z-10">
              <h3 className="font-headline-md text-2xl text-on-surface mb-2">Greek Yogurt Parfait</h3>
              <div className="flex items-center gap-4 text-on-surface-variant text-body-md mb-6">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 5 min</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">local_fire_department</span> 310 kcal</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="bg-tertiary-container text-on-tertiary-container px-4 py-2 rounded-full text-xs font-label-md">Greek Yogurt</span>
                <span className="bg-tertiary-container text-on-tertiary-container px-4 py-2 rounded-full text-xs font-label-md">Honey</span>
                <span className="bg-surface-container-high text-on-surface-variant px-4 py-2 rounded-full text-xs font-label-md">Granola</span>
                <span className="bg-surface-container-high text-on-surface-variant px-4 py-2 rounded-full text-xs font-label-md">Blueberries</span>
              </div>
              <button className="w-full bg-surface-container-highest text-secondary border-none beveled-border font-label-md py-4 rounded-full flex items-center justify-center gap-2 hover:bg-surface-variant active:scale-[0.98] transition-all">
                VIEW RECIPE
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container p-6 rounded-2xl beveled-border border-l-4 border-l-tertiary pillow-shadow">
              <span className="text-xs font-label-md text-on-surface-variant block mb-2 uppercase tracking-wider">TOTAL PROTEIN</span>
              <span className="text-3xl font-headline-lg text-tertiary">84g</span>
              <span className="text-xs text-on-surface-variant block mt-2">Daily Target Met</span>
            </div>
            <div className="bg-surface-container p-6 rounded-2xl beveled-border border-l-4 border-l-secondary pillow-shadow">
              <span className="text-xs font-label-md text-on-surface-variant block mb-2 uppercase tracking-wider">RECIPES AVAIL.</span>
              <span className="text-3xl font-headline-lg text-secondary">24</span>
              <span className="text-xs text-on-surface-variant block mt-2">From Your Pantry</span>
            </div>
          </div>
        </div>
      </main>

      <button className="fixed bottom-28 right-6 w-16 h-16 bg-secondary text-on-secondary rounded-full pillow-shadow beveled-border flex items-center justify-center active:scale-90 transition-all z-40 hover:scale-105">
        <span className="material-symbols-outlined text-3xl">add_shopping_cart</span>
      </button>
    </div>
  );
};

export default Recipes;
