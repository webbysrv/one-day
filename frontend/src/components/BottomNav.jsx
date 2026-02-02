const BottomNav = ({ activeTab, onTabChange }) => {
    return (
        <div className="fixed bottom-0 left-0 right-0 h-14 bg-white border-t border-gray-100 flex items-center justify-center z-50">
            <div className="w-full max-w-[390px] flex h-full">
                <button
                    className={`flex-1 text-center text-sm font-medium transition-colors ${activeTab === 'today' ? 'text-accent' : 'text-secondary'}`}
                    onClick={() => onTabChange('today')}
                >
                    Today
                </button>
                <button
                    className={`flex-1 text-center text-sm font-medium transition-colors ${activeTab === 'history' ? 'text-accent' : 'text-secondary'}`}
                    onClick={() => onTabChange('history')}
                >
                    History
                </button>
            </div>
        </div>
    )
}
export default BottomNav;
