import React from 'react'
import Logo from '../../assets/img/logoTwo.png'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='bg-[#2C2C2C] text-white py-10'>
            <div className="container max-w-[90%] mx-auto">

      <div className="flex justify-between">
        <div className=""><img src={Logo} alt="" className="" /></div>
        <div className="">
          <p className="font-bold my-3">Information</p>
          <p className="">Main</p>
          <p className="my-2">Gallery</p>
          <p className="">Projects</p>
          <p className="my-2">Certifications</p>
          <p className="">Contacts</p>
        </div>
        <div className="">
          <p className="font-bold my-3">Contacts</p>
          <p className="">1234 Sample Street
            Austin Texas 78704</p>
          <p className="my-2">512.333.2222</p>
          <p className="">sampleemail@gmail.com</p>
        </div>
        <div className="">
          <p className="font-bold my-3">Social Media</p>
          <div className="flex items-center gap-5">
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedin />
            <FaPinterestP />
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Footer
