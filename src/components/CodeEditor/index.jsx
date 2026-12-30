import { useMemo } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { EditorView } from '@codemirror/view'
import { useThemeMode } from '../../themeMode'
import { Frame, Label } from './style'

export default function CodeEditor({ value, onChange, onBlockedInput, readOnly = false, label = 'Javob', compact = false }) {
  const mode = useThemeMode()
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
      <Label>{label}</Label>
      <CodeMirror value={value} onChange={onChange} extensions={extensions} theme={mode} readOnly={readOnly} minHeight={compact ? '160px' : '360px'} maxHeight="62vh" />
    </Frame>
  )
}
