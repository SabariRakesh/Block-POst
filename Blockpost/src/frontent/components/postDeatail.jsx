import React from "react";

function PostDetail({ post }) {
  return (
    <div style={{ border: "1px solid gray", marginTop: "20px", padding: "10px" }}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </div>
  );
}

export default PostDetail;
