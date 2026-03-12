import React from 'react'
import './Card.css'

const Card = ({image,tittle,Description,btnContex}) => {
  return (
    <div className='cardComponent'>
        <div className="image">
            <img src={image} alt="" />
        </div>
        <div className='intro'>
            <h1>{tittle}</h1>
            <p>{Description}</p>
            <button>
            {btnContex}
            </button>
        </div>
    </div>
  )
}

export default Card