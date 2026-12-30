import styled from 'styled-components'
import { solid, bevel, colors, fonts } from '../../theme'

export const Block = styled.section`
  display: grid;
  justify-items: start;
  gap: 14px;
  padding: clamp(22px, 4vw, 40px);
  background: ${({ $type }) => solid[$type] ?? colors.slab};
  color: #fff;
  border-radius: 16px 0 16px 16px;
  clip-path: ${bevel(64)};

  p {
    margin: 0;
    opacity: 0.85;
  }
  h2 {
    max-width: 22ch;
    padding-right: 24px;
    font-family: ${fonts.display};
    font-size: clamp(26px, 4.6vw, 44px);
    font-weight: 700;
    line-height: 1.2;
    overflow-wrap: anywhere;
  }
  button {
    margin-top: 10px;
    min-width: 180px;
    border: 0;
    font-weight: 700;
  }
  /* Rangli blok ustida tugma ikkala mavzuda ham oq. */
  button.ant-btn,
  button.ant-btn:not(:disabled):hover {
    background: #fff;
    color: #15161c;
  }
`

export const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    padding: 4px 12px;
    border-radius: 99px;
    background: rgb(255 255 255 / 0.18);
  }
`
