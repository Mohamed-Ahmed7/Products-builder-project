import type { InputHTMLAttributes } from "react";
const Input = ({ ...rest }: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input {...rest} className="border border-gray-300 p-2 text-lg shadow-md focus:border-indigo-500 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 rounded-lg" />
  );
};

export default Input;
