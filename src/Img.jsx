import React from 'react'

const Img = (props) => {
  return (
    <div>
    <img 
      src={props.imgsrc} 
      alt={props.alt}
      style={{...props.style,
      left: "50%",
      transform: "translateX(-50%)"}}
      />
      </div>
  )
}

export default Img
