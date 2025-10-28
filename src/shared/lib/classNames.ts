export function classNames(
  ...args: Array<string | undefined | null | false | Record<string, boolean>>
): string {
  const tokens: string[] = []

  args.forEach((token) => {
    if (!token) return

    if (typeof token === 'string') {
      tokens.push(token)
      return
    }

    Object.entries(token).forEach(([key, value]) => {
      if (value) tokens.push(key)
    })
  })

  return tokens.join(' ')
}

