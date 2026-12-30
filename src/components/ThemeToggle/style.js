import styled from 'styled-components'
import { colors } from '../../theme'

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid ${colors.border};
  border-radius: 10px;
  background: ${colors.panel};
  color: ${colors.text};
  font: inherit;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    border-color: ${colors.muted};
  }
`
