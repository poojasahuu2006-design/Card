import React from 'react'
import Img from './Img'
import Button from './Button';
import Genius from './Genius'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { AiOutlineInstagram } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";

const Usercard = (props) => {
  return (
    <div>

      <div className='bg-white h-[380px] w-[260px] m-auto rounded-2xl overflow-hidden mt-10' style={{border:"2px black solid " }}>
     <div className='bg-blue-500 h-[120px] relative'>
     <div className='flex justify-center'>
        
          <Img
            imgsrc={props.imgsrc}
            alt="model"
            style={{
              width: "90px",
              height: "90px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid white",
              position: "absolute",
              top: "70px"
            }}
          />

     </div>
    </div>
    
   
    <div className='flex flex-col items-center mt-14'>
    <Genius name={props.name}/>
        <p className='text-gray-600'>
          {props.role}</p>
        

         <div className='flex justify-center gap-3 mt-5'>
               <FaFacebook className="bg-blue-900 text-white text-3xl rounded-full p-2" />
               <FaTwitter className="bg-sky-400 text-white text-3xl rounded-full p-2" />
               <AiOutlineInstagram className="bg-pink-500 text-white text-3xl rounded-full p-2" />
               <FaYoutube className="bg-red-600 text-white text-3xl rounded-full p-2" />
               </div>

               <div className='flex justify-center gap-4 mt-6'>
    <Button color="blue" label="Subscribe" />
    <Button color="green" label="Message" />
  </div>
  </div>
    </div>
    </div>
    
  )
}

export default Usercard
