import { Ladder, Step } from './style'

const ranks = ['8 kyu', '7 kyu', '6 kyu', '5 kyu', '4 kyu']

export default function RankLadder({ current }) {
  const index = ranks.indexOf(current)

  return (
    <Ladder aria-label="Algoritm darajasi">
      {ranks.map((rank, i) => (
        <Step key={rank} $passed={i < index} $current={i === index}>
          {rank}
          {i === index && <small>Hozir shu yerda</small>}
        </Step>
      ))}
    </Ladder>
  )
}
