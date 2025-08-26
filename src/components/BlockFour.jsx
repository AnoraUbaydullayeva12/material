import React from 'react'
import Img from '../assets/img/block4.1.png'
import { GrLinkNext } from "react-icons/gr";

const BlockFour = () => {
  return (
    <div className="bg-white py-16">
      <div className="container max-w-[90%] mx-auto">

        {/* Title */}
        <h1 className="text-5xl text-gray-400 font-light mb-10">Contact Us</h1>

        <div className="flex flex-col md:flex-row items-start justify-between gap-10">

          {/* Contact Form */}
          <form action="" className="flex-1 space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 bg-gray-100 border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <input
              type="tel"
              placeholder="Phone Number*"
              required
              className="w-full p-3 bg-gray-100 border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <input
              type="email"
              placeholder="E-mail*"
              required
              className="w-full p-3 bg-gray-100 border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <input
              type="text"
              placeholder="Interested In"
              className="w-full p-3 bg-gray-100 border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <textarea
              placeholder="Message*"
              required
              rows="4"
              className="w-full p-3 bg-gray-100 border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            ></textarea>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-6 bg-black text-white px-8 py-3 flex items-center gap-3 rounded-sm hover:bg-gray-800 transition"
            >
              Send Email <GrLinkNext />
            </button>
          </form>

          {/* Image */}
          <div className="flex-1">
            <img src={Img} alt="Contact" className="w-full rounded-md object-cover" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlockFour
