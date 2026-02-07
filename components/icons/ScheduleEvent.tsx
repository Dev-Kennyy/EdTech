import React from 'react'

export default function ScheduleEvent() {
  return (
    <svg
      width="41"
      height="41"
      viewBox="0 0 41 41"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0.25" y="0.25" width="40" height="40" rx="20" fill="#F1F9EC" />
      <rect
        x="0.25"
        y="0.25"
        width="40"
        height="40"
        rx="20"
        stroke="#C7E6B4"
        stroke-width="0.5"
      />
      <mask
        id="mask0_351_7083"
        // style="mask-type:luminance"
        maskUnits="userSpaceOnUse"
        x="9"
        y="10"
        width="23"
        height="20"
      >
        <path
          d="M29.25 13.25H11.25C10.6977 13.25 10.25 13.6977 10.25 14.25V27.25C10.25 27.8023 10.6977 28.25 11.25 28.25H29.25C29.8023 28.25 30.25 27.8023 30.25 27.25V14.25C30.25 13.6977 29.8023 13.25 29.25 13.25Z"
          fill="white"
          stroke="white"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M15.25 11.25V15.25"
          stroke="white"
          stroke-width="2"
          stroke-linecap="round"
        />
        <path
          d="M20.75 19.75H15.25M25.25 23.75H15.25"
          stroke="black"
          stroke-width="2"
          stroke-linecap="round"
        />
        <path
          d="M25.25 11.25V15.25"
          stroke="white"
          stroke-width="2"
          stroke-linecap="round"
        />
      </mask>
      <g mask="url(#mask0_351_7083)">
        <path d="M8.25 8.25H32.25V32.25H8.25V8.25Z" fill="#5D9A36" />
      </g>
    </svg>
  );
}
