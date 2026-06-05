import React from 'react'

export default function MiaLogo({ size = 32, withText = true, textSize = '1.4rem' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', userSelect: 'none' }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Leaf shape */}
        <path
          d="M20 4C20 4 6 10 6 24C6 32 12 36 20 36C28 36 34 32 34 24C34 10 20 4 20 4Z"
          fill="#0D2B1F"
          stroke="#1DB954"
          strokeWidth="1.5"
        />
        {/* Leaf vein center */}
        <path d="M20 8V32" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" />
        {/* Side veins */}
        <path d="M20 16 L13 22" stroke="#1DB954" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
        <path d="M20 16 L27 22" stroke="#1DB954" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
        <path d="M20 22 L14 27" stroke="#1DB954" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
        <path d="M20 22 L26 27" stroke="#1DB954" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
        {/* Gold dot at top */}
        <circle cx="20" cy="7" r="2" fill="#C9A84C" />
      </svg>
      {withText && (
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: textSize,
          fontWeight: 700,
          background: 'linear-gradient(135deg, #F5EDD6 0%, #C9A84C 50%, #1DB954 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '0.04em'
        }}>
          MIA AI
        </span>
      )}
    </div>
  )
}
