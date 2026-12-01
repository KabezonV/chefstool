// Vendors
import { cva } from 'class-variance-authority'

export const variantesBoton = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        accent: 'bg-accent text-accent-foreground hover:bg-accent/90',
        /* Para superficies ya verdes, como la barra lateral. */
        inverso:
          'bg-sidebar-foreground text-sidebar hover:bg-sidebar-foreground/90',
        outline: 'border border-border bg-card hover:bg-hover',
        ghost: 'hover:bg-sunken',
      },
      size: {
        default: 'h-9 px-4',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-11 px-6',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)
