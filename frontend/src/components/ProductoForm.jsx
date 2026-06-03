import { useState, useEffect } from 'react'

export default function ProductoForm({ onSubmit, inicial, onCancel }) {
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [stock, setStock] = useState('')
  const [imagen, setImagen] = useState(null)

  useEffect(() => {
    if (inicial) {
      setNombre(inicial.nombre)
      setPrecio(inicial.precio)
      setStock(inicial.stock)
    } else {
      setNombre(''); setPrecio(''); setStock('')
    }
  }, [inicial])

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('nombre', nombre)
    formData.append('precio', precio)
    formData.append('stock', stock)
    if (imagen) formData.append('imagen', imagen)
    onSubmit(formData)
    setNombre(''); setPrecio(''); setStock(''); setImagen(null)
  }

  return (
    <div style={{
      background: '#16161f',
      border: '1px solid #2e2e3e',
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '2rem'
    }}>
      <h2 style={{ fontSize: '1rem', color: '#a0a0b8', marginBottom: '1rem' }}>
        {inicial ? '✏️ Editar producto' : '➕ Nuevo producto'}
      </h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-end' }}>
        <input
          placeholder="Nombre"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          required
          style={{ flex: '1 1 150px' }}
        />
        <input
          placeholder="Precio"
          type="number"
          step="0.01"
          value={precio}
          onChange={e => setPrecio(e.target.value)}
          required
          style={{ flex: '1 1 100px' }}
        />
        <input
          placeholder="Stock"
          type="number"
          value={stock}
          onChange={e => setStock(e.target.value)}
          required
          style={{ flex: '1 1 80px' }}
        />
        <label style={{
          flex: '1 1 160px',
          background: '#1e1e2a',
          border: '1px dashed #3e3e52',
          borderRadius: '8px',
          padding: '0.6rem 0.9rem',
          fontSize: '0.85rem',
          color: '#7070a0',
          cursor: 'pointer'
        }}>
          {imagen ? `📎 ${imagen.name}` : '🖼️ Elegir imagen'}
          <input type="file" accept="image/*" onChange={e => setImagen(e.target.files[0])} style={{ display: 'none' }} />
        </label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" style={{ background: '#6c63ff', color: '#fff' }}>
            {inicial ? 'Actualizar' : 'Agregar'}
          </button>
          {inicial && (
            <button type="button" onClick={onCancel} style={{ background: '#2e2e3e', color: '#a0a0b8' }}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  )
}