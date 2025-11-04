export const formatDate = (iso: string | Date) => {
  const d = typeof iso === 'string' ? new Date(iso) : iso
  return d.toLocaleString()
}

export default formatDate
