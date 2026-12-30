/** Iconos de trazo de la maqueta oscura v4 (24×24, `currentColor`). Todos decorativos. */

type Props = { className?: string };

function Svg({ className = '', children }: Props & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={`ico ${className}`}>
      {children}
    </svg>
  );
}

/** Flecha diagonal: enlaces que llevan a otra parte. */
export function ArrowIcon({ className = '' }: Props) {
  return (
    <Svg className={`ico-go ${className}`}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Svg>
  );
}

export function DownloadIcon({ className = '' }: Props) {
  return (
    <Svg className={`ico-dl ${className}`}>
      <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
    </Svg>
  );
}

export function WhatsAppIcon({ className = '' }: Props) {
  return (
    <Svg className={className}>
      <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.8.7c-.9-.4-1.7-1.2-2.1-2.1l.7-.8-1-2L9 9.5z" />
    </Svg>
  );
}

export function LinkedInIcon({ className = '' }: Props) {
  return (
    <Svg className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
    </Svg>
  );
}

export function GitHubIcon({ className = '' }: Props) {
  return (
    <Svg className={className}>
      <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </Svg>
  );
}

export function MailIcon({ className = '' }: Props) {
  return (
    <Svg className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Svg>
  );
}

/** Maestro no está en simple-icons 12.4.0: un flujo de pasos propio y neutro. */
export function MaestroIcon({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M5 8v5a3 3 0 0 0 3 3h7M15 12l4 4-4 4M8 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** REST no tiene icono en simple-icons: `< / >` propio, como en la maqueta. */
export function RestIcon({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M8 7 3 12l5 5M16 7l5 5-5 5M14 5l-4 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
