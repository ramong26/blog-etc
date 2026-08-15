import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        '11',
        '12',
        '13',
        '14',
        '15',
        '16',
        '18',
        '20',
        '24',
        '28',
        'caption',
        'body-sm',
        'subheading',
        'heading-sm',
        'heading',
        'heading-lg',
        'display',
      ],
    },
  },
});

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};
