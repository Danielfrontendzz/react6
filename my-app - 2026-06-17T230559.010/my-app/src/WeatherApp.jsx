import { useState } from 'react'
import { Typography } from 'antd'
import SearchInput from './SearchInput'
import WeatherCard from './WeatherCard'
import ErrorMessage from './ErrorMessage'
import useDebounce from './useDebounce'
import weatherData from './weatherData'

const { Title } = Typography

function findCity(query) {
  const key = Object.keys(weatherData).find(
    city => city.toLowerCase() === query.toLowerCase()
  )
  return key ? { name: key, weather: weatherData[key] } : null
}

function WeatherApp() {
  const [input, setInput] = useState('')
  const debouncedInput = useDebounce(input, 500)

  const trimmed = debouncedInput.trim()
  const result = trimmed ? findCity(trimmed) : null

  return (
    <div style={{ padding: '60px 24px' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
        Погода
      </Title>

      <SearchInput value={input} onChange={setInput} />

      {trimmed && result && <WeatherCard city={result.name} weather={result.weather} />}
      {trimmed && !result && <ErrorMessage city={trimmed} />}
    </div>
  )
}

export default WeatherApp
