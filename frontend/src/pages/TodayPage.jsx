import { useState, useEffect } from 'react';
import * as api from '../api/api';
import AddGoal from '../components/AddGoal';
import GoalItem from '../components/GoalItem';
import ProgressBar from '../components/ProgressBar';

const TodayPage = () => {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);

    // Format date as YYYY-MM-DD
    const today = new Date().toISOString().split('T')[0];

    // Display date: "Tue, Feb 2"
    const displayDate = new Date().toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });

    const fetchGoals = async () => {
        try {
            const data = await api.getGoals(today);
            setGoals(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGoals();
    }, []);

    const handleAddGoal = async (text) => {
        try {
            const newGoal = await api.addGoal(text, today);
            setGoals([...goals, newGoal]);
        } catch (err) {
            // error handling
        }
    };

    const handleToggleGoal = async (id) => {
        const goal = goals.find(g => g._id === id);
        if (!goal) return;

        const updatedGoal = { ...goal, completed: !goal.completed };

        // Optimistic update
        setGoals(goals.map(g => g._id === id ? updatedGoal : g));

        try {
            await api.toggleGoal(id, !goal.completed);
        } catch (err) {
            // Revert if failed
            setGoals(goals.map(g => g._id === id ? goal : g));
        }
    };

    const completedCount = goals.filter(g => g.completed).length;

    return (
        <div className="flex flex-col h-full bg-background animate-fade-in px-4 pt-4">
            {/* Header & Progress Card */}
            <div className="bg-white rounded-[32px] p-6 shadow-sm mb-6">
                <div className="mb-6">
                    <h1 className="text-[22px] font-semibold text-primary tracking-tight">Good Morning</h1>
                    <p className="text-secondary text-base mt-1">Today is {displayDate}</p>
                </div>

                <div>
                    <div className="flex justify-between items-end mb-3">
                        <span className="text-sm font-medium text-secondary">
                            Your Progress
                        </span>
                        <span className="text-sm font-semibold text-primary">
                            {completedCount} / 3
                        </span>
                    </div>
                    <ProgressBar completed={completedCount} total={3} />
                </div>
            </div>

            {/* Goals List */}
            <div className="flex-1 px-1">
                <div className="space-y-3">
                    {goals.map(goal => (
                        <div key={goal._id}>
                            <GoalItem goal={goal} onToggle={handleToggleGoal} />
                        </div>
                    ))}
                </div>

                {goals.length < 3 && (
                    <AddGoal onAdd={handleAddGoal} disabled={goals.length >= 3} />
                )}

                {goals.length === 0 && (
                    <div className="mt-6 text-center">
                        <p className="text-primary font-medium">Today is a clean slate.</p>
                        <p className="text-secondary text-sm mt-1">Add up to 3 things that matter today.</p>
                    </div>
                )}
            </div>

            {/* End of Day Message */}
            {goals.length > 0 && completedCount === goals.length && (
                <div className="mt-8 text-secondary text-sm">
                    <p className="font-medium text-primary">Nice work.</p>
                    <p>You showed up today.</p>
                </div>
            )}
        </div>
    );
};

export default TodayPage;
