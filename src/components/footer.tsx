
"use client";
import React, { useState } from 'react'
import Link from 'next/link'

import TextArea from './TextArea';
import TextFields from './TextFields';

const Footer = () => {

    
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (type: string) => {
    setIsModalOpen(true);
    console.log("Opening modal for:", type);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-end px-6 py-4 bg-transparent">
     

  

      {/* Book a time button on the right */}
      <div>
        <li className='px-8 mr-5 py-2 transition-colors cursor-pointer list-none text-start' 
            style={{ backgroundColor: 'var(--activeBG)', color: 'var(--bottomText)' }}
            onClick={() => {handleOpenModal("post") }}>
            Contact
        </li>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50 shadow-2xl">
          <div className="bg-white pb-18 py-10 px-10 rounded-lg max-w-2xl w-full mx-10  shadow-black shadow-2xl">
            <h1 className="text-xl font-bold mb-6 px-12 text-gray-600">fill in and submit the form and we will contact you.</h1>
            
            {/* Form Fields */}
           
            <form className="px-18" >
            <div className="mb-10">
              <label className="block text-gray-400 text-sm font-bold mb-2 ">
                Name
              </label>
              <TextFields placeholder="" />
            </div>

            <div className="mb-10">
              <label className="block text-gray-400 text-sm font-bold mb-2">
                Email
              </label>
              <TextFields type="email" placeholder="" />
            </div>
             <div className="">
              <label className="block text-gray-400 text-sm font-bold mb-2">
                Comment
              </label>
              <TextArea text="" placeholder="" />
            </div>
            <div className="flex  justify-end">
              
              <Link
                href="/"
                className="bg-orange-400 text-white px-7 text-[13px] py-1 rounded hover:bg-black transition-colors"
                onClick={handleCloseModal}
              >
                Submit
              </Link>
            </div>


            </form>
           

           
          </div>
        </div>
      )}
    </nav>
  )
}

export default Footer