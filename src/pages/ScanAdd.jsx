import Tesseract from "tesseract.js";
import { useState, useEffect } from "react";
import { DMartParser } from '../utils/DMartParser';
import ScanList from "../components/ScanAdd/ScanList";

const ScanAdd = () => {

  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupItems, setPopupItems] = useState([]);
  const [scanlist, setScanList] = useState(() => {
    const saved = localStorage.getItem("scanlist");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("scanlist", JSON.stringify(scanlist));
  }, [scanlist]); 

  const handleSaveItems = () => {
    const temp_obj = {
      no_of_items: popupItems.length,
      items: popupItems,
      timestamp: Date.now()
    };
    setScanList((prevScanList) => [...prevScanList, temp_obj]);
    setShowPopup(false);
    setPopupItems([]);
  };

  const handleCancelPopup = () => {
    setShowPopup(false);
    setPopupItems([]);
  };

  const updatePopupItem = (index, field, value) => {
    setPopupItems((prevItems) =>
      prevItems.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const deletePopupItem = (index) => {
    setPopupItems((prevItems) => {
      const newItems = prevItems.filter((_, i) => i !== index);
      if (newItems.length === 0) {
        setShowPopup(false);
      }
      return newItems;
    });
  };
  const uploadReciept = (e) => {
    console.log("uploading reciept");
    const file = e.target.files[0];
    if (!file) return;

    // Clear the input value so the same file can trigger onChange again
    e.target.value = null;

    setIsLoading(true);
    console.log(file);

    Tesseract.recognize(file, 'eng').then(({ data: { text } }) => {
      // setResult(text)
      const parsedItems = DMartParser(text);
      console.log(parsedItems);
      setItems(parsedItems);
      if (parsedItems.length > 0) {
        setPopupItems(parsedItems);
        setShowPopup(true);
      }
    }).catch((err) => {
      console.error(err);
    }).finally(() => {
      setIsLoading(false);
    });
  }

  return (
    <div className="bg-background text-on-background font-body-base min-h-screen pb-32">
      {isLoading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_15px_rgba(75,226,119,0.5)]"></div>
          <h2 className="text-primary font-headline-md text-xl animate-pulse">Analyzing Receipt...</h2>
          <p className="text-zinc-400 font-body-sm mt-2">This might take a moment.</p>
        </div>
      )}
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-[#050505]/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant overflow-hidden">
            <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3PToUOrMz0R5jO7TvBa2tbSBIT9WopCvY13DeT0RG-x2NaFipNP-AjY01uYi_PxFCinsDS4dMi_jxfEWLU1yNQcBXo_r6s2AZnSa93Knhvq_VC7GwEMwstiVRiz4ZMyyA-Yh_dqD8zWsVjjVszEJGM7s5i5HfKlyjjenR_-G-9wkzIkOh4pf8wfbc5CiQrODV-o_-zyhoMwEw_jI3pRlAPAc_TlNE0VoXtTwd7AFqtvu4yroNMo4jBOQFKxHgtnH_7uYeBfgPmycB" />
          </div>
          <h1 className="font-['Lexend'] font-medium text-green-500 font-bold text-xl tracking-tight">PantryPal</h1>
        </div>
        <button className="text-zinc-400 hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="pt-16 px-4 max-w-md mx-auto">
        {/* Viewfinder Section */}
        <section className="mt-4 relative rounded-3xl overflow-hidden aspect-[4/5] bg-surface-container-lowest border border-outline-variant">
          <div className="absolute inset-0 z-0">
            <img alt="Camera Feed Preview" className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_TssEKA3UKomWhuebG8Asg4CgCbBw6C-5mqOv6hX2bGJ_5Gqb666hGSY0hvVhRM5YTSoi8hK43al8b0m46lmZV-wK8csuuLiy4j6t2wPbvAQDfPt9dQBE-oYmt9sdP8f4gdGOxZyxGCOh7Gduhcc1PVmpp_Nu3n4NkD-GTa_p9EQNt2jvSYG_MwcuSHtWvhZv9lHyRbEg1-F4tTlxoTsXD_Aa_fKFkRpvYZVmv9-St1dyod4Cdy4g5gUtpsF3FPv97DOs-WEVOUnY" />
          </div>
          {/* Scanning Guidelines Overlay */}
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="w-64 h-64 border-2 border-primary rounded-2xl relative shadow-[0_0_30px_rgba(75,226,119,0.3)]">
              {/* Corner Brackets */}
              <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
              <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
              <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
              {/* Scanning Line */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-primary shadow-[0_0_15px_rgba(75,226,119,0.8)] animate-pulse"></div>
            </div>
          </div>
          {/* Floating Viewfinder Controls */}
          <div className="absolute bottom-6 left-0 w-full flex justify-center gap-6 z-20">
            <button className="w-12 h-12 rounded-full bg-[#121212]/80 backdrop-blur-md border border-outline-variant flex items-center justify-center text-on-surface hover:text-primary transition-colors">
              <span className="material-symbols-outlined">flashlight_on</span>
            </button>
            <button className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-[0_0_20px_rgba(75,226,119,0.4)] active:scale-90 transition-transform">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>photo_camera</span>
            </button>
            <button className="w-12 h-12 rounded-full bg-[#121212]/80 backdrop-blur-md border border-outline-variant flex items-center justify-center text-on-surface hover:text-primary transition-colors">
              <span className="material-symbols-outlined">flip_camera_ios</span>
            </button>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mt-8 grid grid-cols-2 gap-4">
          <label className="flex flex-col items-center justify-center gap-3 py-6 bg-surface-container-low border border-outline-variant rounded-2xl hover:border-primary/50 transition-all group cursor-pointer">
            <input type="file" className="hidden" accept="image/*" onChange={uploadReciept} />
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-2xl">receipt_long</span>
            </div>
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface">Upload Receipt</span>
          </label>
          <button className="flex flex-col items-center justify-center gap-3 py-6 bg-surface-container-low border border-outline-variant rounded-2xl hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-2xl">barcode_scanner</span>
            </div>
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface">Scan Barcode</span>
          </button>
        </section>

        {/* Recent Scans */}
        <section className="mt-10 mb-8">
          <div className="flex justify-between items-end mb-4">
            <h2 className="font-headline-md text-body-base font-bold text-on-surface">Recent Scans</h2>
            <button className="text-primary font-label-caps text-[10px] uppercase tracking-wider">View All</button>
          </div>

          <div className="space-y-3">
            {scanlist?.map((item, index) => (
              <ScanList key={index} no_of_items={item.no_of_items} items={item.items} timestamp={item.timestamp} />
            ))} 
          </div>
        </section>
      </main>

      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto">
            <h2 className="font-headline-md text-body-base font-bold text-on-surface mb-4">Confirm Scanned Items</h2>
            <div className="space-y-4">
              {popupItems.map((item, index) => (
                <div key={index} className="bg-surface-container-high p-4 rounded-xl border border-outline-variant relative">
                  <button
                    onClick={() => deletePopupItem(index)}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-error/10 flex items-center justify-center text-error hover:bg-error/20 transition-colors"
                    title="Delete item"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                  <div className="grid grid-cols-1 gap-3 pr-10">
                    <div>
                      <label className="block text-sm font-medium text-on-surface mb-1">SKU</label>
                      <input
                        type="text"
                        value={item.sku}
                        onChange={(e) => updatePopupItem(index, 'sku', e.target.value)}
                        className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface mb-1">Name</label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => updatePopupItem(index, 'name', e.target.value)}
                        className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-on-surface mb-1">Qty</label>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updatePopupItem(index, 'quantity', parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface mb-1">Unit Price</label>
                        <input
                          type="number"
                          step="0.01"
                          value={item.unitPrice}
                          onChange={(e) => updatePopupItem(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface mb-1">Total</label>
                        <input
                          type="number"
                          step="0.01"
                          value={item.total}
                          onChange={(e) => updatePopupItem(index, 'total', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCancelPopup}
                className="flex-1 py-3 bg-surface-container-high border border-outline-variant rounded-xl text-on-surface hover:bg-surface-container-low transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveItems}
                className="flex-1 py-3 bg-primary rounded-xl text-on-primary hover:bg-primary/90 transition-colors"
              >
                Save Items
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScanAdd;
