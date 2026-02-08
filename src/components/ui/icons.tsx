import * as React from "react";

type IconProps = React.HTMLAttributes<SVGElement>;

export const Icons = {
  logo: (props: IconProps) => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M12 3C8.134 3 5 6.134 5 10v3.1c0 2.044 1.123 3.923 2.92 4.886l1.21.648a2.5 2.5 0 0 0 2.37 0l1.21-.648A5.55 5.55 0 0 0 16 13.1V10c0-2.21-1.79-4-4-4Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M16.6 11.1c1.6.4 2.9 1.8 3.1 3.5.2 1.9-1 3.8-2.9 4.4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="18.6" cy="19" r="1" fill="currentColor" />
      <circle cx="20.8" cy="15.2" r="1" fill="currentColor" />
    </svg>
  ),
  twitter: (props: IconProps) => (
    <svg
      viewBox="0 0 1200 1227"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        fill="currentColor"
        d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"
      />
    </svg>
  ),
};
