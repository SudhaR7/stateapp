import React from 'react'
import ProductItem from './ProductItem'

const Product = ({products}) => {
    //console.log(props);
    //let {products}=props
    // console.log(products);
    
  return (
    <div>
       
        <ProductItem 
        prodName={products.name}
        prodPrice={products.price}
        prodStock={products.stock}
        />
    </div>
  )
}

export default Product