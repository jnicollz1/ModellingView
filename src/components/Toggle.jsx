const Toggle = ({ label, enabled, onChange }) => {
  return (
    <label className="inline-flex items-center cursor-pointer gap-2 select-none">
      <button
        type="button"
        role="checkbox"
        aria-checked={enabled}
        onClick={() => onChange(!enabled)}
        className={`
          relative inline-flex items-center justify-center w-5 h-5 rounded border-2 transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
          ${enabled 
            ? 'bg-gray-900 border-gray-900' 
            : 'bg-white border-gray-300 hover:border-gray-400'
          }
        `}
      >
        {enabled && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>
      <span className={`text-sm font-medium transition-colors ${enabled ? 'text-gray-900' : 'text-gray-400'}`}>
        {label}
      </span>
    </label>
  )
}

export default Toggle
