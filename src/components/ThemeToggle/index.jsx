import { toggleThemeMode, useThemeMode } from '../../themeMode'
import { Button } from './style'

export default function ThemeToggle({ className }) {
  const dark = useThemeMode() === 'dark'

  return (
    <Button type="button" className={className} onClick={toggleThemeMode}>
      <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
      <span className="label">{dark ? "Yorug' rejim" : "Qorong'i rejim"}</span>
    </Button>
  )
}
