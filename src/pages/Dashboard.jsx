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
    <div className="bg-background text-on-surface min-h-screen pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-surface-container shadow-md rounded-b-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary-container">
            <img alt="User avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN9O0sOiDromvQZolv5pElzyO8318scUQ7BaVM4oLMR6_hzimUKlu2hSWkb8gD9SkV0omAtJKldez46SjdODYO0lh0EPnIP35-DlPjh-Zmqe-AiU4dbyaqjq9teRzHy7pT5ZBDkJiySXCaDF2m0CE34gjs5zbD2V9TqJakusqSAHk4RklRLjcooNHbOxpReU6Ed4at1lgShQGZVDSfOCArXyr6lwHhXLpS2FQ-D4V0dlQh9XJvD8pIoF3NIiyosi_wx65FUre4p74-"/>
          </div>
          <h1 className="text-secondary font-headline-sm text-headline-sm tracking-tight">PantryPal</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-secondary hover:bg-surface-variant transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="pt-24 px-4 space-y-8 max-w-[1200px] mx-auto">
        <section className="relative overflow-hidden rounded-xl border border-outline-variant bg-primary-container p-6 pillow-shadow beveled-border">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-8xl text-primary">inventory_2</span>
          </div>
          <div className="relative z-10">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Pantry Summary</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {scanlist.length > 0
                ? `You have ${aggregatedItems.length} unique item${aggregatedItems.length === 1 ? '' : 's'} across ${scanlist.length} saved scan${scanlist.length === 1 ? '' : 's'}, totaling ${totalUnits} unit${totalUnits === 1 ? '' : 's'}.`
                : 'No scanned items found yet. Upload a receipt to populate your dashboard.'}
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md text-on-surface">Aggregated Pantry Items</h3>
            <span className="font-label-md text-label-md bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full">{aggregatedItems.length} item{aggregatedItems.length === 1 ? '' : 's'}</span>
          </div>
          <div className="space-y-4">
            {aggregatedItems.length === 0 ? (
              <div className="rounded-xl p-8 bg-surface-container-lowest border border-outline-variant beveled-border pillow-shadow text-center text-on-surface-variant">
                No scanned items available yet. Upload a receipt to build your pantry inventory.
              </div>
            ) : (
              aggregatedItems.map((item) => (
                <div key={`${item.sku}-${item.name}`} className="rounded-xl p-6 bg-surface-container-lowest border border-outline-variant beveled-border pillow-shadow flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-headline-sm text-headline-sm text-on-surface">{item.name}</h4>
                      {item.sku && <p className="font-label-md text-xs uppercase tracking-[0.18em] text-on-surface-variant mt-1">SKU: {item.sku}</p>}
                    </div>
                    <div className="text-right">
                      <p className="font-headline-sm text-headline-sm text-secondary">{item.quantity}</p>
                      <p className="font-label-md text-xs text-on-surface-variant">Total units</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm text-on-surface-variant">
                    <div className="rounded-xl bg-surface-container p-4 beveled-border">
                      <p className="font-label-md text-xs uppercase tracking-[0.18em] mb-1">Appeared in</p>
                      <p className="font-body-lg text-body-lg text-on-surface font-bold">{item.count} scan{item.count === 1 ? '' : 's'}</p>
                    </div>
                    <div className="rounded-xl bg-surface-container p-4 beveled-border">
                      <p className="font-label-md text-xs uppercase tracking-[0.18em] mb-1">Total spent</p>
                      <p className="font-body-lg text-body-lg text-on-surface font-bold">{formatCurrency(item.total)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
      
      <button className="fixed bottom-28 right-6 w-16 h-16 bg-secondary text-on-secondary rounded-full pillow-shadow flex items-center justify-center z-50 hover:scale-105 active:scale-95 transition-transform duration-200 beveled-border">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
};

export default Dashboard;
