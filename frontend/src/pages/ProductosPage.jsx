import { useEffect, useState } from 'react'
import { getProductos, createProducto, updateProducto, deleteProducto } from '../api/productos'
import ProductoForm from '../components/ProductoForm'
import ProductoCard from '../components/ProductoCard'

export default function ProductosPage() {
  const [productos, setProductos] = useState([])
  const [editando, setEditando] = useState(null)

  const cargar = () => getProductos().then(res => setProductos(res.data))

  useEffect(() => { cargar() }, [])

  const handleSubmit = async (formData) => {
    if (editando) {
      await updateProducto(editando.id, formData)
      setEditando(null)
    } else {
      await createProducto(formData)
    }
    cargar()
  }

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 600, color: '#e2e2f8' }}>🛒 CRUD Productos</h1>
        <p style={{ color: '#6060a0', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          {productos.length} producto{productos.length !== 1 ? 's' : ''} registrado{productos.length !== 1 ? 's' : ''}
        </p>
      </div>

      <ProductoForm
        onSubmit={handleSubmit}
        inicial={editando}
        onCancel={() => setEditando(null)}
      />

      {productos.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#3e3e5e', padding: '3rem', border: '1px dashed #2e2e3e', borderRadius: '12px' }}>
          No hay productos aún. ¡Agrega el primero!
        </div>
      ) : (
        productos.map(p => (
          <ProductoCard key={p.id} producto={p} onDelete={async (id) => { await deleteProducto(id); cargar() }} onEdit={setEditando} />
        ))
      )}
    </div>
  )
}