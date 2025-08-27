/**
 * Custom Analytics Dashboard
 * HIPAA-compliant dashboard for healthcare practice KPIs
 */

'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { analytics } from '@/lib/analytics'
import { auditLogger } from '@/lib/audit/audit-logger'

interface DashboardData {
  appointments: {
    total: number
    thisMonth: number
    lastMonth: number
    byCondition: Record<string, number>
    byLocation: Record<string, number>
    conversionRate: number
  }
  phoneLeads: {
    total: number
    answered: number
    missed: number
    averageDuration: number
    bySource: Record<string, number>
  }
  webMetrics: {
    visitors: number
    pageViews: number
    bounceRate: number
    avgSessionDuration: number
    topPages: Array<{ page: string; views: number }>
  }
  formSubmissions: {
    total: number
    completionRate: number
    abandonment: number
    byType: Record<string, number>
  }
  patientJourney: {
    awareness: number
    consideration: number
    decision: number
    retention: number
  }
  complianceMetrics: {
    hipaaCompliance: number
    auditTrailCompleteness: number
    dataEncryption: number
    accessControl: number
  }
}

interface ChartProps {
  data: any[]
  title: string
  type: 'line' | 'bar' | 'pie' | 'donut'
}

const SimpleChart: React.FC<ChartProps> = ({ data, title, type }) => {
  // Simplified chart component - in production, use a proper charting library
  return (
    <div className="border rounded-lg p-4">
      <h4 className="font-semibold mb-2">{title}</h4>
      <div className="h-48 flex items-center justify-center bg-gray-50 rounded">
        <p className="text-gray-500">Chart: {type}</p>
        <p className="text-sm ml-2">({data.length} data points)</p>
      </div>
    </div>
  )
}

export const CustomDashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d')
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([
    'appointments',
    'phoneLeads',
    'webMetrics'
  ])

  useEffect(() => {
    loadDashboardData()
  }, [dateRange])

  const loadDashboardData = async (): Promise<void> => {
    setLoading(true)
    setError(null)

    try {
      // Log dashboard access
      await auditLogger.logDataProcessing({
        sessionId: analytics.getSessionId() || 'unknown',
        processType: 'dashboard_view',
        dataTypes: ['analytics', 'appointments', 'leads'],
        phiInvolved: false, // Dashboard shows aggregated, non-PHI data
        purpose: 'practice_analytics',
        outcome: 'success'
      })

      // Fetch aggregated analytics data
      const data = await fetchDashboardMetrics(dateRange)
      setDashboardData(data)

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load dashboard'
      setError(errorMessage)
      
      // Log error
      await auditLogger.logDataProcessing({
        sessionId: analytics.getSessionId() || 'unknown',
        processType: 'dashboard_view',
        dataTypes: ['analytics'],
        phiInvolved: false,
        purpose: 'practice_analytics',
        outcome: 'failure',
        errorDetails: errorMessage
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchDashboardMetrics = async (range: string): Promise<DashboardData> => {
    // Mock implementation - replace with actual API calls
    await new Promise(resolve => setTimeout(resolve, 1000))

    return {
      appointments: {
        total: 156,
        thisMonth: 52,
        lastMonth: 48,
        byCondition: {
          'Knee Replacement': 32,
          'Hip Replacement': 28,
          'Shoulder Surgery': 18,
          'Sports Medicine': 24,
          'Arthroscopy': 16,
          'Other': 38
        },
        byLocation: {
          'Dallas': 68,
          'Plano': 42,
          'Frisco': 28,
          'McKinney': 18
        },
        conversionRate: 12.3
      },
      phoneLeads: {
        total: 284,
        answered: 198,
        missed: 86,
        averageDuration: 187, // seconds
        bySource: {
          'Google Ads': 89,
          'Organic Search': 67,
          'Facebook': 34,
          'Direct': 52,
          'Referral': 42
        }
      },
      webMetrics: {
        visitors: 2847,
        pageViews: 8932,
        bounceRate: 34.2,
        avgSessionDuration: 245, // seconds
        topPages: [
          { page: '/treatments/knee-replacement', views: 892 },
          { page: '/treatments/hip-replacement', views: 674 },
          { page: '/locations/dallas', views: 543 },
          { page: '/providers', views: 489 },
          { page: '/diagnostic-quiz', views: 387 }
        ]
      },
      formSubmissions: {
        total: 127,
        completionRate: 68.4,
        abandonment: 31.6,
        byType: {
          'Appointment Request': 45,
          'Contact Form': 32,
          'Insurance Verification': 28,
          'Diagnostic Quiz': 22
        }
      },
      patientJourney: {
        awareness: 2847, // visitors
        consideration: 1204, // engaged users
        decision: 127, // form submissions
        retention: 89 // returning patients
      },
      complianceMetrics: {
        hipaaCompliance: 98.7,
        auditTrailCompleteness: 99.2,
        dataEncryption: 100,
        accessControl: 96.8
      }
    }
  }

  const kpiCards = useMemo(() => {
    if (!dashboardData) return []

    return [
      {
        title: 'Total Appointments',
        value: dashboardData.appointments.total,
        change: `+${((dashboardData.appointments.thisMonth - dashboardData.appointments.lastMonth) / dashboardData.appointments.lastMonth * 100).toFixed(1)}%`,
        trend: 'up' as const,
        color: 'text-green-600'
      },
      {
        title: 'Phone Leads',
        value: dashboardData.phoneLeads.total,
        change: `${((dashboardData.phoneLeads.answered / dashboardData.phoneLeads.total) * 100).toFixed(1)}% answered`,
        trend: 'stable' as const,
        color: 'text-blue-600'
      },
      {
        title: 'Website Visitors',
        value: dashboardData.webMetrics.visitors.toLocaleString(),
        change: `${dashboardData.webMetrics.bounceRate}% bounce rate`,
        trend: 'down' as const,
        color: 'text-purple-600'
      },
      {
        title: 'Conversion Rate',
        value: `${dashboardData.appointments.conversionRate}%`,
        change: 'From web traffic',
        trend: 'up' as const,
        color: 'text-emerald-600'
      }
    ]
  }, [dashboardData])

  const appointmentsByCondition = useMemo(() => {
    if (!dashboardData) return []
    
    return Object.entries(dashboardData.appointments.byCondition).map(([condition, count]) => ({
      name: condition,
      value: count,
      percentage: ((count / dashboardData.appointments.total) * 100).toFixed(1)
    }))
  }, [dashboardData])

  const phoneLeadsBySource = useMemo(() => {
    if (!dashboardData) return []
    
    return Object.entries(dashboardData.phoneLeads.bySource).map(([source, count]) => ({
      name: source,
      value: count,
      percentage: ((count / dashboardData.phoneLeads.total) * 100).toFixed(1)
    }))
  }, [dashboardData])

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-gray-200 h-32 rounded-lg"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-gray-200 h-64 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="text-red-800 font-semibold">Error Loading Dashboard</h3>
          <p className="text-red-600">{error}</p>
          <Button onClick={loadDashboardData} className="mt-2">
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Practice Analytics Dashboard</h1>
          <p className="text-gray-600">HIPAA-compliant analytics and performance metrics</p>
        </div>
        
        <div className="flex gap-2">
          {(['7d', '30d', '90d'] as const).map(range => (
            <Button
              key={range}
              variant={dateRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setDateRange(range)}
            >
              {range === '7d' ? '7 days' : range === '30d' ? '30 days' : '90 days'}
            </Button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpiCards.map((kpi, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
                <p className={`text-sm ${kpi.color}`}>{kpi.change}</p>
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-gray-100`}>
                {kpi.trend === 'up' ? '↗' : kpi.trend === 'down' ? '↙' : '→'}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* Appointments by Condition */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Appointments by Condition</h3>
          <div className="space-y-3">
            {appointmentsByCondition.map(item => (
              <div key={item.name} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{item.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{item.value}</span>
                  <span className="text-xs text-gray-500">({item.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Phone Leads by Source */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Phone Leads by Source</h3>
          <div className="space-y-3">
            {phoneLeadsBySource.map(item => (
              <div key={item.name} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{item.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{item.value}</span>
                  <span className="text-xs text-gray-500">({item.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Patient Journey Funnel */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Patient Journey</h3>
          <div className="space-y-4">
            {Object.entries(dashboardData?.patientJourney || {}).map(([stage, count]) => (
              <div key={stage} className="flex items-center gap-3">
                <div className="w-20 text-sm capitalize">{stage}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-blue-500 h-4 rounded-full"
                    style={{ width: `${(count / (dashboardData?.patientJourney.awareness || 1)) * 100}%` }}
                  ></div>
                </div>
                <div className="w-16 text-sm font-medium text-right">{count.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* HIPAA Compliance Metrics */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">HIPAA Compliance Status</h3>
          <div className="space-y-4">
            {Object.entries(dashboardData?.complianceMetrics || {}).map(([metric, score]) => (
              <div key={metric} className="flex items-center gap-3">
                <div className="w-32 text-sm capitalize">{metric.replace(/([A-Z])/g, ' $1').trim()}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full ${score >= 95 ? 'bg-green-500' : score >= 90 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${score}%` }}
                  ></div>
                </div>
                <div className="w-12 text-sm font-medium text-right">{score}%</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Pages Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Top Performing Pages</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Page</th>
                <th className="text-right py-2">Views</th>
                <th className="text-right py-2">% of Total</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData?.webMetrics.topPages.map((page, index) => (
                <tr key={index} className="border-b">
                  <td className="py-2 text-sm">{page.page}</td>
                  <td className="py-2 text-sm text-right">{page.views.toLocaleString()}</td>
                  <td className="py-2 text-sm text-right">
                    {((page.views / dashboardData.webMetrics.pageViews) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Footer */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600 text-center">
          🔒 All data is HIPAA-compliant and anonymized. No PHI is stored or displayed in analytics.
          Last updated: {new Date().toLocaleString()}
        </p>
      </div>
    </div>
  )
}

export default CustomDashboard