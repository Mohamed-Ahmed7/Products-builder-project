import { forwardRef, memo, type InputHTMLAttributes, type Ref } from "react";
const Input = forwardRef(
  (
    { ...rest }: InputHTMLAttributes<HTMLInputElement>,
    ref: Ref<HTMLInputElement>,
  ) => {
    return (
      <input
        ref={ref}
        {...rest}
        className="border border-gray-300 p-2 text-lg shadow-md focus:border-indigo-500 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 rounded-lg"
      />
    );
  },
);

export default memo(Input);
