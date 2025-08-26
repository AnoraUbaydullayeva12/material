import React from 'react'

import { RiNumber1 } from "react-icons/ri";
import { RiNumber2 } from "react-icons/ri";

const BlockTwo = () => {
  return (
    <div className='my-10'>
      <div className="container max-w-[90%] mx-auto">
        <div className="">

          <h1 className="text-5xl text-gray-400 font-light">Main Focus/Mission Statement</h1>
          <div className="flex justify-between items-center my-10">
            <div className="flex items-center">
              <RiNumber1 size={100} color='gray' />

              <p className="w-50">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed efficitur, lectus et facilisis placerat.</p>
            </div>
            <div className="flex items-center">
              <RiNumber2 size={100} color='gray' />

              <p className="w-80">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed efficitur, lectus et facilisis placerat, magna mauris porttitor tortor, a auctor est felis ut nisl.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlockTwo
