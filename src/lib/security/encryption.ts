/**
 * Encryption Utilities for HIPAA Compliance
 * Handles encryption/decryption of sensitive data
 */

interface EncryptionConfig {
  algorithm: string
  keyLength: number
  ivLength: number
  tagLength: number
}

export class EncryptionService {
  private config: EncryptionConfig = {
    algorithm: 'AES-GCM',
    keyLength: 256,
    ivLength: 12,
    tagLength: 16
  }

  // Generate encryption key
  async generateKey(): Promise<CryptoKey> {
    return await crypto.subtle.generateKey(
      {
        name: this.config.algorithm,
        length: this.config.keyLength
      },
      true,
      ['encrypt', 'decrypt']
    )
  }

  // Import key from raw data
  async importKey(rawKey: ArrayBuffer): Promise<CryptoKey> {
    return await crypto.subtle.importKey(
      'raw',
      rawKey,
      { name: this.config.algorithm },
      false,
      ['encrypt', 'decrypt']
    )
  }

  // Export key to raw format
  async exportKey(key: CryptoKey): Promise<ArrayBuffer> {
    return await crypto.subtle.exportKey('raw', key)
  }

  // Encrypt data
  async encrypt(data: string, key: CryptoKey): Promise<{
    encrypted: ArrayBuffer
    iv: Uint8Array
    tag: Uint8Array
  }> {
    const encoder = new TextEncoder()
    const dataBuffer = encoder.encode(data)
    
    // Generate random IV
    const iv = crypto.getRandomValues(new Uint8Array(this.config.ivLength))
    
    // Encrypt
    const encrypted = await crypto.subtle.encrypt(
      {
        name: this.config.algorithm,
        iv: iv
      },
      key,
      dataBuffer
    )
    
    // Extract authentication tag (last 16 bytes for AES-GCM)
    const encryptedArray = new Uint8Array(encrypted)
    const tag = encryptedArray.slice(-this.config.tagLength)
    const ciphertext = encryptedArray.slice(0, -this.config.tagLength)
    
    return {
      encrypted: ciphertext,
      iv: iv,
      tag: tag
    }
  }

  // Decrypt data
  async decrypt(
    encryptedData: ArrayBuffer,
    key: CryptoKey,
    iv: Uint8Array,
    tag: Uint8Array
  ): Promise<string> {
    // Combine encrypted data with tag
    const combined = new Uint8Array(encryptedData.byteLength + tag.length)
    combined.set(new Uint8Array(encryptedData))
    combined.set(tag, encryptedData.byteLength)
    
    // Decrypt
    const decrypted = await crypto.subtle.decrypt(
      {
        name: this.config.algorithm,
        iv: iv
      },
      key,
      combined
    )
    
    const decoder = new TextDecoder()
    return decoder.decode(decrypted)
  }

  // Encrypt and encode to base64 (for storage/transmission)
  async encryptToBase64(data: string, key: CryptoKey): Promise<string> {
    const { encrypted, iv, tag } = await this.encrypt(data, key)
    
    // Combine all components
    const combined = new Uint8Array(iv.length + encrypted.byteLength + tag.length)
    combined.set(iv)
    combined.set(new Uint8Array(encrypted), iv.length)
    combined.set(tag, iv.length + encrypted.byteLength)
    
    // Convert to base64
    return btoa(String.fromCharCode(...combined))
  }

  // Decrypt from base64
  async decryptFromBase64(base64Data: string, key: CryptoKey): Promise<string> {
    // Decode from base64
    const combined = new Uint8Array(
      atob(base64Data).split('').map(char => char.charCodeAt(0))
    )
    
    // Extract components
    const iv = combined.slice(0, this.config.ivLength)
    const tag = combined.slice(-this.config.tagLength)
    const encrypted = combined.slice(this.config.ivLength, -this.config.tagLength)
    
    return await this.decrypt(encrypted.buffer, key, iv, tag)
  }

  // Generate secure random password
  generateSecurePassword(length: number = 32): string {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
    const array = new Uint8Array(length)
    crypto.getRandomValues(array)
    
    return Array.from(array, byte => charset[byte % charset.length]).join('')
  }

  // Hash data using SHA-256
  async hashData(data: string): Promise<string> {
    const encoder = new TextEncoder()
    const dataBuffer = encoder.encode(data)
    const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer)
    const hashArray = new Uint8Array(hashBuffer)
    
    return Array.from(hashArray, byte => byte.toString(16).padStart(2, '0')).join('')
  }

  // Generate HMAC for data integrity
  async generateHMAC(data: string, key: CryptoKey): Promise<string> {
    const encoder = new TextEncoder()
    const dataBuffer = encoder.encode(data)
    
    const signature = await crypto.subtle.sign(
      'HMAC',
      key,
      dataBuffer
    )
    
    const signatureArray = new Uint8Array(signature)
    return Array.from(signatureArray, byte => byte.toString(16).padStart(2, '0')).join('')
  }

  // Verify HMAC
  async verifyHMAC(data: string, signature: string, key: CryptoKey): Promise<boolean> {
    const encoder = new TextEncoder()
    const dataBuffer = encoder.encode(data)
    
    // Convert hex signature to ArrayBuffer
    const signatureBuffer = new Uint8Array(
      signature.match(/.{2}/g)!.map(byte => parseInt(byte, 16))
    )
    
    return await crypto.subtle.verify(
      'HMAC',
      key,
      signatureBuffer,
      dataBuffer
    )
  }

  // Generate HMAC key
  async generateHMACKey(): Promise<CryptoKey> {
    return await crypto.subtle.generateKey(
      {
        name: 'HMAC',
        hash: 'SHA-256'
      },
      true,
      ['sign', 'verify']
    )
  }

  // Secure random UUID generation
  generateSecureUUID(): string {
    const array = new Uint8Array(16)
    crypto.getRandomValues(array)
    
    // Set version (4) and variant bits
    array[6] = (array[6] & 0x0f) | 0x40
    array[8] = (array[8] & 0x3f) | 0x80
    
    return Array.from(array, (byte, index) => {
      const hex = byte.toString(16).padStart(2, '0')
      return [4, 6, 8, 10].includes(index * 2) ? `-${hex}` : hex
    }).join('')
  }

  // Derive key from password using PBKDF2
  async deriveKeyFromPassword(
    password: string,
    salt: Uint8Array,
    iterations: number = 100000
  ): Promise<CryptoKey> {
    const encoder = new TextEncoder()
    const passwordBuffer = encoder.encode(password)
    
    // Import password as key material
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      passwordBuffer,
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    )
    
    // Derive actual encryption key
    return await crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: iterations,
        hash: 'SHA-256'
      },
      keyMaterial,
      {
        name: this.config.algorithm,
        length: this.config.keyLength
      },
      false,
      ['encrypt', 'decrypt']
    )
  }

  // Generate cryptographically secure salt
  generateSalt(length: number = 32): Uint8Array {
    return crypto.getRandomValues(new Uint8Array(length))
  }

  // Securely wipe data from memory (best effort)
  secureWipe(data: ArrayBuffer | Uint8Array | string): void {
    if (data instanceof ArrayBuffer) {
      const view = new Uint8Array(data)
      crypto.getRandomValues(view)
    } else if (data instanceof Uint8Array) {
      crypto.getRandomValues(data)
    } else if (typeof data === 'string') {
      // For strings, we can't directly wipe memory, but we can suggest GC
      data = ''
      if (typeof global !== 'undefined' && global.gc) {
        global.gc()
      }
    }
  }
}

export const encryption = new EncryptionService()
export default encryption