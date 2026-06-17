import { useState, useMemo, useCallback } from 'react'
import { Card, Typography, Space, Input, Button, List } from 'antd'

const { Title, Text } = Typography

const initialUsers = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
  { id: 4, name: 'Diana' },
]

let nextId = 5

function FilteredList() {
  const [users, setUsers] = useState(initialUsers)
  const [query, setQuery] = useState('')

  console.log('FilteredList render')

  const filteredUsers = useMemo(() => {
    console.log('Фильтрация выполнена')
    return users.filter(u =>
      u.name.toLowerCase().includes(query.toLowerCase())
    )
  }, [users, query])

  const handleAddUser = useCallback(() => {
    console.log('handleAddUser вызван')
    setUsers(prev => [
      ...prev,
      { id: nextId, name: `User ${nextId++}` },
    ])
  }, [])

  return (
    <Card style={{ maxWidth: 420, margin: '0 auto' }}>
      <Title level={3} style={{ textAlign: 'center' }}>Список пользователей</Title>

      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Input
          placeholder="Поиск по имени..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          allowClear
        />

        <List
          bordered
          dataSource={filteredUsers}
          renderItem={user => (
            <List.Item>
              <Text>#{user.id} — {user.name}</Text>
            </List.Item>
          )}
          locale={{ emptyText: 'Никого не найдено' }}
        />

        <Button type="primary" onClick={handleAddUser} block>
          Добавить пользователя
        </Button>

        <Text type="secondary" style={{ fontSize: 12, display: 'block', textAlign: 'center' }}>
          Открой консоль: фильтрация пересчитывается только при изменении users/query
        </Text>
      </Space>
    </Card>
  )
}

export default FilteredList
