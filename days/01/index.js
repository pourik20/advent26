export function part1(input) {
  const lines = input.split('\n')
  let idCount = {}
  for (let num of lines) {
    idCount[num] = (idCount[num] || 0) + 1
  }
  const top = Object.entries(idCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id]) => Number(id))
  return top[0] * top[1] * top[2]
}

export function part2(input) {
  const lines = input.split('\n')
  let idCount = {}
  for (let num of lines) {
    idCount[num] = (idCount[num] || 0) + 1
  }
  const lowest = Object.entries(idCount)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([id]) => Number(id))
  return lowest[0] * lowest[1] * lowest[2]
}
