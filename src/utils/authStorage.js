const USER_STORAGE_KEY = 'fixprinterguide_user'
const LEGACY_USER_STORAGE_KEY = 'nova_ink_user'
const LEGACY_TOKEN_STORAGE_KEY = 'nova_ink_token'

/**
 * Extract only non-sensitive profile fields for client-side session state.
 * Never retains password or passwordHash properties.
 */
export function sanitizeUserProfile(rawUser) {
  if (!rawUser || typeof rawUser !== 'object') return null

  const email = typeof rawUser.email === 'string' ? rawUser.email.trim().toLowerCase() : ''
  if (!email) return null

  return {
    userId: typeof rawUser.userId === 'string' ? rawUser.userId : '',
    name: typeof rawUser.name === 'string' ? rawUser.name : '',
    firstName: typeof rawUser.firstName === 'string' ? rawUser.firstName : '',
    lastName: typeof rawUser.lastName === 'string' ? rawUser.lastName : '',
    email,
    phone: typeof rawUser.phone === 'string' ? rawUser.phone : 'N/A',
    createdAt: typeof rawUser.createdAt === 'string' ? rawUser.createdAt : ''
  }
}

/**
 * Read the current user profile from `fixprinterguide_user`,
 * safely migrating `nova_ink_user` if present without copying any password.
 */
export function getStoredUser() {
  if (typeof window === 'undefined' || !window.localStorage) return null

  try {
    const currentRaw = window.localStorage.getItem(USER_STORAGE_KEY)
    if (currentRaw) {
      const parsed = JSON.parse(currentRaw)
      const safeUser = sanitizeUserProfile(parsed)
      if (!safeUser) {
        window.localStorage.removeItem(USER_STORAGE_KEY)
        return null
      }
      // Strip any stray password fields if ever present
      if (Object.prototype.hasOwnProperty.call(parsed, 'password') || Object.prototype.hasOwnProperty.call(parsed, 'passwordHash')) {
        window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser))
      }
      window.localStorage.removeItem(LEGACY_USER_STORAGE_KEY)
      return safeUser
    }

    const legacyRaw = window.localStorage.getItem(LEGACY_USER_STORAGE_KEY)
    if (!legacyRaw) return null

    const legacyParsed = JSON.parse(legacyRaw)
    const migratedUser = sanitizeUserProfile(legacyParsed)
    window.localStorage.removeItem(LEGACY_USER_STORAGE_KEY)

    if (!migratedUser) {
      return null
    }

    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(migratedUser))
    return migratedUser
  } catch {
    try {
      window.localStorage.removeItem(USER_STORAGE_KEY)
      window.localStorage.removeItem(LEGACY_USER_STORAGE_KEY)
    } catch {
      // Ignore storage cleanup errors
    }
    return null
  }
}

/**
 * Persist a sanitized user profile under `fixprinterguide_user`.
 */
export function saveStoredUser(user) {
  if (typeof window === 'undefined' || !window.localStorage) return null
  const safeUser = sanitizeUserProfile(user)
  if (!safeUser) return null

  window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser))
  window.localStorage.removeItem(LEGACY_USER_STORAGE_KEY)
  return safeUser
}

/**
 * Clear stored user session keys on logout.
 */
export function clearStoredUser() {
  if (typeof window === 'undefined' || !window.localStorage) return
  window.localStorage.removeItem(USER_STORAGE_KEY)
  window.localStorage.removeItem(LEGACY_USER_STORAGE_KEY)
  window.localStorage.removeItem(LEGACY_TOKEN_STORAGE_KEY)
}
