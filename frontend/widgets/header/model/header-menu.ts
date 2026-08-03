import {
  FileTextIcon,
  FileUserIcon,
  FolderKanbanIcon,
  HouseIcon,
  NotebookPenIcon,
} from 'lucide-react';

import { GithubIcon } from '@/shared/assets/icons';
import { ROUTES } from '@/shared/constants/route';

/**
 * @description Header menu
 * label: 메뉴에 표시될 텍스트
 * href: 메뉴 클릭 시 이동할 경로
 */
export const HEADER_MENU = [
  {
    label: 'Home',
    href: ROUTES.HOME,
    icon: HouseIcon,
    color: 'text-blue-500',
    tooltipColor: 'bg-blue-500',
  },
  {
    label: 'Posts',
    href: ROUTES.POSTS,
    icon: FileTextIcon,
    color: 'text-foreground',
    tooltipColor: 'bg-foreground',
  },
  {
    label: 'Notes',
    href: ROUTES.NOTES,
    icon: NotebookPenIcon,
    color: 'text-foreground',
    tooltipColor: 'bg-foreground',
  },
  {
    label: 'Projects',
    href: ROUTES.PROJECTS,
    icon: FolderKanbanIcon,
    color: 'text-foreground',
    tooltipColor: 'bg-foreground',
  },
  {
    label: 'Resume',
    href: ROUTES.RESUME,
    icon: FileUserIcon,
    color: 'text-foreground',
    tooltipColor: 'bg-foreground',
  },
  {
    label: 'Github',
    href: 'https://github.com/ramong26',
    icon: GithubIcon,
    color: 'text-foreground',
    tooltipColor: 'bg-foreground',
  },
];

export type HeaderMenuType = typeof HEADER_MENU;
