import React from 'react'

const Button = (props) => {
  return (
    <button
      style={{backgroundColor: props.color}}
      className='text-white px-4 py-2 rounded-full'>
      {props.label}
    </button>
  )
}

export default Button
