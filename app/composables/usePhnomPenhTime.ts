/**
 * The current time in Phnom Penh, ticking once a minute.
 * Empty until mounted, so the prerendered HTML never shows a stale build-time clock.
 */
export function usePhnomPenhTime() {
  const time = ref('')
  let timer: ReturnType<typeof setInterval> | undefined

  const format = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Phnom_Penh',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })

  const update = () => (time.value = format.format(new Date()))

  onMounted(() => {
    update()
    timer = setInterval(update, 15_000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return time
}
