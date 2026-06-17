import { useState, useCallback } from 'react'
import { Card, Typography, Space, Button } from 'antd'
import ChildButton from './ChildButton'

const { Title, Text } = Typography

function Counter() {
  const [count, setCount] = useState(0)
  const [other, setOther] = useState(0)

  console.log('Counter render')

  const handleClick = useCallback(() => {
    setCount(c => c + 1)
  }, [])

  return (
    <Card style={{ maxWidth: 360, margin: '0 auto' }}>
      <Title level={3} style={{ textAlign: 'center' }}>Счётчик: {count}</Title>

      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <ChildButton onClick={handleClick} label="Увеличить счётчик" />

        <Button onClick={() => setOther(o => o + 1)} block>
          Перерендерить родителя ({other})
        </Button>

        <Text type="secondary" style={{ fontSize: 12, display: 'block', textAlign: 'center' }}>
          Открой консоль: ChildButton не рендерится при клике на вторую кнопку
        </Text>
      </Space>
    </Card>
  )
}

export default Counter
