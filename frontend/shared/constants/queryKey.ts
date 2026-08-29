export const queryKeys = {
  posts: {
    all: ['posts'] as const,
    lists: () => [...queryKeys.posts.all, 'list'] as const,
  },

  memos: {
    all: ['memos'] as const,
    lists: () => [...queryKeys.memos.all, 'list'] as const,
  },

  projects: {
    all: ['projects'] as const,
    lists: () => [...queryKeys.projects.all, 'list'] as const,
  },

  github: {
    profileOverview: () => ['github', 'profileOverview'] as const,
  },
};
