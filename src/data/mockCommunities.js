export const mockCommunities = [
  {
    id: 1,
    name: 'Tree Planters',
    admin: 1,
    members: [1, 2],
    tagline: 'Let\'s make the world greener!',
    description: 'A community for tree planting enthusiasts.',
    leaderboard: [
      { userId: 1, points: 120 },
      { userId: 2, points: 95 },
    ],
    messages: [
      { userId: 1, text: 'Welcome to Tree Planters!', date: '2024-06-01' },
      { userId: 2, text: 'Excited to join!', date: '2024-06-02' },
    ],
    adminsOnly: false,
  },
  {
    id: 2,
    name: 'Beach Cleaners',
    admin: 2,
    members: [1],
    tagline: 'Keep our beaches clean!',
    description: 'Join us for regular beach cleanups.',
    leaderboard: [
      { userId: 2, points: 95 },
      { userId: 1, points: 80 },
    ],
    messages: [
      { userId: 2, text: 'Let\'s clean the beach this weekend!', date: '2024-06-03' },
    ],
    adminsOnly: true,
  },
]; 