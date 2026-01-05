import './App.css'
import ProductItems from './components/Product/ProductItems';
import ProductList from './components/Product/ProductList';
import ProductTable from './components/Product/ProductTable';
import Search from './components/Search/Search';
import { mobileProducts } from './data/product';
import { useState } from 'react';
function App() {
  const[display,setDisplay] = useState(true);
  const[show,setShow] = useState(true)
const[searchTerm,setSearchTerm] = useState("")
  return (
   
     <>
     <Search  searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>

     <button id="btn_toggle" onClick={()=>setDisplay(!display)}>Toggle</button>
     {
      display ?  (  <ProductList  products={mobileProducts}  searchTerm={searchTerm}/>): ( <ProductTable   searchTerm={searchTerm} mobileProducts={mobileProducts}/>)
      
     }
    {/**ADD EDIT SAVE  */}
   {
    show ? ( <button  id="btn_toggle" onClick={()=> setShow(false)}>Add Product</button> )
    
    :(<ProductItems/> )
   }

    </>
   
  )
}

export default App
