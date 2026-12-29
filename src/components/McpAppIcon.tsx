import { memo } from 'react';

export type McpAppId =
  | 'github'
  | 'slack'
  | 'notion'
  | 'linear'
  | 'figma'
  | 'gmail'
  | 'gdrive'
  | 'hubspot'
  | 'jira'
  | 'stripe'
  | 'supabase'
  | 'postgres'
  | 'cloudflare'
  | 'vercel'
  | 'sentry'
  | 'airtable'
  | 'gcalendar'
  | 'asana'
  | 'discord'
  | 'zapier'
  | 'shopify'
  | 'intercom'
  | 'zendesk'
  | 'confluence'
  | 'postman'
  | 'mongodb'
  | 'dropbox';

interface McpAppIconProps {
  id: McpAppId;
  className?: string;
}

/**
 * Crisp official SVG brand marks for real MCP-connectable external apps.
 * Zero external network calls, theme-aware in Light & Dark modes.
 */
export const McpAppIcon = memo(function McpAppIcon({
  id,
  className = 'w-7 h-7 sm:w-8 sm:h-8',
}: McpAppIconProps) {
  switch (id) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-[#181717] dark:text-[#F7F4F0]`} fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );

    case 'slack':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M6.2 15.1a2.1 2.1 0 1 1-2.1-2.1h2.1v2.1Zm1.05 0a2.1 2.1 0 1 1 4.2 0v5.25a2.1 2.1 0 1 1-4.2 0V15.1Z" fill="#E01E5A" />
          <path d="M9.35 6.2a2.1 2.1 0 1 1 2.1-2.1v2.1h-2.1Zm0 1.05a2.1 2.1 0 1 1 0 4.2H4.1a2.1 2.1 0 1 1 0-4.2h5.25Z" fill="#36C5F0" />
          <path d="M18.25 9.35a2.1 2.1 0 1 1 2.1 2.1h-2.1v-2.1Zm-1.05 0a2.1 2.1 0 1 1-4.2 0V4.1a2.1 2.1 0 1 1 4.2 0v5.25Z" fill="#2EB67D" />
          <path d="M15.1 18.25a2.1 2.1 0 1 1-2.1 2.1v-2.1h2.1Zm0-1.05a2.1 2.1 0 1 1 0-4.2h5.25a2.1 2.1 0 1 1 0 4.2H15.1Z" fill="#ECB22E" />
        </svg>
      );

    case 'notion':
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-[#191919] dark:text-[#F7F4F0]`} fill="none" aria-hidden="true">
          <path
            d="M4.6 4.8 15.4 3.4c1-.1 1.3.1 2 .6l2.6 1.8c.4.3.5.5.5.9v12.8c0 .8-.3 1.3-1.2 1.4L7.2 21.6c-.7.1-1.1-.1-1.5-.6L3.6 18.2c-.3-.5-.5-.9-.5-1.4V6.1c0-.7.3-1.2 1.5-1.3Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 17.4V9.9l5.3 7.5h1.5V9.1h-1.4v5.7l-4.2-5.7H8v8.3h1.4Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'linear':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.2" fill="#5E6AD2" />
          <path d="M3.9 14.3 9.7 20.1M3.2 11.4 12.6 20.8M4.8 8.7 15.3 19.2" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M8.5 2h3.5v6.6H8.5a3.3 3.3 0 1 1 0-6.6Z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.3 3.3 0 1 1 0 6.6H12V2Z" fill="#FF7262" />
          <path d="M12 11.9a3.3 3.3 0 1 1 6.6 0 3.3 3.3 0 0 1-6.6 0Z" fill="#1ABCFE" />
          <path d="M8.5 8.6H12v6.6H8.5a3.3 3.3 0 1 1 0-6.6Z" fill="#A259FF" />
          <path d="M8.5 15.2H12v3.3a3.3 3.3 0 1 1-3.5-3.3Z" fill="#0ACF83" />
        </svg>
      );

    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M2.5 7.4v11.1c0 .83.67 1.5 1.5 1.5h2.4v-8.8L2.5 7.4Z" fill="#4285F4" />
          <path d="M21.5 7.4v11.1c0 .83-.67 1.5-1.5 1.5h-2.4v-8.8l3.9-3.8Z" fill="#34A853" />
          <path d="M17.6 11.2V20h2.4c.83 0 1.5-.67 1.5-1.5V7.4l-3.9 3.8Z" fill="#34A853" />
          <path d="M17.6 5.2v6l3.9-3.8V6.1c0-1.6-1.85-2.5-3.1-1.5l-.8.6Z" fill="#FBBC04" />
          <path d="M6.4 11.2v-6l5.6 4.2 5.6-4.2v6L12 15.4l-5.6-4.2Z" fill="#EA4335" />
          <path d="M2.5 6.1v1.3l3.9 3.8v-6l-.8-.6C4.35 3.6 2.5 4.5 2.5 6.1Z" fill="#C5221F" />
        </svg>
      );

    case 'gdrive':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M8.4 3.5h7.2l6.2 10.7-3.6 6.3H14l3.6-6.3L11.4 3.5H8.4Z" fill="#FBBC04" />
          <path d="M8.4 3.5 2.2 14.2l3.6 6.3 6.2-10.7-3.6-6.3Z" fill="#0F9D58" />
          <path d="M5.8 20.5h12.4l3.6-6.3H9.4l-3.6 6.3Z" fill="#4285F4" />
        </svg>
      );

    case 'hubspot':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="15.3" cy="12.2" r="3.8" stroke="#FF7A59" strokeWidth="2.4" />
          <path d="M15.3 8.4V5.2M18.6 10.4l2.1-1.2M12.2 14.2l-3.4 2.1M15.3 16v2.7" stroke="#FF7A59" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="15.3" cy="4.2" r="1.7" fill="#FF7A59" />
          <circle cx="21" cy="8.7" r="1.4" fill="#FF7A59" />
          <circle cx="6.8" cy="17.5" r="2.3" fill="#FF7A59" />
          <circle cx="15.3" cy="19.6" r="1.4" fill="#FF7A59" />
          <path d="M12.1 10.4 8.2 8.2" stroke="#FF7A59" strokeWidth="2" strokeLinecap="round" />
          <circle cx="6.9" cy="7.4" r="1.6" fill="#FF7A59" />
        </svg>
      );

    case 'jira':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M20.6 3.4H11.5c0 2.3 1.9 4.2 4.2 4.2h1.7v1.7c0 2.3 1.9 4.2 4.2 4.2V4.4a1 1 0 0 0-1-1Z" fill="#2684FF" />
          <path d="M16.1 7.9H7c0 2.3 1.9 4.2 4.2 4.2h1.7v1.7c0 2.3 1.9 4.2 4.2 4.2V8.9a1 1 0 0 0-1-1Z" fill="#0065FF" />
          <path d="M11.6 12.4H2.5c0 2.3 1.9 4.2 4.2 4.2h1.7v1.7c0 2.3 1.9 4.2 4.2 4.2v-9.1a1 1 0 0 0-1-1Z" fill="#0052CC" />
        </svg>
      );

    case 'stripe':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.2" fill="#635BFF" />
          <path
            d="M11.2 9.5c0-.66.56-.94 1.44-.94 1.28 0 2.88.39 4.14 1.08V6.18A10.7 10.7 0 0 0 12.64 5.4c-3.36 0-5.6 1.75-5.6 4.66 0 4.53 6.23 3.81 6.23 5.76 0 .78-.68 1.03-1.62 1.03-1.4 0-3.2-.58-4.61-1.36v3.52c1.56.67 3.15.96 4.61.96 3.44 0 5.8-1.7 5.8-4.65-.02-4.88-6.25-4.01-6.25-5.82Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M13.3 21.1c-.55.69-1.66.31-1.67-.58L11.4 13h8.45c1.12 0 1.74 1.3 1.03 2.17L13.3 21.1Z"
            fill="#3ECF8E"
          />
          <path
            d="M10.7 2.9c.55-.69 1.66-.31 1.67.58L12.6 11H4.15c-1.12 0-1.74-1.3-1.03-2.17L10.7 2.9Z"
            fill="#24B47E"
          />
        </svg>
      );

    case 'postgres':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M17.8 4.4c-1.5-.9-3.6-.7-5.3.2-1.5-.8-3.6-.9-5.2-.1-2.5 1.3-3.5 4.4-2.5 7.9.6 2 1.9 3.6 3.4 4.4.7.4 1.3.4 1.8.2v2.4c0 1.3.9 2.1 2.1 2.1 1.4 0 2.3-1 2.4-2.5l.1-1.3c.8.3 1.7.4 2.6.1 2.3-.8 3.6-3.8 3.5-7.4-.1-2.8-1.1-5-2.9-6Z"
            fill="#336791"
          />
          <circle cx="9.6" cy="9.5" r="1.15" fill="#FFFFFF" />
          <path d="M12.2 12.2c.2 2.4.1 5.2-.1 6.8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M15.4 7.8c1.6.9 2.1 3.3 1.6 5.6" stroke="#8FB8DE" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M16.9 16.5H6.1a3.4 3.4 0 0 1-.4-6.78 4.9 4.9 0 0 1 9.48-1.05 3.6 3.6 0 0 1 4.65 3.43 3.4 3.4 0 0 1-2.93 4.4Z"
            fill="#F38020"
          />
          <path d="M17.5 16.5h2.6a2.3 2.3 0 0 0 .3-4.58 3.1 3.1 0 0 0-3.32 1.28l.42 3.3Z" fill="#FAAE40" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-[#141312] dark:text-[#F7F4F0]`} fill="currentColor" aria-hidden="true">
          <path d="M12 3.5 21.8 20H2.2L12 3.5Z" />
        </svg>
      );

    case 'sentry':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M13.2 4.3a1.4 1.4 0 0 0-2.4 0L3.3 17.3a1.4 1.4 0 0 0 1.2 2.1h2.4a6.4 6.4 0 0 1 1.6-2.2H6.4L12 7.5l6.8 11.7h-3a9.2 9.2 0 0 0-4.9-8.1l-1.1 1.9a7 7 0 0 1 3.8 6.2h5.9a1.4 1.4 0 0 0 1.2-2.1L13.2 4.3Z"
            fill="#362D59"
            className="dark:fill-[#A79BFF]"
          />
          <path d="M8.7 13.7a4.6 4.6 0 0 1 2.4 4.1h-2.1a2.5 2.5 0 0 0-1.2-2.2l.9-1.9Z" fill="#362D59" className="dark:fill-[#A79BFF]" />
        </svg>
      );

    case 'airtable':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M11.4 3.7 3.6 6.9a.7.7 0 0 0 0 1.3l7.8 3.2c.4.16.84.16 1.24 0l7.76-3.2a.7.7 0 0 0 0-1.3l-7.76-3.2a1.6 1.6 0 0 0-1.24 0Z" fill="#FCB400" />
          <path d="M12.8 13.1v7.1a.7.7 0 0 0 .97.64l7.6-3.15a.7.7 0 0 0 .43-.65v-7.1a.7.7 0 0 0-.97-.64l-7.6 3.15a.7.7 0 0 0-.43.65Z" fill="#18BFFF" />
          <path d="M11.2 13.4 3.4 9.9a.7.7 0 0 0-.99.64v6.6a.9.9 0 0 0 .54.83l7.3 3.25a.7.7 0 0 0 .95-.65v-7.17Z" fill="#F82B60" />
        </svg>
      );

    case 'gcalendar':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.4" fill="#FFFFFF" stroke="#4285F4" strokeWidth="2.1" />
          <path d="M3 16.5V6.4A3.4 3.4 0 0 1 6.4 3H17.6A3.4 3.4 0 0 1 21 6.4V8H3V16.5Z" fill="#4285F4" />
          <path d="M17 21h.6a3.4 3.4 0 0 0 3.4-3.4V17h-4v4Z" fill="#EA4335" />
          <path d="M21 8v9h-3V8h3Z" fill="#FBBC04" />
          <path d="M6.4 21H17v-3H3v-.4A3.4 3.4 0 0 0 6.4 21Z" fill="#34A853" />
          <text x="12" y="16.2" textAnchor="middle" fill="#1967D2" fontSize="8.2" fontWeight="700" fontFamily="system-ui, sans-serif">
            31
          </text>
        </svg>
      );

    case 'asana':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="7.4" r="3.6" fill="#F06A6A" />
          <circle cx="6.9" cy="15.9" r="3.6" fill="#F06A6A" />
          <circle cx="17.1" cy="15.9" r="3.6" fill="#F06A6A" />
        </svg>
      );

    case 'discord':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M19.5 5.6a16.8 16.8 0 0 0-4.2-1.3c-.18.32-.39.76-.54 1.1a15.5 15.5 0 0 0-5.52 0c-.15-.34-.36-.78-.54-1.1a16.8 16.8 0 0 0-4.2 1.3C1.84 9.57 1.12 13.45 1.48 17.27a17 17 0 0 0 5.14 2.6c.42-.57.79-1.18 1.1-1.83-.6-.23-1.18-.51-1.72-.84.14-.11.29-.22.42-.33 3.31 1.54 6.91 1.54 10.18 0 .14.12.28.23.42.33-.54.33-1.12.61-1.72.84.31.65.68 1.26 1.1 1.83a17 17 0 0 0 5.14-2.6c.42-4.43-.72-8.27-3.04-11.67ZM8.6 14.9c-1 0-1.83-.92-1.83-2.05 0-1.13.81-2.05 1.83-2.05s1.85.92 1.83 2.05c0 1.13-.81 2.05-1.83 2.05Zm6.8 0c-1 0-1.83-.92-1.83-2.05 0-1.13.81-2.05 1.83-2.05s1.85.92 1.83 2.05c0 1.13-.81 2.05-1.83 2.05Z"
            fill="#5865F2"
          />
        </svg>
      );

    case 'zapier':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"
            stroke="#FF4F00"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
        </svg>
      );

    case 'shopify':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M17.9 6.6a.5.5 0 0 0-.48-.44l-1.9-.12-1.35-1.33c-.12-.12-.36-.08-.46-.05-.01 0-.25.08-.65.2-.39-1.12-1.08-2.16-2.3-2.16h-.1c-.34-.42-.78-.6-1.15-.6-2.85 0-4.21 3.56-4.64 5.38l-2.04.63c-.63.2-.65.22-.73.81-.06.45-1.7 13.1-1.7 13.1L14.9 22l5.7-1.4s-2.66-13.56-2.7-14Z" fill="#95BF47" />
          <path d="M17.4 6.16l-1.9-.12-1.35-1.33c-.05-.05-.12-.07-.18-.08V22l5.7-1.4-2.27-14.44Z" fill="#5E8E3E" />
          <path d="M12.3 10.6c-.48-.24-1.08-.42-1.66-.42-.9 0-1.26.42-1.26.86 0 .78 1.66 1.05 1.66 2.66 0 1.38-.97 2.27-2.46 2.27-1.08 0-1.85-.46-2.15-.74l.38-1.27c.38.3.99.64 1.61.64.63 0 .97-.3.97-.74 0-.77-1.37-.96-1.37-2.55 0-1.32.92-2.46 2.68-2.46.78 0 1.4.2 1.8.43l-.2 1.32Z" fill="#FFFFFF" />
        </svg>
      );

    case 'intercom':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#1F8DED" />
          <path d="M7 8v5M9.5 6.8v6.8M12 6.4v7.2M14.5 6.8v6.8M17 8v5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.2 15.8c1.45 1.15 3.05 1.72 4.8 1.72s3.35-.57 4.8-1.72" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'zendesk':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M11.2 9.4v9.6H3.2l8-9.6Z" fill="#03363D" className="dark:fill-[#6BD3C0]" />
          <path d="M11.2 5a4 4 0 0 1-8 0h8Z" fill="#03363D" className="dark:fill-[#6BD3C0]" />
          <path d="M12.8 14.6V5h8l-8 9.6Z" fill="#03363D" className="dark:fill-[#6BD3C0]" />
          <path d="M12.8 19a4 4 0 0 1 8 0h-8Z" fill="#03363D" className="dark:fill-[#6BD3C0]" />
        </svg>
      );

    case 'confluence':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M3.7 16.3c-.28.46-.6.98-.86 1.4a.8.8 0 0 0 .28 1.09l4.2 2.57a.8.8 0 0 0 1.1-.26c.22-.37.51-.86.84-1.42 1.48-2.46 2.97-2.16 5.64-.87l4.18 2a.8.8 0 0 0 1.07-.38l2-4.46a.8.8 0 0 0-.38-1.05c-.88-.42-2.64-1.26-4.2-2.01-5.64-2.74-10.42-2.55-13.87 3.39Z"
            fill="#2684FF"
          />
          <path
            d="M20.3 7.7c.28-.46.6-.98.86-1.4a.8.8 0 0 0-.28-1.09L16.68 2.64a.8.8 0 0 0-1.1.26c-.22.37-.51.86-.84 1.42-1.48 2.46-2.97 2.16-5.64.87l-4.18-2a.8.8 0 0 0-1.07.38l-2 4.46a.8.8 0 0 0 .38 1.05c.88.42 2.64 1.26 4.2 2.01 5.64 2.74 10.42 2.55 13.87-3.39Z"
            fill="#0052CC"
          />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.8" fill="#FF6C37" />
          <path d="M14.7 8.4 9.2 13.9l2.4 2.4 5.5-5.5a1.7 1.7 0 0 0-2.4-2.4Z" fill="#FFFFFF" />
          <path d="M8.3 14.8 6.8 17.5l2.7-1.5-1.2-1.2Z" fill="#FFD3C2" />
          <circle cx="14.5" cy="10.2" r="1.05" fill="#FF6C37" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12.3 2.5c-.22-.35-.5-.35-.72 0-.7 1.12-5.18 6.18-5.18 11.45 0 3.38 2.38 5.95 4.95 6.85l.3 1.45h.7l.3-1.45c2.57-.9 4.95-3.47 4.95-6.85 0-5.27-4.48-10.33-5.3-11.45Z"
            fill="#00ED64"
          />
          <path
            d="M12 2.25v19.95h.35l.3-1.45c2.57-.9 4.95-3.47 4.95-6.85 0-5.27-4.48-10.33-5.3-11.45-.1-.15-.2-.2-.3-.2Z"
            fill="#00A35C"
          />
          <path d="M12 12.2v8.8" stroke="#FFFFFF" strokeWidth="1.05" strokeLinecap="round" opacity="0.8" />
        </svg>
      );

    case 'dropbox':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M7.4 3.6 2 7.1l5.4 3.5L12 7.1 7.4 3.6Z" fill="#0061FF" />
          <path d="M16.6 3.6 12 7.1l4.6 3.5L22 7.1l-5.4-3.5Z" fill="#0061FF" />
          <path d="M2 14.1l5.4 3.5 4.6-3.5-4.6-3.5L2 14.1Z" fill="#0061FF" />
          <path d="M16.6 10.6 12 14.1l4.6 3.5 5.4-3.5-5.4-3.5Z" fill="#0061FF" />
          <path d="M12 15.2 7.4 18.7l4.6 3 4.6-3-4.6-3.5Z" fill="#0061FF" />
        </svg>
      );
  }
});
