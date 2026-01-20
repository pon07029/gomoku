import React from 'react';

export const ChessPieces = {
  w: {
    p: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    n: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff" stroke="#000" strokeWidth="1.5" />
        <path d="M24 18c.38 2.32-2.41 2.94-3 5" fill="none" stroke="#000" strokeWidth="1" strokeLinecap="round" />
        <path d="M9.5 25.5A4.5 4.5 0 1 1 11 33" fill="#fff" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 39v-9c8 0 8-2 8-10 6-6 10-6 10-10-8.5-2-12-2-21.5 10" fill="#fff" stroke="#000" strokeWidth="1.5" />
      </svg>
    ), // Simplified Knight
    b: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <g fill="#fff" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
           <path d="M9 36c3.39-.47 5.5-2 5.5-5.43 0-3.8-1.3-4.43-3.03-5.57.51-6.19 3.09-17 11.03-17 7.94 0 10.53 10.81 11.03 17-1.73 1.14-3.03 1.77-3.03 5.57 0 3.43 2.11 4.96 5.5 5.43" />
           <path d="M15 32h15M20 15a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0" />
        </g>
      </svg>
    ),
    r: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <g fill="#fff" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 39h27v-3H9v3zM12 36v-4h21v4M11 14V9h4v2h5V9h5v2h5V9h4v5" />
            <path d="M12 14h21v3H12zM12 17v12h1v-9h2v9h2v-9h2v9h2v-9h2v9h2v-9h2v9h2v-9h2v9h1V17" transform="scale(0.8) translate(5, 5)" />
            {/* Hand-tuned path for rook body */}
            <path d="M12 32V25h21v7" />
        </g>
      </svg>
    ),
    q: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <g fill="#fff" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 12a2 2 0 1 1 0-4 2 2 0 1 1 0 4zM22.5 8a2 2 0 1 1 0-4 2 2 0 1 1 0 4zM37 12a2 2 0 1 1 0-4 2 2 0 1 1 0 4z" />
            <path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-13.5V25l-7-11z" />
            <path d="M9 26c0 2 1.5 2 2.5 4 1 2.5 1 4.5 1 4.5h20s0-2 1-4.5c1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" />
            <path d="M11 38.5a35 35 1 0 0 0 23 0" fill="none"/>
        </g>
      </svg>
    ),
    k: (
       <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <g fill="#fff" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22.5 11.63V6M20 8h5" />
            <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" />
            <path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-1-5 5.5-6.5 6-1.5-1.5-4.5-3.5-10-3.5s-8.5 2-10 3.5c-1.5-.5-2.5-7-6.5-6-3 6 6 10.5 6 10.5v7" />
        </g>
      </svg>
    )
  },
  b: {
      // Just re-use white paths but fill black
     p: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    n: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#000" stroke="#fff" strokeWidth="1.5" />
        <path d="M24 18c.38 2.32-2.41 2.94-3 5" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
        <path d="M9.5 25.5A4.5 4.5 0 1 1 11 33" fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 39v-9c8 0 8-2 8-10 6-6 10-6 10-10-8.5-2-12-2-21.5 10" fill="#000" stroke="#fff" strokeWidth="1.5" />
      </svg>
    ),
    b: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <g fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
           <path d="M9 36c3.39-.47 5.5-2 5.5-5.43 0-3.8-1.3-4.43-3.03-5.57.51-6.19 3.09-17 11.03-17 7.94 0 10.53 10.81 11.03 17-1.73 1.14-3.03 1.77-3.03 5.57 0 3.43 2.11 4.96 5.5 5.43" />
           <path d="M15 32h15M20 15a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0" />
        </g>
      </svg>
    ),
    r: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <g fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 39h27v-3H9v3zM12 36v-4h21v4M11 14V9h4v2h5V9h5v2h5V9h4v5" />
             <path d="M12 14h21v3H12zM12 17v12h1v-9h2v9h2v-9h2v9h2v-9h2v9h2v-9h2v9h2v-9h2v9h1V17" transform="scale(0.8) translate(5, 5)" />
            <path d="M12 32V25h21v7" />
        </g>
      </svg>
    ),
    q: (
      <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <g fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 12a2 2 0 1 1 0-4 2 2 0 1 1 0 4zM22.5 8a2 2 0 1 1 0-4 2 2 0 1 1 0 4zM37 12a2 2 0 1 1 0-4 2 2 0 1 1 0 4z" />
            <path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-13.5V25l-7-11z" />
            <path d="M9 26c0 2 1.5 2 2.5 4 1 2.5 1 4.5 1 4.5h20s0-2 1-4.5c1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" />
            <path d="M11 38.5a35 35 1 0 0 0 23 0" fill="none"/>
        </g>
      </svg>
    ),
    k: (
       <svg viewBox="0 0 45 45" className="w-full h-full drop-shadow-md">
        <g fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22.5 11.63V6M20 8h5" />
            <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" />
            <path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-1-5 5.5-6.5 6-1.5-1.5-4.5-3.5-10-3.5s-8.5 2-10 3.5c-1.5-.5-2.5-7-6.5-6-3 6 6 10.5 6 10.5v7" />
        </g>
      </svg>
    )
  }
}
