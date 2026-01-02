import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2l4.9,4.9L12,11.8,7.1,6.9,12,2Z" />
      <path d="M2,12l4.9,4.9L11.8,12,6.9,7.1,2,12Z" />
      <path d="M12,22l-4.9-4.9L12,12.2l4.9,4.9L12,22Z" />
      <path d="M22,12l-4.9-4.9L12.2,12l4.9,4.9,4.9-4.9Z" />
    </svg>
  ),
};
