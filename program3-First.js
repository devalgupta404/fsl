import React from "react";

const Post = ({ post }) => {
  return (
    <div>
      <h1>{post.title}</h1>
      <img src={post.imgUrl} alt="post" />
      <p>{post.body}</p>
      <h4>Written by: {post.author}</h4>
    </div>
  );
};

export default Post;

/*
========== HOW TO RUN (Program 3 - Blog Posts / React) ==========
1) Create a react app (first time only):
     npx create-react-app blog-app
2) Go inside:
     cd blog-app
3) Put this component in src/ and render it from src/index.js.
4) Start:
     npm start
5) Opens at http://localhost:3000
================================================================
*/
