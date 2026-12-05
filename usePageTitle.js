import { useEffect } from 'react'
import { personal } from '../data/personal'

export function usePageTitle(page) {
  useEffect(() => {
    document.title = page ? `${page} | ${personal.siteTitle}` : personal.siteTitle
  }, [page])
}
