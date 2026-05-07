import type { AdminNavigationSection } from "@/types/navigation";

export const adminNavigation: AdminNavigationSection[] = [
  {
    title: "Content",
    items: [
      { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
      { label: "Posts", href: "/admin/posts", icon: "FileText" },
      { label: "Projects", href: "/admin/projects", icon: "FolderKanban" },
      { label: "Project Requests", href: "/admin/project-requests", icon: "FileStack" },
      { label: "Contact Submissions", href: "/admin/contact-submissions", icon: "FileStack" },
      { label: "Invoices", href: "/admin/invoices", icon: "ReceiptText" },
      { label: "Pages", href: "/admin/pages", icon: "FileStack" },
      { label: "Menus", href: "/admin/menus", icon: "PanelsTopLeft" },
      { label: "Media", href: "/admin/media", icon: "Image" },
      { label: "Users", href: "/admin/users", icon: "Users" },
    ],
  },
  {
    title: "System",
    items: [
      { label: "SEO", href: "/admin/seo", icon: "Globe2" },
      { label: "Settings", href: "/admin/settings", icon: "Settings" },
      { label: "Analytics", href: "/admin/analytics", icon: "BarChart3" },
    ],
  },
];
