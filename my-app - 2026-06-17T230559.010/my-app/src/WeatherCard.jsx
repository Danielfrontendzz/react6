import styles from './WeatherCard.module.css'

const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

function WeatherCard({ city, weather }) {
  return (
    <div className={styles.card}>
      <div className={styles.city}>{city}</div>
      <div className={styles.icon}>{weather.icon}</div>
      <div className={styles.temp}>{weather.temp}°C</div>
      <div className={styles.description}>{weather.description}</div>
      <div className={styles.wind}>Ветер: {weather.wind} км/ч</div>

      {weather.forecast && (
        <div className={styles.forecast}>
          {weather.forecast.map((temp, i) => (
            <div key={i} className={styles.forecastDay}>
              <span>{days[i]}</span>
              <span className={styles.forecastTemp}>{temp}°</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default WeatherCard
