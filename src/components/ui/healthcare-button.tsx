import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const healthcareButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg border border-blue-600",
        secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200 border border-slate-300",
        urgent: "bg-red-600 text-white hover:bg-red-700 shadow-md hover:shadow-lg border border-red-600 relative after:absolute after:inset-0 after:rounded-lg after:animate-pulse after:bg-red-400 after:opacity-20",
        appointment: "bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg border border-green-600",
        outline: "border-2 border-blue-600 text-blue-600 bg-white hover:bg-blue-50",
        ghost: "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
        medical: "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg border border-blue-600",
        specialist: "bg-slate-900 text-white hover:bg-slate-800 shadow-md hover:shadow-lg border border-slate-900",
      },
      size: {
        sm: "h-9 px-4 py-2 text-sm",
        default: "h-11 px-6 py-3",
        lg: "h-14 px-8 py-4 text-base",
        xl: "h-16 px-12 py-5 text-lg",
        icon: "h-11 w-11",
      },
      priority: {
        low: "",
        medium: "ring-1 ring-blue-200",
        high: "ring-2 ring-blue-300 shadow-lg",
        critical: "ring-2 ring-red-300 shadow-xl animate-pulse",
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      priority: "medium",
    },
  }
)

export interface HealthcareButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof healthcareButtonVariants> {
  asChild?: boolean
  loading?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

const HealthcareButton = React.forwardRef<HTMLButtonElement, HealthcareButtonProps>(
  ({ 
    className, 
    variant, 
    size, 
    priority,
    asChild = false, 
    loading = false,
    icon,
    iconPosition = 'left',
    children,
    disabled,
    ...props 
  }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    return (
      <Comp
        className={cn(healthcareButtonVariants({ variant, size, priority, className }))}
        ref={ref}
        disabled={disabled || loading}
        aria-disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <svg 
              className="animate-spin -ml-1 mr-3 h-4 w-4 text-current" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading...
          </>
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <span className="mr-2" aria-hidden="true">{icon}</span>
            )}
            {children}
            {icon && iconPosition === 'right' && (
              <span className="ml-2" aria-hidden="true">{icon}</span>
            )}
          </>
        )}
      </Comp>
    )
  }
)
HealthcareButton.displayName = "HealthcareButton"

export { HealthcareButton, healthcareButtonVariants }