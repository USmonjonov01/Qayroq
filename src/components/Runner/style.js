import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Wrap = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
`

export const Console = styled.div`
  background: #11141a;
  border: 1px solid ${colors.border};
  border-radius: 4px;
  padding: 10px 14px;
  max-height: 340px;
  overflow: auto;
  font-family: ${fonts.code};
  font-size: 14px;
`

export const Head = styled.div`
  color: ${colors.muted};
  margin-bottom: 6px;
`

export const Line = styled.div`
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 2px 0;
  color: ${({ $error, $muted }) => ($error ? colors.bad : $muted ? colors.muted : colors.text)};
`

export const Example = styled.div`
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 6px 0;
  border-top: 1px solid ${colors.border};

  strong {
    color: ${({ $passed }) => ($passed ? colors.good : colors.bad)};
  }
`
