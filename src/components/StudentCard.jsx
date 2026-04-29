function StudentCard({ student }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
      maxWidth: '480px',
      width: '100%'
    }}>

      <h2 style={{ margin: '0 0 4px', fontSize: '24px', color: '#111827' }}>
        {student.name}
      </h2>

      <p style={{ margin: '0 0 20px', color: '#6b7280', fontSize: '14px' }}>
        Student ID: #{student.id}
      </p>

      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <InfoRow icon="✉️" label="Email" value={student.email} />
        <InfoRow icon="📚" label="Course" value={student.course} />
        <InfoRow icon="📅" label="Enrolled" value={student.enrolledAt} />
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <span style={{ fontSize: '18px' }}>{icon}</span>
      <div>
        <span style={{ fontSize: '12px', color: '#9ca3af', display: 'block' }}>{label}</span>
        <span style={{ fontSize: '15px', color: '#374151', fontWeight: '500' }}>{value}</span>
      </div>
    </div>
  )
}

export default StudentCard;