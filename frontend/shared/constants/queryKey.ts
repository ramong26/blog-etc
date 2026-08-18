export const queryKeys = {
  posts: {
    all: ['posts'] as const,
    lists: () => [...queryKeys.posts.all, 'list'] as const,
  },

  github: {
    profileOverview: () => ['github', 'profileOverview'] as const,
  },
};
