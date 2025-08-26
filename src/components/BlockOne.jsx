import React from 'react'
import Img1 from '../assets/img/block1.1.png'
import Img2 from '../assets/img/block1.2.png'
import Img3 from '../assets/img/block1.3.png'
import { GrLinkNext } from "react-icons/gr";

const BlockOne = () => {
  return (
    <div className="bg-[#FBFBFB] py-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        
        {/* Images */}
        <div className="flex flex-wrap gap-5 max-w-md">
          <img src={Img1} alt="building 1" className="w-40 md:w-48 rounded-lg shadow-sm" />
          <img src={Img2} alt="building 2" className="w-40 md:w-48 rounded-lg shadow-sm" />
          <img src={Img3} alt="building 3" className="w-40 md:w-48 rounded-lg shadow-sm" />
        </div>

        {/* Text */}
        <div className="max-w-lg text-gray-700">
          <h2 className="text-3xl font-light text-gray-500 mb-4">About</h2>
          <p className="text-base leading-relaxed mb-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
            when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
            It has survived not only five centuries, but also the leap into electronic typesetting, 
            remaining essentially unchanged.
          </p>
          <button className="bg-white py-3 px-6 flex items-center gap-3 rounded-lg shadow hover:shadow-md transition">
            Read More <GrLinkNext className="text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default BlockOne
