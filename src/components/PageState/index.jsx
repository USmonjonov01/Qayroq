import { Alert, Button, Spin } from 'antd'
import { Loading } from './style'

export default function PageState({ error, retry }) {
  if (error) return <Alert type="error" showIcon message="Ma’lumotni yuklab bo‘lmadi" description={error} action={<Button size="small" onClick={retry}>Qayta urinish</Button>} />
  return <Loading role="status" aria-label="Yuklanmoqda"><Spin size="large" /></Loading>
}
