import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "Der Hacker mit der weißen Weste";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Wie angreifbar sind Ihre Systeme? Automatisierter KI-Check von außen für Geschäftsführung und ISB im Mittelstand. Ab 99 Euro zzgl. USt. Sie zahlen nur, wenn Sie zufrieden sind.",
      },
      { property: "og:title", content: "Wie angreifbar sind Ihre Systeme?" },
      {
        property: "og:description",
        content:
          "Automatisierter KI-Check von außen für Geschäftsführung und ISB im Mittelstand. Ab 99 Euro zzgl. USt. Sie zahlen nur, wenn Sie zufrieden sind.",
      },
      { property: "og:image", content: "/og.jpg" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "de_DE" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Wie angreifbar sind Ihre Systeme?" },
      {
        name: "twitter:description",
        content:
          "Automatisierter KI-Check von außen für Geschäftsführung und ISB im Mittelstand. Ab 99 Euro zzgl. USt.",
      },
      { name: "twitter:image", content: "/og.jpg" },
      { name: "theme-color", content: "#F9315F" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@500;600;700&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="de" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
