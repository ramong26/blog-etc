import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from './lib/cn';

const buttonVariants = cva(
  "focus-visible:border-[#003cff] focus-visible:ring-[#003cff]/50 aria-invalid:border-[#c1121f] aria-invalid:ring-[#c1121f]/20 dark:aria-invalid:ring-[#c1121f]/40 inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'border-2 border-black bg-transparent text-black hover:bg-black hover:text-white',
        destructive:
          'bg-[#c1121f] hover:bg-[#c1121f]/90 focus-visible:ring-[#c1121f]/20 dark:bg-[#c1121f]/60 dark:focus-visible:ring-[#c1121f]/40 text-white',
        outline:
          'bg-[#fffafa] hover:bg-[#fff36d] hover:text-[#111111] dark:border-[#d8d8d8] dark:bg-[#d8d8d8]/30 dark:hover:bg-[#d8d8d8]/50 border shadow-xs',
        secondary:
          'bg-[#ebebeb] text-[#111111] hover:bg-[#ebebeb]/80',
        ghost:
          'hover:bg-[#fff36d] hover:text-[#111111] dark:hover:bg-[#fff36d]/50',
        link: 'text-[#111111] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5',
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        icon: 'size-9',
        'icon-xs': "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-8',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
