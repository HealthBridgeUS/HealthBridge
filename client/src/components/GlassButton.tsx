import { Button } from "@/components/ui/button";
import { ButtonProps } from "@/components/ui/button";
import { forwardRef } from "react";

interface GlassButtonProps extends ButtonProps {
  children: React.ReactNode;
}

const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ children, className = "", variant, ...props }, ref) => {
    const glassClass = variant === 'secondary' ? 'glass-button-secondary' : 'glass-button';
    
    return (
      <Button
        ref={ref}
        className={`${glassClass} text-white liquid-focus liquid-scale rounded-2xl ${className}`}
        variant={variant}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

GlassButton.displayName = "GlassButton";

export default GlassButton;