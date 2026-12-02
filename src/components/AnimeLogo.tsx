export function AnimeLogo({
  size = 32,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#111418" />
      {/* Dynamic anime katana-slash A */}
      <path
        d="M17.5 6.5L8.2 28.5H13.4L15.4 23.2H22.2L24.2 28.5H29.4L20.1 6.5H17.5ZM16.8 19.1L18.8 13.4L20.8 19.1H16.8Z"
        fill="#FFFFFF"
      />
      {/* Diagonal speed slash & 4-point kira spark */}
      <path d="M6.5 22.5L29.5 13.2L28.2 15.8L7.8 24.1L6.5 22.5Z" fill="#FF5512" />
      <path
        d="M27.5 5.5L28.4 8.1L31 9L28.4 9.9L27.5 12.5L26.6 9.9L24 9L26.6 8.1L27.5 5.5Z"
        fill="#FF5512"
      />
    </svg>
  );
}
