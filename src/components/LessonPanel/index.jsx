import { useState } from 'react'
import { Button } from 'antd'
import { Example, Lesson, Links, Video } from './style'

const videoId = (url) => url.match(/[?&]v=([\w-]{11})/)?.[1]
const langName = { uz: "o'zbekcha", en: 'inglizcha' }

// Avval o'ylab ko'radi, keyin natijani ochadi: shunda misol eslab qolinadi.
function Sample({ title, code, output, note }) {
  const [open, setOpen] = useState(false)
  return (
    <Example>
      <h3>{title}</h3>
      <pre tabIndex={0}><code>{code}</code></pre>
      {output !== undefined && !open && <Button onClick={() => setOpen(true)}>Natijani ko'rsatish</Button>}
      {output !== undefined && open && <output>{output}</output>}
      {note && (output === undefined || open) && <p>{note}</p>}
    </Example>
  )
}

// YouTube faqat bosilganda yuklanadi. Pleylist yangi oynada ochiladi.
function Clip({ title, url, lang }) {
  const [playing, setPlaying] = useState(false)
  const id = videoId(url)
  const label = <><span>{title}</span><small>{langName[lang] ?? lang}</small></>

  if (playing) {
    return (
      <Video>
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      </Video>
    )
  }
  return id
    ? <button type="button" onClick={() => setPlaying(true)}><b aria-hidden="true">▶</b>{label}</button>
    : <a href={url} target="_blank" rel="noreferrer"><b aria-hidden="true">▶</b>{label}</a>
}

export default function LessonPanel({ lesson, onDone }) {
  return (
    <Lesson>
      <header>
        <small>{lesson.number ? `${lesson.number}-mavzu, jami ${lesson.total} ta` : 'Mavzu'}</small>
        <h2>{lesson.title}</h2>
        <p>{lesson.intro}</p>
      </header>

      <ul>{lesson.points.map((point) => <li key={point}>{point}</li>)}</ul>

      {lesson.examples.map((example) => <Sample key={example.title} {...example} />)}

      <h2>Video va qo'llanma</h2>
      <Links>
        {lesson.videos.map((video) => <Clip key={video.url} {...video} />)}
        {lesson.doc && <a href={lesson.doc.url} target="_blank" rel="noreferrer"><b aria-hidden="true">↗</b><span>{lesson.doc.title}</span><small>matnli qo'llanma</small></a>}
      </Links>

      <Button type="primary" size="large" onClick={onDone}>Topshiriqqa o'tish</Button>
    </Lesson>
  )
}
