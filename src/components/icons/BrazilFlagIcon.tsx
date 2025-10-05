import type { SVGProps } from "react";

export function BrazilFlagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" {...props}>
      <path fill="#009739" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4z"/>
      <path fill="#FEDD00" d="M18 7.33 3.53 18 18 28.67 32.47 18z"/>
      <path fill="#002868" d="M18 24a6 6 0 1 1 0-12 6 6 0 0 1 0 12z"/>
      <path fill="#fff" d="M11.9 21.011s2.1-1.011 6.1-1.011 6.1 1.011 6.1 1.011c0-3.369-2.731-6.1-6.1-6.1s-6.1 2.731-6.1 6.1z"/>
    </svg>
  );
}
