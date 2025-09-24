import React, { useState, useEffect } from "react";
import axios from "axios";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import PostDetail from "./components/PostDetail";

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);

  const fetchPosts = async () => {
    const res = await axios.get("http://localhost:5000/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div style={{ margin: "20px" }}>
      <h1>📖 Blog Post Management</h1>
      <PostForm refresh={fetchPosts} />
      <PostList posts={posts} selectPost={setSelectedPost} refresh={fetchPosts} />
      {selectedPost && <PostDetail post={selectedPost} />}
    </div>
  );
}

export default App;
