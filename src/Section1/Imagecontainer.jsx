import React from 'react'
import { ArrowRight } from 'lucide-react'

const Imagecontainer = (props) => {
  return (
    <div>
        <div className='flex flex-col justify-between absolute left-0 top-0 p-8 h-full w-full'>
            <h1 className='bg-white font-bold w-10 h-10 text-2xl flex justify-center items-center rounded-full'>{props.id+1}</h1>
            <div className='flex flex-col gap-8'>
                <p className='leading-normal text-lg text-white'>Lorem, ipsum dolor sit Lorem ipsum dolor sit amet consectetur. amet consectetur adipisicing elit. Assumenda delectus et labore sunt vel. Culpa!</p>   
                <div className='flex justify-between'>
                        <button className='text-white bg-blue-500 font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                        <button className='text-white bg-blue-500 font-medium px-3 py-2 rounded-full'> <ArrowRight /> </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Imagecontainer