// The only file that touches localStorage.
// The browser can refuse to save (private mode, full storage), so both functions
// use try/catch: the site keeps working, it just forgets.

const prefix = 'chayxana404:'

export function readValue(key: string): string | null {
  try {
    return localStorage.getItem(prefix + key)
  } catch {
    return null
  }
}

export function writeValue(key: string, value: string): void {
  try {
    localStorage.setItem(prefix + key, value)
  } catch {
    // Nothing to do: the value is not saved.
  }
}
