import { Alert, Button, Input } from 'antd'
import ThemeToggle from '../ThemeToggle'
import { Art, Corner, Form, Page } from './style'

export default function LoginScreen({ username, password, error, loading, onUsername, onPassword, onSubmit }) {
  return (
    <Page>
      <Corner><ThemeToggle /></Corner>
      <Art>
        <h1>qayroq</h1>
        <p>Har kuni 5 ta topshiriq. O'tmaslashgan joyni charxlang.</p>
      </Art>
      <Form onSubmit={(event) => { event.preventDefault(); onSubmit() }}>
        <h2>Kirish</h2>
        <label>Username<Input size="large" value={username} onChange={(e) => onUsername(e.target.value)} autoComplete="username" /></label>
        <label>Parol<Input.Password size="large" value={password} onChange={(e) => onPassword(e.target.value)} autoComplete="current-password" /></label>
        {error && <Alert type="error" showIcon message={error} />}
        <Button size="large" type="primary" htmlType="submit" loading={loading} disabled={!username.trim() || !password}>Tizimga kirish</Button>
      </Form>
    </Page>
  )
}
