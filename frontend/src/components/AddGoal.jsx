import { useState, useRef, useEffect } from 'react';

const AddGoal = ({ onAdd, disabled }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text);
            setText('');
            setIsEditing(false);
        }
    };

    const handleBlur = () => {
        if (!text.trim()) {
            setIsEditing(false);
        }
    };

    if (isEditing) {
        return (
            <form onSubmit={handleSubmit} className="flex items-center py-1 mt-3">
                <div className="w-5 h-5 border border-gray-300 rounded mr-3 flex-shrink-0" />
                <input
                    ref={inputRef}
                    type="text"
                    className="w-full text-base font-medium placeholder-gray-400 bg-transparent outline-none text-primary"
                    placeholder="What would make today a win?"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onBlur={handleBlur}
                />
            </form>
        );
    }

    return (
        <button
            onClick={() => !disabled && setIsEditing(true)}
            disabled={disabled}
            className={`w-full h-[56px] mt-2 rounded-2xl flex items-center justify-center text-[17px] font-semibold tracking-wide transition-all duration-300 ${disabled
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-primary text-white shadow-lg shadow-black/5 hover:scale-[1.02] active:scale-[0.98]'
                }`}
        >
            + Add Goal
        </button>
    );
};
export default AddGoal;
