let addToast = null

export function setAddToast(fn) {
  addToast = fn
}

export function showToast(message, type = 'success') {
  if (addToast) addToast(message, type)
}
