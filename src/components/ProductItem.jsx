import React, { useContext } from 'react'
import {PropTypes} from 'prop-types'
import { UserContext } from '../App';
const ProductItem = ({prodName,prodPrice,prodStock}) => {
  let {user}=useContext(UserContext)
  console.log(user);

  return (
    <div>
      <section>
        <article>
          <h1>{user.uname}</h1>
          <h1>{user.email}</h1>
        </article>
      </section>
       {/* <section>
        <h4>Name   : {prodName}</h4>
        <h6>Price  : {prodPrice}</h6>
        <p>Stock   : {prodStock}</p>
       </section> */}
    </div>
  )
}

export default ProductItem;
ProductItem.propTypes={
  prodName:PropTypes.string.isRequired,
  prodPrice:PropTypes.number.isRequired,
  prodStock:PropTypes.number.isRequired

}