import React from 'react'
import Card from './Card'
import './Card.css'



const CardList = () => {
  return (
    <div className='allCard'>

        {/* Card 1 For sell */}
        <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJXmv-q4soSaHt3HQadcFzhdILXTBPqQuSeQ&s" } tittle={"Sales %"} Description={"Sales open for all"} btnContex={"Order Now"}/>


        {/* Card For Camera */}

        <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMlP0BGWfJN7sSFopvMa4428foW15YGZN0kA&s"} tittle={"The Camera"} Description={"Best Resolution at all" } btnContex={"Buy Now"}/>

    {/* Card for */}

    <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEq21g1ol2Q_r4Xt-jcbFoEnE7sbrzgZmzLQ&s"} tittle={"Lionel Messi"} Description={"Greatest Of all time"} btnContex={"Play With Messsi"}/>

    

    </div>
  )
}

export default CardList