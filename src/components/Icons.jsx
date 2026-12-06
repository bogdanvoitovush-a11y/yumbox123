const baseProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export function IconCart({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M6.2 8.4h11.6l-1 10.1a1.7 1.7 0 0 1-1.7 1.5H8.9a1.7 1.7 0 0 1-1.7-1.5l-1-10.1Z" />
      <path d="M9.2 9V6.7a2.8 2.8 0 0 1 5.6 0V9" />
    </svg>
  );
}

export function IconTrash({ className = '', size = 18 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M4.5 6.5h15M9 6.5V4.8c0-.7.6-1.3 1.3-1.3h3.4c.7 0 1.3.6 1.3 1.3v1.7M7 6.5l.8 12.2c.1 1 .9 1.8 1.9 1.8h4.6c1 0 1.8-.8 1.9-1.8L17 6.5" />
      <path d="M10 10.5v6M14 10.5v6" />
    </svg>
  );
}

export function IconClose({ className = '', size = 24 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function IconArrowLeft({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function IconArrowRight({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconArrowUpRight({ className = '', size = 18 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function IconPlus({ className = '', size = 16 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconMinus({ className = '', size = 16 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function IconCheck({ className = '', size = 18 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="m5 12.5 4.2 4.1L19 6.8" />
    </svg>
  );
}

export function IconMenu({ className = '', size = 24 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M4 7h16M4 12h16M4 17h11" />
    </svg>
  );
}

export function IconPhone({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M7.1 3.7 9 7.9c.3.7.1 1.5-.5 2l-1.2 1a13.4 13.4 0 0 0 5.8 5.8l1-1.2c.5-.6 1.3-.8 2-.5l4.2 1.9c.8.4 1.2 1.3.9 2.2l-.8 2.2c-.3.8-1.1 1.3-2 1.2C10.8 21.7 2.3 13.2 1.5 5.6c-.1-.9.4-1.7 1.2-2l2.2-.8c.9-.3 1.8.1 2.2.9Z" />
    </svg>
  );
}

export function IconMail({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </svg>
  );
}

export function IconPin({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M20 10.4c0 5.2-8 11-8 11s-8-5.8-8-11a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10.3" r="2.7" />
    </svg>
  );
}

export function IconClock({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.2V12l3.2 2" />
    </svg>
  );
}

export function IconTruck({ className = '', size = 24 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M3 6.5h10v10H3zM13 9.5h4l3 3v4h-7z" />
      <circle cx="7" cy="18" r="1.7" />
      <circle cx="16.5" cy="18" r="1.7" />
    </svg>
  );
}

export function IconLeaf({ className = '', size = 24 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M20.2 4.1C10.7 3.4 4 7.1 4 13.2c0 3.4 2.6 6.1 6 6.1 6.1 0 9.6-6.9 10.2-15.2Z" />
      <path d="M4.7 19.3c2.5-4.5 6.4-7.7 11.1-9.4" />
    </svg>
  );
}

export function IconGift({ className = '', size = 24 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M3.5 8.5h17v4h-17zM5 12.5v7h14v-7M12 8.5v11" />
      <path d="M12 8.4H8.7a2.2 2.2 0 1 1 0-4.4c2.3 0 3.3 2.2 3.3 4.4ZM12 8.4h3.3a2.2 2.2 0 1 0 0-4.4c-2.3 0-3.3 2.2-3.3 4.4Z" />
    </svg>
  );
}

export function IconSpark({ className = '', size = 24 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M12 2.8c.7 5.1 3.1 7.5 8.2 8.2-5.1.7-7.5 3.1-8.2 8.2C11.3 14.1 8.9 11.7 3.8 11c5.1-.7 7.5-3.1 8.2-8.2Z" />
      <path d="M19 16.2c.3 2.1 1.3 3.2 3.4 3.4-2.1.3-3.1 1.3-3.4 3.4-.3-2.1-1.3-3.1-3.4-3.4 2.1-.2 3.1-1.3 3.4-3.4Z" />
    </svg>
  );
}

export function IconInstagram({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.6" cy="6.4" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconLinkedin({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M5.5 9.5V19M5.5 5.2v.2M10.5 19v-5.5a3 3 0 0 1 6 0V19M10.5 9.5V19" />
    </svg>
  );
}

export function IconFacebook({ className = '', size = 20 }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M14.2 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.2H8.3V13h2.8v8h3.1Z" />
    </svg>
  );
}
