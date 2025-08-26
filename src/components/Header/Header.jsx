import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation } from 'swiper/modules'
import { GrLinkNext } from "react-icons/gr"

import BgImg from '../../assets/img/bgImg.png'
import BgImg2 from '../../assets/img/bgImg.png'
import BgImg3 from '../../assets/img/bgImg.png'

const Header = () => {
  return (
    <div className="my-10">
      <div className="container max-w-[90%] mx-auto">

        <Swiper
          modules={[Navigation]}
          navigation
          loop
          className="w-full"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="flex items-center justify-around">
              <div>
                <h1 className="text-gray-400 text-4xl">
                  PROJECT <br />
                  <span className="font-bold text-black">Lorum</span>
                </h1>
              </div>
              <div className="relative">
                <img src={BgImg} alt="Project 1" className="w-[600px] rounded-md" />
                <button className="bg-white py-3 px-6 absolute bottom-4 left-4 flex items-center gap-3 shadow-md hover:shadow-lg transition">
                  View Project <GrLinkNext />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="flex items-center justify-around">
              <div>
                <h1 className="text-gray-400 text-4xl">
                  PROJECT <br />
                  <span className="font-bold text-black">Dolor</span>
                </h1>
              </div>
              <div className="relative">
                <img src={BgImg2} alt="Project 2" className="w-[600px] rounded-md" />
                <button className="bg-white py-3 px-6 absolute bottom-4 left-4 flex items-center gap-3 shadow-md hover:shadow-lg transition">
                  View Project <GrLinkNext />
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="flex items-center justify-around">
              <div>
                <h1 className="text-gray-400 text-4xl">
                  PROJECT <br />
                  <span className="font-bold text-black">Ipsum</span>
                </h1>
              </div>
              <div className="relative">
                <img src={BgImg3} alt="Project 3" className="w-[600px] rounded-md" />
                <button className="bg-white py-3 px-6 absolute bottom-4 left-4 flex items-center gap-3 shadow-md hover:shadow-lg transition">
                  View Project <GrLinkNext />
                </button>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

      </div>
    </div>
  )
}

export default Header
