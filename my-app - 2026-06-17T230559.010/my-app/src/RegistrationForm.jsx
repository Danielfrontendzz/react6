import { Form, Input, Button, Card, Typography } from 'antd'
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons'

const { Title } = Typography

function RegistrationForm() {
  const [form] = Form.useForm()

  const onFinish = values => {
    console.log('Данные пользователя:', values)
    alert('Регистрация прошла успешно!')
    form.resetFields()
  }

  return (
    <Card style={{ maxWidth: 420, margin: '0 auto' }}>
      <Title level={3} style={{ textAlign: 'center', marginBottom: 24 }}>
        Регистрация
      </Title>

      <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
        <Form.Item
          name="name"
          label="Имя"
          rules={[{ required: true, message: 'Введите имя' }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Иван Иванов" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Введите email' },
            {
              pattern: /^[^\s@]{2,}@[^\s@]+\.[^\s@]+$/,
              message: 'Email должен быть валидным (минимум 2 символа до @ и домен)',
            },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="example@mail.com" />
        </Form.Item>

        <Form.Item
          name="password"
          label="Пароль"
          rules={[
            { required: true, message: 'Введите пароль' },
            { min: 6, message: 'Пароль должен быть не короче 6 символов' },
          ]}
          hasFeedback
        >
          <Input.Password prefix={<LockOutlined />} placeholder="••••••" />
        </Form.Item>

        <Form.Item
          name="confirmPassword"
          label="Подтверждение пароля"
          dependencies={['password']}
          hasFeedback
          rules={[
            { required: true, message: 'Подтвердите пароль' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve()
                }
                return Promise.reject(new Error('Пароли не совпадают'))
              },
            }),
          ]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="••••••" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block size="large">
            Зарегистрироваться
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )
}

export default RegistrationForm
