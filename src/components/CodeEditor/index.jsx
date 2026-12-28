import { useMemo } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { EditorView } from '@codemirror/view'
import { Frame } from './style'

export default function CodeEditor({ value, onChange, onBlockedInput, readOnly = false }) {
  const extensions = useMemo(() => {
    const block = (event) => {
      event.preventDefault()
      onBlockedInput()
      return true // CodeMirror'ning o'z paste/drop ishlovchisi ishlamaydi
    }
    return [
      javascript({ jsx: true }),
      EditorView.domEventHandlers({ paste: block, drop: block }),
      EditorView.contentAttributes.of({ 'aria-label': 'Javob' }),
    ]
  }, [onBlockedInput])

  return (
    <Frame>
      <CodeMirror value={value} onChange={onChange} extensions={extensions} theme="dark" readOnly={readOnly} minHeight="320px" maxHeight="60vh" />
    </Frame>
  )
}
