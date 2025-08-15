// src/components/StickyHeader.tsx
import React from 'react'
import { useContrast } from '../../hooks/useContrast'

interface StickyHeaderProps {
  /** The content (usually text) to display inside the header */
  children: React.ReactNode
  /** CSS top offset for the sticky header (e.g. '80px') */
  topOffset?: string
}

/**
 * A reusable sticky header that picks up your contrast theme
 * and renders its children inside a styled <h1>.
 */
const StickyHeader: React.FC<StickyHeaderProps> = ({
  children,
  topOffset = '80px',
}) => {
  // read contrast mode from your <html data-contrast="…">
   const { styles } = useContrast();

  return (
    <header
      style={{
        position: 'sticky',
        top: topOffset,
        zIndex: 10,
        width: '100%',
        backgroundColor: styles.element,
        borderBottom: `1px solid ${styles.buttonBorder}`,
        marginBottom: '2.0rem',
      }}
    >
      <div
        className="max-w-[1000px] mx-auto flex items-center justify-start"
        style={{ height: '2.8rem', padding: '0 1rem' }}
      >
        <h1
          className="font-bold text-md uppercase"
          style={{ color: styles.buttonText, margin: 0 }}
        >
          {children}
        </h1>
      </div>
    </header>
  )
}

export default StickyHeader
