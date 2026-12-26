import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Hung Tran",
  DESCRIPTION: "Hung Tran — DevOps Architect & Senior SRE. Kubernetes, AWS, Terraform/GitOps, and production AI/LLM infrastructure.",
  AUTHOR: "Hung Tran",
}

// Work Page
export const WORK: Page = {
  TITLE: "Work",
  DESCRIPTION: "Roles across infrastructure, DevOps, platform engineering, and SRE.",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "Blog",
  DESCRIPTION: "Notes on Kubernetes, platform engineering, and production AI infrastructure.",
}

// Projects Page
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "Selected architecture and platform work.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search posts and projects by keyword.",
}

// Links
export const LINKS: Links = [
  {
    TEXT: "Home",
    HREF: "/",
  },
  {
    TEXT: "Work",
    HREF: "/work",
  },
  {
    TEXT: "Blog",
    HREF: "/blog",
  },
  {
    TEXT: "Projects",
    HREF: "/projects",
  },
]

// Socials — GitHub and LinkedIn are taken from the current CV. Email and phone are omitted.
export const SOCIALS: Socials = [
  {
    NAME: "Github",
    ICON: "github",
    TEXT: "hungtran84",
    HREF: "https://github.com/hungtran84",
  },
  {
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "hung-tran-ba6b0a89",
    HREF: "https://www.linkedin.com/in/hung-tran-ba6b0a89",
  },
]
