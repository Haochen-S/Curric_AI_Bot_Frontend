import React from "react";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";

export default function SafeMarkdown({ content }) {
  return (
    <ReactMarkdown
      rehypePlugins={[rehypeSanitize]}
      components={{
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#2563eb", textDecoration: "underline" }}
          >
            {children}
          </a>
        ),
        h3: ({ children }) => (
          <div
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              margin: "6px 0 4px",
            }}
          >
            {children}
          </div>
        ),
        p: ({ children }) => (
          <p style={{ marginBottom: "6px", lineHeight: 1.5 }}>{children}</p>
        ),
        li: ({ children }) => (
          <li style={{ marginBottom: "4px", lineHeight: 1.5 }}>{children}</li>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
