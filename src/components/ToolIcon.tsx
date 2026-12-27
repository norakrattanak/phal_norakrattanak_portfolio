interface ToolIconProps {
  name: string;
  size?: "sm" | "md";
}

export function ToolIcon({ name, size = "md" }: ToolIconProps) {
  const box =
    size === "sm"
      ? "h-6 w-6 rounded-md text-[10px]"
      : "h-9 w-9 rounded-xl text-xs";
  const svg = size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";

  switch (name) {
    // AI & Automation
    case "Gemini":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center ${box}`}
          style={{
            background: "linear-gradient(135deg, #1d4ed8 0%, #6366f1 55%, #06b6d4 100%)",
          }}
        >
          <svg viewBox="0 0 24 24" className={`${svg} text-white`} fill="currentColor">
            <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z" />
          </svg>
        </span>
      );

    case "ChatGPT":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#10a37f] text-white ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="none" stroke="currentColor" strokeWidth="1.9">
            <circle cx="12" cy="12" r="3.2" />
            <path d="M12 3.5c2.2 0 4 1.8 4 4v1.5M20.5 12c0 2.2-1.8 4-4 4H15M12 20.5c-2.2 0-4-1.8-4-4V15M3.5 12c0-2.2 1.8-4 4-4H9" strokeLinecap="round" />
            <path d="M18 6c1.5 1.5 1.5 4 0 5.5M18 18c-1.5 1.5-4 1.5-5.5 0M6 18c-1.5-1.5-1.5-4 0-5.5M6 6c1.5-1.5 4-1.5 5.5 0" strokeLinecap="round" />
          </svg>
        </span>
      );

    case "Claude":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#d97757] text-white ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
          </svg>
        </span>
      );

    case "NotebookLM":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#1f2937] text-sky-300 ring-1 ring-white/15 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 17a8 8 0 0 1 16 0" />
            <path d="M7.5 17a4.5 4.5 0 0 1 9 0" />
            <circle cx="12" cy="17" r="1.5" fill="currentColor" stroke="none" />
          </svg>
        </span>
      );

    case "Midjourney":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#111827] text-white ring-1 ring-white/15 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M4 17h16l-2 3H6l-2-3Z" />
            <path d="M12 4v13M12 5c3.5 2 5 5.5 5.5 10H12M12 7c-2.8 1.6-4.2 4.5-4.5 8H12" />
          </svg>
        </span>
      );

    case "Kling / Runway":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-black ring-1 ring-white/15 ${box}`}
        >
          <img
            src="/media/icons/kling.png"
            alt="Kling AI"
            className="h-full w-full object-contain p-1"
          />
        </span>
      );

    case "Higgsfield AI":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#d4ff00] ring-1 ring-black/10 ${box}`}
        >
          <img
            src="/media/icons/higgsfield.png"
            alt="Higgsfield AI"
            className="h-full w-full object-cover"
          />
        </span>
      );

    case "Antigravity":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white ring-1 ring-black/10 ${box}`}
        >
          <img
            src="/media/icons/antigravity.svg"
            alt="Google Antigravity"
            className="h-full w-full object-contain p-0.5"
          />
        </span>
      );

    // Video, Photo & Design
    case "DaVinci Resolve":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#141824] ring-1 ring-white/15 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg}>
            <circle cx="12" cy="7.5" r="3.6" fill="#ef4444" />
            <circle cx="8" cy="14.8" r="3.6" fill="#22c55e" />
            <circle cx="16" cy="14.8" r="3.6" fill="#3b82f6" />
          </svg>
        </span>
      );

    case "Adobe Premiere Pro":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#00005b] font-extrabold tracking-tight text-[#9999ff] ring-1 ring-[#9999ff]/40 ${box}`}
        >
          Pr
        </span>
      );

    case "After Effects":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#00005b] font-extrabold tracking-tight text-[#d291ff] ring-1 ring-[#d291ff]/40 ${box}`}
        >
          Ae
        </span>
      );

    case "Lightroom":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#001e36] font-extrabold tracking-tight text-[#31a8ff] ring-1 ring-[#31a8ff]/40 ${box}`}
        >
          Lr
        </span>
      );

    case "Photoshop":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#001e36] font-extrabold tracking-tight text-[#31a8ff] ring-1 ring-[#31a8ff]/40 ${box}`}
        >
          Ps
        </span>
      );

    case "CapCut":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white ring-1 ring-black/10 ${box}`}
        >
          <img
            src="/media/icons/capcut.png"
            alt="CapCut"
            className="h-full w-full object-contain p-1"
          />
        </span>
      );

    case "Canva":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center font-serif font-extrabold italic text-white ${box}`}
          style={{
            background: "linear-gradient(135deg, #00c4cc 0%, #7d2ae8 100%)",
          }}
        >
          C
        </span>
      );

    case "Twinmotion":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white ring-1 ring-black/10 ${box}`}
        >
          <img
            src="/media/icons/twinmotion.png"
            alt="Twinmotion"
            className="h-full w-full object-contain p-1"
          />
        </span>
      );

    case "Blender":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#18181b] ring-1 ring-white/15 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg}>
            <path d="M12.2 6.5l3.8 3.2A5.2 5.2 0 1 1 8.8 15l-3.6 2.8" fill="none" stroke="#ea7600" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5.2 11.5h5.2" stroke="#ea7600" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="13.8" cy="14" r="3.4" fill="none" stroke="#ea7600" strokeWidth="2" />
            <circle cx="13.8" cy="14" r="1.6" fill="#265787" />
          </svg>
        </span>
      );

    case "DJI Fly":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#18181b] font-black tracking-tighter text-white ring-1 ring-white/20 ${box}`}
        >
          DJI
        </span>
      );

    // Marketing, Ops & Web
    case "Meta Business Suite":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center text-white ${box}`}
          style={{
            background: "linear-gradient(135deg, #0081fb 0%, #0064e0 100%)",
          }}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 14.5c0-3.2 2-6 3.8-6 1.7 0 2.8 1.8 3.7 3.5.9-1.7 2-3.5 3.7-3.5 1.8 0 3.8 2.8 3.8 6 0 2-1.1 3-2.5 3-1.6 0-2.8-1.5-5-4.8-2.2 3.3-3.4 4.8-5 4.8-1.4 0-2.5-1-2.5-3Z" />
          </svg>
        </span>
      );

    case "TikTok Ads Manager":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#09090b] text-white ring-1 ring-white/20 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="currentColor">
            <path d="M14.5 4h2.6c.3 2 1.6 3.3 3.4 3.6v2.6c-1.3-.1-2.5-.5-3.4-1.2v5.7a5.2 5.2 0 1 1-4.5-5.1v2.7a2.6 2.6 0 1 0 1.9 2.5V4Z" />
          </svg>
        </span>
      );

    case "Google Ads":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#111827] ring-1 ring-white/15 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg}>
            <path d="M4.5 17.5L10.5 6.5a2 2 0 0 1 3.5 2L8 19.5a2 2 0 0 1-3.5-2Z" fill="#fbbc04" />
            <path d="M13.5 6.5l6 11a2 2 0 0 1-3.5 2l-6-11a2 2 0 0 1 3.5-2Z" fill="#4285f4" />
            <circle cx="6.5" cy="18.2" r="2.2" fill="#34a853" />
          </svg>
        </span>
      );

    case "Google Analytics":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#1f2937] ring-1 ring-white/15 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg}>
            <rect x="15.5" y="4.5" width="4" height="15" rx="2" fill="#f9ab00" />
            <rect x="10" y="10" width="4" height="9.5" rx="2" fill="#e37400" />
            <circle cx="6.5" cy="17.5" r="2.2" fill="#e37400" />
          </svg>
        </span>
      );

    case "Google Search Console":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#1d4ed8] text-white ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="5.5" />
            <path d="M15 15l4.5 4.5" />
          </svg>
        </span>
      );

    case "Trello":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#0079bf] text-white ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="currentColor">
            <rect x="5" y="5" width="5.8" height="13.5" rx="1.6" />
            <rect x="13.2" y="5" width="5.8" height="8.5" rx="1.6" />
          </svg>
        </span>
      );

    case "Notion":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-white font-serif font-black text-black ring-1 ring-black/15 ${box}`}
        >
          N
        </span>
      );

    case "Google Workspace":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-white ring-1 ring-black/10 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg}>
            <path d="M20.5 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h4.8c-.2 1.1-.9 2-1.8 2.6v2.2h2.9c1.7-1.6 2.6-3.9 2.6-6.6Z" fill="#4285F4" />
            <path d="M12 20.8c2.4 0 4.4-.8 5.9-2.1l-2.9-2.2c-.8.5-1.8.9-3 .9-2.3 0-4.3-1.5-5-3.6H4v2.3a8.9 8.9 0 0 0 8 4.7Z" fill="#34A853" />
            <path d="M7 13.8a5.3 5.3 0 0 1 0-3.6V7.9H4a8.9 8.9 0 0 0 0 8.2l3-2.3Z" fill="#FBBC05" />
            <path d="M12 6.6c1.3 0 2.5.4 3.4 1.3l2.5-2.5A8.9 8.9 0 0 0 4 7.9l3 2.3c.7-2.1 2.7-3.6 5-3.6Z" fill="#EA4335" />
          </svg>
        </span>
      );

    case "Telegram":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[#26a5e4] text-white ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="currentColor">
            <path d="M19.8 5.2L4.3 11.2c-1 .4-1 1.1-.2 1.3l4 1.2 1.5 4.7c.2.5.4.6.8.3l2.2-2.1 4.2 3.1c.8.4 1.3.2 1.5-.7l2.7-12.7c.2-1-.4-1.5-1.2-1.1Z" />
          </svg>
        </span>
      );

    case "Next.js / Tailwind":
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-black text-white ring-1 ring-white/25 ${box}`}
        >
          <svg viewBox="0 0 24 24" className={svg} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17V7l10 12V7" />
          </svg>
        </span>
      );

    default:
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center bg-[var(--accent-soft)] font-bold text-[var(--accent-bright)] ${box}`}
        >
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
