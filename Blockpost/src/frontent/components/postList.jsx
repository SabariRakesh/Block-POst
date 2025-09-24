import React from "react";
import axios from "axios";

function PostList({ posts, selectPost, refresh }) {
  const deletePost = async (id) => {
    await axios.delete(`http://localhost:5000/posts/${id}`);
    refresh();
  };

  return (
    <div>
      <h2>All Posts</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong onClick={() => selectPost(post)} style={{ cursor: "pointer" }}>
              {post.title}
            </strong>
            <button onClick={() => deletePost(post.id)} style={{ marginLeft: "10px" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostList;
