import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Title = styled.h1`
  margin: 12px 0 4px;
  font-family: ${fonts.display};
  font-size: clamp(22px, 3vw, 28px);
  line-height: 1.25;
  color: ${({ $passed }) => ($passed ? colors.good : colors.bad)};
`

export const Meta = styled.p`
  margin: 0;
  color: ${colors.muted};
`

export const Tests = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;

  li {
    padding-left: 12px;
    border-left: 3px solid ${colors.good};
  }
  li[data-failed='true'] {
    border-color: ${colors.bad};
  }
  small {
    display: block;
    color: ${colors.muted};
  }
`

export const Text = styled.p`
  margin: 0 0 12px;
  white-space: pre-wrap;
  line-height: 1.6;
`

export const Actions = styled.div`
  margin-top: 12px;
`

export const Reply = styled.p`
  margin: 0;
  padding-left: 12px;
  line-height: 1.6;
  border-left: 3px solid ${({ $good }) => ($good ? colors.good : colors.bad)};
`

export const Section = styled.section`
  padding-top: 14px;
  border-top: 1px solid ${colors.border};

  h2 {
    margin: 0 0 10px;
    font-size: 16px;
  }
`
