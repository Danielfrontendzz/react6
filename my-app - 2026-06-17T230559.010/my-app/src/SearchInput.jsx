import { Input } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import styles from './SearchInput.module.css'

function SearchInput({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Введите название города</span>
      <Input
        size="large"
        placeholder="London, Paris, Tokyo, Toronto..."
        prefix={<SearchOutlined />}
        value={value}
        onChange={e => onChange(e.target.value)}
        allowClear
      />
    </div>
  )
}

export default SearchInput
