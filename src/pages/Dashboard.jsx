import { useEffect, useMemo, useState } from 'react';
import ScanList from '../components/ScanAdd/ScanList';

const Dashboard = () => {
  const [scanlist, setScanList] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('scanlist');
    if (saved) {
      try {
        setScanList(JSON.parse(saved));
      } catch (e) {
        setScanList([]);
      }
    }
  }, []);

  const aggregatedItems = useMemo(() => {
    const map = new Map();

    scanlist.forEach((scan) => {
      scan.items?.forEach((item) => {
        if (!item) return;
        const key = item.sku || item.name?.toLowerCase() || item.name;
        if (!key) return;

        const existing = map.get(key) || {
          sku: item.sku || '',
          name: item.name || 'Unknown Item',
          quantity: 0,
          total: 0,
          count: 0,
        };

        existing.quantity += Number(item.quantity || 0);
        existing.total += Number(item.total || 0);
        existing.count += 1;
        map.set(key, existing);
      });
    });

    return Array.from(map.values());
  }, [scanlist]);

  const totalUnits = aggregatedItems.reduce((sum, item) => sum + (item.quantity || 0), 0);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(value);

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
            <span className="material-symbols-outlined text-6xl">inventory_2</span>
          </div>
          <div className="relative z-10">
            <h2 className="font-headline-md text-body-base text-primary mb-1">Pantry Summary</h2>
            <p className="font-body-sm text-on-surface-variant">
              {scanlist.length > 0
                ? `You have ${aggregatedItems.length} unique item${aggregatedItems.length === 1 ? '' : 's'} across ${scanlist.length} saved scan${scanlist.length === 1 ? '' : 's'}, totaling ${totalUnits} unit${totalUnits === 1 ? '' : 's'}.`
                : 'No scanned items found yet. Upload a receipt to populate your dashboard.'}
            </p>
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
            <h3 className="font-headline-md text-lg text-on-surface">Aggregated Pantry Items</h3>
            <span className="font-label-caps text-primary">{aggregatedItems.length} item{aggregatedItems.length === 1 ? '' : 's'}</span>
          </div>
          <div className="space-y-3">
            {aggregatedItems.length === 0 ? (
              <div className="glass-card rounded-xl p-6 bg-surface-container-low border border-outline-variant text-center text-on-surface-variant">
                No scanned items available yet. Upload a receipt to build your pantry inventory.
              </div>
            ) : (
              aggregatedItems.map((item) => (
                <div key={`${item.sku}-${item.name}`} className="glass-card rounded-xl p-4 bg-surface-container-low border border-outline-variant flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-on-surface">{item.name}</h4>
                      {item.sku && <p className="text-[11px] uppercase tracking-[0.18em] text-on-surface-variant mt-1">SKU: {item.sku}</p>}
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">{item.quantity}</p>
                      <p className="text-[11px] text-on-surface-variant">Total units</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm text-on-surface-variant">
                    <div className="rounded-xl bg-[#121212] p-3">
                      <p className="text-xs uppercase tracking-[0.18em]">Appeared in</p>
                      <p className="font-medium text-on-surface mt-1">{item.count} scan{item.count === 1 ? '' : 's'}</p>
                    </div>
                    <div className="rounded-xl bg-[#121212] p-3">
                      <p className="text-xs uppercase tracking-[0.18em]">Total spent</p>
                      <p className="font-medium text-on-surface mt-1">{formatCurrency(item.total)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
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
