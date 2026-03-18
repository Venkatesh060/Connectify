export const SEED_USERS = {
  u1: {
    id: "u1",
    username: "aurora_dev",
    email: "aurora@dev.io",
    bio: "Building the future, one commit at a time 🚀  Full-stack engineer, open-source contributor.",
    avatar: null,
    followers: ["u2", "u3"],
    following: ["u2"],
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
  u2: {
    id: "u2",
    username: "neon_kai",
    email: "kai@neon.io",
    bio: "Product designer & dreamer ✦  Coffee addict. Typography nerd.",
    avatar: null,
    followers: ["u1"],
    following: ["u1", "u3"],
    createdAt: new Date(Date.now() - 86400000 * 60).toISOString(),
  },
  u3: {
    id: "u3",
    username: "stellarjay",
    email: "jay@stellar.io",
    bio: "Open source everything 🌍  DevRel @ nowhere yet.",
    avatar: null,
    followers: ["u1", "u2"],
    following: ["u1"],
    createdAt: new Date(Date.now() - 86400000 * 90).toISOString(),
  },
};

export const SEED_POSTS = {
  p1: {
    id: "p1",
    userId: "u2",
    content:
      "Just shipped a wild new UI kit — dark, moody, minimal. Spent three weeks on the motion system alone. Every transition tells a story 🎨 #design #ui #darkmode",
    imageUrl: null,
    likes: 42,
    likedBy: ["u3"],
    comments: ["c1", "c2"],
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  p2: {
    id: "p2",
    userId: "u3",
    content:
      "Hot take: monorepos are underrated. Once you get the tooling right — Turborepo, pnpm workspaces, shared configs — everything just *clicks* 🧩 What's your setup?",
    imageUrl: null,
    likes: 87,
    likedBy: ["u1", "u2"],
    comments: ["c3"],
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  p3: {
    id: "p3",
    userId: "u1",
    content:
      "Late night coding session + lo-fi beats = peak productivity. Currently building something that I can't talk about yet 👀 What's your night-owl setup? 🎧💻",
    imageUrl: null,
    likes: 34,
    likedBy: [],
    comments: [],
    createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
  },
  p4: {
    id: "p4",
    userId: "u1",
    content:
      "Reminder: your code doesn't have to be perfect to ship. Done > perfect. Iterate in public 🔁",
    imageUrl: null,
    likes: 121,
    likedBy: ["u2"],
    comments: [],
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
};

export const SEED_COMMENTS = {
  c1: {
    id: "c1",
    postId: "p1",
    userId: "u3",
    content: "This looks absolutely incredible! The motion system sounds like a dream — can't wait to try it.",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  c2: {
    id: "c2",
    postId: "p1",
    userId: "u1",
    content: "Clean work as always 🔥 The dark palette choice is 👌",
    createdAt: new Date(Date.now() - 1800000).toISOString(),
  },
  c3: {
    id: "c3",
    postId: "p2",
    userId: "u2",
    content: "Agreed! Turborepo changed everything for our team. Build times went from 8 min → 40 sec.",
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
  },
};

export const SEED_NOTIFICATIONS = [
  { id: "n1", type: "like",    fromUserId: "u2", postId: "p3", read: false, createdAt: new Date(Date.now() - 1800000).toISOString() },
  { id: "n2", type: "comment", fromUserId: "u3", postId: "p3", read: false, createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: "n3", type: "follow",  fromUserId: "u2",               read: true,  createdAt: new Date(Date.now() - 86400000).toISOString() },
];
