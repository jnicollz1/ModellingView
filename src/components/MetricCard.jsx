const MetricCard = ({ label, value, sublabel, primary = false, highlight = false }) => {
  return (
    <div 
      className={`
        rounded-xl p-4 transition-all duration-200
        ${primary 
          ? 'bg-gray-900 text-white' 
          : highlight 
            ? 'bg-gray-100 text-gray-900'
            : 'bg-gray-50 text-gray-900'
        }
      `}
    >
      <p className={`text-xs font-medium uppercase tracking-wide mb-1 ${primary ? 'text-gray-400' : 'text-gray-500'}`}>
        {label}
      </p>
      <p className={`text-2xl font-semibold tracking-tight ${primary ? 'text-white' : 'text-gray-900'}`}>
        {value}
      </p>
      {sublabel && (
        <p className={`text-xs mt-1 ${primary ? 'text-gray-400' : 'text-gray-500'}`}>
          {sublabel}
        </p>
      )}
    </div>
  )
}

export default MetricCard
