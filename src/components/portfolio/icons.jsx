const Icon = ({ children }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);
export const ArrowUpRight = () => (
  <Icon>
    <path d="M6 18 18 6M6 6h12v12" />
  </Icon>
);
export const Terminal = () => (
  <Icon>
    <path d="m4 5 6 6-6 6m9 0h7" />
  </Icon>
);
export const LayoutGrid = () => (
  <Icon>
    <rect x="4" y="4" width="6" height="6" rx="1" />
    <rect x="14" y="4" width="6" height="6" rx="1" />
    <rect x="4" y="14" width="6" height="6" rx="1" />
    <rect x="14" y="14" width="6" height="6" rx="1" />
  </Icon>
);
export const Check = () => (
  <Icon>
    <path d="m5 12 4 4L19 6" />
  </Icon>
);
export const CornerDownLeft = () => (
  <Icon>
    <path d="M20 5v8a3 3 0 0 1-3 3H4m5-5-5 5 5 5" />
  </Icon>
);
export const Download = () => (
  <Icon>
    <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
  </Icon>
);
export const Mail = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 6 9 7 9-7" />
  </Icon>
);
