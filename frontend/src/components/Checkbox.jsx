const Checkbox = ({ checked, onChange }) => {
    return (
        <button
            onClick={onChange}
            className={`w-5 h-5 rounded flex items-center justify-center transition-colors duration-200 border ${checked
                    ? 'bg-accent border-accent'
                    : 'bg-transparent border-gray-300'
                }`}
        >
            {checked && (
                <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M10 3L4.5 8.5L2 6"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            )}
        </button>
    )
}
export default Checkbox;
