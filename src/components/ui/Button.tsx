import { memo, type ButtonHTMLAttributes, type ReactNode } from "react";

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: ReactNode;
  width?: "w-fit" | "w-full";
}

const Button = ({
  className,
  children,
  width = "w-full",
  ...rest
}: IProps) => {
  return (
    <button
      {...rest}
      className={`text-white ${className} ${width} py-2 px-3 rounded-lg cursor-pointer`}
    >
      {children}
    </button>
  );
};

export default memo(Button);
