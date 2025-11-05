import React, { useState } from 'react'
import Product from './Product'

const Shop = () => {
  let [product,setProduct]=useState({name:'HP Laptop',price:45000,stock:10})
  return (
    <div>
        <h3>My Shop</h3>
        <Product products={product}/>
    </div>
  )
}

export default Shop