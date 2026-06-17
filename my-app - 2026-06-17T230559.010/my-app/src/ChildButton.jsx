import { memo } from 'react'
import { Button } from 'antd'

function ChildButton({ onClick, label }) {
  console.log('ChildButton render')

  return (
    <Button type="primary" onClick={onClick}>
      {label}
    </Button>
  )
}

export default memo(ChildButton)
