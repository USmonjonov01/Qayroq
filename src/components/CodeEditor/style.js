import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Frame = styled.div`
  min-width: 0;
  border: 2px solid ${colors.panel};
  border-radius: 16px;
  overflow: hidden;
  background: ${colors.panel};

  &:focus-within {
    border-color: ${colors.text};
  }
  .cm-editor {
    font-size: 15px;
  }
  .cm-editor.cm-focused {
    outline: 0;
  }
  .cm-editor .cm-scroller {
    font-family: ${fonts.code};
  }
`

export const Label = styled.div`
  padding: 10px 16px;
  border-bottom: 1px solid ${colors.border};
  color: ${colors.muted};
  font-weight: 600;
`
