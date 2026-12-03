// Test date calculations for the festival marketing calendar
import assert from 'node:assert'
import dayjs from 'dayjs'

// Current date for testing (June 12, 2026)
const currentDate = dayjs('2026-06-12')

// Example festivals
const festivals = [
  { name: '元旦', date: '2026-01-01', preparationDays: 15 },
  { name: '教师节', date: '2026-09-10', preparationDays: 15 },
  { name: '中秋节', date: '2026-10-04', preparationDays: 25 },
  { name: '国庆节', date: '2026-10-01', preparationDays: 30 }
]

const calc = (festival) => {
  const festivalDate = dayjs(festival.date)
  const preparationDate = festivalDate.subtract(festival.preparationDays, 'day')
  return {
    daysToFestival: festivalDate.diff(currentDate, 'day'),
    daysToPreparation: preparationDate.diff(currentDate, 'day'),
    isExpired: festivalDate.isBefore(currentDate, 'day')
  }
}

console.log('Current Date:', currentDate.format('YYYY-MM-DD'))
console.log('====================')

const results = {}
for (const festival of festivals) {
  results[festival.name] = calc(festival)
  console.log(`${festival.name}:`, results[festival.name])
}

// 已过的节日
assert.equal(results['元旦'].isExpired, true)
assert.ok(results['元旦'].daysToFestival < 0)

// 未过的节日
assert.equal(results['教师节'].isExpired, false)
assert.equal(results['教师节'].daysToFestival, 90)
assert.equal(results['教师节'].daysToPreparation, 75)

// 筹备期计算：国庆节提前 30 天 = 9 月 1 日
assert.equal(results['国庆节'].daysToFestival, 111)
assert.equal(results['国庆节'].daysToPreparation, 81)

// 中秋节已进入筹备期（10-04 提前 25 天 = 9 月 9 日）
assert.ok(results['中秋节'].daysToPreparation > 0)

console.log('\n✅ All date calculation checks passed')
