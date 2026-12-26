import { Stack } from '../../components/layout'
import Panel from '../../components/Panel'
import SkillRadar from '../../components/SkillRadar'
import Stamps from '../../components/Stamps'
import RankLadder from '../../components/RankLadder'
import { typeLabel } from '../../components/taskMeta'
import { Head, Levels } from './style'

export default function ProfilePage({ profile, stamps }) {
  const algorithm = profile.levels.find((item) => item.type === 'algorithm')

  return (
    <Stack>
      <Head>
        <h1>{profile.name}</h1>
        <p>
          {profile.role}. {profile.solved} ta topshiriq yechilgan, {profile.streak} kun ketma-ket.
        </p>
        <RankLadder current={algorithm.level} />
      </Head>

      <Panel title="Ko'nikmalar">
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

      <Panel title="Tamg'alar">
        <Stamps items={stamps} />
      </Panel>
    </Stack>
  )
}
