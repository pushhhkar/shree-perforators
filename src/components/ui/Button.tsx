"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
}

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const base =
  "relative inline-flex items-center justify-center gap-2 font-semibold rounded-sm overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-500 disabled:opacity-50 disabled:pointer-events-none select-none";

/* ── Swipe-fill primary ── */
function PrimaryButton({
  children,
  className,
  size = "md",
  ...props
}: Omit<ButtonProps, "variant" | "href">) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={cn(
        base,
        sizes[size],
        "bg-orange-500 text-white shadow-lg group",
        className
      )}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {/* swipe-fill overlay */}
      <span
        aria-hidden
        className="absolute inset-0 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out bg-orange-600"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

/* ── Swipe-fill outline ── */
function OutlineButton({
  children,
  className,
  size = "md",
  ...props
}: Omit<ButtonProps, "variant" | "href">) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={cn(
        base,
        sizes[size],
        "border-2 border-orange-500 text-orange-400 group",
        className
      )}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      <span
        aria-hidden
        className="absolute inset-0 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out bg-orange-500"
      />
      <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-white transition-colors duration-150">
        {children}
      </span>
    </motion.button>
  );
}

/* ── Ghost ── */
function GhostButton({
  children,
  className,
  size = "md",
  ...props
}: Omit<ButtonProps, "variant" | "href">) {
  return (
    <motion.button
      whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, sizes[size], "text-white", className)}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}

/* ── Main export ── */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, children, ...props }, _ref) => {
    const sharedLinkClass = cn(base, sizes[size], className);

    if (href) {
      const isInternal = href.startsWith("/");
      const Tag = isInternal ? Link : "a";
      const linkProps = isInternal ? { href } : { href, target: undefined as string | undefined, rel: undefined as string | undefined };

      if (variant === "primary") {
        return (
          <Tag
            {...linkProps}
            className={cn(
              sharedLinkClass,
              "bg-orange-500 text-white shadow-lg group"
            )}
          >
            <span
              aria-hidden
              className="absolute inset-0 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out bg-orange-600"
            />
            <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
          </Tag>
        );
      }
      if (variant === "outline") {
        return (
          <Tag
            {...linkProps}
            className={cn(
              sharedLinkClass,
              "border-2 border-orange-500 text-orange-400 group"
            )}
          >
            <span
              aria-hidden
              className="absolute inset-0 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out bg-orange-500"
            />
            <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-white transition-colors duration-150">
              {children}
            </span>
          </Tag>
        );
      }
      return (
        <Tag {...linkProps} className={cn(sharedLinkClass, "text-white hover:bg-white/10")}>
          {children}
        </Tag>
      );
    }

    if (variant === "primary")
      return <PrimaryButton size={size} className={className} {...props}>{children}</PrimaryButton>;
    if (variant === "outline")
      return <OutlineButton size={size} className={className} {...props}>{children}</OutlineButton>;
    return <GhostButton size={size} className={className} {...props}>{children}</GhostButton>;
  }
);

Button.displayName = "Button";
export default Button;
