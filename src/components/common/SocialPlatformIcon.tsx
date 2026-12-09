import React from 'react';
import { Globe } from 'lucide-react';

interface SocialPlatformIconProps {
  platform: string;
  url?: string;
  className?: string;
}

export function SocialPlatformIcon({
  platform,
  url = '',
  className = 'h-4 w-4',
}: SocialPlatformIconProps) {
  const key = `${platform} ${url}`.toLowerCase();

  // Check Threads explicitly before Instagram (even if linked via instagram.com)
  if (platform.toLowerCase().includes('thread') || key.includes('threads.net')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M19.5 11.7c-.2-4.7-3.4-7.7-7.4-7.7-4.5 0-8.1 3.4-8.1 8s3.6 8 8.1 8c2.6 0 4.9-1 6.3-2.6" />
        <path d="M15.4 11.8c0-2.1-1.3-3.5-3.4-3.5-1.9 0-3.3 1.4-3.3 3.4 0 2 1.3 3.4 3.2 3.4 2.1 0 3.4-1.4 3.5-3.6 0-1.2.1-2.7 1.3-2.7 1.5 0 2.7 1.3 2.7 3 0 2.7-1.9 4.5-4.3 4.5" />
      </svg>
    );
  }

  if (key.includes('facebook') || key.includes('fb.com') || platform.toLowerCase() === 'fb') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }

  if (key.includes('instagram') || key.includes('insta')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (key.includes('youtube')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    );
  }

  if (key.includes('linkedin')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  if (key.includes('behance')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d="M8.8 11.4c1-.5 1.5-1.4 1.5-2.5 0-2-1.5-3.1-4.1-3.1H1v12.4h5.5c2.7 0 4.3-1.3 4.3-3.6 0-1.6-.7-2.7-2-3.2zM3.6 8h2.2c1.2 0 1.9.5 1.9 1.4s-.7 1.4-1.9 1.4H3.6V8zm2.4 8H3.6v-3.2H6c1.4 0 2.2.5 2.2 1.6S7.4 16 6 16zm11.2-9.5h-4.4v1.5h4.4V6.5zm2.4 5.7c0-2.9-1.8-4.8-4.5-4.8s-4.7 2-4.7 4.9c0 3 1.9 4.9 4.8 4.9 2.1 0 3.7-1 4.3-2.7h-2.3c-.4.6-1.1.9-1.9.9-1.3 0-2.1-.8-2.3-2.2h6.6v-1zm-6.8-.9c.3-1.2 1.1-1.9 2.2-1.9s1.9.7 2.1 1.9h-4.3z" />
      </svg>
    );
  }

  if (platform.toLowerCase() === 'x' || key.includes('twitter') || key.includes('x.com')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  return <Globe aria-hidden="true" className={className} />;
}
