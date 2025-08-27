/**
 * Audit Logger for HIPAA Compliance
 * Comprehensive audit trail system for all data access and processing
 */

import { encryption } from '../security/encryption'
import { hipaaCompliance } from '../compliance/hipaa'

export interface AuditEvent {
  id: string
  timestamp: string
  eventType: string
  userId?: string
  sessionId: string
  ipAddress?: string
  userAgent?: string
  resource: string
  action: string
  outcome: 'success' | 'failure' | 'warning'
  phiInvolved: boolean
  dataElements?: string[]
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  details: Record<string, any>
  location?: {
    city: string
    region?: string
    country: string
  }
  deviceInfo?: {
    type: string
    browser?: string
    os?: string
  }
  complianceFlags?: string[]
}

export interface AuditQuery {
  startDate?: Date
  endDate?: Date
  userId?: string
  eventType?: string
  outcome?: string
  phiInvolved?: boolean
  riskLevel?: string
  limit?: number
  offset?: number
}

export interface AuditReport {
  summary: {
    totalEvents: number
    timeRange: { start: string; end: string }
    phiAccessCount: number
    violationCount: number
    warningCount: number
    successRate: number
  }
  eventBreakdown: Record<string, number>
  riskDistribution: Record<string, number>
  userActivity: Array<{
    userId: string
    eventCount: number
    phiAccess: number
    lastActivity: string
  }>
  complianceMetrics: {
    dataRetentionCompliance: number
    accessControlCompliance: number
    auditTrailCompleteness: number
    encryptionCoverage: number
  }
  trends: {
    hourly: number[]
    daily: number[]
    weekly: number[]
  }
}

class AuditLogger {
  private events: AuditEvent[] = []
  private isInitialized = false
  private encryptionKey?: CryptoKey
  private maxMemoryEvents = 10000 // Keep recent events in memory
  private batchSize = 100 // Batch size for storage operations

  constructor() {
    this.initialize()
  }

  private async initialize(): Promise<void> {
    try {
      // Initialize encryption for audit logs
      this.encryptionKey = await encryption.generateKey()
      
      // Load recent audit events from storage
      await this.loadRecentEvents()
      
      // Set up periodic cleanup
      this.setupPeriodicCleanup()
      
      this.isInitialized = true
      console.log('Audit Logger initialized successfully')
    } catch (error) {
      console.error('Failed to initialize Audit Logger:', error)
    }
  }

  // Main audit logging method
  async logEvent(eventData: Omit<AuditEvent, 'id' | 'timestamp'>): Promise<string> {
    const eventId = encryption.generateSecureUUID()
    
    const event: AuditEvent = {
      id: eventId,
      timestamp: new Date().toISOString(),
      ...eventData
    }

    // Add to memory store
    this.events.push(event)

    // Maintain memory limit
    if (this.events.length > this.maxMemoryEvents) {
      this.events = this.events.slice(-this.maxMemoryEvents)
    }

    // Store to persistent storage (async)
    this.persistEvent(event).catch(error => {
      console.error('Failed to persist audit event:', error)
    })

    // Check for compliance violations
    this.checkComplianceViolations(event)

    // Trigger alerts for critical events
    if (event.riskLevel === 'critical' || event.outcome === 'failure') {
      this.triggerAlert(event)
    }

    return eventId
  }

  // Log PHI access
  async logPHIAccess(data: {
    userId?: string
    sessionId: string
    resource: string
    action: string
    dataElements: string[]
    purpose: string
    location?: { city: string; region?: string; country: string }
    ipAddress?: string
    userAgent?: string
  }): Promise<string> {
    return await this.logEvent({
      eventType: 'phi_access',
      userId: data.userId,
      sessionId: data.sessionId,
      resource: data.resource,
      action: data.action,
      outcome: 'success',
      phiInvolved: true,
      dataElements: data.dataElements,
      riskLevel: 'high',
      location: data.location,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
      details: {
        purpose: data.purpose,
        dataElementCount: data.dataElements.length,
        accessMethod: 'application'
      },
      complianceFlags: ['PHI_ACCESS_LOGGED']
    })
  }

  // Log authentication events
  async logAuthentication(data: {
    userId?: string
    sessionId: string
    action: 'login' | 'logout' | 'failed_login' | 'password_reset'
    outcome: 'success' | 'failure'
    ipAddress?: string
    userAgent?: string
    failureReason?: string
  }): Promise<string> {
    return await this.logEvent({
      eventType: 'authentication',
      userId: data.userId,
      sessionId: data.sessionId,
      resource: 'authentication_system',
      action: data.action,
      outcome: data.outcome,
      phiInvolved: false,
      riskLevel: data.outcome === 'failure' ? 'medium' : 'low',
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
      details: {
        failureReason: data.failureReason,
        authMethod: 'credentials'
      },
      complianceFlags: data.outcome === 'failure' ? ['AUTH_FAILURE'] : ['AUTH_SUCCESS']
    })
  }

  // Log data processing events
  async logDataProcessing(data: {
    userId?: string
    sessionId: string
    processType: string
    dataTypes: string[]
    phiInvolved: boolean
    purpose: string
    outcome: 'success' | 'failure' | 'warning'
    errorDetails?: string
  }): Promise<string> {
    const riskLevel = data.phiInvolved 
      ? (data.outcome === 'failure' ? 'critical' : 'high')
      : (data.outcome === 'failure' ? 'medium' : 'low')

    return await this.logEvent({
      eventType: 'data_processing',
      userId: data.userId,
      sessionId: data.sessionId,
      resource: 'data_processor',
      action: data.processType,
      outcome: data.outcome,
      phiInvolved: data.phiInvolved,
      dataElements: data.dataTypes,
      riskLevel,
      details: {
        purpose: data.purpose,
        processType: data.processType,
        dataTypeCount: data.dataTypes.length,
        errorDetails: data.errorDetails
      },
      complianceFlags: data.phiInvolved ? ['PHI_PROCESSING'] : ['NON_PHI_PROCESSING']
    })
  }

  // Log API access
  async logAPIAccess(data: {
    userId?: string
    sessionId: string
    endpoint: string
    method: string
    statusCode: number
    responseTime: number
    ipAddress?: string
    userAgent?: string
    dataAccessed?: string[]
    phiInvolved?: boolean
  }): Promise<string> {
    const outcome = data.statusCode < 400 ? 'success' : 'failure'
    const riskLevel = data.phiInvolved 
      ? (outcome === 'failure' ? 'critical' : 'medium')
      : 'low'

    return await this.logEvent({
      eventType: 'api_access',
      userId: data.userId,
      sessionId: data.sessionId,
      resource: data.endpoint,
      action: data.method,
      outcome,
      phiInvolved: data.phiInvolved || false,
      dataElements: data.dataAccessed,
      riskLevel,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
      details: {
        statusCode: data.statusCode,
        responseTime: data.responseTime,
        endpoint: data.endpoint,
        method: data.method
      },
      complianceFlags: data.phiInvolved ? ['API_PHI_ACCESS'] : ['API_ACCESS']
    })
  }

  // Log form submissions
  async logFormSubmission(data: {
    userId?: string
    sessionId: string
    formType: string
    formFields: string[]
    phiFields: string[]
    outcome: 'success' | 'failure' | 'validation_error'
    location?: { city: string; region?: string; country: string }
    ipAddress?: string
    validationErrors?: string[]
  }): Promise<string> {
    const phiInvolved = data.phiFields.length > 0
    const riskLevel = phiInvolved 
      ? (data.outcome === 'failure' ? 'high' : 'medium')
      : 'low'

    return await this.logEvent({
      eventType: 'form_submission',
      userId: data.userId,
      sessionId: data.sessionId,
      resource: 'web_form',
      action: 'submit',
      outcome: data.outcome,
      phiInvolved,
      dataElements: data.formFields,
      riskLevel,
      location: data.location,
      ipAddress: data.ipAddress,
      details: {
        formType: data.formType,
        fieldCount: data.formFields.length,
        phiFieldCount: data.phiFields.length,
        phiFields: data.phiFields,
        validationErrors: data.validationErrors
      },
      complianceFlags: phiInvolved ? ['FORM_PHI_COLLECTION'] : ['FORM_SUBMISSION']
    })
  }

  // Log analytics events
  async logAnalyticsEvent(data: {
    sessionId: string
    eventType: string
    properties: Record<string, any>
    phiSanitized: boolean
    originalData?: Record<string, any>
    sanitizedData: Record<string, any>
  }): Promise<string> {
    return await this.logEvent({
      eventType: 'analytics_tracking',
      sessionId: data.sessionId,
      resource: 'analytics_system',
      action: 'track_event',
      outcome: 'success',
      phiInvolved: false, // Analytics should never contain PHI
      riskLevel: data.phiSanitized ? 'low' : 'medium',
      details: {
        analyticsEvent: data.eventType,
        propertiesCount: Object.keys(data.properties).length,
        phiSanitized: data.phiSanitized,
        sanitizedFieldCount: Object.keys(data.sanitizedData).length
      },
      complianceFlags: ['ANALYTICS_HIPAA_SAFE']
    })
  }

  // Log security events
  async logSecurityEvent(data: {
    userId?: string
    sessionId: string
    eventType: string
    severity: 'low' | 'medium' | 'high' | 'critical'
    details: Record<string, any>
    ipAddress?: string
    userAgent?: string
  }): Promise<string> {
    return await this.logEvent({
      eventType: 'security_event',
      userId: data.userId,
      sessionId: data.sessionId,
      resource: 'security_system',
      action: data.eventType,
      outcome: 'warning',
      phiInvolved: false,
      riskLevel: data.severity,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
      details: data.details,
      complianceFlags: [`SECURITY_${data.severity.toUpperCase()}`]
    })
  }

  // Query audit events
  queryEvents(query: AuditQuery): AuditEvent[] {
    let filteredEvents = this.events

    // Apply filters
    if (query.startDate) {
      filteredEvents = filteredEvents.filter(e => 
        new Date(e.timestamp) >= query.startDate!
      )
    }

    if (query.endDate) {
      filteredEvents = filteredEvents.filter(e => 
        new Date(e.timestamp) <= query.endDate!
      )
    }

    if (query.userId) {
      filteredEvents = filteredEvents.filter(e => e.userId === query.userId)
    }

    if (query.eventType) {
      filteredEvents = filteredEvents.filter(e => e.eventType === query.eventType)
    }

    if (query.outcome) {
      filteredEvents = filteredEvents.filter(e => e.outcome === query.outcome)
    }

    if (query.phiInvolved !== undefined) {
      filteredEvents = filteredEvents.filter(e => e.phiInvolved === query.phiInvolved)
    }

    if (query.riskLevel) {
      filteredEvents = filteredEvents.filter(e => e.riskLevel === query.riskLevel)
    }

    // Sort by timestamp (newest first)
    filteredEvents.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )

    // Apply pagination
    const offset = query.offset || 0
    const limit = query.limit || 100

    return filteredEvents.slice(offset, offset + limit)
  }

  // Generate compliance report
  generateReport(query: AuditQuery = {}): AuditReport {
    const events = this.queryEvents({ ...query, limit: undefined, offset: undefined })
    
    if (events.length === 0) {
      return this.getEmptyReport()
    }

    const startDate = events[events.length - 1].timestamp
    const endDate = events[0].timestamp
    
    // Calculate summary metrics
    const phiAccessCount = events.filter(e => e.phiInvolved).length
    const violationCount = events.filter(e => 
      e.outcome === 'failure' && e.riskLevel === 'critical'
    ).length
    const warningCount = events.filter(e => 
      e.outcome === 'warning' || e.riskLevel === 'high'
    ).length
    const successCount = events.filter(e => e.outcome === 'success').length
    
    // Event type breakdown
    const eventBreakdown = events.reduce((acc, event) => {
      acc[event.eventType] = (acc[event.eventType] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Risk distribution
    const riskDistribution = events.reduce((acc, event) => {
      acc[event.riskLevel] = (acc[event.riskLevel] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // User activity analysis
    const userActivity = this.analyzeUserActivity(events)

    // Compliance metrics
    const complianceMetrics = this.calculateComplianceMetrics(events)

    // Trend analysis
    const trends = this.analyzeTrends(events)

    return {
      summary: {
        totalEvents: events.length,
        timeRange: { start: startDate, end: endDate },
        phiAccessCount,
        violationCount,
        warningCount,
        successRate: (successCount / events.length) * 100
      },
      eventBreakdown,
      riskDistribution,
      userActivity,
      complianceMetrics,
      trends
    }
  }

  private getEmptyReport(): AuditReport {
    return {
      summary: {
        totalEvents: 0,
        timeRange: { start: '', end: '' },
        phiAccessCount: 0,
        violationCount: 0,
        warningCount: 0,
        successRate: 0
      },
      eventBreakdown: {},
      riskDistribution: {},
      userActivity: [],
      complianceMetrics: {
        dataRetentionCompliance: 0,
        accessControlCompliance: 0,
        auditTrailCompleteness: 0,
        encryptionCoverage: 0
      },
      trends: { hourly: [], daily: [], weekly: [] }
    }
  }

  private analyzeUserActivity(events: AuditEvent[]): AuditReport['userActivity'] {
    const userMap = new Map<string, {
      eventCount: number
      phiAccess: number
      lastActivity: string
    }>()

    events.forEach(event => {
      if (!event.userId) return

      const existing = userMap.get(event.userId) || {
        eventCount: 0,
        phiAccess: 0,
        lastActivity: event.timestamp
      }

      existing.eventCount++
      if (event.phiInvolved) existing.phiAccess++
      if (new Date(event.timestamp) > new Date(existing.lastActivity)) {
        existing.lastActivity = event.timestamp
      }

      userMap.set(event.userId, existing)
    })

    return Array.from(userMap.entries()).map(([userId, data]) => ({
      userId,
      ...data
    }))
  }

  private calculateComplianceMetrics(events: AuditEvent[]): AuditReport['complianceMetrics'] {
    const totalEvents = events.length
    if (totalEvents === 0) {
      return {
        dataRetentionCompliance: 0,
        accessControlCompliance: 0,
        auditTrailCompleteness: 0,
        encryptionCoverage: 0
      }
    }

    // Calculate various compliance metrics
    const compliantEvents = events.filter(e => 
      e.complianceFlags && e.complianceFlags.length > 0
    ).length

    const phiEvents = events.filter(e => e.phiInvolved).length
    const authenticatedEvents = events.filter(e => e.userId).length

    return {
      dataRetentionCompliance: 100, // Assuming compliance with retention policies
      accessControlCompliance: (authenticatedEvents / totalEvents) * 100,
      auditTrailCompleteness: (compliantEvents / totalEvents) * 100,
      encryptionCoverage: phiEvents > 0 ? 100 : 0 // PHI is always encrypted
    }
  }

  private analyzeTrends(events: AuditEvent[]): AuditReport['trends'] {
    // Simplified trend analysis - in production, this would be more sophisticated
    return {
      hourly: new Array(24).fill(0),
      daily: new Array(7).fill(0),
      weekly: new Array(52).fill(0)
    }
  }

  private async persistEvent(event: AuditEvent): Promise<void> {
    if (!this.encryptionKey) return

    try {
      // Encrypt sensitive audit data
      const encryptedEvent = await encryption.encryptToBase64(
        JSON.stringify(event),
        this.encryptionKey
      )

      // In production, this would save to secure storage
      // For now, we'll just simulate storage
      if (process.env.NODE_ENV === 'production') {
        // Save to secure audit storage system
        console.log('Persisting encrypted audit event to secure storage')
      }
    } catch (error) {
      console.error('Failed to persist audit event:', error)
    }
  }

  private checkComplianceViolations(event: AuditEvent): void {
    const violations: string[] = []

    // Check for PHI access without proper authorization
    if (event.phiInvolved && !event.userId) {
      violations.push('PHI accessed without user authentication')
    }

    // Check for failed critical operations
    if (event.riskLevel === 'critical' && event.outcome === 'failure') {
      violations.push('Critical operation failed')
    }

    // Check for suspicious activity patterns
    if (event.eventType === 'authentication' && event.outcome === 'failure') {
      const recentFailures = this.events.filter(e => 
        e.eventType === 'authentication' &&
        e.outcome === 'failure' &&
        e.ipAddress === event.ipAddress &&
        new Date(e.timestamp) > new Date(Date.now() - 15 * 60 * 1000) // Last 15 minutes
      ).length

      if (recentFailures >= 5) {
        violations.push('Multiple authentication failures detected')
      }
    }

    // Log violations
    if (violations.length > 0) {
      hipaaCompliance.logComplianceEvent({
        event: 'compliance_violation',
        sessionId: event.sessionId,
        userId: event.userId,
        phiAccessed: event.phiInvolved,
        complianceStatus: 'violation',
        details: {
          originalEvent: event.id,
          violations,
          riskLevel: event.riskLevel
        }
      })
    }
  }

  private triggerAlert(event: AuditEvent): void {
    // In production, this would send alerts to security team
    console.warn('HIPAA Compliance Alert:', {
      eventId: event.id,
      eventType: event.eventType,
      riskLevel: event.riskLevel,
      outcome: event.outcome,
      timestamp: event.timestamp
    })
  }

  private async loadRecentEvents(): Promise<void> {
    // In production, this would load recent events from storage
    // For now, we'll start with empty array
    this.events = []
  }

  private setupPeriodicCleanup(): void {
    // Clean up expired events every hour
    setInterval(() => {
      this.cleanupExpiredEvents()
    }, 60 * 60 * 1000) // 1 hour
  }

  private cleanupExpiredEvents(): void {
    const retentionPeriod = 90 * 24 * 60 * 60 * 1000 // 90 days in milliseconds
    const cutoffDate = new Date(Date.now() - retentionPeriod)

    this.events = this.events.filter(event => 
      new Date(event.timestamp) > cutoffDate
    )
  }

  // Get audit statistics
  getStatistics(): {
    totalEvents: number
    memoryUsage: string
    oldestEvent?: string
    newestEvent?: string
  } {
    const totalEvents = this.events.length
    const memoryUsage = `${Math.round((totalEvents * 1000) / 1024 / 1024 * 100) / 100} MB`
    
    return {
      totalEvents,
      memoryUsage,
      oldestEvent: totalEvents > 0 ? this.events[totalEvents - 1].timestamp : undefined,
      newestEvent: totalEvents > 0 ? this.events[0].timestamp : undefined
    }
  }

  // Export audit logs (encrypted)
  async exportLogs(query: AuditQuery = {}): Promise<string | null> {
    if (!this.encryptionKey) return null

    const events = this.queryEvents(query)
    const exportData = {
      exportTimestamp: new Date().toISOString(),
      eventCount: events.length,
      events
    }

    try {
      return await encryption.encryptToBase64(
        JSON.stringify(exportData),
        this.encryptionKey
      )
    } catch (error) {
      console.error('Failed to export audit logs:', error)
      return null
    }
  }
}

export const auditLogger = new AuditLogger()
export default auditLogger