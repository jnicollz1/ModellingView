import { useState, useEffect } from 'react'

const LockIcon = () => (
  <svg className="w-3 h-3 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
  </svg>
)

const PersonIcon = () => (
  <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
  </svg>
)

const InputField = ({ 
  label, 
  value, 
  onChange, 
  prefix, 
  suffix, 
  disabled = false,
  hint,
  step = 1,
  min = 0,
  icon = 'lock',
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const [displayValue, setDisplayValue] = useState(String(value))

  // Sync display value when external value changes (and not focused)
  useEffect(() => {
    if (!isFocused) {
      setDisplayValue(String(value))
    }
  }, [value, isFocused])

  const handleChange = (e) => {
    const inputValue = e.target.value
    setDisplayValue(inputValue)
    
    // Parse and update parent
    const numValue = parseFloat(inputValue)
    if (!isNaN(numValue)) {
      onChange(numValue)
    } else if (inputValue === '' || inputValue === '-') {
      // Allow empty or just minus sign while typing
    } else {
      onChange(0)
    }
  }

  const handleBlur = () => {
    setIsFocused(false)
    // Clean up the display value on blur
    const numValue = parseFloat(displayValue)
    if (isNaN(numValue) || displayValue === '') {
      setDisplayValue('0')
      onChange(0)
    } else {
      setDisplayValue(String(numValue))
      onChange(numValue)
    }
  }

  const handleFocus = (e) => {
    setIsFocused(true)
    // Select all text on focus for easy replacement
    e.target.select()
  }

  // Create snake_case version for display
  const snakeCase = label.toLowerCase().replace(/[→\s]+/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '')

  return (
    <div className={`relative ${disabled ? 'pointer-events-none' : ''}`}>
      <label className="block mb-1.5">
        <div className="flex items-start gap-1">
          <span className="text-[11px] font-medium text-gray-600 leading-tight">
            {snakeCase}
          </span>
          <span className="text-[9px] text-gray-400 uppercase tracking-wider leading-tight">
            {label.toUpperCase()}
          </span>
          {icon === 'lock' && <LockIcon />}
          {icon === 'person' && <PersonIcon />}
        </div>
      </label>
      <div 
        className={`
          relative flex items-center rounded-lg border transition-all duration-200
          ${isFocused 
            ? 'border-gray-400 ring-2 ring-gray-100' 
            : 'border-gray-200 hover:border-gray-300'
          }
          ${disabled ? 'bg-gray-50 opacity-60' : 'bg-white'}
        `}
      >
        {prefix && (
          <span className="pl-3 text-gray-400 text-sm select-none">
            {prefix}
          </span>
        )}
        <input
          type="text"
          inputMode="decimal"
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          className={`
            w-full px-3 py-2.5 text-sm text-gray-900 bg-transparent
            focus:outline-none placeholder-gray-400
            ${prefix ? 'pl-1' : ''}
            ${suffix ? 'pr-1' : ''}
          `}
        />
        {suffix && (
          <span className="pr-3 text-gray-400 text-sm select-none">
            {suffix}
          </span>
        )}
      </div>
      {hint && (
        <p className="mt-1 text-xs text-gray-400">{hint}</p>
      )}
    </div>
  )
}

export default InputField
