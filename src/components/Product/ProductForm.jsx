/*import React from 'react'
import {useEffect,useState} from "react"


const ProductForm = ({products,setProducts,editProduct,setEditProduct}) => {
    const[formData,setFormData] = useState({
        name:"",
        price:"",
        category:"",
        stock:"",
        description:"",
    });
    const[errors,setErrors] = useState({});
    useEffect(()=>{
        if(editProduct){
            setFormData(editProduct);
        }
    },[editProduct]);
//validation//
//input handler//
const handleChange = (e) =>{
  setFormData({...formData,[e.target.name]:e.target.value});
}
let validate = () => {
    let newError = {};
    if(!formData.name) newError.name = "Name is required";
    if(!formData.price) newError.price = "Price is required";
     if(!formData.category) newError.category = "Price is category";
     return newError;
}
//Submit//
const handleSubmit=(e)=>{
  e.preventDefault();
  const validationErrors = validate()
  if(Object.keys(validationErrors).length > 0){
    setErrors(validationErrors);
    return;
  }
if(editProduct){
  setProducts(
    products.map((p)=>
    p.id === editProduct.id ? {...formData,id:p.id} : p
    )
  )
  setEditProduct(null);
} else{
  //Add product
  setProducts([...products,{...formData,id:Date.now()}])
}
setFormData({
  name:"",
  price:"",
  category:"",
  stock:"",
  description:""
})
setErrors({});
}

    // Submit
  return (
    <form onSubmit={handleSubmit} className="mb-4">
        <input type="text" name="name" placeholder="Name" onChange={handleChange} value={formData.name} />
        {errors.name && <p>{errors.name}</p> }
        <input type="text" placeholder="Price" onChange={handleChange} value={formData.price}  name="price" />
       {errors.price && <p>{errors.price}</p> }
       <input type="text" name="category" placeholder='Category' onChange={handleChange} value={formData.category}  />
       {errors.category && <p>{errors.category}</p>}
        <input name="stock" type="number" placeholder="Stock" onChange={handleChange} value={formData.stock} />

      <textarea name="description" placeholder="Description" onChange={handleChange} value={formData.description} />

      <button>
        {editProduct ? "Update Product":"Add Product"}
      </button>
    </form>
  )
}

export default ProductForm*/
