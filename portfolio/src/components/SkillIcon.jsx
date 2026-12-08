export function SkillIcon({ id }) {
  switch (id) {
    case 'cpp':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M16 2L28 9v14l-12 7L4 23V9l12-7z"
            fill="#00599C"
          />
          <path
            d="M16 8.5a7.5 7.5 0 1 0 5.9 12.1l-2.6-1.9a4.3 4.3 0 1 1 0-5.4l2.6-1.9A7.5 7.5 0 0 0 16 8.5z"
            fill="#ffffff"
          />
          <path d="M21 15h4v2h-4v-2zm1-1h2v4h-2v-4zm4 1h4v2h-4v-2zm1-1h2v4h-2v-4z" fill="#ffffff" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M15.9 4c-5.5 0-5.2 2.4-5.2 2.4v2.5h5.3v.8H8.6S5 9.3 5 14.9s3.1 5.4 3.1 5.4h1.9v-2.6s-.1-3.1 3-3.1h5.3s2.9 0 2.9-2.8V7s.4-3-5.3-3zm-2.9 1.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
            fill="#3776AB"
          />
          <path
            d="M16.1 28c5.5 0 5.2-2.4 5.2-2.4v-2.5H16v-.8h7.4s3.6.4 3.6-5.2-3.1-5.4-3.1-5.4H22v2.6s.1 3.1-3 3.1h-5.3s-2.9 0-2.9 2.8V25s-.4 3 5.3 3zm2.9-1.7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
          <path
            d="M18.3 22.8c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.8 1.4-3.2 3.6-3.2 1.6 0 2.7.5 3.5 1.9l-1.9 1.2c-.4-.7-.9-1-1.6-1-.7 0-1.2.4-1.2 1 0 .7.5 1 1.6 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.8 0 2.2-1.7 3.4-4 3.4-2.2 0-3.7-1.1-4.4-2.5l1.8-1.1zm-8.6.2c.4.7.8 1.2 1.6 1.2.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.4c0 2.6-1.5 3.8-3.7 3.8-2 0-3.1-1-3.7-2.2l2-1.2z"
            fill="#0b080c"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5 4l2 22 9 2.5 9-2.5 2-22H5z" fill="#E34F26" />
          <path d="M16 6v20.6l7.3-2 1.7-18.6H16z" fill="#EF652A" />
          <path
            d="M16 13.5h-4.4l-.3-3.2H16V7.2H8l.8 9.4H16v-3.1zm0 8.1l-3.5-.9-.2-2.5H9.2l.4 4.9 6.4 1.8v-3.3z"
            fill="#EBEBEB"
          />
          <path
            d="M16 13.5v3.1h4.1l-.4 4.1-3.7 1v3.3l6.4-1.8.8-9.7H16zm0-6.3v3.1h7.6l.3-3.1H16z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5 4l2 22 9 2.5 9-2.5 2-22H5z" fill="#1572B6" />
          <path d="M16 6v20.6l7.3-2 1.7-18.6H16z" fill="#33A9DC" />
          <path
            d="M16 13.5h-4.1l.2 2.8H16v-2.8zm0-6.3H8.3l.3 2.9H16V7.2zm0 14.4l-3.4-.9-.2-2.3H9.5l.4 4.6 6.1 1.7v-3.1z"
            fill="#EBEBEB"
          />
          <path
            d="M16 13.5v2.8h3.7l-.3 3.9-3.4.9v3.1l6.1-1.7.8-9H16zm0-6.3v2.9h7.4l.3-2.9H16z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.5">
            <ellipse cx="16" cy="16" rx="12" ry="4.8" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case 'dsa':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <g stroke="#c2a4ff" strokeWidth="1.8" fill="none">
            <line x1="16" y1="7" x2="8" y2="16" />
            <line x1="16" y1="7" x2="24" y2="16" />
            <line x1="8" y1="16" x2="5" y2="25" />
            <line x1="8" y1="16" x2="12" y2="25" />
            <line x1="24" y1="16" x2="20" y2="25" />
            <line x1="24" y1="16" x2="27" y2="25" />
          </g>
          <circle cx="16" cy="7" r="3" fill="#aa42ff" />
          <circle cx="8" cy="16" r="2.6" fill="#c2a4ff" />
          <circle cx="24" cy="16" r="2.6" fill="#c2a4ff" />
          <circle cx="5" cy="25" r="2.2" fill="#eae5ec" />
          <circle cx="12" cy="25" r="2.2" fill="#eae5ec" />
          <circle cx="20" cy="25" r="2.2" fill="#eae5ec" />
          <circle cx="27" cy="25" r="2.2" fill="#eae5ec" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M28.6 14.6L17.4 3.4a2 2 0 0 0-2.8 0l-2.3 2.3 2.9 2.9a2.4 2.4 0 0 1 3 3l2.8 2.8a2.4 2.4 0 1 1-1.4 1.4l-2.6-2.6v7a2.4 2.4 0 1 1-2-.1V12.8a2.4 2.4 0 0 1-1.3-3.1L10.9 7l-7.5 7.6a2 2 0 0 0 0 2.8l11.2 11.2a2 2 0 0 0 2.8 0l11.2-11.2a2 2 0 0 0 0-2.8z"
            fill="#F05032"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M16 4l3.2 6.8 7.3 1.1-5.3 5.1 1.3 7.3L16 20.8l-6.5 3.5 1.3-7.3-5.3-5.1 7.3-1.1L16 4z"
            fill="#c2a4ff"
            stroke="#aa42ff"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}
