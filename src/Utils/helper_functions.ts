
export const convertDateFormat = (date: Date) => {
  const DATE = new Date(date)
  const DATE_MONTH = DATE.getMonth() + 1
  const DATE_MONTH_VALUE = DATE_MONTH === 12 ?  1 : DATE_MONTH
  const DATE_JOINED = `${DATE.getDate()}.${DATE_MONTH_VALUE}.${DATE.getFullYear()}`
  return DATE_JOINED
}