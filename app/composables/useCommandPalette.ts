/** Open state for the ⌘K command palette, shared by the header, hero and the palette itself. */
export function useCommandPalette() {
  const isOpen = useState('command-palette-open', () => false)
  // "⌘" until mounted (prerendered HTML); the palette swaps in "Ctrl" off Apple devices.
  const modKey = useState('command-palette-mod-key', () => '⌘')

  return {
    isOpen,
    modKey,
    open: () => (isOpen.value = true),
    close: () => (isOpen.value = false),
    toggle: () => (isOpen.value = !isOpen.value),
  }
}
