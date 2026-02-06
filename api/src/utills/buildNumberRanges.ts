export const buildNumberRanges = (min?: number, max?: number) => {
    const range: Record<string, number> = {}
    if (typeof min === 'number') range.$gte = min
    if (typeof max === 'number') range.$lte = max
    return Object.keys(range).length ? range : undefined
}


