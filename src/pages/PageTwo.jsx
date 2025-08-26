import React from 'react';
import Navbar from '../components/Header/Navbar';
import Footer from '../components/Footer/Footer';
import Img from '../assets/PageTwoImg/Img.png';
import Img1 from '../assets/PageTwoImg/Img2.png';
import Img2 from '../assets/PageTwoImg/Img3.png';
import Img3 from '../assets/PageTwoImg/Img4.png';
import Img4 from '../assets/PageTwoImg/Img5.png';
import Img5 from '../assets/PageTwoImg/Img6.png';
import Img6 from '../assets/PageTwoImg/Img7.png';
import Img7 from '../assets/PageTwoImg/Img8.png';
import Img8 from '../assets/PageTwoImg/Img9.png';

const PageTwo = () => {
  return (
    <div>
      <Navbar />
      <div className="container max-w-[90%] mx-auto">
        <h1 className="text-gray-400 text-4xl mb-8">
          Photo <br />
          <span className="font-bold text-black">Gallery</span>
        </h1>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-20">
          <div>
            <img src={Img} alt="Gallery Image 1" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={Img1} alt="Gallery Image 2" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={Img2} alt="Gallery Image 3" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={Img3} alt="Gallery Image 4" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={Img4} alt="Gallery Image 5" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={Img5} alt="Gallery Image 6" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={Img6} alt="Gallery Image 7" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={Img7} alt="Gallery Image 8" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={Img8} alt="Gallery Image 9" className="w-100 h-auto rounded-lg shadow-lg" />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PageTwo;
