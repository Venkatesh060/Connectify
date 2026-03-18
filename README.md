# Connectify — Next-Generation Social Media Platform

A production-grade React frontend built to connect with a Spring Boot backend.

## Quick Start

```bash
npm install
npm run dev
```

## Project Structure

```
connectify/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                          # React entry point
    ├── App.jsx                           # Root app shell + routing
    │
    ├── styles/
    │   ├── theme.js                      # Design tokens (colors, fonts, radii)
    │   └── global.js                     # Global CSS + animations (injected once)
    │
    ├── data/
    │   └── seed.js                       # Seed data (users, posts, comments)
    │
    ├── utils/
    │   └── helpers.js                    # uid(), timeAgo(), formatCount(), clsx()
    │
    ├── context/
    │   └── AppContext.jsx                # Global state (auth, posts, comments, notifs)
    │
    ├── pages/
    │   ├── FeedPage.jsx                  # Home feed
    │   ├── ExplorePage.jsx               # Discover users + search
    │   ├── NotificationsPage.jsx         # Activity notifications
    │   └── ProfilePage.jsx              # User profile + edit
    │
    └── components/
        ├── auth/
        │   └── AuthScreen.jsx            # Login / Signup
        │
        ├── layout/
        │   ├── Sidebar.jsx              # Left navigation
        │   ├── TopBar.jsx               # Page header
        │   └── RightPanel.jsx           # Trending + suggestions
        │
        ├── posts/
        │   ├── CreatePost.jsx           # New post composer
        │   ├── PostCard.jsx             # Individual post (like/comment/edit/delete)
        │   └── PostFeed.jsx             # Sorted post list
        │
        ├── comments/
        │   ├── CommentItem.jsx          # Single comment row
        │   └── CommentSection.jsx       # Comment list + add form
        │
        ├── profile/
        │   ├── EditProfileModal.jsx     # Edit profile popup
        │   └── ProfileStats.jsx        # Posts / Followers / Following row
        │
        └── ui/                          # Reusable primitives
            ├── Avatar.jsx
            ├── Badge.jsx
            ├── Button.jsx
            ├── Icons.jsx
            ├── Input.jsx
            └── Modal.jsx
```

## API Integration (Spring Boot)

Replace the `AppContext.jsx` state mutations with `fetch` calls to your Spring Boot endpoints:

### Auth
| Method | Endpoint              | Used in         |
|--------|-----------------------|-----------------|
| POST   | /api/auth/login       | `login()`       |
| POST   | /api/auth/signup      | `login()`       |

### Users
| Method | Endpoint              | Used in              |
|--------|-----------------------|----------------------|
| GET    | /api/users/:id        | `users` state        |
| PUT    | /api/users/:id        | `updateProfile()`    |

### Posts
| Method | Endpoint              | Used in         |
|--------|-----------------------|-----------------|
| POST   | /api/posts            | `createPost()`  |
| GET    | /api/posts            | `posts` state   |
| GET    | /api/posts/:id        | PostCard        |
| PUT    | /api/posts/:id        | `updatePost()`  |
| DELETE | /api/posts/:id        | `deletePost()`  |

### Comments
| Method | Endpoint                              | Used in              |
|--------|---------------------------------------|----------------------|
| POST   | /api/posts/:postId/comments           | `addComment()`       |
| GET    | /api/posts/:postId/comments           | CommentSection       |
| DELETE | /api/posts/:postId/comments/:id       | `deleteComment()`    |

### Likes
| Method | Endpoint                    | Used in        |
|--------|-----------------------------|----------------|
| POST   | /api/posts/:postId/like     | `likePost()`   |
| POST   | /api/posts/:postId/unlike   | `unlikePost()` |

## Features
- ✅ JWT-based Login / Signup
- ✅ Create, Edit, Delete posts
- ✅ Like / Unlike posts
- ✅ Add / Delete comments
- ✅ Explore & search users
- ✅ Real-time-like notifications panel
- ✅ Edit profile (username, bio, email)
- ✅ Responsive sidebar layout
- ✅ Trending topics panel
- ✅ Character limit on posts (280)
