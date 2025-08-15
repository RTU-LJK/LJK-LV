// src/pages/CenradisPage.tsx
import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import StickyHeader from '../components/elements/StickyHeader'
import { Filter, Info } from 'lucide-react'
import { usePaymentItems, type ItemNode } from '../hooks/usePaymentItems'
import { useContrast } from '../hooks/useContrast'

const SCROLL_MARGIN_TOP = 120 // keeps anchored rows visible under sticky headers

export default function CenradisPage() {
  const { styles } = useContrast();

  const { data: tree = [], isLoading: loading, error } = usePaymentItems()

  // local UI state
  const [openFilter, setOpenFilter] = useState(false)
  const filterWrapRef = useRef<HTMLDivElement>(null)

  // floating tooltip (outside table)
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null)

  // ---------------- helpers ----------------
  const normalizeIndex = (idx: string) => {
    const trimmed = (idx ?? '').trim()
    const noDot = trimmed.endsWith('.') ? trimmed.slice(0, -1) : trimmed
    const withDot = noDot + '.'
    return { noDot, withDot }
  }

  const flattenTree = useCallback(
    (nodes: ItemNode[], level = 1): Array<{ node: ItemNode; level: number }> =>
      nodes.reduce((acc, node) => {
        acc.push({ node, level })
        if (node.children.length > 0) acc.push(...flattenTree(node.children, level + 1))
        return acc
      }, [] as Array<{ node: ItemNode; level: number }>),
    []
  )

  const flatRows = useMemo(() => flattenTree(tree), [tree, flattenTree])

  const makeRowId = useCallback(
    (idx: string) => 'row-' + normalizeIndex(idx).noDot.replace(/\./g, '-'),
    []
  )

  const mainSections = useMemo(
    () =>
      tree
        .filter(n => n.children.length > 0)
        .map(n => ({ id: makeRowId(n.index), label: `${n.index} ${n.name}`.trim() })),
    [tree, makeRowId]
  )

  const scrollToSection = (rowId: string) => {
    const el = document.getElementById(rowId)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpenFilter(false)
  }

  const formatMoney = (n: number) =>
    (Number.isFinite(n) ? n : 0).toLocaleString('lv-LV', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  const formatVat = (n: number) => (Number.isFinite(n) ? n : 0).toFixed(2)

  const showTip = (el: HTMLElement, text: string) => {
    if (!text) return
    const rect = el.getBoundingClientRect()
    setTip({
      x: rect.right + 10, // to the RIGHT of the icon
      y: rect.top + rect.height / 2, // vertically centered
      text
    })
  }
  const hideTip = () => setTip(null)

  // ---------------- effects ----------------
  // close filter on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!filterWrapRef.current) return
      if (!filterWrapRef.current.contains(e.target as Node)) setOpenFilter(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  // close filter on scroll
  useEffect(() => {
    if (!openFilter) return
    const close = () => setOpenFilter(false)
    window.addEventListener('scroll', close, { passive: true })
    window.addEventListener('wheel', close, { passive: true })
    window.addEventListener('touchmove', close, { passive: true })
    return () => {
      window.removeEventListener('scroll', close)
      window.removeEventListener('wheel', close)
      window.removeEventListener('touchmove', close)
    }
  }, [openFilter])

  // hide tooltip on any scroll
  useEffect(() => {
    if (!tip) return
    const closeTip = () => setTip(null)
    window.addEventListener('scroll', closeTip, { passive: true })
    window.addEventListener('wheel', closeTip, { passive: true })
    window.addEventListener('touchmove', closeTip, { passive: true })
    return () => {
      window.removeEventListener('scroll', closeTip)
      window.removeEventListener('wheel', closeTip)
      window.removeEventListener('touchmove', closeTip)
    }
  }, [tip])

  // ---------------- render ----------------
  return (
    <div style={{ backgroundColor: styles.bg, color: styles.text, minHeight: '80vh', paddingBottom: '2rem' }}>
      <StickyHeader>Cenrādis</StickyHeader>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '1rem' }}>
        <p className="mb-4">
          Rīgas Tehniskās universitātes aģentūras "Rīgas Tehniskās universitātes Liepājas Jūrniecības koledžas" maksas pakalpojumu cenrādis.
        </p>

        {loading && <p></p>}
        {!!error && <p className="text-red-600">Error: {(error as any)?.message ?? String(error)}</p>}

        {!loading && !error && (
          <>
            {/* Table shell: we put the FILTER inside the same container so it aligns with table end */}
            <div
              className="overflow-x-auto"
              style={{
                scrollbarGutter: 'stable both-edges'
              }}
            >
              {/* Toolbar with funnel — right aligned to match the table edge */}
              <div
                ref={filterWrapRef}
                className="mb-2"
                style={{
                  position: 'relative',
                  display: 'flex',
                  justifyContent: 'flex-end',
                }}
              >
                <button
                  onClick={() => setOpenFilter(o => !o)}
                  aria-haspopup="menu"
                  aria-expanded={openFilter}
                  aria-label="Filter by main section"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '.5rem',
                    padding: '.4rem .6rem',
                    borderRadius: '.375rem',
                    background: styles.element ?? 'transparent',
                    color: styles.buttonText ?? styles.text,
                    cursor: 'pointer'
                  }}
                >
                  <Filter size={18} />
                  <span style={{ fontSize: '.9rem' }}>Sadaļas</span>
                </button>

                {openFilter && (
                  <div
                    role="menu"
                    style={{
                      position: 'absolute',
                      top: '120%',
                      right: 16, // line up with table's right padding
                      minWidth: '260px',
                      background: styles.bg,
                      color: styles.text,
                      border: `1px solid ${styles.element}`,
                      boxShadow: '0 6px 18px rgba(0,0,0,.12)',
                      zIndex: 20,
                      overflow: 'hidden'
                    }}
                  >
                    <ul style={{ listStyle: 'none', margin: 0, padding: '.25rem 0' }}>
                      {mainSections.length === 0 && (
                        <li style={{ padding: '.5rem .75rem', opacity: 0.7 }}>Nav sadaļu</li>
                      )}
                      {mainSections.map(s => (
                        <li key={s.id}>
                          <button
                            onClick={() => scrollToSection(s.id)}
                            role="menuitem"
                            style={{
                              width: '100%',
                              textAlign: 'left',
                              padding: '.6rem .75rem',
                              background: 'transparent',
                              color: styles.text,
                              border: 'none',
                              cursor: 'pointer'
                            }}
                            onMouseEnter={e => (e.currentTarget.style.backgroundColor = styles.bg2 ?? '#00000010')}
                            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                          >
                            {s.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <table
                className="w-full table-fixed border-collapse"
                style={{
                  borderSpacing: 0,
                  tableLayout: 'fixed',            // use fixed layout for stable columns
                  fontVariantNumeric: 'tabular-nums' // stable digit width for prices
                  // NOTE: we intentionally DO NOT set whiteSpace: 'nowrap' globally
                }}
              >
                {/* Fixed column widths to align THEAD/TBODY perfectly */}
                <colgroup>
                  <col style={{ width: '12%' }} /> {/* Index */}
                  <col style={{ width: '48%' }} /> {/* Name (wrapping) */}
                  <col style={{ width: '12%' }} /> {/* Vienība */}
                  <col style={{ width: '12%' }} /> {/* PVN */}
                  <col style={{ width: '16%' }} /> {/* Cena + info icon */}
                </colgroup>

                <thead>
                  <tr
                    style={{
                      backgroundColor: styles.element,
                      color: styles.buttonText ?? styles.text,
                      position: 'sticky',
                      top: 0,
                      zIndex: 5
                    }}
                  >
                    {/* headers can stay nowrap */}
                    <th className="py-2 px-4 text-left" style={{ whiteSpace: 'nowrap' }}>Index</th>
                    <th className="py-2 px-4 text-left">Name</th>
                    <th className="py-2 px-4 text-left" style={{ whiteSpace: 'nowrap' }}>Vienība</th>
                    <th className="py-2 px-4 text-left" style={{ whiteSpace: 'nowrap' }}>PVN</th>
                    <th className="py-2 px-4 text-right" style={{ whiteSpace: 'nowrap' }}>Cena</th>
                  </tr>
                </thead>

                <tbody>
                  {flatRows.map(({ node, level }) => {
                    const isMainTitle = level === 1
                    const looksLikeHeader =
                      node.children.length > 0 || (node.price === 0 && node.vat === 0 && !node.unit)
                    const isSubTitle = level >= 2 && looksLikeHeader
                    const isTitle = isMainTitle || isSubTitle

                    const rowBg = isMainTitle
                      ? styles.ListMainTitle ?? styles.element
                      : isSubTitle
                      ? styles.ListSubTitle ?? styles.info ?? styles.element
                      : undefined

                    const rowColor = isMainTitle || isSubTitle ? styles.text : undefined
                    const indent = (level - 1) * 1.5

                    const vatCell = node.vat === 0 ? '' : formatVat(node.vat)
                    const priceCell = node.price === 0 ? '' : formatMoney(node.price)
                    const maybeRowId = isMainTitle ? makeRowId(node.index) : undefined
                    const hasDescription = !!node.description && node.description.trim() !== ''

                    return (
                      <tr
                        key={node.id}
                        id={maybeRowId}
                        style={{
                          backgroundColor: rowBg,
                          color: rowColor,
                          scrollMarginTop: `${SCROLL_MARGIN_TOP}px`
                        }}
                      >
                        {/* Index — keep on one line */}
                        <td className="py-2 px-4" style={{ whiteSpace: 'nowrap' }}>
                          <span style={{ paddingLeft: `${indent}rem`, fontWeight: isTitle ? 600 : 400 }}>
                            {node.index}
                          </span>
                        </td>

                        {/* Name — allow wrapping and breaking long words */}
                        <td
                          className="py-2 px-4"
                          style={{
                            fontWeight: isTitle ? 600 : 400,
                            whiteSpace: 'normal',
                            overflowWrap: 'anywhere',
                            wordBreak: 'break-word',
                            hyphens: 'auto',
                            lineHeight: 1.35
                          }}
                        >
                          {node.name}
                        </td>

                        {/* Unit — keep on one line */}
                        <td className="py-2 px-4" style={{ whiteSpace: 'nowrap' }}>{node.unit}</td>

                        {/* VAT — keep on one line */}
                        <td className="py-2 px-4" style={{ whiteSpace: 'nowrap' }}>{vatCell}</td>

                        {/* Price — keep on one line, reserve width for icon */}
                        <td className="py-2 px-4 text-right" style={{ whiteSpace: 'nowrap' }}>
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'flex-end',
                              gap: '.4rem',
                              minWidth: '12ch' // reserve space for number + info icon (prevents "jump")
                            }}
                          >
                            <span>{priceCell}</span>
                            {hasDescription && (
                              <button
                                type="button"
                                aria-label="Rādīt aprakstu"
                                onMouseEnter={e => showTip(e.currentTarget, node.description)}
                                onMouseLeave={hideTip}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  background: 'transparent',
                                  border: 'none',
                                  padding: 0,
                                  cursor: 'help',
                                  color: rowColor ?? styles.text,
                                  opacity: 0.8
                                }}
                              >
                                <Info size={16} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Floating tooltip outside the table; closes on mouseleave or scroll */}
      {tip && (
        <div
          style={{
            position: 'fixed',
            top: tip.y,
            left: tip.x,
            transform: 'translateY(-50%)',
            zIndex: 1000,
            pointerEvents: 'none' // hovering the bubble won't keep it open
          }}
        >
          <div
            style={{
              maxWidth: 420,
              background: styles.bg,
              color: styles.text,
              border: `1px solid ${styles.element}`,
              boxShadow: '0 8px 24px rgba(0,0,0,.15)',
              padding: '.65rem .75rem',
              borderRadius: '.5rem',
              lineHeight: 1.35,
              fontSize: '.95rem',
              whiteSpace: 'pre-wrap'
            }}
          >
            {tip.text}
          </div>
        </div>
      )}
    </div>
  )
}
