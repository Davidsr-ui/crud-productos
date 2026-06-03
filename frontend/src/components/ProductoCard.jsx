export default function ProductoCard({ producto, onDelete, onEdit }) {
  return (
    <div style={{
      background: '#16161f',
      border: '1px solid #2e2e3e',
      borderRadius: '12px',
      padding: '1rem 1.25rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '0.75rem',
      transition: 'border-color 0.2s'
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = '#6c63ff'}
    onMouseLeave={e => e.currentTarget.style.borderColor = '#2e2e3e'}
    >
      {producto.imagen ? (
        <img
          src={producto.imagen?.startsWith('http') ? producto.imagen : `${import.meta.env.VITE_API_URL}${producto.imagen}`}
          alt={producto.nombre}
          style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
        />
      ) : (
        <div style={{
          width: '64px', height: '64px', borderRadius: '8px',
          background: '#2e2e3e', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0
        }}>📦</div>
      )}

      <div style={{ flex: 1 }}>
        <p style={{ fontWeight: 500, fontSize: '1rem', marginBottom: '0.25rem' }}>{producto.nombre}</p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', color: '#a0ffb8' }}>S/. {producto.precio}</span>
          <span style={{ fontSize: '0.85rem', color: '#7070a0' }}>Stock: {producto.stock}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
        <button onClick={() => onEdit(producto)} style={{ background: '#2e2e3e', color: '#a0c4ff', padding: '0.5rem 1rem' }}>
          Editar
        </button>
        <button onClick={() => onDelete(producto.id)} style={{ background: '#3e1e1e', color: '#ff8080', padding: '0.5rem 1rem' }}>
          Eliminar
        </button>
      </div>
    </div>
  )
}