import React, { TextareaHTMLAttributes } from "react";

type TextAreaProps = {
  className?: string;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

const TextArea = ({ className = "", ...props }: TextAreaProps) => {
  return (
    <textarea
      {...props}
      className={`shadow border-gray-300 border rounded w-full py-2 px-3 text-gray-700 bg-white leading-tight focus:outline-none focus:shadow-outline ${className}`}
    />
  );
};

export default TextArea;
