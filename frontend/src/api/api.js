const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const getGoals = async (date) => {
    try {
        const res = await fetch(`${API_URL}/goals?date=${date}`);
        if (!res.ok) throw new Error('Failed to fetch goals');
        return res.json();
    } catch (err) {
        console.error(err);
        return [];
    }
};

export const addGoal = async (text, date) => {
    try {
        const res = await fetch(`${API_URL}/goals`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, date }),
        });
        if (!res.ok) throw new Error('Failed to add goal');
        return res.json();
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const toggleGoal = async (id, completed) => {
    try {
        const res = await fetch(`${API_URL}/goals/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed }),
        });
        if (!res.ok) throw new Error('Failed to update goal');
        return res.json();
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const getHistory = async () => {
    try {
        const res = await fetch(`${API_URL}/history`);
        if (!res.ok) throw new Error('Failed to fetch history');
        return res.json();
    } catch (err) {
        console.error(err);
        return [];
    }
};
