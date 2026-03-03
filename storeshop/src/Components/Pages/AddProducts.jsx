import React, { useState } from 'react'
import '../../assets/styles/addproducts.css'

const AddProducts = () => {
    let[form,setForm]=useState({
       title:"",
       price:"",
       description:"",
       category:"",
       image:"",
       rating : {
               rate:"",
               count:"" 
       }
    })
    let handleInput=(e)=>{
        let key=e.target.name
        let val=e.target.value

        if(key === 'rate' || key === 'count'){
            setForm({
                ...form,rating:{
                    ...form.rating,
                    [key] : val
                }
            })
        }else{
            setForm({
                ...form,
                [key]  : val
            })
        }
        
        // let newproduct={
        //     ...form,
        //     [key] : val
        // }
        // setForm(newproduct)

    }
    let handlesubmit=(e)=>{
        e.preventDefault();
        // console.log(form)

        fetch('http://localhost:3000/products',{
            method : 'POST',
            headers : {'content-type' : 'application/json'},
            body : JSON.stringify(form)
        })
        alert('Product is added')
        window.location.reload()

    }

  return (
   <>
   <div className="add-products">
    <div className="header">
        <h1>Add Products</h1>
    </div>
    <div className="form-box">
               <h2>Enter the Details</h2>
        <form onSubmit={handlesubmit}>
          
              <input
             type="text" 
             placeholder='Enter your Title'
             onChange={handleInput}
             name="title"
             value={form.title}
              
             />
             
             <input 
             type="text"
             placeholder='Enter the Price'
             onChange={handleInput}
             name="price"
             value={form.price}

              />
              <br />

              
              <input 
               type="text" 
               placeholder='Enter Description'
               onChange={handleInput}
               name="description"
               value={form.description}

               />
               

               <select onChange={handleInput} name='category'>
                <option value="">----- Select ------</option>
                <option  value="men's clothing">men's clothing</option>
                <option  value="jewelery">jewelery</option>
                <option  value="electronics">electronics</option>
                <option value="women's clothing" >women's clothing</option>
                
               </select>
               <br />
          

               
               
                <input
                type="text"
                placeholder='Enter Image URL' 
                onChange={handleInput}
                name="image"
                value={form.image}

                />
               
                <input
                 type="text"
                 placeholder='Enter Rate'
                 onChange={handleInput}
                 name="rate"
                 value={form.rating.rate}

                 />
                 <br />
                
                 <input 
                 type="text"
                 placeholder='Enter Count'
                 onChange={handleInput}
                 name="count"
                 value={form.rating.count}

                  />
                  <br />
                  <button>
                    Sumbit
                  </button>
               
        </form>
    </div>
   </div>
   </>

  )
}

export default AddProducts