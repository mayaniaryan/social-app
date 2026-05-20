"use client";

import { useCallback, useEffect, useState } from "react";
import { API, apiFetch, authHeaders } from "./lib/api";

type Post = {
  id: string;
  caption: string;
  mediaUrl: string;
};

type AuthResponse = {
  accessToken?: string;
  refreshToken?: string;
  userId?: string;
};

export default function HomePage() {
  const [email, setEmail] = useState("demo@example.com");
  const [username, setUsername] = useState("demo_user");
  const [password, setPassword] = useState("password123");
  const [accessToken, setAccessToken] = useState("");
  const [refreshToken, setRefreshToken] = useState("");
  const [userId, setUserId] = useState("");
  const [feed, setFeed] = useState<Post[]>([]);
  const [targetUserId, setTargetUserId] = useState("");
  const [profileUserId, setProfileUserId] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [messageTo, setMessageTo] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [notifications, setNotifications] = useState<Array<{ id: string; body: string }>>([]);
  const [caption, setCaption] = useState("");
  const [mediaUrl, setMediaUrl] = useState("https://picsum.photos/800/600");

  const applyAuth = (tokens: AuthResponse) => {
    setAccessToken(tokens.accessToken ?? "");
    setRefreshToken(tokens.refreshToken ?? "");
    if (tokens.userId) setUserId(tokens.userId);
  };

  const loadFeed = useCallback(async (token: string, uid: string) => {
    const q = uid ? `?userId=${encodeURIComponent(uid)}` : "";
    const r = await apiFetch(`/feed${q}`, token);
    if (r.ok) setFeed(await r.json());
    else setFeed([]);
  }, []);

  useEffect(() => {
    const savedToken = localStorage.getItem("accessToken");
    const savedUserId = localStorage.getItem("userId");
    if (savedToken) {
      setAccessToken(savedToken);
      if (savedUserId) setUserId(savedUserId);
      loadFeed(savedToken, savedUserId ?? "");
    }
  }, [loadFeed]);

  useEffect(() => {
    if (accessToken) {
      localStorage.setItem("accessToken", accessToken);
      if (userId) localStorage.setItem("userId", userId);
    }
  }, [accessToken, userId]);

  const createPost = async () => {
    if (!accessToken) return alert("Login first");
    await apiFetch("/posts", accessToken, {
      method: "POST",
      body: JSON.stringify({ caption, mediaUrl, visibility: "PUBLIC" })
    });
    await loadFeed(accessToken, userId);
    setCaption("");
  };

  const register = async () => {
    const tokens = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: authHeaders(""),
      body: JSON.stringify({ email, username, password })
    }).then((r) => r.json() as Promise<AuthResponse>);
    applyAuth(tokens);
    if (tokens.accessToken && tokens.userId) await loadFeed(tokens.accessToken, tokens.userId);
  };

  const login = async () => {
    const tokens = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: authHeaders(""),
      body: JSON.stringify({ email, password })
    }).then((r) => r.json() as Promise<AuthResponse>);
    applyAuth(tokens);
    if (tokens.accessToken && tokens.userId) await loadFeed(tokens.accessToken, tokens.userId);
  };

  const refresh = async () => {
    const tokens = await fetch(`${API}/auth/refresh`, {
      method: "POST",
      headers: authHeaders(""),
      body: JSON.stringify({ refreshToken })
    }).then((r) => r.json() as Promise<AuthResponse>);
    applyAuth(tokens);
  };

  const updateProfile = async () => {
    if (!accessToken || !userId) return alert("Login first");
    const id = profileUserId || userId;
    await apiFetch(`/users/${id}/profile`, accessToken, {
      method: "PATCH",
      body: JSON.stringify({ bio, avatarUrl })
    });
  };

  const follow = async () => {
    if (!accessToken || !targetUserId) return;
    await apiFetch(`/social/follow/${targetUserId}`, accessToken, { method: "POST" });
  };

  const friendRequest = async () => {
    if (!accessToken || !targetUserId) return;
    await apiFetch(`/social/friend-request/${targetUserId}`, accessToken, { method: "POST" });
  };

  const like = async (postId: string) => {
    if (!accessToken) return;
    await apiFetch(`/posts/${postId}/likes`, accessToken, { method: "POST" });
  };

  const comment = async (postId: string) => {
    if (!accessToken) return;
    await apiFetch(`/posts/${postId}/comments`, accessToken, {
      method: "POST",
      body: JSON.stringify({ body: commentBody })
    });
  };

  const sendMessage = async () => {
    if (!accessToken || !messageTo) return;
    await apiFetch("/chat/message", accessToken, {
      method: "POST",
      body: JSON.stringify({ toUserId: messageTo, body: messageBody })
    });
  };

  const loadNotifications = async () => {
    if (!accessToken) return;
    const r = await apiFetch("/notifications", accessToken);
    if (r.ok) setNotifications(await r.json());
  };

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 16 }}>
      <h1>Social App</h1>
      <p style={{ opacity: 0.8, fontSize: 14 }}>
        {userId ? `Your user id (share with friends): ${userId}` : "Register or login to post"}
      </p>
      <section style={{ display: "grid", gap: 8, marginBottom: 20 }}>
        <h2>Auth</h2>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
        <input value={password} type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
          <button onClick={register}>Register</button>
          <button onClick={login}>Login</button>
          <button onClick={refresh}>Refresh Token</button>
        </div>
        <small>Logged in: {accessToken ? "Yes" : "No"}</small>
      </section>
      <section style={{ display: "grid", gap: 8, marginBottom: 20 }}>
        <h2>Profile + Social</h2>
        <input value={profileUserId} onChange={(e) => setProfileUserId(e.target.value)} placeholder="Profile user id (optional)" />
        <input value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Bio" />
        <input value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} placeholder="Avatar URL" />
        <button onClick={updateProfile}>Update Profile</button>
        <input value={targetUserId} onChange={(e) => setTargetUserId(e.target.value)} placeholder="Friend's user id" />
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={follow}>Follow</button>
          <button onClick={friendRequest}>Friend Request</button>
        </div>
      </section>
      <section style={{ display: "grid", gap: 8, marginBottom: 20 }}>
        <h2>Chat + Notifications</h2>
        <input value={messageTo} onChange={(e) => setMessageTo(e.target.value)} placeholder="Message to user id" />
        <input value={messageBody} onChange={(e) => setMessageBody(e.target.value)} placeholder="Message" />
        <button onClick={sendMessage}>Send Message</button>
        <button onClick={loadNotifications}>Notifications</button>
        {notifications.map((n) => (
          <div key={n.id}>{n.body}</div>
        ))}
      </section>
      <section style={{ display: "grid", gap: 8, marginBottom: 20 }}>
        <h2>Create Post</h2>
        <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Caption" />
        <input value={mediaUrl} onChange={(e) => setMediaUrl(e.target.value)} placeholder="Image URL" />
        <button onClick={createPost}>Create Post</button>
      </section>
      <section style={{ display: "grid", gap: 12 }}>
        {feed.map((post) => (
          <article key={post.id} style={{ background: "#1a1c20", padding: 12, borderRadius: 8 }}>
            <img src={post.mediaUrl} alt="" style={{ width: "100%", borderRadius: 6 }} />
            <p>{post.caption}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button onClick={() => like(post.id)}>Like</button>
              <input value={commentBody} onChange={(e) => setCommentBody(e.target.value)} placeholder="Comment" />
              <button onClick={() => comment(post.id)}>Comment</button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}