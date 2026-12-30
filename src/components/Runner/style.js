import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Wrap = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
`

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

export const Console = styled.div`
  background: ${colors.console};
  color: ${colors.consoleText};
  border-radius: 16px;
  padding: 14px 18px;
  max-height: 340px;
  overflow: auto;
  font-family: ${fonts.code};
  font-size: 14px;
`

export const Head = styled.div`
  color: #9ba1b8;
  margin-bottom: 8px;
`

export const Line = styled.div`
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 2px 0;
  color: ${({ $error, $muted }) => ($error ? '#ff8b92' : $muted ? '#9ba1b8' : colors.consoleText)};
`

export const Example = styled.div`
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 8px 0;
  border-top: 1px solid #33364a;

  strong {
    color: ${({ $passed }) => ($passed ? '#5fe0ae' : '#ff8b92')};
  }
`
