'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Activity, Users, Target, Brain, Heart, Trophy, 
  CheckCircle, Calendar, Phone, MapPin, Clock,
  TrendingUp, Award, Dumbbell, PersonStanding
} from 'lucide-react'
import Link from 'next/link'

export default function PTRehabPage({ params }: { params: { locale: string } }) {
  const [selectedProgram, setSelectedProgram] = useState<string>('post-surgery')

  const rehabPrograms = [
    {
      id: 'post-surgery',
      title: 'Post-Surgical Rehabilitation',
      description: 'Comprehensive recovery programs after joint replacement and orthopedic surgery',
      duration: '8-12 weeks',
      sessions: '2-3x per week',
      features: [
        'Personalized recovery timeline',
        'Pain management techniques',
        'Range of motion exercises',
        'Strength rebuilding',
        'Gait training',
        'Home exercise program'
      ]
    },
    {
      id: 'sports',
      title: 'Sports Rehabilitation',
      description: 'Return-to-play programs for athletes recovering from sports injuries',
      duration: '6-10 weeks',
      sessions: '3-4x per week',
      features: [
        'Sport-specific training',
        'Biomechanical analysis',
        'Agility and coordination',
        'Injury prevention education',
        'Performance optimization',
        'Gradual return to sport'
      ]
    },
    {
      id: 'chronic',
      title: 'Chronic Pain Management',
      description: 'Long-term strategies for managing persistent joint and musculoskeletal pain',
      duration: 'Ongoing',
      sessions: '1-2x per week',
      features: [
        'Pain reduction techniques',
        'Postural correction',
        'Core strengthening',
        'Manual therapy',
        'Lifestyle modifications',
        'Stress management'
      ]
    },
    {
      id: 'pre-surgery',
      title: 'Pre-Surgical Conditioning',
      description: 'Prepare your body for surgery to optimize recovery outcomes',
      duration: '4-6 weeks',
      sessions: '2-3x per week',
      features: [
        'Strength optimization',
        'Flexibility improvement',
        'Cardiovascular conditioning',
        'Education on post-op care',
        'Baseline assessments',
        'Recovery planning'
      ]
    }
  ]

  const therapyServices = [
    {
      icon: <PersonStanding className="h-8 w-8" />,
      title: 'Manual Therapy',
      description: 'Hands-on techniques to improve mobility and reduce pain'
    },
    {
      icon: <Activity className="h-8 w-8" />,
      title: 'Therapeutic Exercise',
      description: 'Customized exercise programs for strength and flexibility'
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: 'Neuromuscular Re-education',
      description: 'Restore normal movement patterns and coordination'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Aquatic Therapy',
      description: 'Low-impact exercises in our heated therapy pool'
    },
    {
      icon: <Dumbbell className="h-8 w-8" />,
      title: 'Strength Training',
      description: 'Progressive resistance training with state-of-the-art equipment'
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: 'Balance Training',
      description: 'Fall prevention and stability improvement programs'
    }
  ]

  const outcomes = [
    { metric: '95%', label: 'Patient Satisfaction Rate' },
    { metric: '87%', label: 'Return to Prior Activity Level' },
    { metric: '4.9/5', label: 'Average Patient Rating' },
    { metric: '92%', label: 'Would Recommend to Others' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/10 p-4 rounded-full">
                <Activity className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">Physical Therapy & Rehabilitation</h1>
            <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
              Expert rehabilitation services to help you recover, rebuild, and return to the activities you love
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                <Calendar className="mr-2 h-5 w-5" />
                Schedule Evaluation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Phone className="mr-2 h-5 w-5" />
                Call (214) 555-7000
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Programs Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Rehabilitation Programs</h2>
          
          <Tabs value={selectedProgram} onValueChange={setSelectedProgram} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              {rehabPrograms.map((program) => (
                <TabsTrigger key={program.id} value={program.id}>
                  {program.title.split(' ')[0]}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {rehabPrograms.map((program) => (
              <TabsContent key={program.id} value={program.id}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">{program.title}</CardTitle>
                    <p className="text-gray-600">{program.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-semibold mb-4">Program Details</h3>
                        <div className="space-y-3">
                          <div className="flex items-center">
                            <Clock className="h-5 w-5 text-gray-400 mr-3" />
                            <span>Duration: {program.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                            <span>Frequency: {program.sessions}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-4">What's Included</h3>
                        <ul className="space-y-2">
                          {program.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-6 flex gap-4">
                      <Button className="flex-1">
                        Learn More About This Program
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Schedule Consultation
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Therapy Services</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {therapyServices.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="text-green-600 mb-4">{service.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Outcomes Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Our Results Speak for Themselves</h2>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {outcomes.map((outcome, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">{outcome.metric}</div>
                <div className="text-gray-600">{outcome.label}</div>
              </div>
            ))}
          </div>

          {/* Success Stories */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <Trophy className="h-8 w-8 text-yellow-500 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Success Story</h3>
                  <p className="text-gray-700 italic mb-3">
                    "After my knee replacement, the PT team at DFW Joint Brand helped me not just walk again, 
                    but return to playing tennis within 3 months. Their expertise and encouragement made all the difference."
                  </p>
                  <p className="text-sm text-gray-600">- Sarah M., Age 62</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Technology Section */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Advanced Technology</h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            We utilize the latest rehabilitation technology to accelerate your recovery and track your progress
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <TrendingUp className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Motion Analysis</h3>
                <p className="text-sm text-gray-600">
                  3D movement tracking to optimize biomechanics
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <Award className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">AlterG Anti-Gravity Treadmill</h3>
                <p className="text-sm text-gray-600">
                  Reduce weight bearing for safe early mobilization
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <Target className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Biodex Balance System</h3>
                <p className="text-sm text-gray-600">
                  Comprehensive balance assessment and training
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Locations */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">Convenient Locations</h2>
          <p className="text-center text-gray-600 mb-8">
            Physical therapy available at all 15 DFW locations with flexible scheduling
          </p>
          <div className="text-center">
            <Button size="lg">
              <MapPin className="mr-2 h-5 w-5" />
              Find a Location Near You
            </Button>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Your Recovery Journey Today</h2>
          <p className="text-xl text-green-50 mb-8">
            Our expert therapists are ready to help you achieve your recovery goals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
              <Calendar className="mr-2 h-5 w-5" />
              Schedule Your First Visit
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Phone className="mr-2 h-5 w-5" />
              Speak with a Therapist
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}