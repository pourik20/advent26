const COLORS = 'roygbv'

export function part1(input) {
  let distance = 0
  let pos = 'r'

  for (const c of input.trim()) {
    distance += step(pos, c)
    pos = c
  }

  return distance
}

export function part2(input) {
  const remaining = Object.fromEntries([...COLORS].map((c) => [c, 0]))
  for (const c of input.trim()) remaining[c]++

  let distance = 0
  let pos = 'r'
  let left = input.trim().length

  while (left > 0) {
    let bestColor = null
    let bestDist = -1

    for (const c of COLORS) {
      if (remaining[c] === 0) continue
      const d = step(pos, c)
      if (d > bestDist) {
        bestDist = d
        bestColor = c
      }
    }

    distance += bestDist
    remaining[bestColor]--
    pos = bestColor
    left--
  }

  return distance
}

function step(from, to) {
  const d = (index(to) - index(from) + 6) % 6
  return d === 0 ? 6 : d
}

function index(char) {
  return COLORS.indexOf(char) + 1
}
