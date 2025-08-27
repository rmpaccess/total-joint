/**
 * Analytics Dashboard Component
 * Internal dashboard for tracking KPIs and conversion metrics
 */

'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { 
  TrendingUp, 
  Phone, 
  Calendar, 
  Users, 
  MapPin, 
  Clock,
  DollarSign,
  BarChart3,
  RefreshCw
} from 'lucide-react'
import { analytics } from '@/lib/analytics'
import { cn } from '@/lib/utils'

interface KPIData {
  appointments: {
    total: number
    thisWeek: number
    conversion_rate: number
    average_value: number
  }
  calls: {
    total: number
    thisWeek: number
    conversion_rate: number
    average_duration: number
  }
  forms: {
    total: number
    thisWeek: number
    completion_rate: number
  }
  traffic: {
    sessions: number
    unique_visitors: number
    traffic_sources: Record<string, number>
  }
  locations: {
    [key: string]: {
      appointments: number
      calls: number
      conversion_rate: number
    }
  }
  conditions: {
    [key: string]: {
      interest: number
      appointments: number
      conversion_rate: number
    }
  }
}

interface AnalyticsDashboardProps {
  className?: string
  isInternal?: boolean // For internal staff use only
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ 
  className,
  isInternal = false 
}) => {
  const [data, setData] = useState<KPIData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter'>('week')
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  useEffect(() => {
    if (isInternal) {
      loadAnalyticsData()
    }
  }, [isInternal, selectedPeriod])

  const loadAnalyticsData = async () => {
    if (!isInternal) return

    setLoading(true)
    try {
      // In a real implementation, this would fetch from your analytics API
      // For now, we'll simulate the data structure
      const mockData: KPIData = {
        appointments: {
          total: 156,
          thisWeek: 23,
          conversion_rate: 0.18,
          average_value: 150
        },
        calls: {
          total: 89,
          thisWeek: 12,
          conversion_rate: 0.34,
          average_duration: 4.2
        },
        forms: {
          total: 234,
          thisWeek: 34,
          completion_rate: 0.67
        },
        traffic: {
          sessions: 1247,
          unique_visitors: 892,
          traffic_sources: {
            'organic': 45,
            'paid': 25,
            'direct': 20,
            'social': 10
          }
        },
        locations: {
          'dallas': {
            appointments: 45,
            calls: 28,
            conversion_rate: 0.22
          },
          'plano': {
            appointments: 38,
            calls: 24,
            conversion_rate: 0.19
          },
          'fort-worth': {
            appointments: 33,
            calls: 19,
            conversion_rate: 0.16
          },
          'frisco': {
            appointments: 29,
            calls: 15,
            conversion_rate: 0.15
          }
        },
        conditions: {
          'knee-pain': {
            interest: 234,
            appointments: 45,
            conversion_rate: 0.19
          },
          'shoulder-pain': {
            interest: 189,
            appointments: 32,
            conversion_rate: 0.17
          },
          'hip-pain': {
            interest: 156,
            appointments: 28,
            conversion_rate: 0.18
          },
          'joint-replacement': {
            interest: 145,
            appointments: 31,
            conversion_rate: 0.21
          }
        }
      }

      setData(mockData)
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Error loading analytics data:', error)
      analytics.trackError('Dashboard data load failed', false, 'analytics_dashboard')
    } finally {
      setLoading(false)
    }
  }

  if (!isInternal) {
    return (
      <Card variant="medical" className={className}>
        <CardContent className="p-8 text-center">
          <div className="text-slate-500">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Analytics dashboard is available for internal use only.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (loading) {
    return (
      <Card variant="medical" className={className}>
        <CardContent className="p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-slate-200 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-24 bg-slate-200 rounded"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const calculateCostPerBooking = () => {
    if (!data) return 0
    // Assuming average marketing spend - this would come from your marketing data
    const estimatedMarketingSpend = 5000 // per week
    return Math.round(estimatedMarketingSpend / data.appointments.thisWeek)
  }

  const formatPercentage = (value: number) => `${(value * 100).toFixed(1)}%`
  const formatCurrency = (value: number) => `$${value.toLocaleString()}`

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Analytics Dashboard</h2>
          <p className="text-slate-600">
            {lastUpdated && `Last updated: ${lastUpdated.toLocaleString()}`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
          <HealthcareButton
            onClick={loadAnalyticsData}
            variant="outline"
            size="sm"
            icon={<RefreshCw className="w-4 h-4" />}
          >
            Refresh
          </HealthcareButton>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Appointments */}
        <Card variant="medical">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Appointments Booked</p>
                <p className="text-2xl font-bold text-slate-900">{data?.appointments.thisWeek}</p>
                <p className="text-sm text-green-600">
                  {formatPercentage(data?.appointments.conversion_rate || 0)} conversion rate
                </p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        {/* Phone Calls */}
        <Card variant="medical">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Phone Calls</p>
                <p className="text-2xl font-bold text-slate-900">{data?.calls.thisWeek}</p>
                <p className="text-sm text-green-600">
                  {data?.calls.average_duration}min avg duration
                </p>
              </div>
              <Phone className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        {/* Form Submissions */}
        <Card variant="medical">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Form Submissions</p>
                <p className="text-2xl font-bold text-slate-900">{data?.forms.thisWeek}</p>
                <p className="text-sm text-green-600">
                  {formatPercentage(data?.forms.completion_rate || 0)} completion rate
                </p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        {/* Cost Per Booking */}
        <Card variant="medical">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Cost Per Booking</p>
                <p className="text-2xl font-bold text-slate-900">
                  {formatCurrency(calculateCostPerBooking())}
                </p>
                <p className="text-sm text-slate-600">
                  {formatCurrency(data?.appointments.average_value || 0)} avg value
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Location Breakdown */}
      <Card variant="medical">
        <CardHeader>
          <CardTitle level={3}>Performance by Location</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data && Object.entries(data.locations).map(([city, stats]) => (
              <div key={city} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-slate-500" />
                  <div>
                    <p className="font-semibold capitalize">{city.replace('-', ' ')}</p>
                    <p className="text-sm text-slate-600">
                      {stats.appointments} appointments • {stats.calls} calls
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">
                    {formatPercentage(stats.conversion_rate)}
                  </p>
                  <p className="text-sm text-slate-600">conversion rate</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Condition Interest */}
      <Card variant="medical">
        <CardHeader>
          <CardTitle level={3}>Top Conditions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data && Object.entries(data.conditions).map(([condition, stats]) => (
              <div key={condition} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-semibold capitalize">{condition.replace('-', ' ')}</p>
                  <p className="text-sm text-slate-600">
                    {stats.interest} page views • {stats.appointments} appointments
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-blue-600">
                    {formatPercentage(stats.conversion_rate)}
                  </p>
                  <p className="text-sm text-slate-600">conversion rate</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Traffic Sources */}
      <Card variant="medical">
        <CardHeader>
          <CardTitle level={3}>Traffic Sources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data && Object.entries(data.traffic.traffic_sources).map(([source, percentage]) => (
              <div key={source} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-3 h-3 rounded-full',
                    source === 'organic' && 'bg-green-500',
                    source === 'paid' && 'bg-blue-500',
                    source === 'direct' && 'bg-purple-500',
                    source === 'social' && 'bg-pink-500'
                  )}></div>
                  <span className="capitalize font-medium">{source}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-slate-200 rounded-full h-2">
                    <div 
                      className={cn(
                        'h-2 rounded-full',
                        source === 'organic' && 'bg-green-500',
                        source === 'paid' && 'bg-blue-500',
                        source === 'direct' && 'bg-purple-500',
                        source === 'social' && 'bg-pink-500'
                      )}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">{percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AnalyticsDashboard