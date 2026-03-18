import { createContext, useContext, useState, useCallback } from "react";
import { SEED_USERS, SEED_POSTS, SEED_COMMENTS, SEED_NOTIFICATIONS } from "../data/seed";
import { uid } from "../utils/helpers";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers]             = useState(SEED_USERS);
  const [posts, setPosts]             = useState(SEED_POSTS);
  const [comments, setComments]       = useState(SEED_COMMENTS);
  const [notifications, setNotifs]    = useState(SEED_NOTIFICATIONS);

  /* ── Auth ── */
  const login = useCallback((userData) => {
    const user = { id: uid(), ...userData };
    setUsers(prev => ({ ...prev, [user.id]: user }));
    setCurrentUser(user);
  }, []);

  const logout = useCallback(() => setCurrentUser(null), []);

  const updateProfile = useCallback((updates) => {
    setCurrentUser(prev => ({ ...prev, ...updates }));
    setUsers(prev => ({ ...prev, [updates.id || prev[currentUser?.id]?.id]: { ...prev[currentUser?.id], ...updates } }));
  }, [currentUser]);

  /* ── Posts ── */
  const createPost = useCallback((content, imageUrl = null) => {
    const post = {
      id: "p" + uid(),
      userId: currentUser.id,
      content,
      imageUrl,
      likes: 0,
      likedBy: [],
      comments: [],
      createdAt: new Date().toISOString(),
    };
    setPosts(prev => ({ [post.id]: post, ...prev }));
    return post;
  }, [currentUser]);

  const updatePost = useCallback((postId, content) => {
    setPosts(prev => ({ ...prev, [postId]: { ...prev[postId], content } }));
  }, []);

  const deletePost = useCallback((postId) => {
    setPosts(prev => {
      const next = { ...prev };
      delete next[postId];
      return next;
    });
  }, []);

  const likePost = useCallback((postId) => {
    setPosts(prev => {
      const post = prev[postId];
      if (post.likedBy.includes(currentUser.id)) return prev;
      return { ...prev, [postId]: { ...post, likes: post.likes + 1, likedBy: [...post.likedBy, currentUser.id] } };
    });
    addNotification("like", postId);
  }, [currentUser]);

  const unlikePost = useCallback((postId) => {
    setPosts(prev => {
      const post = prev[postId];
      return { ...prev, [postId]: { ...post, likes: post.likes - 1, likedBy: post.likedBy.filter(id => id !== currentUser.id) } };
    });
  }, [currentUser]);

  /* ── Comments ── */
  const addComment = useCallback((postId, content) => {
    const comment = {
      id: "c" + uid(),
      postId,
      userId: currentUser.id,
      content,
      createdAt: new Date().toISOString(),
    };
    setComments(prev => ({ ...prev, [comment.id]: comment }));
    setPosts(prev => ({ ...prev, [postId]: { ...prev[postId], comments: [...prev[postId].comments, comment.id] } }));
    addNotification("comment", postId);
    return comment;
  }, [currentUser]);

  const deleteComment = useCallback((postId, commentId) => {
    setComments(prev => { const n = { ...prev }; delete n[commentId]; return n; });
    setPosts(prev => ({
      ...prev,
      [postId]: { ...prev[postId], comments: prev[postId].comments.filter(id => id !== commentId) }
    }));
  }, []);

  /* ── Notifications ── */
  const addNotification = useCallback((type, postId) => {
    const notif = { id: "n" + uid(), type, fromUserId: currentUser.id, postId, read: false, createdAt: new Date().toISOString() };
    setNotifs(prev => [notif, ...prev]);
  }, [currentUser]);

  const markAllRead = useCallback(() => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      currentUser, users, posts, comments, notifications, unreadCount,
      login, logout, updateProfile,
      createPost, updatePost, deletePost, likePost, unlikePost,
      addComment, deleteComment,
      markAllRead,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
