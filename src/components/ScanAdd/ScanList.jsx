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
        <div className="flex items-center gap-4 p-4 bg-surface-container-high border border-outline-variant rounded-2xl beveled-border">
            <div className="w-12 h-12 bg-surface-container-lowest rounded-xl flex items-center justify-center text-secondary overflow-hidden pillow-shadow">
                <span className="material-symbols-outlined text-2xl">receipt_long</span>
            </div>
            <div className="flex-1">
                <h4 className="font-headline-sm text-sm text-on-surface">{itemName}</h4>
                <p className="text-[10px] text-on-surface-variant font-label-md uppercase mt-1">{no_of_items} items {timeAgo ? `• ${timeAgo}` : ''}</p>
            </div>
        </div>
    );
}

export default ScanList;