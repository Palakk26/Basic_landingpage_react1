import React from 'react'
import Rightcard from './Rightcard'
const RightText = (props) => {
  return (
    <div id='right' className='overflow-x-auto h-[90vh]  w-2/3 p-8 flex flex-nowrap gap-6'>
        {props.users.map((elem,idx)=>{
            return < Rightcard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag} />
        })
        }
        
        

           
    </div>
  )
}

export default RightText