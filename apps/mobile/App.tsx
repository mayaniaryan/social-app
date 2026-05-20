import { useEffect, useState } from "react";
import { Button, Image, SafeAreaView, ScrollView, Text, TextInput, View } from "react-native";

type Post = {
  id: string;
  caption: string;
  mediaUrl: string;
};

const API = "http://localhost:4000/api";

export default function App() {
  const [email, setEmail] = useState("demo@example.com");
  const [username, setUsername] = useState("demo_user");
  const [password, setPassword] = useState("password123");
  const [refreshToken, setRefreshToken] = useState("");
  const [targetUserId, setTargetUserId] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [messageTo, setMessageTo] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [notifications, setNotifications] = useState<Array<{ id: string; body: string }>>([]);
  const [feed, setFeed] = useState<Post[]>([]);
  const [caption, setCaption] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");

  const loadFeed = () => {
    fetch(`${API}/feed?userId=seed-user`)
      .then((r) => r.json())
      .then(setFeed)
      .catch(() => setFeed([]));
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const createPost = async () => {
    await fetch(`${API}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caption, mediaUrl, visibility: "PUBLIC" })
    });
    setCaption("");
    setMediaUrl("");
    loadFeed();
  };

  const register = async () => {
    const tokens = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, username, password })
    }).then((r) => r.json());
    setRefreshToken(tokens.refreshToken ?? "");
  };

  const login = async () => {
    const tokens = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    }).then((r) => r.json());
    setRefreshToken(tokens.refreshToken ?? "");
  };

  const follow = async () => {
    await fetch(`${API}/social/follow/${targetUserId}?me=seed-user`, { method: "POST" });
  };

  const friendRequest = async () => {
    await fetch(`${API}/social/friend-request/${targetUserId}?me=seed-user`, { method: "POST" });
  };

  const updateProfile = async () => {
    await fetch(`${API}/users/seed-user/profile`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bio, avatarUrl })
    });
  };

  const like = async (postId: string) => {
    await fetch(`${API}/posts/${postId}/likes?userId=seed-user`, { method: "POST" });
  };

  const comment = async (postId: string) => {
    await fetch(`${API}/posts/${postId}/comments?userId=seed-user`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: commentBody })
    });
  };

  const sendMessage = async () => {
    await fetch(`${API}/chat/message?me=seed-user`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toUserId: messageTo, body: messageBody })
    });
  };

  const loadNotifications = async () => {
    const data = await fetch(`${API}/notifications?userId=seed-user`).then((r) => r.json());
    setNotifications(data);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#101114" }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Text style={{ color: "#f5f5f5", fontSize: 24, fontWeight: "700" }}>Social App Mobile</Text>
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Username"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Button title="Register" onPress={register} />
        <Button title="Login" onPress={login} />
        <Text style={{ color: "#9ca3af" }}>{refreshToken ? "Refresh token issued" : "Not authenticated"}</Text>
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Bio"
          placeholderTextColor="#999"
          value={bio}
          onChangeText={setBio}
        />
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Avatar URL"
          placeholderTextColor="#999"
          value={avatarUrl}
          onChangeText={setAvatarUrl}
        />
        <Button title="Update Profile" onPress={updateProfile} />
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Target user id"
          placeholderTextColor="#999"
          value={targetUserId}
          onChangeText={setTargetUserId}
        />
        <Button title="Follow User" onPress={follow} />
        <Button title="Send Friend Request" onPress={friendRequest} />
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Message to user id"
          placeholderTextColor="#999"
          value={messageTo}
          onChangeText={setMessageTo}
        />
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Message"
          placeholderTextColor="#999"
          value={messageBody}
          onChangeText={setMessageBody}
        />
        <Button title="Send Message" onPress={sendMessage} />
        <Button title="Load Notifications" onPress={loadNotifications} />
        {notifications.map((n) => (
          <Text key={n.id} style={{ color: "#d1d5db" }}>{n.body}</Text>
        ))}
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Caption"
          placeholderTextColor="#999"
          value={caption}
          onChangeText={setCaption}
        />
        <TextInput
          style={{ backgroundColor: "#1a1c20", color: "#f5f5f5", padding: 10, borderRadius: 8 }}
          placeholder="Media URL"
          placeholderTextColor="#999"
          value={mediaUrl}
          onChangeText={setMediaUrl}
        />
        <Button title="Create Post" onPress={createPost} />
        {feed.map((post) => (
          <View key={post.id} style={{ backgroundColor: "#1a1c20", padding: 12, borderRadius: 8 }}>
            <Image source={{ uri: post.mediaUrl }} style={{ width: "100%", height: 220, borderRadius: 8 }} />
            <Text style={{ color: "#f5f5f5", marginTop: 8 }}>{post.caption}</Text>
            <TextInput
              style={{ backgroundColor: "#111318", color: "#f5f5f5", padding: 10, borderRadius: 8, marginTop: 8 }}
              placeholder="Comment"
              placeholderTextColor="#999"
              value={commentBody}
              onChangeText={setCommentBody}
            />
            <Button title="Like" onPress={() => like(post.id)} />
            <Button title="Comment" onPress={() => comment(post.id)} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
