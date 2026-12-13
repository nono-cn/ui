export const slot = (name: string, className?: string, text?: string) => () => (
  <span
    class={className}
    style={{
      display: 'inline-block',
      padding: '0.25rem 0.5rem',
      outline: '1px dashed gray',
      outlineOffset: '-1px',
    }}
  >
    {text ? text : name + ' slot'}
  </span>
)

export const slotDot = (name: string) => () => (
  <span
    title={`${name} slot`}
    style={{
      display: 'inline-block',
      width: '0.75rem',
      height: '0.75rem',
      outline: '1px dashed gray',
    }}
  />
)
