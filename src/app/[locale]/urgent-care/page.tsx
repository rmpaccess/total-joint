'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Clock, MapPin, Phone, AlertTriangle, CheckCircle, 
  Calendar, Activity, Zap, Shield, Users, Star,
  ChevronRight, AlertCircle, Heart
} from 'lucide-react'
import Link from 'next/link'

export default function UrgentCarePage({ params }: { params: { locale: string } }) {
  const [selectedLocation, setSelectedLocation] = useState<string>('')
  const [showWaitTimes, setShowWaitTimes] = useState(false)

  const urgentCareLocations = [
    {
      id: 'dallas-main',
      name: 'Dallas Main Campus',
      address: '1234 Medical Plaza Dr, Dallas, TX 75201',
      phone: '(214) 555-0911',
      waitTime: '15 min',
      hours: '8am - 10pm',
      distance: '2.3 miles'
    },
    {
      id: 'plano',
      name: 'Plano Urgent Care',
      address: '5678 Healthcare Blvd, Plano, TX 75093',
      phone: '(972) 555-0911',
      waitTime: '25 min',
      hours: '7am - 11pm',
      distance: '5.8 miles'
    },
    {
      id: 'frisco',
      name: 'Frisco Sports Medicine',
      address: '9012 Wellness Way, Frisco, TX 75034',
      phone: '(469) 555-0911',
      waitTime: '10 min',
      hours: '24/7',
      distance: '7.2 miles'
    }
  ]

  const urgentConditions = [
    'Acute joint pain or swelling',
    'Sports injuries',
    'Sprains and strains',
    'Minor fractures',
    'Work-related injuries',
    'Fall injuries',
    'Back pain',
    'Muscle injuries'
  ]

  const emergencyConditions = [
    'Severe trauma or fractures',
    'Loss of consciousness',
    'Inability to bear weight',
    'Severe bleeding',
    'Chest pain or difficulty breathing',
    'Head injuries with confusion'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Emergency Banner */}
      <Alert className="rounded-none bg-red-50 border-red-200">
        <AlertTriangle className="h-4 w-4 text-red-600" />
        <AlertDescription className="text-red-800">
          <strong>Life-threatening emergency?</strong> Call 911 immediately or visit your nearest emergency room.
        </AlertDescription>
      </Alert>

      {/* Hero Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/10 p-4 rounded-full">
                <Zap className="h-12 w-12 text-yellow-400" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">Urgent Orthopedic Care</h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Same-day treatment for acute injuries and joint pain. 
              No appointment needed at our urgent care locations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                <MapPin className="mr-2 h-5 w-5" />
                Find Nearest Location
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Clock className="mr-2 h-5 w-5" />
                Check Wait Times
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Wait Times Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Current Wait Times</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {urgentCareLocations.map((location) => (
              <Card key={location.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => setSelectedLocation(location.id)}>
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{location.name}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{location.distance} away</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">{location.waitTime}</div>
                      <div className="text-xs text-gray-500">wait time</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                      {location.address}
                    </div>
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 mr-2 text-gray-400" />
                      Open {location.hours}
                    </div>
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      {location.phone}
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="flex-1">
                      Get Directions
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      Save My Spot
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* When to Visit Section */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">When to Visit Urgent Care vs. Emergency Room</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Urgent Care */}
            <Card className="border-green-200">
              <CardHeader className="bg-green-50">
                <CardTitle className="flex items-center text-green-800">
                  <CheckCircle className="h-6 w-6 mr-2" />
                  Visit Urgent Care For:
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {urgentConditions.map((condition, index) => (
                    <li key={index} className="flex items-start">
                      <ChevronRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{condition}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Average wait time:</strong> 15-30 minutes<br />
                    <strong>Cost:</strong> $$ (Lower than ER)
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Room */}
            <Card className="border-red-200">
              <CardHeader className="bg-red-50">
                <CardTitle className="flex items-center text-red-800">
                  <AlertCircle className="h-6 w-6 mr-2" />
                  Go to Emergency Room For:
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {emergencyConditions.map((condition, index) => (
                    <li key={index} className="flex items-start">
                      <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{condition}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-4 bg-red-50 rounded-lg">
                  <p className="text-sm text-red-800">
                    <strong>Call 911</strong> for immediate life-threatening emergencies<br />
                    <strong>Open:</strong> 24/7 Emergency Services
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Urgent Care Services</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <Activity className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Digital X-Rays</h3>
                <p className="text-sm text-gray-600">
                  On-site imaging for immediate diagnosis of fractures and injuries
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <Heart className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Injury Treatment</h3>
                <p className="text-sm text-gray-600">
                  Splinting, casting, and wound care for acute injuries
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <Shield className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Sports Medicine</h3>
                <p className="text-sm text-gray-600">
                  Specialized care for athletes and sports-related injuries
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <Users className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Expert Staff</h3>
                <p className="text-sm text-gray-600">
                  Board-certified physicians and orthopedic specialists
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Insurance Section */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Insurance & Payment</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            We accept most major insurance plans and offer transparent pricing for self-pay patients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline">
              Check Insurance Coverage
            </Button>
            <Button size="lg" variant="outline">
              View Self-Pay Pricing
            </Button>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Immediate Care?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Walk in today or save your spot online to reduce wait time
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
              <Calendar className="mr-2 h-5 w-5" />
              Save My Spot Online
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Phone className="mr-2 h-5 w-5" />
              Call (214) 555-0911
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}