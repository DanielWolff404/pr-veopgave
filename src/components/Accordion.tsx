import React, { useState } from 'react'
import { HTMLAttributes } from 'react';

type AccordionProps = {
    className?: string;
    title: string;
    children: React.ReactNode;
} & HTMLAttributes<HTMLDivElement>;

const Accordion = ({ className = "", title, children, ...props } : AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div {...props} className="mb-5 border-black border-2 rounded-md"> 
      <button 
        onClick={toggleAccordion}
        className={`accordion-content p-3 w-full text-left transition-all duration-300 outline-none text-black   bg-gray-300 hover:bg-green-200 ${isOpen ? 'active' : ''}`}
      >
        {title}
      </button>
      <div className={`p-2 border border-gray-300 rounded-b-md overflow-hidden transition-all duration-300 bg-gray-300 ${isOpen ? 'block' : 'hidden'} ${className}`}>
        {children}
      </div>
    </div>
  )
}

export default Accordion
