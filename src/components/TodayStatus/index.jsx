import { Button, Spin } from 'antd'
import { Box, Text } from './style'

export default function TodayStatus({ generating, error, onRetry }) {
  return (
    <Box $bad={!generating && Boolean(error)} role="status">
      {generating && <Spin />}
      <Text>
        <strong>{generating ? "Bugungi topshiriqlar tayyorlanmoqda" : error || "Bugungi topshiriqlar hali yaratilmagan"}</strong>
        <span>{generating ? "Bir necha daqiqa ketadi. Sahifa o'zi yangilanadi." : 'Server 10 daqiqadan keyin qayta urinadi.'}</span>
      </Text>
      {!generating && <Button type="primary" onClick={onRetry}>Hozir yaratish</Button>}
    </Box>
  )
}
