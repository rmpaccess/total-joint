// This page only renders when the user is at the root '/' URL
// The actual content is in app/[locale]/layout.tsx and app/[locale]/page.tsx

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
