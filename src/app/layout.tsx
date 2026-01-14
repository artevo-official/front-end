import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next"
import AppProviders from "./provider";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "Artevo — Art, Stories, and Creative Expression",
        template: "%s | Artevo",
    },
    description:
        "Artevo is a curated art and storytelling platform where creators share artworks, narratives, and creative journeys. Explore visual art, personal stories, and meaningful expressions.",
    applicationName: "Artevo",
    keywords: [
        "Artevo",
        "art platform",
        "storytelling",
        "digital art",
        "creative writing",
        "artist portfolio",
        "visual storytelling",
        "art community",
    ],
    authors: [{ name: "Artevo" }],
    creator: "Artevo",
    publisher: "Artevo",
    metadataBase: new URL("https://artevo.app"),
    openGraph: {
        title: "Artevo — Art & Storytelling Platform",
        description:
            "A digital sanctuary for art and storytelling. Discover artworks, personal narratives, and creative journeys on Artevo.",
        siteName: "Artevo",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Artevo — Art & Storytelling",
        description:
            "A curated space for artists and storytellers to share meaningful creative works.",
    },
};


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={cn('antialiased', geistSans.variable, geistMono.variable)}
            >
                <AppProviders>
                    {children}
                </AppProviders>
                <Analytics />
            </body>
        </html>
    );
}
