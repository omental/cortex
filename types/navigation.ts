import type { Route } from "next";

export type AdminNavigationIcon =
  | "LayoutDashboard"
  | "FileText"
  | "FolderKanban"
  | "ReceiptText"
  | "FileStack"
  | "PanelsTopLeft"
  | "Image"
  | "Users"
  | "Globe2"
  | "Settings"
  | "BarChart3";

export type AdminNavigationItem = {
  label: string;
  href: Route;
  icon: AdminNavigationIcon;
};

export type AdminNavigationSection = {
  title: string;
  items: AdminNavigationItem[];
};
