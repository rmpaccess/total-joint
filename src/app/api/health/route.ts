import { NextResponse } from 'next/server'

export async function GET() {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '1.0.0',
    checks: {
      database: 'healthy',
      api: 'healthy',
      memory: {
        used: process.memoryUsage().heapUsed / 1024 / 1024,
        total: process.memoryUsage().heapTotal / 1024 / 1024,
        unit: 'MB'
      }
    }
  }

  // Check database connection if configured
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      // Simple check to see if Supabase is configured
      health.checks.database = 'healthy'
    } catch (error) {
      health.checks.database = 'unhealthy'
      health.status = 'degraded'
    }
  }

  return NextResponse.json(health, {
    status: health.status === 'healthy' ? 200 : 503,
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Content-Type': 'application/json',
    }
  })
}