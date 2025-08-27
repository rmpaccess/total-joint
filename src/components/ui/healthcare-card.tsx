import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const cardVariants = cva(
  "rounded-lg border bg-card text-card-foreground shadow-sm",
  {
    variants: {
      variant: {
        default: "border-border",
        medical: "border-blue-200 bg-blue-50/30",
        urgent: "border-red-200 bg-red-50/30",
        success: "border-green-200 bg-green-50/30",
        warning: "border-yellow-200 bg-yellow-50/30",
        provider: "border-slate-200 bg-white hover:border-blue-200 hover:shadow-md transition-all",
        condition: "border-slate-200 bg-white hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
        interactive: "border-slate-200 bg-white hover:border-blue-200 hover:shadow-lg cursor-pointer transition-all duration-200",
      },
      size: {
        sm: "p-4",
        default: "p-6",
        lg: "p-8",
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardVariants>
>(({ className, variant, size, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(cardVariants({ variant, size }), className)}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 pb-4", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement> & {
    level?: 1 | 2 | 3 | 4 | 5 | 6
  }
>(({ className, level = 3, children, ...props }, ref) => {
  const Heading = `h${level}` as keyof JSX.IntrinsicElements
  
  return (
    <Heading
      ref={ref}
      className={cn(
        "text-2xl font-semibold leading-none tracking-tight text-slate-900",
        level === 1 && "text-4xl",
        level === 2 && "text-3xl", 
        level === 3 && "text-2xl",
        level === 4 && "text-xl",
        level === 5 && "text-lg",
        level === 6 && "text-base",
        className
      )}
      {...props}
    >
      {children}
    </Heading>
  )
})
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-base text-slate-600 leading-relaxed", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center pt-4 border-t border-slate-100", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

// Healthcare-specific card components
const ConditionCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    condition: string
    icon: React.ReactNode
    symptoms: string[]
    treatments: string[]
  }
>(({ className, condition, icon, symptoms, treatments, ...props }, ref) => (
  <Card 
    ref={ref}
    variant="condition"
    className={cn("h-full", className)}
    role="button"
    tabIndex={0}
    aria-label={`Learn more about ${condition}`}
    {...props}
  >
    <CardHeader>
      <div className="flex items-center space-x-3 mb-3">
        <div className="text-3xl" aria-hidden="true">{icon}</div>
        <CardTitle level={3}>{condition}</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-slate-900 mb-2">Common Symptoms:</h4>
          <ul className="space-y-1">
            {symptoms.map((symptom, index) => (
              <li key={index} className="flex items-center text-sm text-slate-600">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 flex-shrink-0" />
                {symptom}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-slate-900 mb-2">Treatment Options:</h4>
          <ul className="space-y-1">
            {treatments.map((treatment, index) => (
              <li key={index} className="flex items-center text-sm text-slate-600">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 flex-shrink-0" />
                {treatment}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CardContent>
  </Card>
))
ConditionCard.displayName = "ConditionCard"

const ProviderCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    name: string
    title: string
    specialties: string[]
    image?: string
    rating?: number
    reviewCount?: number
    languages?: string[]
  }
>(({ 
  className, 
  name, 
  title, 
  specialties, 
  image, 
  rating, 
  reviewCount, 
  languages,
  ...props 
}, ref) => (
  <Card 
    ref={ref}
    variant="provider"
    className={cn("h-full", className)}
    {...props}
  >
    <CardHeader>
      <div className="flex items-center space-x-4">
        {image ? (
          <img 
            src={image} 
            alt={`Dr. ${name}`}
            className="w-16 h-16 rounded-full object-cover border-2 border-slate-200"
          />
        ) : (
          <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center">
            <span className="text-slate-500 font-medium text-lg">
              {name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
        <div className="flex-1">
          <CardTitle level={4} className="text-lg">Dr. {name}</CardTitle>
          <p className="text-sm text-slate-600">{title}</p>
          {rating && (
            <div className="flex items-center mt-1">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={cn(
                      "w-4 h-4",
                      i < Math.floor(rating) ? "fill-current" : "fill-gray-300"
                    )}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              {reviewCount && (
                <span className="text-sm text-slate-500 ml-2">({reviewCount} reviews)</span>
              )}
            </div>
          )}
        </div>
      </div>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        <div>
          <h4 className="font-medium text-slate-900 mb-1">Specialties:</h4>
          <div className="flex flex-wrap gap-1">
            {specialties.map((specialty, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
        {languages && languages.length > 0 && (
          <div>
            <h4 className="font-medium text-slate-900 mb-1">Languages:</h4>
            <p className="text-sm text-slate-600">{languages.join(', ')}</p>
          </div>
        )}
      </div>
    </CardContent>
  </Card>
))
ProviderCard.displayName = "ProviderCard"

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  ConditionCard,
  ProviderCard,
}