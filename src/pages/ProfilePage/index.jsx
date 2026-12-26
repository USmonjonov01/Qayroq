import { useState } from 'react'
import { Alert, Button, Input } from 'antd'
import { Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import SkillRadar from '../../components/SkillRadar'
import Stamps from '../../components/Stamps'
import RankLadder from '../../components/RankLadder'
import { typeLabel } from '../../components/taskMeta'
import { Head, Levels } from './style'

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
      <Head>
        <h1>{profile.name}</h1>
        <p>{profile.role}. {profile.solved} ta topshiriq yechilgan, {profile.streak} kun ketma-ket.</p>
        <RankLadder current={algorithm.level} />
      </Head>

      <Panel title="Administrator hisobi">
        <Stack>
          <Input value={nextUsername} onChange={(event) => setNextUsername(event.target.value)} placeholder="Username" autoComplete="username" />
          <Input.Password value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} placeholder="Joriy parol" autoComplete="current-password" />
          <Input.Password value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="Yangi parol (ixtiyoriy, kamida 12 belgi)" autoComplete="new-password" />
          {error && <Alert type="error" showIcon message={error} />}
          {success && <Alert type="success" showIcon message={success} />}
          <Button type="primary" onClick={update} loading={saving} disabled={!nextUsername.trim() || !currentPassword || (newPassword && newPassword.length < 12)}>Saqlash</Button>
        </Stack>
      </Panel>

      <Panel title="Ko‘nikmalar">
        <SkillRadar levels={profile.levels} />
        <Levels>
          {profile.levels.map((item) => (
            <li key={item.type}>
              <span>{typeLabel[item.type]}, {item.level}</span>
              <span>keyingisiga {100 - item.percent}%</span>
            </li>
          ))}
        </Levels>
      </Panel>

      <Panel title="Tamg‘alar">
        <Stamps items={stamps} />
      </Panel>
    </Stack>
  )
}
