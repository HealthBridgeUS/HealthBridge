import { Button } from "@/components/ui/button";
import { ButtonProps } from "@/components/ui/button";
import { forwardRef } from "react";

interface GlassButtonProps extends ButtonProps {
  children: React.ReactNode;
}

const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        className={`glass-button text-white liquid-focus rounded-2xl ${className}`}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

GlassButton.displayName = "GlassButton";

export default GlassButton;