export const POST_PAGE_FILTER_MOCK = [
  {
    id: '1',
    name: 'All',
  },
  {
    id: '5',
    name: 'Frontend',
  },
  {
    id: '6',
    name: 'Backend',
  },
  {
    id: '2',
    name: 'Tech',
  },
  {
    id: '3',
    name: 'UI / UX',
  },
  {
    id: '4',
    name: 'Design',
  },
];

export type PostPageFilter = (typeof POST_PAGE_FILTER_MOCK)[number];
