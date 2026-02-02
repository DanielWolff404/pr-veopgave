import React from 'react'
import { TextareaHTMLAttributes } from 'react';

type TextAreaProps = {
    text: string;
    className?: string;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;



const TextArea = ({text, className = "", ...props  } : TextAreaProps) => {


  return (



    <div>
        <textarea {...props}
        className={`shadow border-gray-300 border rounded w-full py-2 px-3 text-gray-700 bg-white leading-tight focus:outline-none focus:shadow-outline ${className} ` } />
      



    </div>


  )
}

export default TextArea
