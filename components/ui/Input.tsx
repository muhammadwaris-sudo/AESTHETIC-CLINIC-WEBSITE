"use client";

import { forwardRef, useId, useState } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, onFocus, onBlur, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const [focused, setFocused] = useState(false);

    return (
      <div className="relative">
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-5 origin-left transition-all duration-200 pointer-events-none text-text-muted",
            focused || props.value || props.defaultValue
              ? "top-2 text-xs"
              : "top-1/2 -translate-y-1/2 text-base"
          )}
        >
          {label}
        </label>
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "h-[60px] w-full rounded-input border bg-card px-5 pt-4 text-base text-text outline-none transition-colors duration-200",
            error ? "border-danger" : "border-border focus:border-gold",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...props}
        />
        {error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="mt-1.5 text-sm text-danger"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, onFocus, onBlur, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const [focused, setFocused] = useState(false);

    return (
      <div className="relative">
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-5 origin-left transition-all duration-200 pointer-events-none text-text-muted",
            focused || props.value || props.defaultValue
              ? "top-3 text-xs"
              : "top-6 text-base"
          )}
        >
          {label}
        </label>
        <textarea
          id={inputId}
          ref={ref}
          rows={4}
          className={cn(
            "w-full rounded-input border bg-card px-5 pt-7 pb-3 text-base text-text outline-none transition-colors duration-200",
            error ? "border-danger" : "border-border focus:border-gold",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...props}
        />
        {error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="mt-1.5 text-sm text-danger"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
