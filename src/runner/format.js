// Qiymatni konsoldagidek matnga aylantiradi.
export const format = (value, depth = 0, seen = new WeakSet()) => {
  if (typeof value === 'string') return depth ? JSON.stringify(value) : value
  if (typeof value === 'function') return `[Function ${value.name || 'anonim'}]`
  if (typeof value === 'bigint') return `${value}n`
  if (value === null || typeof value !== 'object') return String(value)
  if (value instanceof Error) return `${value.name}: ${value.message}`
  if (value instanceof Date) return value.toString()
  if (value instanceof RegExp) return String(value)
  if (seen.has(value)) return '[aylanma havola]'
  if (depth > 3) return Array.isArray(value) ? '[...]' : '{...}'
  seen.add(value)
  const next = (item) => format(item, depth + 1, seen)
  const many = (list) => (list.length > 100 ? [...list.slice(0, 100), '...'] : list)
  let text
  if (Array.isArray(value)) text = `[${many(Array.from(value, next)).join(', ')}]`
  else if (value instanceof Map) text = `Map(${value.size}) {${many([...value].map(([k, v]) => `${next(k)} => ${next(v)}`)).join(', ')}}`
  else if (value instanceof Set) text = `Set(${value.size}) {${many([...value].map(next)).join(', ')}}`
  else if (typeof value.then === 'function') text = 'Promise'
  else text = `{${many(Object.entries(value).map(([k, v]) => `${k}: ${next(v)}`)).join(', ')}}`
  seen.delete(value)
  return text
}
