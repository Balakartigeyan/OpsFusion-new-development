export default function useToast() {
  function show(msg: string) {
    // simple placeholder; integrate a toast library later
    // eslint-disable-next-line no-console
    console.log('[toast]', msg)
  }
  return { show }
}
