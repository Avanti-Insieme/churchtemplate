import { useSiteData } from './context/SiteDataProvider'
import { useCampus } from './context/CampusProvider'
import type { DateEntry } from './calendar'
import type { PhotoCard } from './components/PhotoCards'

export interface Service { day: string; time: string; meta?: string }

export interface Campus {
  slug: string;
  name: string;
  province: string;
  address: string;
  mapUrl?: string;
  instagram?: string;
  image?: string;
  intro?: string;
  services?: Service[];
  cancelledDates?: DateEntry[];
  nextSteps?: PhotoCard[];
}

/** Every campus entered in the editor; entries without a slug are skipped because they have no page. */
export function useCampuses(): Campus[] {
  const list = ((useSiteData() as any).campuses ?? []) as Campus[]
  return list.filter(c => c && c.slug)
}

/** The campus picked in the top bar, falling back to the first one. */
export function useSelectedCampus(): Campus | undefined {
  const campuses = useCampuses()
  const { campus } = useCampus()
  return campuses.find(c => c.slug === campus) ?? campuses[0]
}

/** The Sunday service, or the first gathering for a campus that does not meet on Sundays. */
export function mainService(campus?: Campus): Service | undefined {
  return campus?.services?.find(s => s.day === 'Sunday') ?? campus?.services?.[0]
}

export function directionsUrl(campus: Campus): string {
  return campus.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(campus.address)}`
}
