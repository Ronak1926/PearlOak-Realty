export const parsePostedSince = (value?: string) => {
    if (!value) return undefined
    const now = Date.now()
    const day = 24 * 60 * 60 * 1000
    const map: Record<string, number> = {
        today: 1,
        yesterday: 2,
        lastWeek: 7,
        last2Weeks: 14,
        last3Weeks: 21,
        lastMonth: 30,
        last2Months: 60,
        last4Months: 120,
    }
    const days = map[value]
    if (!days) return undefined
    return new Date(now - days * day)
}