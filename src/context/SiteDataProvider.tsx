import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useTina } from 'tinacms/dist/react'
import client from '../../tina/__generated__/client'
import staticData from '../../content/data.json'

type SiteData = typeof staticData

const SiteDataContext = createContext<SiteData>(staticData)

type TinaResult = {
  query: string
  variables: Record<string, string>
  data: Record<string, unknown>
}

/** Follows the editor's unsaved changes. Mounted only once there is a real query, which the editor requires. */
function LiveEdits({ result, onData }: { result: TinaResult; onData: (data: SiteData) => void }) {
  const { data } = useTina(result)
  useEffect(() => {
    const siteData = (data as any)?.siteData
    if (siteData) onData(siteData)
  }, [data, onData])
  return null
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [result, setResult] = useState<TinaResult>()
  const [siteData, setSiteData] = useState<SiteData>(staticData)

  useEffect(() => {
    // client.queries.siteData is available after `npm run dev` regenerates the client
    ;(client.queries as any)
      .siteData({ relativePath: 'data.json' })
      .then(setResult)
      .catch(() => {})
  }, [])

  return (
    <SiteDataContext.Provider value={siteData}>
      {result && <LiveEdits result={result} onData={setSiteData} />}
      {children}
    </SiteDataContext.Provider>
  )
}

export function useSiteData(): SiteData {
  return useContext(SiteDataContext)
}
