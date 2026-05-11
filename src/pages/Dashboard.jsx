const Dashboard = () => {
  return (
    <div className="bg-[#050505] text-on-surface font-body-base min-h-screen pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-[#050505]/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/20">
            <img alt="User avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN9O0sOiDromvQZolv5pElzyO8318scUQ7BaVM4oLMR6_hzimUKlu2hSWkb8gD9SkV0omAtJKldez46SjdODYO0lh0EPnIP35-DlPjh-Zmqe-AiU4dbyaqjq9teRzHy7pT5ZBDkJiySXCaDF2m0CE34gjs5zbD2V9TqJakusqSAHk4RklRLjcooNHbOxpReU6Ed4at1lgShQGZVDSfOCArXyr6lwHhXLpS2FQ-D4V0dlQh9XJvD8pIoF3NIiyosi_wx65FUre4p74-"/>
          </div>
          <h1 className="text-green-500 font-['Lexend'] font-bold text-xl tracking-tight">PantryPal</h1>
        </div>
        <button className="text-zinc-400 hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="pt-20 px-4 space-y-6">
        <section className="relative overflow-hidden rounded-xl border-t-2 border-primary bg-surface-container-low p-4 shadow-[0_4px_20px_rgba(34,197,94,0.1)]">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <span className="material-symbols-outlined text-6xl">running_with_errors</span>
          </div>
          <div className="relative z-10">
            <h2 className="font-headline-md text-body-base text-primary mb-1">Expiring Soon</h2>
            <p className="font-body-sm text-on-surface-variant">3 items need your attention before they go to waste.</p>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              <div className="flex-shrink-0 flex items-center gap-2 bg-surface-container-high rounded-lg px-3 py-2 border border-outline-variant">
                <span className="material-symbols-outlined text-error text-body-sm">alarm</span>
                <span className="font-label-caps text-on-surface">Milk</span>
                <span className="font-body-sm text-error">1d</span>
              </div>
              <div className="flex-shrink-0 flex items-center gap-2 bg-surface-container-high rounded-lg px-3 py-2 border border-outline-variant">
                <span className="material-symbols-outlined text-error text-body-sm">alarm</span>
                <span className="font-label-caps text-on-surface">Spinach</span>
                <span className="font-body-sm text-error">2d</span>
              </div>
            </div>
          </div>
        </section>

        {/* <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-md text-lg text-on-surface">Fresh Produce</h3>
            <span className="font-label-caps text-primary">8 items</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card rounded-xl p-3 flex flex-col gap-3 group">
              <div className="aspect-square rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant">
                <img alt="Organic Spinach" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIOcGWpLIYh7mn7J7H-fj17hnzchI9DHW-3dlxI9uAZW3HmRI7ehFAKdCNzOh4Ak56gwYZCm_xNwDcwrJXLk5Yt-1WLv7lfyUhaYAatQMETOR1bGVgL_gWdCq8vEaKGJev43klhBEP3XUCGGW9m14AdWxpd6TX9f2XeiwCExUIMLnX6LIVWyv5s3rHdzfLuKEbRHGwekJ3UA1jDMgZeZqAUYL5jKZDmXFOckcDwkkvsUM02_CWFF0GV73mY1USYCDD9CALI4SABxh-"/>
              </div>
              <div>
                <h4 className="font-label-caps text-on-surface text-sm">Organic Spinach</h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-body-sm text-on-surface-variant">500g</span>
                  <div className="h-1.5 w-12 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-1/3"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-3 flex flex-col gap-3 group">
              <div className="aspect-square rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant">
                <img alt="Avocados" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClTYX3hwTQ8lop2WhRHisIxyawAb84v5WCK-aV2dtu5_auZ_IpX1FuQLcDTMFmU3iAKdH9bHz82mApY-EamHpnEP4P5DhZDZ_zApbYV3eABuWpp7RXqiG0NtDlV6bjfrrdlIqhJjmJEs7qBiWu0JeazUtCeDzd2V6JVTYza5BKEK1JBIC8BtvlRXXcR53HM6nq8CsSXiRteXkEmrEvE7_QYQ0syPOue8ghw39icStJI90vVcLAirAZ231bLYlsTI4bPWGCqdBJ1JiK"/>
              </div>
              <div>
                <h4 className="font-label-caps text-on-surface text-sm">Avocados</h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-body-sm text-on-surface-variant">3 units</span>
                  <div className="h-1.5 w-12 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-3/4"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-md text-lg text-on-surface">Curret Scanned Items</h3>
            <span className="font-label-caps text-primary">5 items</span>
          </div>
          <div className="space-y-3">
            <div className="glass-card rounded-xl p-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant">
                <img alt="Greek Yogurt" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB64sTskC4_Kke5Jgn76ZBazqrNxTOgKLFz9ZSC2GQXJEARbCF--Z2KxkyXIVjGCDJl7aM4fz3L0B6k7t1uhEjmFfgO6CWaJqgz8zWVG7OcXO5GD83_Ru9wkUbB-XBmQZBMItOGiq8Vtok2-3iW_I3dLD5yzYXOIaHDT5VyHv8NLzzYwdDqzwoMMafzsq4PDlOcZxMuHSk3Ug_Ma7CVmX4Y419feDjC8xCPFPkGxmbWkQC8wZ4NFb4ssqMy_apibDcSF93bQoshq4gF"/>
              </div>
              <div className="flex-grow">
                <h4 className="font-label-caps text-on-surface">Greek Yogurt</h4>
                <p className="font-body-sm text-on-surface-variant">Low fat, 1kg</p>
                <div className="mt-2 h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-secondary-container w-[85%]"></div>
                </div>
              </div>
              <div className="text-right">
                <span className="font-metric-xl text-lg text-primary">85%</span>
              </div>
            </div>
            <div className="glass-card rounded-xl p-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant">
                <img alt="Organic Eggs" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUOCy3hGGoSkRplRFbc81qhblt9iPYHD856CiGQ97ezFSLNnzCGNZnf1l_s767BqteAD8LhCNyF_bB89irCKjUH3HbENT8hQgtNk3e3ImOTf7mAze-so0RC-MpRdeybJ7prEqyhYfuXQbfmtwaIktKBsoU0WJWzGgnsTCPIGg2ajFgzGthgc8n_nEm0NzqC0Zzpy5a5s1DEn08ANydvBMDl-OdIiHVpUTV_XP4rAf8dV414bEi5DWuCTDEOXcocrtvJUikhJsT5zea"/>
              </div>
              <div className="flex-grow">
                <h4 className="font-label-caps text-on-surface">Organic Eggs</h4>
                <p className="font-body-sm text-on-surface-variant">Large, 12pk</p>
                <div className="mt-2 h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-secondary-container w-1/2"></div>
                </div>
              </div>
              <div className="text-right">
                <span className="font-metric-xl text-lg text-primary">50%</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <button className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.4)] flex items-center justify-center z-50 active:scale-90 transition-transform duration-200">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
};

export default Dashboard;
