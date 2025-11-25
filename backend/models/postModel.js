// models/postModel.js
import pool from '../db.js';

export const createTablesIfNotExist = async () => {
  const createQuery = `
  CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0
  );
  `;
  await pool.query(createQuery);
};

export const getAllPosts = async () => {
  const res = await pool.query('SELECT * FROM posts ORDER BY created_at DESC');
  return res.rows;
};

export const getPostById = async (id) => {
  const res = await pool.query('SELECT * FROM posts WHERE id = $1', [id]);
  return res.rows[0];
};

export const createPost = async ({ title, content, author }) => {
  const res = await pool.query(
    `INSERT INTO posts (title, content, author) VALUES ($1, $2, $3) RETURNING *`,
    [title, content, author]
  );
  return res.rows[0];
};

export const updatePost = async (id, { title, content, author }) => {
  const res = await pool.query(
    `UPDATE posts SET title = $1, content = $2, author = $3, updated_at = NOW() WHERE id = $4 RETURNING *`,
    [title, content, author, id]
  );
  return res.rows[0];
};

export const deletePost = async (id) => {
  await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  return;
};

export const incrementViews = async (id) => {
  const res = await pool.query(
    `UPDATE posts SET views = views + 1 WHERE id = $1 RETURNING views`,
    [id]
  );
  return res.rows[0];
};

export const incrementLikes = async (id) => {
  const res = await pool.query(
    `UPDATE posts SET likes = likes + 1 WHERE id = $1 RETURNING likes`,
    [id]
  );
  return res.rows[0];
};
