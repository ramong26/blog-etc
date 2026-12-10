import { postCategories, type PostCategory } from './post-category';

export function getPostCategory(value: string | undefined): PostCategory {
  const category = value?.trim().toLowerCase();
  return postCategories.find(({ value }) => value === category)?.value ?? 'etc';
}
