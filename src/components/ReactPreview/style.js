import styled from 'styled-components'
import { colors } from '../../theme'

export const Frame = styled.iframe`
  width: 100%;
  height: 340px;
  border: 2px solid ${colors.border};
  border-radius: 16px;
  background: #fff;
  resize: vertical;
`
