import styled from 'styled-components'
import { colors } from '../../theme'

export const Frame = styled.iframe`
  width: 100%;
  height: 340px;
  border: 1px solid ${colors.border};
  border-radius: 4px;
  background: #fff;
  resize: vertical;
`
