import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 lg:p-8 ${className}`}
    >
      {children}
    </div>
  );
}
