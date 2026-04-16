type Point = {
  x: number
  y: number
}

export function toCellKey(x: number, y: number) {
  return `${x},${y}`
}

export function fromCellKey(key: string): Point {
  const [x, y] = key.split(',').map(Number)
  return { x, y }
}

export function computeNextGeneration(cells: Set<string>): Set<string> {
  const neighborCounts = new Map<string, number>()

  for (const key of cells) {
    const { x, y } = fromCellKey(key)
    for (let dy = -1; dy <= 1; dy += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        if (dx === 0 && dy === 0) continue
        const neighborKey = toCellKey(x + dx, y + dy)
        neighborCounts.set(neighborKey, (neighborCounts.get(neighborKey) ?? 0) + 1)
      }
    }
  }

  const next = new Set<string>()
  for (const [key, count] of neighborCounts) {
    const isAlive = cells.has(key)
    if (count === 3 || (isAlive && count === 2)) {
      next.add(key)
    }
  }

  return next
}
