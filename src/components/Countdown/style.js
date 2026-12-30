import styled from 'styled-components'
import { colors } from '../../theme'

export const Text = styled.p`
  margin: 0;
  color: ${colors.muted};

  b {
    color: ${colors.text};
    font-size: 17px;
    font-variant-numeric: tabular-nums;
  }
`
