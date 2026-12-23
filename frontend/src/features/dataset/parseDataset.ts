const NUMBER_TOKEN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/

export type DatasetParseError = {
  index: number
  token: string
  message: string
}

export type DatasetParseResult = {
  values: number[]
  errors: DatasetParseError[]
}

export function tokenizeDataset(text: string): string[] {
  return text
    .split(/[\s,;]+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 0)
}

export function parseNumberToken(token: string): number | null {
  const trimmed = token.trim()
  if (!NUMBER_TOKEN.test(trimmed)) {
    return null
  }
  const value = Number(trimmed)
  return Number.isFinite(value) ? value : null
}

export function parseDatasetText(text: string): DatasetParseResult {
  const tokens = tokenizeDataset(text)
  const values: number[] = []
  const errors: DatasetParseError[] = []

  tokens.forEach((token, index) => {
    const value = parseNumberToken(token)
    if (value === null) {
      errors.push({
        index: index + 1,
        token,
        message: `Value ${index + 1} ("${token}") is not a number. Use digits, an optional sign, and a decimal point.`,
      })
      return
    }
    values.push(value)
  })

  return { values, errors }
}

export function parseDatasetCells(cells: string[]): DatasetParseResult {
  const values: number[] = []
  const errors: DatasetParseError[] = []

  cells.forEach((cell, index) => {
    const value = parseNumberToken(cell)
    if (value === null) {
      errors.push({
        index: index + 1,
        token: cell,
        message:
          cell.trim().length === 0
            ? `Value ${index + 1} is empty.`
            : `Value ${index + 1} ("${cell}") is not a number. Use digits, an optional sign, and a decimal point.`,
      })
      return
    }
    values.push(value)
  })

  return { values, errors }
}
