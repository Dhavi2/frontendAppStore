import React, { useState } from 'react'
import ProductCard from './ProductCard';
//import { mobileProducts } from '../../data/product';
import "../styles/ProductList.css"
const ProductList = ({products,searchTerm}) => {
  //* pagination */
  const [currentPage,setCurrentPage] = useState(1);
  const productsPerPage = 6;
 // 🔍 Search filter (props se)
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  //pagination calculate//
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  )
  const totalPages = Math.ceil(filteredProducts.length/productsPerPage)
  return (
 <>
    <div  id="productlist" className="d-flex flex-wrap">
        {
            currentProducts.map((product)=> (
                <ProductCard key={product.id} product={product}/>
            ))
        }
         {/* Products */}
 

      
    </div>
    {/*Pagination*/}
    <div className="mt text-center">
   {[...Array(totalPages)].map((_,index)=>(
      <button 
      key={index}
      className={`btn btn-sm me-3 ${
        currentPage === index + 1
        ? "btn-primary"
         : "btn-outline-primary"
      }`}
      onClick={()=> setCurrentPage(index+1)}
      >
{index + 1}
      </button>
    ))
   }

    </div>
 </>
  )
}

export default ProductList
