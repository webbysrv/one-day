const ProgressBar = ({ completed, total }) => {
    const percentage = total === 0 ? 0 : (completed / total) * 100;
    return (
        <div className="w-full h-[6px] bg-gray-100 rounded-full overflow-hidden">
            <div
                className="h-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${percentage}%` }}
            />
        </div>
    )
}
export default ProgressBar;
