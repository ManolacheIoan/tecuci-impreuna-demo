import type { Metadata } from "next";
export const metadata: Metadata = { title: "Ideea ta", robots: { index: false } };
export default function L({ children }: { children: React.ReactNode }) { return children; }
