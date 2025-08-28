export type Doc = {
  id: string;
  title: string;
  summary: string;
  status: "draft" | "published";
  content: string;
  tags: string[];
  updatedAt: string;
};

export const docs: Doc[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    summary: "How to create, structure, and publish docs in your workspace.",
    status: "published",
    tags: ["intro", "onboarding"],
    updatedAt: "2025-01-09",
    content: `# Getting Started
Welcome to your Documentation Portal.

## Creating a Document
Click "New Document" and begin with a clear title.

### Tips
Use headings (H1/H2/H3), lists, and code blocks for clarity.`,
  },
  {
    id: "design-system",
    title: "Design System",
    summary: "Typography, spacing, and UI components used in the app.",
    status: "draft",
    tags: ["design"],
    updatedAt: "2025-01-12",
    content: `# Design System
This document outlines the core design tokens and components.

## Typography
We use a clean sans-serif for readability.`,
  },
  {
    id: "api-conventions",
    title: "API Conventions",
    summary: "Naming, error formats, and pagination patterns.",
    status: "published",
    tags: ["api"],
    updatedAt: "2025-01-14",
    content: `# API Conventions
All endpoints are RESTful and return JSON.

## Errors
We use standard HTTP status codes.`,
  },
];

export const uploads = [
  {
    id: "u1",
    name: "Product-Overview.pdf",
    size: "1.2 MB",
    uploadedAt: "2025-01-10",
  },
  {
    id: "u2",
    name: "Design-Tokens.json",
    size: "24 KB",
    uploadedAt: "2025-01-11",
  },
  {
    id: "u3",
    name: "Architecture-Diagram.png",
    size: "640 KB",
    uploadedAt: "2025-01-12",
  },
];
