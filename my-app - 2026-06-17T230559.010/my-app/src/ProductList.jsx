import { Row, Col, Typography } from 'antd'
import ProductCard from './ProductCard'

const { Title, Text } = Typography

const products = [
  { id: 1, name: 'Wireless Headphones', price: 89, category: 'Electronics' },
  { id: 2, name: 'Running Sneakers', price: 120, category: 'Footwear' },
  { id: 3, name: 'Coffee Maker', price: 55, category: 'Kitchen' },
  { id: 4, name: 'Leather Backpack', price: 74, category: 'Accessories' },
  { id: 5, name: 'Yoga Mat', price: 35, category: 'Sport' },
  { id: 6, name: 'Mechanical Keyboard', price: 149, category: 'Electronics' },
  { id: 7, name: 'Sunglasses', price: 49, category: 'Accessories' },
  { id: 8, name: 'Water Bottle', price: 22, category: 'Sport' },
]

const images = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80',
  'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80',
  'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
  'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&q=80',
]

function ProductList() {
  return (
    <div style={{ padding: '40px 32px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 36 }}>
        <Title level={2} style={{ margin: 0 }}>Our Store</Title>
        <Text type="secondary">{products.length} products available</Text>
      </div>

      <Row gutter={[24, 24]}>
        {products.map(product => (
          <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
            <ProductCard product={product} images={images} />
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default ProductList
