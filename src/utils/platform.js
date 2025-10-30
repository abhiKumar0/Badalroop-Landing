
/**
 * Detects the user's operating system.
 * @returns {'windows' | 'mac' | 'linux' | 'unknown'}
 */
export function detectPlatform() {
  const platform = navigator.platform.toLowerCase();
  if (platform.includes('win')) {
    return 'windows';
  }
  if (platform.includes('mac')) {
    return 'mac';
  }
  if (platform.includes('linux')) {
    return 'linux';
  }
  return 'unknown';
}
