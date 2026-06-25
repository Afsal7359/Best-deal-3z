import type { SiteSettings } from "@/lib/types";

// Social icons for the footer. Each renders only if its URL is set in settings.
export default function SocialIcons({ settings }: { settings: SiteSettings }) {
  const links = [
    {
      url: settings.social_instagram,
      label: "Instagram",
      path: (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </>
      ),
    },
    {
      url: settings.social_facebook,
      label: "Facebook",
      path: <path d="M14 9h3V5h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1Z" fill="currentColor" stroke="none" />,
    },
    {
      url: settings.social_youtube,
      label: "YouTube",
      path: (
        <>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="M10 9l5 3-5 3V9Z" fill="currentColor" stroke="none" />
        </>
      ),
    },
    {
      url: settings.social_x,
      label: "X",
      path: <path d="M4 4l16 16M20 4L4 20" />,
    },
  ].filter((l) => l.url && l.url.trim());

  if (links.length === 0) return null;

  return (
    <div className="flex items-center gap-3 mt-4">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          className="h-9 w-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {l.path}
          </svg>
        </a>
      ))}
    </div>
  );
}
