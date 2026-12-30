import { useState } from 'react'
import { Alert, Button, Input } from 'antd'
import { Columns, PageHead, Stack } from '../../components/layout'
import Levels from '../../components/Levels'
import Panel from '../../components/Panel'
import Stamps from '../../components/Stamps'
import RankLadder from '../../components/RankLadder'
import { Form } from './style'

export default function ProfilePage({ profile, stamps, username, onUpdate }) {
  const algorithm = profile.levels.find((item) => item.type === 'algorithm')
  const [nextUsername, setNextUsername] = useState(username || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [saving, setSaving] = useState(false)

  const update = async () => {
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const admin = await onUpdate({
        username: nextUsername,
        currentPassword,
        ...(newPassword ? { newPassword } : {}),
      })
      setNextUsername(admin.username)
      setCurrentPassword('')
      setNewPassword('')
      setSuccess('Kirish ma’lumotlari yangilandi.')
    } catch (err) {
      setError(err.response?.data?.error || 'Profilni yangilab bo‘lmadi.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Stack>
      <PageHead>
        <h1>{profile.name}</h1>
        <p>{profile.role}. {profile.solved} ta topshiriq yechilgan, {profile.streak} kun ketma-ket.</p>
      </PageHead>
      <RankLadder current={algorithm.level} />

      <Columns>
        <Stack>
          <Panel title="Darajalar"><Levels items={profile.levels} /></Panel>
          <Panel title="Tamg‘alar"><Stamps items={stamps} /></Panel>
        </Stack>
        <Panel title="Kirish ma’lumotlari">
          <Form onSubmit={(event) => { event.preventDefault(); update() }}>
            <label>Username<Input value={nextUsername} onChange={(event) => setNextUsername(event.target.value)} autoComplete="username" /></label>
            <label>Joriy parol<Input.Password value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} autoComplete="current-password" /></label>
            <label>Yangi parol (ixtiyoriy, kamida 12 belgi)<Input.Password value={newPassword} onChange={(event) => setNewPassword(event.target.value)} autoComplete="new-password" /></label>
            {error && <Alert type="error" showIcon message={error} />}
            {success && <Alert type="success" showIcon message={success} />}
            <Button type="primary" htmlType="submit" loading={saving} disabled={!nextUsername.trim() || !currentPassword || Boolean(newPassword && newPassword.length < 12)}>Saqlash</Button>
          </Form>
        </Panel>
      </Columns>
    </Stack>
  )
}
