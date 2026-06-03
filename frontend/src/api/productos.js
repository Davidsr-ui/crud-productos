import axios from 'axios'

const BASE = `${import.meta.env.VITE_API_URL}/api/productos/`

export const getProductos = () => axios.get(BASE)

export const createProducto = (data) =>
  axios.post(BASE, data, { headers: { 'Content-Type': 'multipart/form-data' } })

export const updateProducto = (id, data) =>
  axios.put(`${BASE}${id}/`, data, { headers: { 'Content-Type': 'multipart/form-data' } })

export const deleteProducto = (id) => axios.delete(`${BASE}${id}/`)