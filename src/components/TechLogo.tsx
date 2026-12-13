import React from "react";

export type TechLogoId =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "laravel"
  | "php"
  | "mysql"
  | "git"
  | "flutter"
  | "android"
  | "c"
  | "java"
  | "rust"
  | "python"
  | "lua";

interface TechLogoProps {
  id: TechLogoId;
  className?: string;
}

export default function TechLogo({ id, className = "h-6 w-6" }: TechLogoProps) {
  switch (id) {
    case "html":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" fill="#E34F26" />
          <path d="M12 3.5v17l5.9-1.4L19.3 3.5H12z" fill="#EF652A" />
          <path
            d="M12 8.2H8.4l.2 2.4H12v2.3H6.5l.6 6.2 4.9 1.4v-2.4l-2.6-.7-.2-2h2.8v-2.3H12V8.2zm0 0h5.7l-.2 2.3H12V8.2zm0 4.7h5.3l-.5 5.4-4.8 1.3v-2.4l2.7-.7.2-1.4H12v-2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "css":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" fill="#1572B6" />
          <path d="M12 3.5v17l5.9-1.4L19.3 3.5H12z" fill="#33A9DC" />
          <path
            d="M7.2 7.5h9.6l-.3 2.3H9.7l.2 2.1h6.3l-.5 5.4-3.7 1-3.7-1-.2-2.6h2.2l.1 1.2 1.6.4 1.6-.4.2-2.1H7.7l-.5-6.3z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <path
            d="M12.5 16.7c0 1.7-.9 2.6-2.5 2.6-1.2 0-2-.6-2.4-1.4l1.4-.8c.2.4.5.8 1 .8.5 0 .8-.2.8-1.1v-5.7h1.7v5.6zm4.9 2.6c-1.5 0-2.5-.7-3-1.7l1.4-.8c.3.6.8 1 1.6 1 .7 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.3-1.1l-.5-.2c-1.4-.5-2.2-1.2-2.2-2.5 0-1.4 1.1-2.4 2.7-2.4 1.2 0 2 .4 2.6 1.4l-1.4.9c-.3-.5-.6-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.1 1l.5.2c1.6.6 2.5 1.3 2.5 2.6 0 1.6-1.3 2.4-3.1 2.4z"
            fill="#111827"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path
            d="M7.8 11.4H5.3V9.8h6.9v1.6H9.7V19H7.8v-7.6zm7.7 7.8c-1.5 0-2.6-.6-3.1-1.6l1.4-.9c.4.6.9 1 1.7 1 .8 0 1.2-.3 1.2-.8s-.4-.8-1.3-1.1l-.6-.2c-1.3-.5-2.1-1.1-2.1-2.4 0-1.4 1.1-2.4 2.7-2.4 1.2 0 2.1.4 2.7 1.3l-1.3.9c-.3-.5-.7-.7-1.3-.7-.6 0-1 .3-1 .7s.3.7 1.1 1l.6.2c1.6.5 2.4 1.2 2.4 2.6 0 1.6-1.3 2.4-3.1 2.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#111827" stroke="#E2E8F0" strokeWidth="1.4" />
          <path
            d="M8.5 16.5V7.8l8.8 11.4M15.5 7.8v5.8"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C13.4 10.84 14.55 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.6 7.16 14.45 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.4 16.84 9.55 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.6 13.16 9.45 12 7 12z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
            fill="#539E43"
            fillOpacity="0.18"
            stroke="#539E43"
            strokeWidth="1.7"
          />
          <path
            d="M9.5 15V9l5 6V9"
            stroke="#68D391"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "laravel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4.2 7.2l4-2.3 4 2.3v5.4l3.6-2.1 4 2.3v4.6l-7.6 4.4-8-4.6V7.2z"
            stroke="#FF2D20"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M4.2 7.2l4 2.3 4-2.3M8.2 9.5v7.6l4 2.3 7.6-4.4M12.2 12.6l3.6 2.1"
            stroke="#FF2D20"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "php":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="Inter, system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.5" ry="3" stroke="#00758F" strokeWidth="1.7" fill="#00758F" fillOpacity="0.2" />
          <path
            d="M4.5 6.2v11.6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6.2"
            stroke="#00758F"
            strokeWidth="1.7"
          />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#F29111" strokeWidth="1.5" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="12"
            y="2.2"
            width="13.8"
            height="13.8"
            rx="2.4"
            transform="rotate(45 12 2.2)"
            fill="#F05032"
          />
          <circle cx="10.2" cy="9.2" r="1.4" fill="#FFFFFF" />
          <circle cx="10.2" cy="15.2" r="1.4" fill="#FFFFFF" />
          <circle cx="14.8" cy="12.2" r="1.4" fill="#FFFFFF" />
          <path d="M10.2 10.6v3.2M11.3 9.9l2.4 1.6" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case "flutter":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M13.6 2.5L4.1 12l2.9 2.9L19.4 2.5h-5.8z" fill="#54C5F8" />
          <path d="M13.6 11.4L8.5 16.5l2.9 2.9 8-8h-5.8z" fill="#54C5F8" />
          <path d="M11.4 19.4l2.2 2.1h5.8l-5.1-5-2.9 2.9z" fill="#01579B" />
          <path d="M8.5 16.5l2.9 2.9 2.9-2.9-2.9-2.9-2.9 2.9z" fill="#29B6F6" />
        </svg>
      );

    case "android":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M6 12.2A6 6 0 0 1 18 12.2v6.1a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 18.3v-6.1z"
            fill="#3DDC84"
          />
          <path
            d="M8.4 6.6L6.8 4.2M15.6 6.6l1.6-2.4"
            stroke="#3DDC84"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="9.6" cy="9.8" r="0.9" fill="#090D16" />
          <circle cx="14.4" cy="9.8" r="0.9" fill="#090D16" />
          <path d="M6 12.5h12" stroke="#090D16" strokeWidth="1.3" />
        </svg>
      );

    case "c":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z" fill="#00599C" />
          <path d="M20.5 7.1L12 12l8.5 4.9V7.1z" fill="#004482" />
          <path
            d="M15.4 9.5a4.5 4.5 0 1 0 0 5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M6.5 11.5h9.5v3.3a4.75 4.75 0 0 1-9.5 0v-3.3z"
            fill="#EA2D2E"
            fillOpacity="0.2"
            stroke="#F89820"
            strokeWidth="1.6"
          />
          <path
            d="M16 12.2h1.6a1.8 1.8 0 0 1 0 3.6H16"
            stroke="#F89820"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M5 20h12.5" stroke="#5382A1" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M9.6 8.7c-.6-.9.6-1.9 0-2.9M12.8 8.7c-.6-.9.6-1.9 0-2.9"
            stroke="#EA2D2E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "rust":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="#DEA584" strokeWidth="1.8" strokeDasharray="3 1.8" />
          <circle cx="12" cy="12" r="5" fill="#DEA584" fillOpacity="0.16" stroke="#DEA584" strokeWidth="1.4" />
          <text
            x="12"
            y="14.7"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="Georgia, serif"
          >
            R
          </text>
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.8 3.2c-3.5 0-3.3 1.5-3.3 1.5v1.8h3.5v.6H6.7S4 6.8 4 10.6c0 3.8 2.3 3.7 2.3 3.7h1.4v-2c0-.9.8-1.7 1.8-1.7h4.2c1 0 1.8-.8 1.8-1.8V5.1s.3-1.9-3.7-1.9z"
            fill="#3776AB"
          />
          <circle cx="9.8" cy="5.5" r="0.8" fill="#FFFFFF" />
          <path
            d="M12.2 20.8c3.5 0 3.3-1.5 3.3-1.5v-1.8H12v-.6h5.3s2.7.3 2.7-3.5c0-3.8-2.3-3.7-2.3-3.7h-1.4v2c0 .9-.8 1.7-1.8 1.7h-4.2c-1 0-1.8.8-1.8 1.8v3.7s-.3 1.9 3.7 1.9z"
            fill="#FFD43B"
          />
          <circle cx="14.2" cy="18.5" r="0.8" fill="#111827" />
        </svg>
      );

    case "lua":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="11.2" cy="12.8" r="7.5" fill="#2C2D72" stroke="#60A5FA" strokeWidth="1.2" />
          <circle cx="14.2" cy="9.6" r="2.2" fill="#FFFFFF" />
          <circle cx="18.8" cy="5.6" r="2" fill="#60A5FA" />
        </svg>
      );
  }
}
