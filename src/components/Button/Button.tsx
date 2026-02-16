import type { ComponentPropsWithoutRef, ReactNode } from "react";
import "./Button.css";

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  children: ReactNode;
}

function Button({
  children,
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  const resolvedClassName = className ? `button ${className}` : "button";

  return (
    <button type={type} className={resolvedClassName} {...rest}>
      {children}
    </button>
  );
}

export default Button;
