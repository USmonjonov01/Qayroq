import styled from 'styled-components'
import { fonts } from '../../theme'

export const Title = styled.h1`
  margin: 12px 0 4px;
  font-family: ${fonts.display};
  font-size: clamp(40px, 8vw, 76px);
  font-weight: 800;
  line-height: 0.95;
`
