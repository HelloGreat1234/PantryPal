
const ScanList = ({ no_of_items, items, timestamp }) => {

    const getTimeAgo = (timestamp) => {
        if (!timestamp) return '';
        const seconds = Math.floor((Date.now() - timestamp) / 1000);
        if (seconds < 60) return 'Just now';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    };

    const timeAgo = getTimeAgo(timestamp);
    const itemName = items && items.length > 0 ? items[0].name : 'Unknown Item';

    return (
        <div className="flex items-center gap-4 p-4 bg-[#121212] border border-[#262626] rounded-2xl">
            <div className="w-12 h-12 bg-surface-container-highest rounded-xl flex items-center justify-center text-zinc-500 overflow-hidden">
                <span className="material-symbols-outlined text-2xl">receipt_long</span>
                {/* <img alt="Scanned Item" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAosUXFoIrUmseF6xbHhh4dR0Ic_BUW7WWepSCnj9F_j9qPcdhuzl0ZvhsWw5imQNltiQbUvEjajfKWBm90BTTGyPHoQAImFdXwX2wWA9ZX7mS8aGjwcfuDS2DpJM4EoVxeb7Mdob-xv_nasG890cGtq2LUpwIxu3qiYJVYydoJk78c1vtyMF4mjkFNWKSGrHhSLSJzsdxegSzyuNEVM1CEQr3WdFk1WHFaAAoYBprbOFX3q9czGxtJxHDNSkq6kxC9Imuvz4duxoD1" /> */}
            </div>
            <div className="flex-1">
                <h4 className="font-semibold text-on-surface text-sm">{itemName}</h4>
                <p className="text-[10px] text-zinc-500 font-label-caps uppercase">{no_of_items} items {timeAgo ? `• ${timeAgo}` : ''}</p>
            </div>
            {/* <div className="flex flex-col items-end gap-1">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-tighter">
                    Processed
                </span>
            </div> */}
        </div>
    );
}

export default ScanList;