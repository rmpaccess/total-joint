export interface DFWLocation {
  id: string
  city: string
  name: string
  address: string
  phone: string
  coordinates: {
    lat: number
    lng: number
  }
  specialties: string[]
  providers: number
  parkingAvailable: boolean
  wheelchairAccessible: boolean
  hours: {
    weekdays: string
    saturday: string
    sunday: string
  }
}

export const dfwLocations: DFWLocation[] = [
  {
    id: 'dallas-main',
    city: 'Dallas',
    name: 'Total Joint Specialists - Dallas Main',
    address: '12345 Dallas Parkway, Suite 100, Dallas, TX 75230',
    phone: '(214) 555-0100',
    coordinates: {
      lat: 32.9766,
      lng: -96.8265
    },
    specialties: ['Joint Replacement', 'Sports Medicine', 'Arthroscopy'],
    providers: 8,
    parkingAvailable: true,
    wheelchairAccessible: true,
    hours: {
      weekdays: '8:00 AM - 6:00 PM',
      saturday: '9:00 AM - 2:00 PM',
      sunday: 'Closed'
    }
  },
  {
    id: 'plano',
    city: 'Plano',
    name: 'Total Joint Specialists - Plano',
    address: '5678 Legacy Drive, Suite 200, Plano, TX 75024',
    phone: '(972) 555-0200',
    coordinates: {
      lat: 33.0447,
      lng: -96.7685
    },
    specialties: ['Joint Replacement', 'Physical Therapy', 'Pain Management'],
    providers: 6,
    parkingAvailable: true,
    wheelchairAccessible: true,
    hours: {
      weekdays: '8:00 AM - 5:30 PM',
      saturday: '9:00 AM - 1:00 PM',
      sunday: 'Closed'
    }
  },
  {
    id: 'frisco',
    city: 'Frisco',
    name: 'Total Joint Specialists - Frisco',
    address: '9101 Preston Road, Suite 300, Frisco, TX 75033',
    phone: '(469) 555-0300',
    coordinates: {
      lat: 33.1507,
      lng: -96.8236
    },
    specialties: ['Sports Medicine', 'Robotic Surgery', 'Joint Preservation'],
    providers: 5,
    parkingAvailable: true,
    wheelchairAccessible: true,
    hours: {
      weekdays: '7:30 AM - 5:00 PM',
      saturday: '8:00 AM - 12:00 PM',
      sunday: 'Closed'
    }
  },
  {
    id: 'fort-worth',
    city: 'Fort Worth',
    name: 'Total Joint Specialists - Fort Worth',
    address: '2345 West 7th Street, Suite 400, Fort Worth, TX 76107',
    phone: '(817) 555-0400',
    coordinates: {
      lat: 32.7555,
      lng: -97.3308
    },
    specialties: ['Joint Replacement', 'Trauma Care', 'Rehabilitation'],
    providers: 7,
    parkingAvailable: true,
    wheelchairAccessible: true,
    hours: {
      weekdays: '8:00 AM - 6:00 PM',
      saturday: '9:00 AM - 2:00 PM',
      sunday: 'Closed'
    }
  },
  {
    id: 'irving',
    city: 'Irving',
    name: 'Total Joint Specialists - Irving',
    address: '6789 MacArthur Boulevard, Suite 500, Irving, TX 75039',
    phone: '(972) 555-0500',
    coordinates: {
      lat: 32.8631,
      lng: -96.9583
    },
    specialties: ['Minimally Invasive Surgery', 'Joint Replacement', 'Sports Medicine'],
    providers: 4,
    parkingAvailable: true,
    wheelchairAccessible: true,
    hours: {
      weekdays: '8:30 AM - 5:30 PM',
      saturday: 'Closed',
      sunday: 'Closed'
    }
  }
]

export function getLocationByCity(city: string): DFWLocation | undefined {
  return dfwLocations.find(loc => 
    loc.city.toLowerCase() === city.toLowerCase()
  )
}

export function getLocationById(id: string): DFWLocation | undefined {
  return dfwLocations.find(loc => loc.id === id)
}