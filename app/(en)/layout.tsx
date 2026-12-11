import type { Metadata } from "next"
import type { ReactNode } from "react"
import "../globals.css"
import { RootShell } from "@/components/root-shell"
import { baseMetadata } from "@/lib/root-metadata"

export const metadata: Metadata = baseMetadata

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>
}
