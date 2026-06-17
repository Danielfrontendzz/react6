import { Card, Button, Typography } from 'antd'
import { ShoppingCartOutlined } from '@ant-design/icons'

const { Text, Title } = Typography

function ProductCard({ product, images }) {
  const img = images[Math.floor(Math.random() * images.length)]

  const handleBuy = () => {
    console.log(`id: ${product.id}, name: ${product.name}`)
  }

  return (
    <Card
      hoverable
      cover={
        <img
          src={img}
          alt={product.name}
          style={{ height: 200, objectFit: 'cover' }}
        />
      }
      style={{ borderRadius: 12, overflow: 'hidden' }}
    >
      <Title level={5} style={{ margin: '0 0 4px' }}>{product.name}</Title>
      <Text type="secondary" style={{ fontSize: 13 }}>{product.category}</Text>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
        <Text strong style={{ fontSize: 18 }}>${product.price}</Text>
        <Button type="primary" icon={<ShoppingCartOutlined />} onClick={handleBuy}>
          Buy now
        </Button>
      </div>
    </Card>
  )
}

export default ProductCard
