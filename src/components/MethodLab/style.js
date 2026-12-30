import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Note = styled.p`
  margin: 0 0 10px;
  color: ${colors.muted};
`

export const Row = styled.div`
  display: flex;
  gap: 8px;

  input {
    font-family: ${fonts.code};
  }
`

export const Output = styled.pre`
  margin: 10px 0 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-family: ${fonts.code};
  color: ${({ $error }) => ($error ? colors.bad : colors.text)};
`

export const Hint = styled.p`
  margin: 10px 0 0;

  code {
    font-family: ${fonts.code};
    color: ${colors.output};
  }
`
