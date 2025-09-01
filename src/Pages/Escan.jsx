import React, { useState } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Menu, X } from "lucide-react";

import { FaFacebookF, FaTwitter, FaRss, FaGooglePlusG, FaStumbleupon, FaDribbble, FaSkype, FaLinkedinIn } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import layer from "../assets/layer 46.png";
import layer2 from "../assets/layer 45.png";
import layer24 from "../assets/layer 24 copy 3.png";
import layer1 from "../assets/layer 1 copy.png";
import layer50 from "../assets/layer 50.png";
import layer51 from "../assets/layer 51.png";
import layer48 from "../assets/layer 48.png";
const Escan = () => {

  const [isOpen, setIsOpen] = useState(false);





const testimonials = [
  {
    text: "Dear Sir, Thanks for your support. My problem has been solved by one of your engineers by taking remote connection of my PC. Thank you again for such a quick support.",
    name: "PUSHKAR RANADIVE",
    location: "MUMBAI INDIA",
  },
  {
    text: "Good service with remote support and phone.",
    name: "BHARAT WAGHELA",
    location: "MUMBAI INDIA",
  },
  {
    text: "I have to particularly appreciate the quality of response from your technical support team. The representative who resolved my issue, his understanding of the issue was quick and comprehensive. He went out of his way to try and solve the issue...",
    name: "M FRANK",
    location: "MUMBAI INDIA",
  },
  {
    text: "eScanAV Anti-Virus Toolkit (MWAV) is the best I have ever seen and used among all the antivirus available in the market.",
    name: "MONTY, RESTAURANT MANAGER, KEBABS N MORE",
    location: "HYDERABAD, INDIA",
  },
];


const socialLinks = [
  { name: "Facebook", icon: <FaFacebookF />, href: "#" },
  { name: "Twitter", icon: <FaTwitter />, href: "#" },
  { name: "Rss Feed", icon: <FaRss />, href: "#" },
  { name: "Google+", icon: <FaGooglePlusG />, href: "#" },
  { name: "Stumble", icon: <FaStumbleupon />, href: "#" },
  { name: "Dribble", icon: <FaDribbble />, href: "#" },
  { name: "Skype", icon: <FaSkype />, href: "#" },
  { name: "LinkedIn", icon: <FaLinkedinIn />, href: "#" },
];


  return (
    <>
    {/* navbar  */}

  <nav className="bg-gray-600 text-white">
  <div className="w-full mx-auto  sm:px-6 lg:px-0">
   <div className="flex items-center justify-between h-16 ">

  {/* Logo always left */}
  <div className="flex-shrink-0 relative flex items-center  ">
    {/* Background Logo pinned to left */}
    <img
      src={layer24}
      alt="Background"
      className="h-30 sm:h-8 md:h-14 lg:h-16 w-50"
    />
    {/* Overlay Logo centered inside background visually */}
    <img
      src={layer50}
      alt="Logo"
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                 h-8 sm:h-14 md:h-8 lg:h-10 w-auto"
    />
  </div>

  {/* Desktop Menu */}
  <div className="hidden md:flex space-x-4 pr-[15%]">
    <a href="#" className="hover:text-gray-300">Store |</a>
    <a href="#" className="hover:text-gray-300">eScan |</a>
    <a href="#" className="hover:text-gray-300">MailScan |</a>
    <a href="#" className="hover:text-gray-300">Support |</a>
    <a href="#" className="hover:text-gray-300">Partner |</a>
    <a href="#" className="hover:text-gray-300">Download</a>
  </div>

  {/* Mobile Menu Button */}
  <div className="flex md:hidden items-center">
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="focus:outline-none z-50"
    >
      {isOpen ? <X size={28} /> : <Menu size={28} />}
    </button>
  </div>

</div>

  </div>

  {/* Mobile Menu */}
  {isOpen && (
    <div className="md:hidden bg-gray-800">
      <div className="px-2 pt-2 pb-3 space-y-2">
        <a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-700">Store</a>
        <a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-700">eScan</a>
        <a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-700">MailScan</a>
        <a href="#" className="block px-3 py-2 rounded-md hover:bg-gray-700">Support</a>
      </div>
    </div>
  )}
</nav>




    {/* slider  */}

     <div className="w-auto h-[450px] md:h-[550px]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        className="w-full h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src={layer}
              alt="slide1"
              className="w-full h-full object-cover"
            />
           <div className="absolute left-12 inset-0 flex items-center">
  <div className="text-left max-w-lg px-6">
    <h2 className="text-red-700 text-2xl sm:text-2xl md:text-4xl font-semibold mb-4">
      eScan Cyber Protection That <br />Moves With Your Family
    </h2>
    <p className="text-gray-900 font-semibold text-base sm:text-sm md:text-xl">
      Advanced Cybersecurity for Small Offices and Homes
    </p>
  </div>
</div>

          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src={layer}
              alt="slide1"
              className="w-full h-full object-cover"
            />
           <div className="absolute left-12 inset-0 flex items-center">
  <div className="text-left max-w-lg px-6">
    <h2 className="text-red-700 text-2xl sm:text-2xl md:text-4xl font-semibold mb-4">
      eScan Cyber Protection That <br />Moves With Your Family
    </h2>
    <p className="text-gray-900 font-semibold text-base sm:text-sm md:text-xl">
      Advanced Cybersecurity for Small Offices and Homes
    </p>
  </div>
</div>

          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src={layer}
              alt="slide1"
              className="w-full h-full object-cover"
            />
           <div className="absolute left-12 inset-0 flex items-center">
  <div className="text-left max-w-lg px-6">
    <h2 className="text-red-700 text-2xl sm:text-2xl md:text-4xl font-semibold mb-4">
      eScan Cyber Protection That <br />Moves With Your Family
    </h2>
    <p className="text-gray-900 font-semibold text-base sm:text-sm md:text-xl">
      Advanced Cybersecurity for Small Offices and Homes
    </p>
  </div>
</div>

          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  





  <section className="product-section px-0 bg-white-600">
      <div className="container-fluid mx-auto">
        {/* Product Heads */}
        <div className="grid grid-cols-1 md:grid-cols-3 text-center mb-10">
          <div className="p-2 bg-amber-300 text-black font-semibold head1 ">
            HOME AND SOCIAL OFFICE
          </div>
          <div className="p-2 bg-amber-100 text-black font-semibold head2">
            SMALL AND MEDIUM BUSINESS
          </div>
          <div className="p-2 bg-amber-100 text-black font-semibold head3">
            ENTERPRISE
          </div>
        </div>

        {/* Products */}
        <div className="grid gap-6 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          
          {/* Product 1 */}
          <div className="product-card flex justify-center items-center p-5 
                bg-white hover:bg-gray-200 transform hover:translate-y-1 
                transition-all duration-300 rounded shadow">
  <img src={layer51} alt="Product 1" className="h-auto w-full max-w-xs" />
</div>


          {/* Product 2 */}
          <div className="product-card flex flex-col p-5 shadow-sm bg-white hover:bg-gray-200 transform hover:translate-y-1 
                transition-all duration-300 rounded  text-black h-full">
            <h6 className="text-center bg-gray-500 text-sm font-semibold py-2">
              eScan Total Security Suite With Cloud Security
            </h6>

            <ul className="list-none text-left space-y-2 mt-4">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✔</span> Comprehensive Protection against Network-based Attacks
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✔</span> Low Memory Intensive Process for PC
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✔</span> Block Notifications & Alerts while Playing Favorite Games
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✔</span> Round-the-Clock Expert Support
              </li>
            </ul>

            <div className=" text-right mt-8">
              <button className="bg-gray-500 text-white px-4 py-2 rounded font-semibold ">
                Know More
              </button>
            </div>
          </div>

          {/* Product 3 */}
          <div className="product-card flex flex-col items-center p-5 shadow-sm bg-white text-black text-center h-full hover:bg-gray-200 transform hover:translate-y-1 
                transition-all duration-300 rounded ">
            
            {/* Users & Years Selection */}
            <div className="flex justify-center gap-4 mb-4 w-full">
              {/* Users */}
              <div className="flex flex-col items-center">
                <div className="users bg-gray-500  text-white px-8 py-1 font-bold rounded">User</div>
                <div className="flex items-center  p-2 mt-1">
                  <button className="px-2 py-1  rounded">-</button>
                  <input type="text" value="1" className="mx-2 w-12 text-center text-white bg-gray-700 border-none" readOnly />
                  <button className="px-2 py-1  rounded">+</button>
                </div>
              </div>

              {/* Years */}
              <div className="flex flex-col items-center">
                <div className="years bg-gray-500  text-white px-8 py-1 font-bold rounded">Years</div>
                <div className="flex items-center p-2 mt-1">
                  <button className="px-2 py-1  rounded">-</button>
                  <input type="text" value="1" className="mx-2 w-12 text-center text-white bg-gray-700 border-none" readOnly />
                  <button className="px-2 py-1 rounded">+</button>
                </div>
              </div>
            </div>

            {/* Price */}
            <h3 className="font-bold text-4xl my-6">RS. 1,925.00</h3>

            {/* Buttons */}
            <div className="flex justify-center pt-8 gap-4">
              <button className="bg-lime-300  px-4 py-2 font-bold rounded shadow hover:bg-green-600 transition">
                Free Trial
              </button>
              <button className="bg-lime-300 px-4 py-2 font-bold rounded shadow hover:bg-green-600 transition">
                Buy Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>






<section className="mx-auto my-10 px-4 max-w-6xl  ">
      <h3 className="text-2xl font-bold mb-8 text-gray-500 pl-[8%]">Customers Speak</h3>
      <div className="flex h-1 w-full mb-8">
  <div className="bg-lime-500 flex-[30%]"></div>
  <div className="bg-gray-400 flex-[70%]"></div>
</div>

      {testimonials.map((testimonial, index) => (
        <div key={index}>
          <div className="flex flex-col md:flex-row mb-6 items-start">
            {/* Quote Icon */}
            <div className="flex flex-col items-center md:w-1/12 mb-2 md:mb-0">
              <img src={layer48} alt="quote" className="w-8 h-8 mb-2" />
              <hr className="border-gray-300 w-full" />
            </div>

            {/* Text */}
            <div className="md:w-11/12 text-left">
              <p className="mb-2 text-gray-800">{testimonial.text}</p>
              <p className="font-semibold text-gray-900">
                {testimonial.name} - <span className="font-normal">{testimonial.location}</span>
              </p>
            </div>
          </div>

          {/* Divider */}
          {index !== testimonials.length - 1 && <hr className="border-gray-300 mb-6" />}
        </div>
      ))}
    </section>








 <section className="py-10 bg-gray-100 text-center">
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Title */}
        <h5 className="text-2xl text-gray-700 font-semibold text-left mb-6">Stay in touch</h5>

        {/* Colored line */}
        <div className="flex h-1 w-full mb-8">
          <div className="bg-lime-500 flex-[30%]"></div>
          <div className="bg-gray-400 flex-[70%]"></div>
        </div>

        {/* Social Icons */}
        <div className="flex flex-wrap justify-center  gap-6">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="flex flex-col items-center text-gray-800 hover:text-lime-500 transition-colors"
            >
              <div className="text-2xl bg-white p-5 rounded-full shadow hover:shadow-lg">
                {social.icon}
              </div>
              <p className="mt-2 text-sm font-medium">{social.name}</p>
            </a>
          ))}
        </div>
      </div>
    </section>




   <div className="flex flex-col md:flex-row items-center md:items-stretch bg-gray-800 h-20 md:h-18">
  {/* Left text */}
  <div className="flex-1 flex justify-center items-center px-4">
    <p className="text-white text-center md:text-left text-sm md:text-base">
      © 2014 MicroWorld Technologies Inc. - Anti-virus & Content Security
    </p>
  </div>

  {/* Right image */}
  <div className="flex-1 overflow-hidden h-full">
    <img
      src={layer1}
      alt="Newsletter"
      className="w-full h-full object-cover"
    />
  </div>
</div>


   


   <footer className="bg-white text-gray-500 py-8">
  <div className="max-w-6xl mx-auto px-4">

    {/* Header Row */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left border-b border-gray-700 pb-4 mb-4">
      <h6 className="font-bold">Product</h6>
      <h6 className="font-bold">Partner</h6>
      <h6 className="font-bold">Follow</h6>
      <h6 className="font-bold">Support</h6>
    </div>

    {/* Links Row */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">

      {/* Product */}
      <ul className="space-y-2">
        <li><a href="#" className="hover:text-lime-400 transition-colors">Home and Small Office</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Small and Medium Business</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Enterprise</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">MailScan</a></li>
      </ul>

      {/* Partner */}
      <ul className="space-y-2 p-4  rounded shadow-sm">
        <li><a href="#" className="hover:text-lime-400 transition-colors">Login</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Register</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Partner Benefits</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Weekly Offline Updates</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Activation</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Customization Kit</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">OEM Products</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan RSS Feeds</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan @ Glance</a></li>
      </ul>

      {/* Follow */}
      <ul className="space-y-2 p-4  rounded shadow-sm">
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Blog</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Wiki</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Feeds</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan on Facebook</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan on Twitter</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan on Linkedin</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan on YouTube</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan on Google+</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan on Plurk</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan on Flickr</a></li>
      </ul>

      {/* Support */}
      <ul className="space-y-2 p-4  rounded shadow-sm">
        <li><a href="#" className="hover:text-lime-400 transition-colors">Product registration</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Renewal / Upgrade</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Web activation</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Anti-Theft Login</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Subscription</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Online chat</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Forum</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">FAQs</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Software updates</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Hotfix</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">Customer downloads</a></li>
        <li><a href="#" className="hover:text-lime-400 transition-colors">eScan Malware Report</a></li>
      </ul>

    </div>
  </div>
</footer>

    </>
  )
}

export default Escan
