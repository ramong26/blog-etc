import { ROUTES } from '@/shared/constants/route';

/**
 * @description Header menu
 * label: 메뉴에 표시될 텍스트
 * href: 메뉴 클릭 시 이동할 경로
 */
export const HEADER_MENU = [
  {
    label: 'Posts',
    href: ROUTES.POSTS,
  },
  {
    label: 'Notes',
    href: ROUTES.NOTES,
  },
  {
    label: 'Projects',
    href: ROUTES.PROJECTS,
  },
  {
    label: 'Resume',
    href: ROUTES.RESUME,
  },
];
