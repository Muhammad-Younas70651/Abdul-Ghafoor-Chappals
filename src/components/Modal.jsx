import { useEffect, useRef } from 'react'

export default function Modal({ open, onClose, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const backdrop = (e) => {
    if (e.target !== ref.current) return
    const r = ref.current.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose()
  }
  return <dialog ref={ref} onClose={onClose} onClick={backdrop} {...rest}>{children}</dialog>
}
