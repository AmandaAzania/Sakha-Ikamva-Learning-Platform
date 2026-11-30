import { useState } from 'react'
import type { Portal } from '../types/portal'
export function usePortal() {
  const [portal, setPortal] = useState<Portal | null>(null)
  return { portal, selectPortal: setPortal, switchPortal: () => setPortal(null) }
}
