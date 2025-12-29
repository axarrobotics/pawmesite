import type { SVGProps } from 'react';

const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    width="40"
    height="40"
    aria-label="PawMe Logo"
    {...props}
  >
    <path
      fill="hsl(var(--primary))"
      d="M50 85c-11.046 0-20-8.954-20-20s8.954-20 20-20 20 8.954 20 20-8.954 20-20 20zm-25-35c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10zm50 0c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10zm-35-25c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10zm20 0c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10z"
    />
    <path
      stroke="hsl(var(--accent))"
      strokeWidth={2}
      strokeLinecap="round"
      d="M50 65v-3M50 52v-2M43 57h-3M60 57h-3M45 50l-2-2M57 50l-2-2M45 62l-2 2M57 62l-2 2"
    />
  </svg>
);

export default Logo;
