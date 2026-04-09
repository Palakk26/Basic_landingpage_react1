import React from 'react'
import LeftText from './LeftText'
import RightText from './RightText'

const Center = (props) => {
  return (
    <div className='flex gap-2'>
        <LeftText />
        <RightText users = {props.users}/>
    </div>
  )
}

export default Center