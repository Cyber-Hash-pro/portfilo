import { layers, type Architecture } from '@/types/content'

const NODE_HEIGHT = 68
const LABEL_HEIGHT = 26
const ROW_GAP = 46
const COLUMN_GAP = 1.8

/**
 * Places nodes in one row per layer. Horizontal units are percentages and
 * vertical units are pixels, so the same numbers drive both SVG and HTML.
 */
export function layoutArchitecture({ nodes, edges }: Architecture) {
  const used = layers.filter((layer) => nodes.some((node) => node.layer === layer))
  const rowHeight = LABEL_HEIGHT + NODE_HEIGHT + ROW_GAP

  const rows = used.map((layer, row) => {
    const members = nodes.filter((node) => node.layer === layer)
    const width = Math.min(34, (100 - COLUMN_GAP * (members.length - 1)) / members.length)
    const step = members.length > 1 ? (100 - width) / (members.length - 1) : 0
    const top = row * rowHeight
    return {
      layer,
      top,
      items: members.map((node, index) => ({
        ...node,
        width,
        left: members.length > 1 ? index * step : (100 - width) / 2,
        top: top + LABEL_HEIGHT,
        row,
      })),
    }
  })

  const placed = new Map(rows.flatMap(({ items }) => items).map((item) => [item.id, item]))

  const lines = edges.flatMap(({ from, to }) => {
    const a = placed.get(from)
    const b = placed.get(to)
    if (!a || !b) return []
    const ax = a.left + a.width / 2
    const bx = b.left + b.width / 2

    if (a.row === b.row) {
      const bottom = a.top + NODE_HEIGHT
      const dip = bottom + ROW_GAP * 0.62
      return [{ from, to, path: `M${ax} ${bottom}C${ax} ${dip} ${bx} ${dip} ${bx} ${bottom}` }]
    }
    const down = a.row < b.row
    const [upper, lower, ux, lx] = down ? [a, b, ax, bx] : [b, a, bx, ax]
    const start = upper.top + NODE_HEIGHT
    const end = lower.top
    const middle = (start + end) / 2
    return [{ from, to, path: `M${ux} ${start}C${ux} ${middle} ${lx} ${middle} ${lx} ${end}` }]
  })

  return { rows, edges: lines, height: rows.length * rowHeight - ROW_GAP }
}
