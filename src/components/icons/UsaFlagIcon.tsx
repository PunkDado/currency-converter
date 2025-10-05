import type { SVGProps } from "react";

export function UsaFlagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" {...props}>
      <path fill="#002868" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4z"/>
      <path fill="#fff" d="M36 11H0v2h36v-2zm0 4H0v2h36v-2zm0 4H0v2h36v-2zm0 4H0v2h36v-2z"/>
      <path fill="#BF0A30" d="M36 9H0v2h36V9zm0 4H18v2h18v-2zm0 4H0v2h36v-2zm0 4H18v2h18v-2zM0 25h36v2H0v-2z"/>
      <path fill="#002868" d="M0 9h18v10H0z"/>
      <path fill="#fff" d="m4.49 10.94 1.114 3.425h3.6l-2.91 2.115 1.114 3.425-2.91-2.116-2.91 2.116 1.113-3.425-2.91-2.115h3.6zm9 0 1.114 3.425h3.6l-2.91 2.115 1.114 3.425-2.91-2.116-2.91 2.116 1.113-3.425-2.91-2.115h3.6z"/>
    </svg>
  );
}
