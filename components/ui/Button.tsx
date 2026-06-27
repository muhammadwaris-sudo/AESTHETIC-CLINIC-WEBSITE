"use client";

import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonStyles = cva(
  "group inline-flex items-center justify-center gap-2 rounded-button font-body font-medium transition-all duration-300 ease-out focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-gold text-white shadow-soft hover:bg-gold-hover hover:shadow-hover hover:scale-[1.03] active:scale-[0.99]",
        secondary:
          "bg-transparent text-text border border-gold hover:bg-gold hover:text-white",
        ghost: "bg-transparent text-text hover:text-gold",
      },
      size: {
        md: "h-[52px] px-7 text-[15px]",
        lg: "h-[60px] px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  href?: string;
  withArrow?: boolean;
}

export default function Button({
  className,
  variant,
  size,
  href,
  withArrow,
  children,
  ...props
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  const classes = cn(buttonStyles({ variant, size }), className);

  if (href) {
    return (
      <Link href={href} className={classes} data-cursor="magnetic">
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} data-cursor="magnetic" {...props}>
      {content}
    </button>
  );
}
