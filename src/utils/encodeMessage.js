// Encode the recipient name and personal message into a compact Base64 payload for shareable URLs.
export function encodeMessage(data) {
  const json = JSON.stringify(data)
  const bytes = new TextEncoder().encode(json)
  let binary = ''

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })

  return btoa(binary)
}
