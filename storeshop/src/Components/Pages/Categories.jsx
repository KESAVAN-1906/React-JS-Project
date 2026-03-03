import React, { useEffect, useState } from 'react'
import '../../assets/styles/products.css'
import axios from 'axios'

const Category = () => {
    let [product, setProduct] = useState([])
    let [category, setCategory] = useState([])
    let apifetch = async () => {
        let fetchapi = await fetch(`http://localhost:3000/products`)
        let apidata = await fetchapi.json()
        setProduct(apidata)
    }
    useEffect(() => {
        apifetch()
    }, [])
    console.log(product)
    
    useEffect(() => {
        setCategory(product)
    }, [product])
    let handle = (e) => {
        let list = e.target.innerText
        let listdata = product.filter((elem) => {
            return elem.category === list
        })
        setCategory(listdata)
    }
    let deleteProduct = async (id) => {
        let bool = window.confirm('Do you want to delete this Item')
        if (bool) {
            await axios.delete(`http://localhost:3000/products/${id}`)
            alert('Product Item is Deleted')
        } else {
            alert('Product Item is Deleted')
        }
    }

    let addtoCard = async (id) => {
        let cardData = product.filter((elem) => {
            return elem.id === id
        })

        let bool = window.confirm('Do you want to add the product to card...?')
        if (bool) {
            fetch(`http://localhost:3000/carditem`, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(...cardData)
            })
            alert("Product is Added to cart")
        } else {
            alert("Product Item is Not Added")

        }
    }

    // console.log(category)

    return (
        <>
            <div className="prod">
                <h1>Products</h1>
                <div className="category-box">
                    <ul>
                        <li onClick={handle}>men's clothing</li>
                        <li onClick={handle}>jewelery</li>
                        <li onClick={handle}>electronics</li>
                        <li onClick={handle}>women's clothing</li>
                    </ul>
                </div>
                <div className="result">
                    {category.map((elem, index) => {
                        let { id, title, price, description, image, rating } = elem
                        return (
                            <>
                                <div className="card" key={index}>
                                    <img src={image} alt="no image" />
                                    <div className="title">{title}</div>
                                    <div className="item">
                                        <div className="rate">{rating.rate} ⭐</div>
                                        <div className="price">Price {Math.floor(price * 80)}.00</div>
                                    </div>
                                    <div className="description">{description}</div>



                                    <div className="btn">
                                        <button onClick={() => { addtoCard(id) }}>Add create item</button>
                                        <button onClick={() => { deleteProduct(id) }}>Delete</button>
                                    </div>
                                </div>
                            </>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default Category