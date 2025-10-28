export default function toast(message, type = 'info') {
  alert(`${type.toUpperCase()}: ${message}`)
}