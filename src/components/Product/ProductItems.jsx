import {React} from 'react';
import { useState } from "react";
import '../styles/ProductItems.css'

const ProductItems = () => {
    const[formData,setFormData] = useState({
        name:"",
        price:"",
        category:"",
        stock:"",
        description:""
    })
    //error message form incomplete//
    const [error,setErrors] = useState({})
    const handlerChange = (e) => {
        setFormData({...formData,[e.target.name]:e.target.value})
           //setEror//
    setErrors({
        ...error,
        [e.target.name]:""
    })
    }
 const validate = () => {
    let newErrors = {};
    if(!formData.name.trim()){
        newErrors.name = "Product name is required"
    }
    if(!formData.price){
        newErrors.price = "Price is required";
    }else if(formData.price <= 0){
        newErrors.price = "Price must be greater than 0";
    }
    if(!formData.category.trim()){
        newErrors.category = "Category irs required";
    }
    if(formData.stock  === ""){
        newErrors.stock = "Stock is required";
    } else if(formData.stock < 0 ){
        newErrors.stock = "Stock Cannot be negative";
    }
    if(!formData.description.trim()){
        newErrors.description = "Description is required";
       
    } else if(formData.description.length < 10){
            newErrors.description = "Description must be at least 10 character"
}
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;

        
 }
    const handleSave = (e) => {
        e.preventDefault()
    if(!validate()) return
    const products = JSON.parse(localStorage.getItem("products")) || []
    
    //new products add
    products.push(formData);

    //localStorage me save
    localStorage.setItem("products",JSON.stringify(products));
    alert("Product saved successfully");
      setFormData({
         name: "",
      price: "",
      category: "",
      stock: "",
      description: ""
    })
}
  return (
    <div>
        <form onSubmit={handleSave}>
        <input type="text" name="name" placeholder="Name" onChange={handlerChange}  value={formData.name} />
           {error.name && <p className="error">{error.name}</p>}
        <input type="text" placeholder="Price" onChange={handlerChange}  value={formData.price}  name="price" />
         {error.price && <p className="error">{error.price}</p>}
       <input type="text" name="category" onChange={handlerChange} placeholder='Category'  value={formData.category}  />
       {error.category && <p className="error">{error.category}</p>}
        <input name="stock" type="number" onChange={handlerChange} placeholder="Stock"  value={formData.stock} />
        {error.stock && <p className="error">{error.stock}</p>}
      <textarea name="description" onChange={handlerChange} placeholder="Description" value={formData.description} />
      {error.description && (
        <p className="error">{error.description}</p>
      )}
      <button type="submit">
        save
      </button>
      </form>
    </div>
  )
}

export default ProductItems
