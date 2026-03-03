import React, { useState, useEffect, use } from 'react'
import '../assets/styles/movies.css'

const MovieApi = () => {
  let [movie, setMovie] = useState([])
  let [value, setValue] = useState('')
  let [result, setResult] = useState('')
  let fetchApi = async () => {
    let res = await fetch(`https://www.omdbapi.com/?s=fire&apikey=4eada980`)
    let data = await res.json()
    setMovie(data.Search)
  }
  useEffect(() => {
    fetchApi()
  }, [result])
  console.log(movie)
  let handleText = (e) => {
    setValue(e.target.value)
  }
  let handleSubmit = (e) => {
    e.preventDefault()

    setResult(value)
  }
  // console.log(value)
  console.log(result)
  return (
    <>
      <div className="movie">
        <h1>Movies </h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="search"
            onChange={handleText}
          />
          <button>Search</button>
        </form>
        <div className="container">
          {movie && movie.map((elem, index) => {
            let { Title, Poster, Year } = elem;
            return (
              <div className="card">

                <div className="img"><img src={Poster} /></div>
                <div className="title"><h1>{Title}</h1></div>
                <div className="yr">{Year}</div>
              </div>
            )
          })}
        </div>

      </div>

    </>
  )
}

export default MovieApi