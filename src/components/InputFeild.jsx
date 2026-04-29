function InputField({ label, type = 'text', name, value, onChange, error, placeholder }) {
  return (
    <div style={{ marginBottom: '20px' }}>

      <label
        htmlFor={name}
        style={{
          display: 'block',
          marginBottom: '6px',
          fontWeight: '600',
          color: '#374151',
          fontSize: '14px'
        }}
      >
        {label}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '10px 14px',
          border: error ? '2px solid #ef4444' : '2px solid #e5e7eb',
          borderRadius: '8px',
          fontSize: '15px',
          outline: 'none',
          boxSizing: 'border-box',
          transition: 'border-color 0.2s',
          backgroundColor: '#fff',
        }}
        
        onFocus={(e) => (e.target.style.borderColor = '#6366f1')}
        onBlur={(e) => (e.target.style.borderColor = error ? '#ef4444' : '#e5e7eb')}
      />

     
      {error && (
        <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>
          ⚠ {error}
        </p>
      )}
    </div>
  )
}

export default InputField;