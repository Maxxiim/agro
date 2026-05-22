import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "./button.module.scss";

type ButtonProps = {
  children: ReactNode;
  to?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  onClick?: () => void;
};

function Button({
  children,
  to,
  variant = "primary",
  size = "md",
  fullWidth = false,
  onClick,
}: ButtonProps) {
  const btnClass = fullWidth
    ? `${styles.btn} ${styles[variant]} ${styles[size]} ${styles.full}`
    : `${styles.btn} ${styles[variant]} ${styles[size]}`;

  if (to) {
    return (
      <Link to={to} className={btnClass} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={btnClass} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
