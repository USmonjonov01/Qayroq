import styled from 'styled-components'
import { colors } from '../../theme'

export const Form = styled.form`
  display: grid;
  gap: 14px;

  label {
    display: grid;
    gap: 6px;
    color: ${colors.muted};
  }
`
