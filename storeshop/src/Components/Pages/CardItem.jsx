import React, { useEffect, useState } from 'react'
import '../../assets/styles/cartItem.css'
import axios from 'axios';

const CardItem = () => {
    let[cart,setCart]=useState([]);
    let fetchapi=async()=>{
        let resp= await fetch('http://localhost:3000/carditem');
        let res= await resp.json();
      setCart(res)
    //    console.log(...res)
    }
    useEffect(()=>{
        fetchapi()
    },[])

    let deleteproduct=async(id)=>{
        let bool=window.confirm('Do you want to remove this Product')
        if(bool){
            await axios.delete(`http://localhost:3000/carditem/${id}`)
            alert('Products is removed')
        }
        else{
            alert('Products is not removed')
        }



    }
  return (
    <>
    <div className="cart-items">
        <h2>CART ITEMS</h2>
        <div className="container">
            <table border={1}>
                <thead>
                    <tr>
                   <th>SLNO</th>
                   <th>TITLE</th>
                   <th>CATEGORY</th>
                   <th>PRICE</th>
                   <th>IMAGE</th>
                   <th>DELETE</th>
                </tr>
                </thead>
                <tbody>
                    {
                        cart.map((elem,index)=>{
                            let{id,title, category,image,price}=elem;

                            return(
                               
                                    <tr>
                                        <td>{index+1}</td>
                                        <td>{title}</td>
                                        <td>{category}</td>
                                        <td>₹{price}</td>
                                        <td><img src={image} height={100} width={100} /></td>
                                        <td><button onClick={()=>deleteproduct(id)}>DELETE</button></td>
                                    </tr>
                                        
                                    
                              
                            )

                        })
                    }
                </tbody>
                
            </table>
        </div>

                
    </div>
    </>
  )
}

export default CardItem