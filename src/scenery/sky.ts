// What it looks like outside the tea house. The time is real, the weather is made up.

export type TimeOfDay = 'morning' | 'day' | 'evening' | 'night'
export type Weather = 'clear' | 'cloudy' | 'rain'

export function getTimeOfDay(date: Date): TimeOfDay {
  const hour = date.getHours()
  if (hour >= 5 && hour < 10) return 'morning'
  if (hour >= 10 && hour < 17) return 'day'
  if (hour >= 17 && hour < 20) return 'evening'
  return 'night'
}

// The same weather all day, and another one tomorrow.
export function getWeather(date: Date): Weather {
  const kinds: Weather[] = ['clear', 'cloudy', 'rain']
  return kinds[date.getDate() % kinds.length]
}
