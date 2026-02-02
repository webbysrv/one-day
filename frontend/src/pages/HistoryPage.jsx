import { useState, useEffect } from 'react';
import * as api from '../api/api';

const HistoryPage = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await api.getHistory();
                setHistory(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        // Fix timezone offset issue by treating the string as local date components if needed, 
        // but since we store YYYY-MM-DD, simple parsing might shift if not careful.
        // Better to use a library or simple splitting.
        const [y, m, d] = dateStr.split('-').map(Number);
        const localDate = new Date(y, m - 1, d); // Month is 0-indexed

        return localDate.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) return <div className="mt-10 px-6">Loading...</div>;

    return (
        <div className="flex flex-col h-full bg-background animate-fade-in">
            <div className="mb-6">
                <h1 className="text-[20px] font-semibold text-primary">History</h1>
            </div>

            <div className="divide-y divide-gray-100">
                {history.map((day) => (
                    <div key={day._id} className="h-[52px] flex items-center justify-between">
                        <span className="text-primary text-base">
                            {formatDate(day._id)}
                        </span>
                        <span className="text-secondary text-sm">
                            {day.completed === day.total
                                ? `✅ ${day.completed} / ${day.total}`
                                : `${day.completed} / ${day.total}`}
                        </span>
                    </div>
                ))}

                {history.length === 0 && (
                    <div className="text-secondary text-sm mt-4">
                        No history yet. Start today!
                    </div>
                )}
            </div>
        </div>
    );
};

export default HistoryPage;
