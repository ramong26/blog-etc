export const postCategories = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'experiments', label: 'Experiments' },
  { value: 'etc', label: 'ETC' },
] as const;

export type PostCategory = (typeof postCategories)[number]['value'];
