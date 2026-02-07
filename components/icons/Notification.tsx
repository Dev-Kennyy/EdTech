export default function Notification({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 41 41"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0.25" y="0.25" width="40" height="40" rx="20" fill="#FBFBFB" />

      <rect
        x="0.25"
        y="0.25"
        width="40"
        height="40"
        rx="20"
        stroke="#EBEBEB"
        strokeWidth={0.5}
      />

      <path
        d="M10.78 23.02C10.567 24.414 11.518 25.381 12.682 25.863C17.145 27.713 23.355 27.713 27.818 25.863C28.982 25.381 29.933 24.413 29.72 23.02C29.59 22.163 28.943 21.45 28.464 20.753C27.837 19.829 27.775 18.822 27.774 17.75C27.775 13.608 24.407 10.25 20.25 10.25C16.093 10.25 12.725 13.608 12.725 17.75C12.725 18.822 12.663 19.83 12.035 20.753C11.557 21.45 10.911 22.163 10.78 23.02Z"
        stroke="#959595"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M16.25 27.25C16.708 28.975 18.326 30.25 20.25 30.25C22.175 30.25 23.791 28.975 24.25 27.25"
        stroke="#959595"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
