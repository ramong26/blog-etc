import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from './lib/cn';

const badgeVariants = cva(
  'focus-visible:border-[#003cff] focus-visible:ring-[#003cff]/50 aria-invalid:border-[#c1121f] aria-invalid:ring-[#c1121f]/20 dark:aria-invalid:ring-[#c1121f]/40 inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] [&>svg]:pointer-events-none [&>svg]:size-3',
  {
    variants: {
      variant: {
        default: 'bg-[#111111] text-[#ffffff] [a&]:hover:bg-[#111111]/90',
        secondary:
          'bg-[#ebebeb] text-[#111111] [a&]:hover:bg-[#ebebeb]/90',
        destructive:
          'bg-[#c1121f] focus-visible:ring-[#c1121f]/20 dark:bg-[#c1121f]/60 dark:focus-visible:ring-[#c1121f]/40 [a&]:hover:bg-[#c1121f]/90 text-white',
        outline:
          'border-[#d8d8d8] text-[#111111] [a&]:hover:bg-[#fff36d] [a&]:hover:text-[#111111]',
        ghost: '[a&]:hover:bg-[#fff36d] [a&]:hover:text-[#111111]',
        link: 'text-[#111111] underline-offset-4 [a&]:hover:underline',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Badge({
  className,
  variant = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span';

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
