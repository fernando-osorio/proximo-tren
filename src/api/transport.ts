type Station = {
  slug: string
  name: string
}

type Alert = [
  {
    title: string
    description: string
  }
]

type Branch = {
  slug: string
  name: string,
  alerts?: Alert[]
}

type Line = {
  slug: string
  name: string
  prename?: string
  stations: Station[],
  branche?: Branch[],
  alerts?: Alert[]
}

const DATA: Line[] = [
  {
    slug: 'sarmiento',
    prename: 'Línea',
    name: 'Sarmiento',
    branches: [
      {

      }
    ],
    stations: [
      { slug: 'once', name: 'Once' },
      { slug: 'moreno', name: 'Moreno' },
    ],
  },
  {
    slug: 'san-martin',
    prename: 'Línea',
    name: 'San Martín',
    stations: [
      { slug: 'retiro', name: 'Retiro' },
      { slug: 'dr-cabred', name: 'Dr. Cabred' },
    ],
  },
]

export async function getLines() {
  return new Promise<Line[]>((resolve) => {
    setTimeout(() => resolve(DATA), 400)
  })
}

export async function getLineStation(
  lineSlug: string,
  stationSlug: string,
) {
  return new Promise<{
    line: Line
    station: Station
  } | null>((resolve) => {
    setTimeout(() => {
      const line = DATA.find(l => l.slug === lineSlug)
      const station = line?.stations.find(s => s.slug === stationSlug)

      if (!line || !station) {
        resolve(null)
      } else {
        resolve({ line, station })
      }
    }, 400)
  })
}
