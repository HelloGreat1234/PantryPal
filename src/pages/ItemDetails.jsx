const ItemDetails = () => {
  return (
    <div className="bg-background text-on-background min-h-screen font-body-base">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-[#050505]/80 backdrop-blur-xl border-b border-zinc-800/50">
        <button className="text-on-surface hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-green-500 font-['Lexend'] font-medium text-xl tracking-tight">Item Details</h1>
        <button className="text-on-surface hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="pt-20 pb-40 px-4 max-w-md mx-auto">
        <section className="relative mb-8 aspect-square rounded-[2rem] overflow-hidden border border-outline-variant/30 shadow-[0_0_40px_rgba(34,197,94,0.1)]">
          <img alt="Greek Yogurt" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB2pd4d2-N_Xorht4dD90N1oY1Xkp28pdAoaGoRzTwc6JB970aGCi88BpQnLo0KZJbaJRs2PBimVlumqaJcOah6sANzpwArb3-WF0NhHJViiydEQ0uz7ZFRZ1t4Gs9qH-pIPKyQ_C4qx6JAXnP8B5GgKs0VJzDmsbHnZkIP6CtEvSWP9vBeE423QXRvu1cF152EQ1vf-mF06hV3wm13Oo_08B4k7JqZHQA1XuzNXow5zMU_DINnqVggsjBz29zMTrGkfzwHjyre0MA"/>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <span className="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-3 py-1 rounded-full uppercase">Dairy & Eggs</span>
            <h2 className="font-headline-md text-headline-md text-on-background mt-2">Greek Yogurt</h2>
          </div>
        </section>

        <section className="glass-card rounded-[2rem] p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-label-caps text-label-caps text-zinc-500 uppercase mb-1">Quantity</h3>
              <p className="font-metric-xl text-metric-xl text-primary">2.0 <span className="text-body-sm font-body-sm text-zinc-500">units</span></p>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-highest p-2 rounded-2xl border border-outline-variant/50">
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-low text-on-surface hover:bg-surface-variant transition-colors active:scale-90">
                <span className="material-symbols-outlined">remove</span>
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary text-on-primary hover:opacity-90 transition-opacity active:scale-90">
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </div>
        </section>

        <section className="glass-card rounded-[2rem] p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-label-caps text-label-caps text-zinc-500 uppercase">Expiry Date</h3>
            <span className="text-error font-label-caps text-label-caps flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">warning</span>
              Expires soon
            </span>
          </div>
          <div className="flex items-center gap-3 bg-surface-container-low border border-outline-variant/50 rounded-2xl px-4 py-4 mb-4 cursor-pointer hover:border-primary transition-colors group">
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">calendar_today</span>
            <span className="font-body-base text-body-base flex-1">October 24, 2023</span>
            <span className="material-symbols-outlined text-zinc-500">chevron_right</span>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-surface-container-highest border border-outline-variant/50 rounded-xl font-label-caps text-[10px] uppercase text-on-surface hover:border-primary/50 transition-all active:scale-95">+1 Day</button>
            <button className="flex-1 py-2 bg-surface-container-highest border border-outline-variant/50 rounded-xl font-label-caps text-[10px] uppercase text-on-surface hover:border-primary/50 transition-all active:scale-95">+1 Week</button>
            <button className="flex-1 py-2 bg-surface-container-highest border border-outline-variant/50 rounded-xl font-label-caps text-[10px] uppercase text-on-surface hover:border-primary/50 transition-all active:scale-95">+2 Weeks</button>
          </div>
        </section>

        <section className="glass-card rounded-[2rem] p-6">
          <h3 className="font-label-caps text-label-caps text-zinc-500 uppercase mb-3">Notes</h3>
          <textarea className="w-full bg-surface-container-low border border-outline-variant/50 rounded-2xl p-4 font-body-base text-body-base text-on-surface placeholder:text-zinc-600 focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all" placeholder="Add details like brand, storage location, or usage ideas..." rows="3"></textarea>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-[#121212]/90 backdrop-blur-lg px-6 pt-4 pb-8 border-t border-zinc-800/50 flex flex-col gap-3 shadow-[0_-4px_20px_rgba(34,197,94,0.05)] z-50">
        <button className="w-full bg-primary text-on-primary font-['Lexend'] font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all">
          <span className="material-symbols-outlined">check_circle</span>
          Save Changes
        </button>
        <button className="w-full bg-transparent text-error/70 font-['Lexend'] font-medium py-3 rounded-2xl flex items-center justify-center gap-2 hover:text-error hover:bg-error-container/10 active:scale-[0.98] transition-all">
          <span className="material-symbols-outlined">delete</span>
          Remove Item
        </button>
      </footer>
    </div>
  );
};

export default ItemDetails;
