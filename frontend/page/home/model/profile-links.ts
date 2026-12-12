import { EmailIcon, GithubIcon, LinkedinIcon } from '@/shared/icons';

import { githubProfileUrl } from './getGithubProfile';

export const profileLinks = [
  { href: githubProfileUrl, label: 'GitHub', icon: GithubIcon },
  {
    href: 'https://www.linkedin.com/in/ramong26',
    label: 'LinkedIn',
    icon: LinkedinIcon,
  },
  { href: 'mailto:rlatndus21049@gmail.com', label: 'Email', icon: EmailIcon },
];
