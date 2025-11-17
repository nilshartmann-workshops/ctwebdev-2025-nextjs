import "../styles.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donutigam",
  description: "Donutigram - Next.js edition",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>donutigram Next.js</title>
        {/*

        NOTE:
        Next.js has built-in support for both optimized Image and Font handling.
         -> In a "real" application I would consider using this built-in features
        */}
        <link href="/fonts/google-fonts.css" rel="stylesheet" />
        <link href="/fontawesome/css/fontawesome.css" rel="stylesheet" />
        <link href="/fontawesome/css/brands.css" rel="stylesheet" />
        <link href="/fontawesome/css/regular.css" rel="stylesheet" />
        <link href="/fontawesome/css/solid.css" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className={"Root"}>
        {children}
      </body>
    </html>
  );
}
