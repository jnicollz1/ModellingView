const FunnelVisualization = ({ stages, disabled = false }) => {
  return (
    <div className={`space-y-2 ${disabled ? 'opacity-60' : ''}`}>
      {stages.map((stage, index) => {
        // Calculate width based on position in funnel (narrowing effect)
        const widthPercent = 100 - (index * (60 / stages.length))
        
        return (
          <div key={stage.label} className="relative">
            <div 
              className="flex items-center justify-between py-2.5 px-4 rounded-lg bg-gray-50 border border-gray-100 transition-all duration-300 hover:bg-gray-100"
              style={{ 
                width: `${widthPercent}%`,
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-200 text-xs font-medium text-gray-600">
                  {index + 1}
                </div>
                <span className="text-sm font-medium text-gray-700">{stage.label}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-gray-900">{stage.value}</span>
                <span className="text-xs text-gray-500 ml-2">@ {stage.cost}</span>
              </div>
            </div>
            {/* Connector line */}
            {index < stages.length - 1 && (
              <div className="flex justify-center py-1">
                <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default FunnelVisualization
