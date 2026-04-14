import React, { useState } from "react";
import { HTMLAttributes } from "react";

type AccordionProps = {
  className?: string;
  title: string;
  children: React.ReactNode;
} & HTMLAttributes<HTMLDivElement>;

const Accordion = ({
  className = "",
  title,
  children,
  ...props
}: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div {...props} className="mb-4 border border-gray-700 rounded-lg bg-gray-800/50 backdrop-blur-sm">
      <button
        onClick={toggleAccordion}
        className={`flex justify-between items-center p-4 w-full text-left transition-colors duration-300 outline-none text-white hover:bg-gray-700/50 ${
          isOpen ? "bg-gray-700" : ""
        }`}
      >
        <span className="font-semibold text-lg">{title}</span>
        <svg
          className={`w-6 h-6 transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className={`p-4 border-t border-gray-700 text-gray-300 ${className}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
