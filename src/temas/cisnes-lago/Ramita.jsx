// Ramita de olivo de trazo fino. El color lo da el contenedor (currentColor).
export default function Ramita({ className }) {
  return (
    <svg className={`cl-ramita ${className ?? ''}`} viewBox="0 0 96 28" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M4 18C26 12 58 12 92 15" />
      <path d="M22 14.6c-2-6-8-9-13-8 2 5 7 8 13 8zM40 13.2c0-6-5-10-11-11 0 6 4 10 11 11zM60 13c2-6 8-10 14-10-2 6-7 10-14 10zM76 14c3-3 8-4 13-2-3 4-8 4-13 2z" />
      <path d="M30 14c-1 5-6 9-11 9 1-5 5-8 11-9zM50 13c1 6 6 11 12 11-1-6-5-10-12-11z" />
      <ellipse cx="42" cy="18" rx="2.2" ry="3" transform="rotate(-20 42 18)" />
      <ellipse cx="69" cy="18" rx="2.2" ry="3" transform="rotate(18 69 18)" />
    </svg>
  )
}
