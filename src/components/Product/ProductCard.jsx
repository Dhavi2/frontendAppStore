import React from 'react'

const ProductCard = ({product}) => {
  return (
    <div
    className='card m-2'
     style={{ width: "200px", border: "1px solid #ccc" }}
    >
       <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ height: "150px", objectFit: "cover" }}
      />
       <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">Price: ₹{product.price}</p>
        <p className="card-text">Color: {product.color}</p>
      </div>
    </div>
  )
}

export default ProductCard
