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

    e.target.value = null;

    setIsLoading(true);
    console.log(file);

    Tesseract.recognize(file, 'eng').then(({ data: { text } }) => {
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
    <div className="bg-background text-on-surface font-body-base min-h-screen pb-32">
      {isLoading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface/80 backdrop-blur-sm">
          <div className="w-16 h-16 border-4 border-secondary border-t-transparent rounded-full animate-spin mb-4 pillow-shadow"></div>
          <h2 className="text-secondary font-headline-md text-xl animate-pulse">Analyzing Receipt...</h2>
          <p className="text-on-surface-variant font-body-md mt-2">This might take a moment.</p>
        </div>
      )}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-surface-container shadow-md rounded-b-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-secondary-container overflow-hidden">
            <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3PToUOrMz0R5jO7TvBa2tbSBIT9WopCvY13DeT0RG-x2NaFipNP-AjY01uYi_PxFCinsDS4dMi_jxfEWLU1yNQcBXo_r6s2AZnSa93Knhvq_VC7GwEMwstiVRiz4ZMyyA-Yh_dqD8zWsVjjVszEJGM7s5i5HfKlyjjenR_-G-9wkzIkOh4pf8wfbc5CiQrODV-o_-zyhoMwEw_jI3pRlAPAc_TlNE0VoXtTwd7AFqtvu4yroNMo4jBOQFKxHgtnH_7uYeBfgPmycB" />
          </div>
          <h1 className="font-headline-sm font-bold text-secondary text-xl tracking-tight">PantryPal</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-secondary hover:bg-surface-variant transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="pt-24 px-4 max-w-[1200px] mx-auto">
        <section className="mt-4 relative rounded-3xl overflow-hidden aspect-[4/5] bg-surface-container-lowest border border-outline-variant pillow-shadow">
          <div className="absolute inset-0 z-0">
            <img alt="Camera Feed Preview" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_TssEKA3UKomWhuebG8Asg4CgCbBw6C-5mqOv6hX2bGJ_5Gqb666hGSY0hvVhRM5YTSoi8hK43al8b0m46lmZV-wK8csuuLiy4j6t2wPbvAQDfPt9dQBE-oYmt9sdP8f4gdGOxZyxGCOh7Gduhcc1PVmpp_Nu3n4NkD-GTa_p9EQNt2jvSYG_MwcuSHtWvhZv9lHyRbEg1-F4tTlxoTsXD_Aa_fKFkRpvYZVmv9-St1dyod4Cdy4g5gUtpsF3FPv97DOs-WEVOUnY" />
          </div>
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="w-64 h-64 border-2 border-secondary rounded-2xl relative shadow-[0_0_30px_rgba(148,73,49,0.2)]">
              <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-secondary rounded-tl-lg"></div>
              <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-secondary rounded-tr-lg"></div>
              <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-secondary rounded-bl-lg"></div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-secondary rounded-br-lg"></div>
              <div className="absolute top-0 left-0 w-full h-0.5 bg-secondary shadow-[0_0_15px_rgba(148,73,49,0.5)] animate-pulse"></div>
            </div>
          </div>
          <div className="absolute bottom-6 left-0 w-full flex justify-center gap-6 z-20">
            <button className="w-14 h-14 rounded-full bg-surface-container-lowest/90 backdrop-blur-md beveled-border flex items-center justify-center text-on-surface hover:text-secondary transition-colors pillow-shadow">
              <span className="material-symbols-outlined">flashlight_on</span>
            </button>
            <button className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-on-secondary pillow-shadow active:scale-90 transition-transform beveled-border">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>photo_camera</span>
            </button>
            <button className="w-14 h-14 rounded-full bg-surface-container-lowest/90 backdrop-blur-md beveled-border flex items-center justify-center text-on-surface hover:text-secondary transition-colors pillow-shadow">
              <span className="material-symbols-outlined">flip_camera_ios</span>
            </button>
          </div>
        </section>

        <section className="mt-8 grid grid-cols-2 gap-4">
          <label className="flex flex-col items-center justify-center gap-3 py-6 bg-surface-container border border-outline-variant rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer pillow-shadow beveled-border">
            <input type="file" className="hidden" accept="image/*" onChange={uploadReciept} />
            <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-2xl">receipt_long</span>
            </div>
            <span className="font-label-md text-sm uppercase text-on-surface tracking-wider">Upload Receipt</span>
          </label>
          <button className="flex flex-col items-center justify-center gap-3 py-6 bg-surface-container border border-outline-variant rounded-2xl hover:bg-surface-container-high transition-all group pillow-shadow beveled-border">
            <div className="w-14 h-14 rounded-full bg-tertiary-container flex items-center justify-center text-tertiary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-2xl">barcode_scanner</span>
            </div>
            <span className="font-label-md text-sm uppercase text-on-surface tracking-wider">Scan Barcode</span>
          </button>
        </section>

        <section className="mt-10 mb-8">
          <div className="flex justify-between items-end mb-4">
            <h2 className="font-headline-md text-headline-md font-bold text-on-surface">Recent Scans</h2>
            <button className="text-secondary font-label-md text-sm uppercase tracking-wider hover:underline">View All</button>
          </div>

          <div className="space-y-4">
            {scanlist?.map((item, index) => (
              <div key={index} className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant beveled-border pillow-shadow">
                <ScanList no_of_items={item.no_of_items} items={item.items} timestamp={item.timestamp} />
              </div>
            ))} 
          </div>
        </section>
      </main>

      {showPopup && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-surface/80 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest beveled-border rounded-2xl p-8 max-w-[800px] w-full max-h-[90vh] overflow-y-auto pillow-shadow">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Confirm Scanned Items</h2>
            <div className="space-y-4">
              {popupItems.map((item, index) => (
                <div key={index} className="bg-surface-container-high p-6 rounded-xl beveled-border relative">
                  <button
                    onClick={() => deletePopupItem(index)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-error-container flex items-center justify-center text-on-error-container hover:bg-error transition-colors hover:text-on-error"
                    title="Delete item"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-12">
                    <div>
                      <label className="block text-sm font-label-md text-on-surface-variant mb-2 uppercase tracking-wider">SKU</label>
                      <input
                        type="text"
                        value={item.sku}
                        onChange={(e) => updatePopupItem(index, 'sku', e.target.value)}
                        className="w-full px-4 py-3 bg-surface-container-lowest border-none rounded-lg text-on-surface focus:ring-2 focus:ring-secondary"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-label-md text-on-surface-variant mb-2 uppercase tracking-wider">Name</label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => updatePopupItem(index, 'name', e.target.value)}
                        className="w-full px-4 py-3 bg-surface-container-lowest border-none rounded-lg text-on-surface focus:ring-2 focus:ring-secondary"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4 md:col-span-2">
                      <div>
                        <label className="block text-sm font-label-md text-on-surface-variant mb-2 uppercase tracking-wider">Qty</label>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updatePopupItem(index, 'quantity', parseInt(e.target.value) || 0)}
                          className="w-full px-4 py-3 bg-surface-container-lowest border-none rounded-lg text-on-surface focus:ring-2 focus:ring-secondary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-label-md text-on-surface-variant mb-2 uppercase tracking-wider">Unit Price</label>
                        <input
                          type="number"
                          step="0.01"
                          value={item.unitPrice}
                          onChange={(e) => updatePopupItem(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                          className="w-full px-4 py-3 bg-surface-container-lowest border-none rounded-lg text-on-surface focus:ring-2 focus:ring-secondary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-label-md text-on-surface-variant mb-2 uppercase tracking-wider">Total</label>
                        <input
                          type="number"
                          step="0.01"
                          value={item.total}
                          onChange={(e) => updatePopupItem(index, 'total', parseFloat(e.target.value) || 0)}
                          className="w-full px-4 py-3 bg-surface-container-lowest border-none rounded-lg text-on-surface focus:ring-2 focus:ring-secondary"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-8">
              <button
                onClick={handleCancelPopup}
                className="flex-1 py-4 bg-surface-container-highest rounded-full text-on-surface font-label-md hover:bg-surface-variant transition-colors beveled-border"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveItems}
                className="flex-1 py-4 bg-secondary rounded-full text-on-secondary font-label-md hover:bg-secondary/90 transition-colors pillow-shadow"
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
