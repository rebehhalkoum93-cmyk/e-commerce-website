import React from 'react'
import { Link } from 'react-router-dom'
import './item.css'

const Item = (props) => {
  return (
    <div className='item'>
      <Link to={`/product/${props.id}`}>
        <img src={props.image} alt={props.name} />
      </Link>
      <p>{props.name}</p>
      <div className="item-prices">
        <div className="item-prices-new">
          ${props.new_price}
        </div>
        <div className="item-prices-old">
          ${props.old_price}
        </div>
      </div>
    </div>
  )
}

export default Item
