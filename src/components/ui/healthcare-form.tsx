import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const formVariants = cva(
  "space-y-6 max-w-lg mx-auto",
  {
    variants: {
      variant: {
        default: "",
        medical: "bg-blue-50/50 p-6 rounded-lg border border-blue-200",
        urgent: "bg-red-50/50 p-6 rounded-lg border border-red-200",
        appointment: "bg-green-50/50 p-6 rounded-lg border border-green-200",
      }
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Form = React.forwardRef<
  HTMLFormElement,
  React.FormHTMLAttributes<HTMLFormElement> & VariantProps<typeof formVariants>
>(({ className, variant, ...props }, ref) => (
  <form
    ref={ref}
    className={cn(formVariants({ variant }), className)}
    {...props}
  />
))
Form.displayName = "Form"

const FormField = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    error?: string
    required?: boolean
  }
>(({ className, error, required, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("space-y-2", className)}
    {...props}
  >
    {children}
    {error && (
      <p className="text-sm text-red-600 flex items-center" role="alert">
        <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
        {error}
      </p>
    )}
  </div>
))
FormField.displayName = "FormField"

const FormLabel = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement> & {
    required?: boolean
    helpText?: string
  }
>(({ className, required, helpText, children, ...props }, ref) => (
  <div className="space-y-1">
    <label
      ref={ref}
      className={cn(
        "block text-sm font-medium text-slate-900 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    >
      {children}
      {required && (
        <span className="text-red-500 ml-1" aria-label="required">
          *
        </span>
      )}
    </label>
    {helpText && (
      <p className="text-xs text-slate-600">{helpText}</p>
    )}
  </div>
))
FormLabel.displayName = "FormLabel"

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    error?: boolean
  }
>(({ className, type, error, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
        error && "border-red-300 focus-visible:ring-red-500",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    error?: boolean
  }
>(({ className, error, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm ring-offset-background placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors resize-vertical",
        error && "border-red-300 focus-visible:ring-red-500",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    error?: boolean
  }
>(({ className, error, children, ...props }, ref) => {
  return (
    <select
      className={cn(
        "flex h-11 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
        error && "border-red-300 focus-visible:ring-red-500",
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </select>
  )
})
Select.displayName = "Select"

const Checkbox = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string
    description?: string
  }
>(({ className, label, description, id, ...props }, ref) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`
  
  return (
    <div className="flex items-start space-x-3">
      <input
        type="checkbox"
        id={checkboxId}
        className={cn(
          "flex-shrink-0 h-5 w-5 text-blue-600 bg-white border-slate-300 rounded focus:ring-blue-500 focus:ring-2 transition-colors cursor-pointer",
          className
        )}
        ref={ref}
        {...props}
      />
      {(label || description) && (
        <div className="flex-1">
          {label && (
            <label
              htmlFor={checkboxId}
              className="text-sm font-medium text-slate-900 cursor-pointer"
            >
              {label}
            </label>
          )}
          {description && (
            <p className="text-xs text-slate-600 mt-1">{description}</p>
          )}
        </div>
      )}
    </div>
  )
})
Checkbox.displayName = "Checkbox"

// Healthcare-specific form components
const HIPAAConsent = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    locale?: string
  }
>(({ locale = 'en', className, ...props }, ref) => {
  const consentText = locale === 'es' 
    ? "Doy mi consentimiento para la comunicación conforme a HIPAA y acepto recibir comunicaciones sobre mi atención médica."
    : "I consent to HIPAA-compliant communication and agree to receive communications about my healthcare."
  
  return (
    <Checkbox
      ref={ref}
      className={className}
      label="HIPAA Consent"
      description={consentText}
      {...props}
    />
  )
})
HIPAAConsent.displayName = "HIPAAConsent"

const MarketingConsent = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    locale?: string
  }
>(({ locale = 'en', className, ...props }, ref) => {
  const consentText = locale === 'es'
    ? "Acepto recibir comunicaciones de marketing sobre servicios y promociones. Puedo cancelar la suscripción en cualquier momento."
    : "I agree to receive marketing communications about services and promotions. I can unsubscribe at any time."
  
  return (
    <Checkbox
      ref={ref}
      className={className}
      label={locale === 'es' ? "Comunicaciones de Marketing" : "Marketing Communications"}
      description={consentText}
      {...props}
    />
  )
})
MarketingConsent.displayName = "MarketingConsent"

const PhoneInput = React.forwardRef<
  HTMLInputElement,
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> & {
    error?: boolean
  }
>(({ className, ...props }, ref) => {
  return (
    <Input
      ref={ref}
      type="tel"
      placeholder="(214) 555-0100"
      className={className}
      {...props}
    />
  )
})
PhoneInput.displayName = "PhoneInput"

export {
  Form,
  FormField,
  FormLabel,
  Input,
  Textarea,
  Select,
  Checkbox,
  HIPAAConsent,
  MarketingConsent,
  PhoneInput,
}