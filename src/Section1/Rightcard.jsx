import React from 'react'
import Imagecontainer from './Imagecontainer'


const Rightcard = (props) => {



  return (
    <div className=' shrink-0 relative overflow-hidden w-80 h-full bg-amber-700 rounded-4xl'>
        <img className='h-full w-full object-cover' src={props.img} alt="" />
        <Imagecontainer color={props.color} id={props.id} tag={props.tag}  />
        
    </div>
  )
}

export default Rightcard