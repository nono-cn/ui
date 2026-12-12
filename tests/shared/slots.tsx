export const slot = (name: string) => () => (
  <span style={{ display: 'inline-block', padding: '0.25rem 0.5rem', outline: '1px dashed gray' }}>
    {name} slot
  </span>
)
