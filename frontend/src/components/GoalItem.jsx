import Checkbox from './Checkbox';

const GoalItem = ({ goal, onToggle }) => {
    return (
        <div className="flex items-center py-4 px-4 bg-white rounded-2xl mb-3 shadow-[0_2px_4px_rgba(0,0,0,0.02)] transition-all hover:shadow-md">
            <div className="mr-4 flex-shrink-0">
                <Checkbox checked={goal.completed} onChange={() => onToggle(goal._id)} />
            </div>
            <span
                className={`text-[17px] font-medium transition-all duration-300 ${goal.completed
                    ? 'text-gray-400 line-through'
                    : 'text-primary'
                    }`}
            >
                {goal.text}
            </span>
        </div>
    )
}
export default GoalItem;
