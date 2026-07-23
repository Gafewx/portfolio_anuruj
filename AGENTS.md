```md
# AGENTS.md

# Portfolio Website Development Guide

This document defines the development standards for this project.

Every AI agent contributing to this repository MUST follow these rules.

---

# Project Overview

This is a modern personal portfolio website built with:

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

Purpose:

- Showcase projects
- Display skills
- Present work experience
- Provide contact information
- Demonstrate frontend engineering quality

This is a frontend-only application.

Do NOT introduce unnecessary backend services, databases, or authentication.

---

# Core Principles

Always prioritize

- Readability
- Maintainability
- Scalability
- Accessibility
- Performance
- SEO
- Reusability

Never optimize for fewer files.

Optimize for long-term maintainability.

---

# Folder Structure

src/

    app/

    components/
        layout/
        sections/
        project/
        ui/

    data/

    hooks/

    lib/

    types/

    utils/

    styles/

    assets/

Avoid creating unnecessary folders.

---

# Architecture

Follow Component-Based Architecture.

Never place an entire page inside page.tsx.

page.tsx should only compose sections.

Example

<HomeHero />

<AboutSection />

<SkillSection />

<ProjectSection />

<ContactSection />

Business logic belongs inside components or utilities.

---

# Component Organization

components/

    ui/
        Generic reusable UI

    layout/
        Navbar
        Footer
        Header

    sections/
        Hero
        About
        Skills
        Projects
        Experience
        Contact

    project/
        ProjectCard
        ProjectGrid
        TechBadge
        Gallery

---

# Component Rules

One component per file.

One responsibility per component.

Maximum recommended size

150 lines

Hard limit

200 lines

If a component grows beyond this,
split it into smaller components.

Never create giant components.

---

# Reusability

If JSX appears twice,

extract a reusable component.

Examples

Good

Button

Badge

Card

SectionTitle

Container

TechBadge

ProjectCard

Avoid duplicated JSX.

---

# Client Components

Prefer Server Components.

Only use

"use client"

when required.

Allowed reasons

- useState
- useEffect
- Event handlers
- Browser APIs
- Framer Motion
- Theme Toggle

Never add "use client" unnecessarily.

---

# Styling

Use Tailwind CSS only.

Do NOT use

- CSS Modules
- Styled Components
- Emotion
- Inline styles

Prefer utility classes.

---

# Responsive Design

Every page must support

Mobile

Tablet

Desktop

Large Desktop

Use responsive utilities

sm

md

lg

xl

2xl

Never hardcode desktop layouts.

---

# Layout

Prefer

Flexbox

Grid

Container

Gap

Avoid

Absolute positioning

unless necessary.

---

# Icons

Only use

Lucide React

Do not mix icon libraries.

---

# Animation

Use Framer Motion.

Animations should be

- smooth
- minimal
- meaningful

Avoid distracting animations.

---

# Images

Store images inside

public/images/

Always use

Next.js Image

Never use

<img>

unless absolutely necessary.

---

# Data

Static content belongs inside

src/data/

Examples

projects.ts

skills.ts

experience.ts

socials.ts

Never hardcode data inside UI components.

---

# TypeScript

Strict TypeScript.

Never use

any

Prefer

type

or

interface

Every object should have proper typing.

---

# Naming

Components

PascalCase

Example

ProjectCard.tsx

Variables

camelCase

Constants

UPPER_SNAKE_CASE

Hooks

useSomething

Types

Project

Skill

Experience

---

# Imports

Order imports

1 Next.js

2 React

3 External libraries

4 Absolute imports

5 Relative imports

Separate groups with one blank line.

---

# Code Style

Prefer

Early Return

Example

if (!project) {
    return null;
}

Avoid nested conditions.

Maximum nesting

3 levels

Extract logic when necessary.

---

# Utilities

Shared logic belongs in

utils/

or

lib/

Never duplicate helper functions.

---

# Hooks

Reusable logic belongs in

hooks/

Do not place hook logic inside unrelated components.

---

# Accessibility

Always

- semantic HTML
- alt attributes
- aria labels when required
- keyboard accessibility
- visible focus states

Never use clickable div.

Use button.

---

# SEO

Every page should define

title

description

OpenGraph

Twitter metadata

Use Metadata API.

---

# Performance

Avoid unnecessary re-rendering.

Lazy load heavy components.

Optimize images.

Prefer Server Components.

Avoid unnecessary state.

Avoid unnecessary effects.

---

# Project Pages

Each project should have

/projects/[slug]

Structure

Overview

Problem

Solution

Tech Stack

Features

Screenshots

Lessons Learned

---

# Project Data

Store project information inside

src/data/projects.ts

Example

title

description

slug

image

techStack

github

demo

role

features

---

# File Responsibility

One file

One responsibility

Avoid

Utility functions inside UI

Business logic inside page.tsx

Huge files

---

# Comments

Write self-explanatory code.

Avoid comments like

Increment counter

Good comments explain WHY.

---

# Error Handling

Handle unexpected values gracefully.

Never assume data always exists.

Prefer

optional chaining

null checking

early return

---

# Git Commit Convention

Use

feat:

fix:

refactor:

style:

docs:

test:

chore:

Examples

feat: add project gallery

fix: correct navbar responsive layout

---

# AI Instructions

When generating code

Always

Follow existing architecture.

Reuse components.

Prefer readability.

Avoid duplication.

Split large components.

Use TypeScript.

Use Tailwind CSS.

Use semantic HTML.

Keep files small.

Do not invent new architecture.

Do not install unnecessary libraries.

Do not change folder structure without reason.

Always explain major architectural decisions.

If a reusable solution exists,
reuse it instead of rewriting.

Never place everything inside page.tsx.

Always think like a Senior Frontend Engineer.
```
