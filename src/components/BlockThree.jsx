import React from 'react'
import Img1 from '../assets/img/block3.1.png'
import Img2 from '../assets/img/block3.2.png'
import Img3 from '../assets/img/block3.3.png'
import Img4 from '../assets/img/block3.4.png'
import Img5 from '../assets/img/block3.5.png'
import { GrLinkNext } from "react-icons/gr";

const BlockTree = () => {
  return (
    <div className="bg-[#FBFBFB] py-16">
      <div className="container max-w-[90%] mx-auto">

        {/* Title */}
        <h1 className="text-5xl text-gray-400 font-light mb-10">
          Our Projects
        </h1>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {/* Featured Project with overlay */}
          <div className="relative group">
            <img src={Img1} alt="Sample Project" className="w-full h-60 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black/70 flex flex-col justify-center items-start px-6 rounded-lg opacity-100 group-hover:opacity-90 transition">
              <h2 className="text-2xl font-bold text-white mb-2">Sample Project</h2>
              <button className="text-sm flex items-center gap-2 text-gray-200 hover:text-white transition">
                View More <GrLinkNext />
              </button>
            </div>
          </div>

          {/* Other projects */}
          <img src={Img2} alt="Project 2" className="w-full h-60 object-cover rounded-lg" />
          <img src={Img3} alt="Project 3" className="w-full h-60 object-cover rounded-lg" />
          <img src={Img4} alt="Project 4" className="w-full h-60 object-cover rounded-lg" />
          <img src={Img5} alt="Project 5" className="w-full h-60 object-cover rounded-lg" />
        </div>

        {/* Button at bottom right */}
        <div className="flex justify-end mt-10">
          <button className="bg-black text-white px-8 py-3 flex items-center gap-2 rounded-sm hover:bg-gray-800 transition">
            All Projects <GrLinkNext />
          </button>
        </div>
      </div>
    </div>
  )
}

export default BlockTree
