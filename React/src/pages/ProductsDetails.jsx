import React from 'react'
import { useParams } from 'react-router-dom'

const ProductsDetails = () => {
  const products = [
    { id: 1, name: "Laptop", price: 45000 ,description:"Lenovo"},
    { id: 2, name: "Mobile", price: 25000 ,description:"Samsung"},
    { id: 3, name: "Tablet", price: 15000 ,description:"Apple"},
    { id: 4, name: "Monitor", price: 35000 ,description:"Dell"},
  ]
  const {id}=useParams()
  const product = products.find((prod) => prod.id === parseInt(id))
   if (!product) {
    return <h2>Product not found</h2>;
  }
  return (
    <div>
        <h1>ProductsDetails</h1>
        <h2>{product.name}</h2>
        <h2>{product.price}</h2>
        <h2>{product.description}</h2>
        </div>
  )
}

export default ProductsDetails