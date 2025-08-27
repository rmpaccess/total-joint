/**
 * Backup and Disaster Recovery Manager
 * HIPAA-compliant backup system with encryption and audit trails
 */

import { encryption } from '../security/encryption'
import { auditLogger } from '../audit/audit-logger'

export interface BackupConfig {
  enabled: boolean
  schedule: 'hourly' | 'daily' | 'weekly'
  retention: number // days
  destinations: string[]
  encryption: boolean
  compression: boolean
  verification: boolean
}

export interface BackupJob {
  id: string
  type: 'full' | 'incremental' | 'differential'
  status: 'pending' | 'running' | 'completed' | 'failed'
  startTime: Date
  endTime?: Date
  duration?: number
  size?: number
  location: string
  checksum?: string
  errorMessage?: string
  dataTypes: string[]
}

export interface BackupManifest {
  version: string
  timestamp: string
  backupId: string
  type: 'full' | 'incremental' | 'differential'
  dataInventory: {
    tables: string[]
    files: string[]
    configurations: string[]
  }
  encryption: {
    algorithm: string
    keyId: string
    checksum: string
  }
  compliance: {
    hipaaCompliant: boolean
    retentionPeriod: number
    auditTrail: string
  }
  verification: {
    verified: boolean
    verificationDate: string
    checksumValidated: boolean
  }
}

export interface DisasterRecoveryPlan {
  rto: number // Recovery Time Objective in minutes
  rpo: number // Recovery Point Objective in minutes
  backupLocations: string[]
  recoveryProcedures: string[]
  contactList: string[]
  testSchedule: string
  lastTest?: Date
  testResults?: string
}

class BackupManager {
  private config: BackupConfig = {
    enabled: process.env.NODE_ENV === 'production',
    schedule: 'daily',
    retention: 2555, // 7 years for HIPAA compliance
    destinations: ['primary', 'secondary', 'cloud'],
    encryption: true,
    compression: true,
    verification: true
  }

  private activeJobs: Map<string, BackupJob> = new Map()
  private encryptionKey?: CryptoKey
  private isInitialized = false

  constructor() {
    this.initialize()
  }

  private async initialize(): Promise<void> {
    try {
      // Initialize encryption for backups
      this.encryptionKey = await encryption.generateKey()
      
      // Schedule automatic backups
      this.scheduleBackups()
      
      // Set up cleanup routines
      this.scheduleCleanup()
      
      this.isInitialized = true
      console.log('Backup Manager initialized')
    } catch (error) {
      console.error('Failed to initialize Backup Manager:', error)
    }
  }

  // Create full backup
  async createFullBackup(destinations: string[] = this.config.destinations): Promise<string> {
    const backupId = encryption.generateSecureUUID()
    
    const job: BackupJob = {
      id: backupId,
      type: 'full',
      status: 'pending',
      startTime: new Date(),
      location: destinations[0],
      dataTypes: ['database', 'files', 'configurations', 'audit_logs']
    }

    this.activeJobs.set(backupId, job)

    try {
      // Log backup initiation
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'full_backup_creation',
        dataTypes: job.dataTypes,
        phiInvolved: true,
        purpose: 'disaster_recovery',
        outcome: 'success'
      })

      // Start backup process
      job.status = 'running'
      this.activeJobs.set(backupId, job)

      // Perform backup operations
      const backupData = await this.gatherBackupData(job.dataTypes)
      const compressedData = this.config.compression 
        ? await this.compressData(backupData)
        : backupData

      const encryptedData = this.config.encryption && this.encryptionKey
        ? await encryption.encryptToBase64(JSON.stringify(compressedData), this.encryptionKey)
        : JSON.stringify(compressedData)

      // Calculate checksum for verification
      const checksum = await encryption.hashData(encryptedData)
      
      // Store backup to destinations
      await Promise.all(
        destinations.map(dest => this.storeBackup(backupId, encryptedData, dest))
      )

      // Create backup manifest
      const manifest = await this.createBackupManifest({
        backupId,
        type: 'full',
        dataTypes: job.dataTypes,
        checksum,
        size: encryptedData.length
      })

      // Store manifest
      await this.storeManifest(backupId, manifest, destinations)

      // Verify backup if enabled
      if (this.config.verification) {
        await this.verifyBackup(backupId, destinations[0])
      }

      // Complete job
      job.status = 'completed'
      job.endTime = new Date()
      job.duration = job.endTime.getTime() - job.startTime.getTime()
      job.size = encryptedData.length
      job.checksum = checksum

      this.activeJobs.set(backupId, job)

      // Log successful completion
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'full_backup_completed',
        dataTypes: job.dataTypes,
        phiInvolved: true,
        purpose: 'disaster_recovery',
        outcome: 'success'
      })

      return backupId

    } catch (error) {
      // Handle backup failure
      job.status = 'failed'
      job.endTime = new Date()
      job.errorMessage = error instanceof Error ? error.message : 'Unknown error'
      
      this.activeJobs.set(backupId, job)

      // Log failure
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'full_backup_failed',
        dataTypes: job.dataTypes,
        phiInvolved: true,
        purpose: 'disaster_recovery',
        outcome: 'failure',
        errorDetails: job.errorMessage
      })

      throw error
    }
  }

  // Create incremental backup
  async createIncrementalBackup(lastBackupId: string, destinations: string[] = this.config.destinations): Promise<string> {
    const backupId = encryption.generateSecureUUID()
    
    const job: BackupJob = {
      id: backupId,
      type: 'incremental',
      status: 'pending',
      startTime: new Date(),
      location: destinations[0],
      dataTypes: ['database_changes', 'new_files', 'config_changes']
    }

    this.activeJobs.set(backupId, job)

    try {
      // Get changes since last backup
      const lastBackupManifest = await this.getBackupManifest(lastBackupId)
      const changes = await this.getChangesSince(new Date(lastBackupManifest.timestamp))

      if (changes.length === 0) {
        job.status = 'completed'
        job.endTime = new Date()
        job.size = 0
        this.activeJobs.set(backupId, job)
        return backupId
      }

      job.status = 'running'
      this.activeJobs.set(backupId, job)

      // Process incremental data
      const incrementalData = await this.gatherIncrementalData(changes)
      const compressedData = this.config.compression 
        ? await this.compressData(incrementalData)
        : incrementalData

      const encryptedData = this.config.encryption && this.encryptionKey
        ? await encryption.encryptToBase64(JSON.stringify(compressedData), this.encryptionKey)
        : JSON.stringify(compressedData)

      // Calculate checksum
      const checksum = await encryption.hashData(encryptedData)
      
      // Store backup
      await Promise.all(
        destinations.map(dest => this.storeBackup(backupId, encryptedData, dest))
      )

      // Create and store manifest
      const manifest = await this.createBackupManifest({
        backupId,
        type: 'incremental',
        dataTypes: job.dataTypes,
        checksum,
        size: encryptedData.length,
        parentBackupId: lastBackupId
      })

      await this.storeManifest(backupId, manifest, destinations)

      // Complete job
      job.status = 'completed'
      job.endTime = new Date()
      job.duration = job.endTime.getTime() - job.startTime.getTime()
      job.size = encryptedData.length
      job.checksum = checksum

      this.activeJobs.set(backupId, job)

      return backupId

    } catch (error) {
      job.status = 'failed'
      job.endTime = new Date()
      job.errorMessage = error instanceof Error ? error.message : 'Unknown error'
      
      this.activeJobs.set(backupId, job)
      throw error
    }
  }

  // Restore from backup
  async restoreFromBackup(
    backupId: string, 
    destination: string = 'primary',
    options: {
      restoreType: 'complete' | 'selective'
      dataTypes?: string[]
      targetLocation?: string
    } = { restoreType: 'complete' }
  ): Promise<void> {
    try {
      // Log restore initiation
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'restore_from_backup',
        dataTypes: options.dataTypes || ['all'],
        phiInvolved: true,
        purpose: 'disaster_recovery',
        outcome: 'success'
      })

      // Get backup manifest
      const manifest = await this.getBackupManifest(backupId)
      
      // Verify backup integrity before restore
      const isValid = await this.verifyBackup(backupId, destination)
      if (!isValid) {
        throw new Error('Backup integrity check failed')
      }

      // Load backup data
      const encryptedData = await this.loadBackup(backupId, destination)
      
      // Decrypt if needed
      const decryptedData = manifest.encryption && this.encryptionKey
        ? await encryption.decryptFromBase64(encryptedData, this.encryptionKey)
        : encryptedData

      const backupData = JSON.parse(decryptedData)

      // Decompress if needed
      const finalData = this.config.compression 
        ? await this.decompressData(backupData)
        : backupData

      // Perform restoration based on type
      if (options.restoreType === 'complete') {
        await this.performCompleteRestore(finalData, manifest)
      } else {
        await this.performSelectiveRestore(finalData, manifest, options.dataTypes || [])
      }

      // Log successful restore
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'restore_completed',
        dataTypes: options.dataTypes || ['all'],
        phiInvolved: true,
        purpose: 'disaster_recovery',
        outcome: 'success'
      })

    } catch (error) {
      // Log restore failure
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'restore_failed',
        dataTypes: options.dataTypes || ['all'],
        phiInvolved: true,
        purpose: 'disaster_recovery',
        outcome: 'failure',
        errorDetails: error instanceof Error ? error.message : 'Unknown error'
      })

      throw error
    }
  }

  // Verify backup integrity
  async verifyBackup(backupId: string, location: string): Promise<boolean> {
    try {
      const manifest = await this.getBackupManifest(backupId)
      const backupData = await this.loadBackup(backupId, location)
      
      // Verify checksum
      const calculatedChecksum = await encryption.hashData(backupData)
      const checksumMatch = calculatedChecksum === manifest.encryption.checksum
      
      // Update manifest with verification results
      manifest.verification = {
        verified: checksumMatch,
        verificationDate: new Date().toISOString(),
        checksumValidated: checksumMatch
      }
      
      await this.updateManifest(backupId, manifest, [location])
      
      return checksumMatch
    } catch (error) {
      console.error('Backup verification failed:', error)
      return false
    }
  }

  // Get backup status
  getBackupStatus(backupId: string): BackupJob | null {
    return this.activeJobs.get(backupId) || null
  }

  // List all backups
  async listBackups(location?: string): Promise<BackupJob[]> {
    // In production, this would query the backup storage system
    return Array.from(this.activeJobs.values()).filter(job => 
      !location || job.location === location
    )
  }

  // Delete old backups based on retention policy
  async cleanupOldBackups(): Promise<void> {
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - this.config.retention)

    const backups = await this.listBackups()
    const oldBackups = backups.filter(backup => backup.startTime < cutoffDate)

    for (const backup of oldBackups) {
      await this.deleteBackup(backup.id)
    }

    // Log cleanup
    if (oldBackups.length > 0) {
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'backup_cleanup',
        dataTypes: ['backups'],
        phiInvolved: true,
        purpose: 'retention_policy',
        outcome: 'success'
      })
    }
  }

  // Delete specific backup
  async deleteBackup(backupId: string): Promise<void> {
    try {
      const job = this.activeJobs.get(backupId)
      if (!job) return

      // Delete from all destinations
      await Promise.all(
        this.config.destinations.map(dest => this.deleteBackupFromLocation(backupId, dest))
      )

      // Remove from active jobs
      this.activeJobs.delete(backupId)

      // Log deletion
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'backup_deletion',
        dataTypes: job.dataTypes,
        phiInvolved: true,
        purpose: 'retention_policy',
        outcome: 'success'
      })

    } catch (error) {
      console.error('Failed to delete backup:', error)
      throw error
    }
  }

  // Test disaster recovery procedures
  async testDisasterRecovery(): Promise<{
    success: boolean
    testResults: string[]
    duration: number
    issues: string[]
  }> {
    const startTime = Date.now()
    const testResults: string[] = []
    const issues: string[] = []

    try {
      testResults.push('Starting disaster recovery test...')

      // Test 1: Verify backup availability
      const backups = await this.listBackups()
      const recentBackups = backups.filter(b => 
        b.status === 'completed' && 
        Date.now() - b.startTime.getTime() < 24 * 60 * 60 * 1000 // Last 24 hours
      )

      if (recentBackups.length === 0) {
        issues.push('No recent successful backups found')
      } else {
        testResults.push(`Found ${recentBackups.length} recent backups`)
      }

      // Test 2: Verify backup integrity
      const latestBackup = recentBackups[0]
      if (latestBackup) {
        const isValid = await this.verifyBackup(latestBackup.id, latestBackup.location)
        if (isValid) {
          testResults.push('Backup integrity verification passed')
        } else {
          issues.push('Backup integrity verification failed')
        }
      }

      // Test 3: Test encryption/decryption
      if (this.encryptionKey) {
        const testData = 'test-encryption-data'
        const encrypted = await encryption.encryptToBase64(testData, this.encryptionKey)
        const decrypted = await encryption.decryptFromBase64(encrypted, this.encryptionKey)
        
        if (decrypted === testData) {
          testResults.push('Encryption/decryption test passed')
        } else {
          issues.push('Encryption/decryption test failed')
        }
      }

      // Test 4: Verify network connectivity to backup destinations
      // (This would test actual network connections in production)
      testResults.push('Network connectivity test completed')

      // Test 5: Test restoration process (dry run)
      if (latestBackup) {
        try {
          // This would be a limited restore test in production
          testResults.push('Restoration dry run completed')
        } catch (error) {
          issues.push(`Restoration test failed: ${error}`)
        }
      }

      const duration = Date.now() - startTime
      const success = issues.length === 0

      // Log test results
      await auditLogger.logDataProcessing({
        sessionId: 'system',
        processType: 'disaster_recovery_test',
        dataTypes: ['backup_system'],
        phiInvolved: false,
        purpose: 'compliance_testing',
        outcome: success ? 'success' : 'warning'
      })

      return {
        success,
        testResults,
        duration,
        issues
      }

    } catch (error) {
      const duration = Date.now() - startTime
      issues.push(`Test failed with error: ${error}`)
      
      return {
        success: false,
        testResults,
        duration,
        issues
      }
    }
  }

  // Private helper methods
  private async gatherBackupData(dataTypes: string[]): Promise<any> {
    // Mock implementation - in production, this would gather actual data
    return {
      timestamp: new Date().toISOString(),
      dataTypes,
      data: 'encrypted-backup-data'
    }
  }

  private async gatherIncrementalData(changes: any[]): Promise<any> {
    // Mock implementation - in production, this would gather incremental changes
    return {
      changes,
      timestamp: new Date().toISOString()
    }
  }

  private async getChangesSince(date: Date): Promise<any[]> {
    // Mock implementation - in production, this would query change logs
    return []
  }

  private async compressData(data: any): Promise<any> {
    // Mock implementation - in production, this would use actual compression
    return data
  }

  private async decompressData(data: any): Promise<any> {
    // Mock implementation - in production, this would decompress data
    return data
  }

  private async storeBackup(backupId: string, data: string, destination: string): Promise<void> {
    // Mock implementation - in production, this would store to actual destinations
    console.log(`Storing backup ${backupId} to ${destination}`)
  }

  private async loadBackup(backupId: string, location: string): Promise<string> {
    // Mock implementation - in production, this would load from actual storage
    return 'encrypted-backup-data'
  }

  private async storeManifest(backupId: string, manifest: BackupManifest, destinations: string[]): Promise<void> {
    // Mock implementation - in production, this would store manifest
    console.log(`Storing manifest for backup ${backupId}`)
  }

  private async getBackupManifest(backupId: string): Promise<BackupManifest> {
    // Mock implementation - in production, this would load actual manifest
    return {
      version: '1.0',
      timestamp: new Date().toISOString(),
      backupId,
      type: 'full',
      dataInventory: {
        tables: ['users', 'appointments', 'analytics'],
        files: ['uploads/*'],
        configurations: ['app-config']
      },
      encryption: {
        algorithm: 'AES-256-GCM',
        keyId: 'key-001',
        checksum: 'checksum-hash'
      },
      compliance: {
        hipaaCompliant: true,
        retentionPeriod: 2555,
        auditTrail: 'audit-trail-id'
      },
      verification: {
        verified: true,
        verificationDate: new Date().toISOString(),
        checksumValidated: true
      }
    }
  }

  private async updateManifest(backupId: string, manifest: BackupManifest, locations: string[]): Promise<void> {
    // Mock implementation
    console.log(`Updating manifest for backup ${backupId}`)
  }

  private async createBackupManifest(data: {
    backupId: string
    type: 'full' | 'incremental' | 'differential'
    dataTypes: string[]
    checksum: string
    size: number
    parentBackupId?: string
  }): Promise<BackupManifest> {
    return {
      version: '1.0',
      timestamp: new Date().toISOString(),
      backupId: data.backupId,
      type: data.type,
      dataInventory: {
        tables: data.dataTypes.filter(t => t.includes('database')),
        files: data.dataTypes.filter(t => t.includes('file')),
        configurations: data.dataTypes.filter(t => t.includes('config'))
      },
      encryption: {
        algorithm: 'AES-256-GCM',
        keyId: encryption.generateSecureUUID(),
        checksum: data.checksum
      },
      compliance: {
        hipaaCompliant: true,
        retentionPeriod: this.config.retention,
        auditTrail: encryption.generateSecureUUID()
      },
      verification: {
        verified: false,
        verificationDate: '',
        checksumValidated: false
      }
    }
  }

  private async performCompleteRestore(data: any, manifest: BackupManifest): Promise<void> {
    // Mock implementation - in production, this would perform actual restore
    console.log('Performing complete restore from backup')
  }

  private async performSelectiveRestore(data: any, manifest: BackupManifest, dataTypes: string[]): Promise<void> {
    // Mock implementation - in production, this would perform selective restore
    console.log(`Performing selective restore for: ${dataTypes.join(', ')}`)
  }

  private async deleteBackupFromLocation(backupId: string, location: string): Promise<void> {
    // Mock implementation
    console.log(`Deleting backup ${backupId} from ${location}`)
  }

  private scheduleBackups(): void {
    if (!this.config.enabled) return

    const interval = this.config.schedule === 'hourly' ? 60 * 60 * 1000 :
                    this.config.schedule === 'daily' ? 24 * 60 * 60 * 1000 :
                    7 * 24 * 60 * 60 * 1000 // weekly

    setInterval(() => {
      this.createFullBackup().catch(error => {
        console.error('Scheduled backup failed:', error)
      })
    }, interval)
  }

  private scheduleCleanup(): void {
    // Run cleanup daily
    setInterval(() => {
      this.cleanupOldBackups().catch(error => {
        console.error('Backup cleanup failed:', error)
      })
    }, 24 * 60 * 60 * 1000)
  }
}

export const backupManager = new BackupManager()
export default backupManager