export function handleApiError(err: any) {
  console.error('API error', err)
  return { message: 'An error occurred' }
}
