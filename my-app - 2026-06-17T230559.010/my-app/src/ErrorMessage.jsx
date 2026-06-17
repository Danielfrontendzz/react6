import styles from './ErrorMessage.module.css'

function ErrorMessage({ city }) {
  return (
    <div className={styles.error}>
      Город «{city}» не найден. Попробуйте: London, Paris, Tokyo, Toronto.
    </div>
  )
}

export default ErrorMessage
