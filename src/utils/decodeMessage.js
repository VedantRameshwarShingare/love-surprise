// Decode the Base64 payload back into the letter content when the surprise page loads.
export function decodeMessage(encoded) {
  if (!encoded) {
    return null
  }

  try {
    const binary = atob(decodeURIComponent(encoded))
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    const json = new TextDecoder().decode(bytes)

    return JSON.parse(json)
  } catch {
    return null
  }
}
