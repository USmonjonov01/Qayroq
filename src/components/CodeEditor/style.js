import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Frame = styled.div`
  border: 1px solid ${colors.border};
  border-radius: 4px;
  overflow: hidden;

  &:focus-within {
    border-color: ${colors.spark};
  }
  .cm-editor {
    font-size: 15px;
  }
  .cm-editor .cm-scroller {
    font-family: ${fonts.code};
  }
`
