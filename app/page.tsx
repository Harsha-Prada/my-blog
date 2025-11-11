"use client";

import { useState } from "react";
import { posts } from "./data/posts";

export default function Home() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const openPost = (slug: string) => setExpandedSlug(slug);
  const closePost = () => setExpandedSlug(null);

  const expandedPost = posts.find((p) => p.slug === expandedSlug);

  return (
    <main
      style={{
        padding: "3rem 1rem",
        fontFamily: "system-ui, sans-serif",
        maxWidth: "1000px",
        margin: "auto",
        position: "relative",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Harsha’s Blog 🌿</h1>
        <p style={{ color: "#666" }}>
          A space where I share my projects, learning journeys, and experiments with AI ✨
        </p>
      </header>

      {/* Grid of posts */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2rem",
        }}
      >
        {posts.map((post) => (
          <div
            key={post.slug}
            onClick={() => openPost(post.slug)}
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              cursor: "pointer",
              backgroundColor: "#fff",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
            )}
            <div style={{ padding: "1rem" }}>
              <h2
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  marginBottom: "0.5rem",
                  color: "#007F5F",
                }}
              >
                {post.title}
              </h2>
              <p style={{ color: "#666", marginBottom: "0.5rem" }}>{post.date}</p>
              <p style={{ color: "#333", fontSize: "0.95rem" }}>{post.preview}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Modal overlay for expanded post */}
      {expandedPost && (
        <div
          onClick={closePost}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            style={{
              backgroundColor: "#fff",
              padding: "2rem",
              borderRadius: "16px",
              maxWidth: "700px",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
            }}
          >
            <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem", color: "#007F5F" }}>
              {expandedPost.title}
            </h1>
            <p style={{ color: "#555", marginBottom: "1.5rem" }}>{expandedPost.date}</p>
            <div
              style={{
                lineHeight: "1.8",
                fontSize: "1.1rem",
                color: "#333",
                whiteSpace: "pre-line",
              }}
            >
              {expandedPost.content}
            </div>
            <button
              onClick={closePost}
              style={{
                marginTop: "1.5rem",
                padding: "0.5rem 1rem",
                backgroundColor: "#007F5F",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
