import styled, { css } from 'styled-components'
import { colors, fonts } from '../../theme'

// Pichoq shakli: har bo'lak bitta topshiriq, yechilgani yashil bo'ladi.
export const Edge = styled.div`
  display: flex;
  gap: 3px;
  clip-path: polygon(0 0, calc(100% - 40px) 0, 100% 100%, 0 100%);

  @media (max-width: 700px) {
    flex-direction: column;
    clip-path: none;
  }
`

export const Segment = styled.button`
  flex: 1;
  min-width: 0;
  min-height: 128px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  padding: 14px;
  border: 0;
  text-align: left;
  font: inherit;
  cursor: pointer;
  color: ${colors.text};
  background: ${colors.panel};
  transition: background-color 0.15s;

  &:hover {
    background-color: ${colors.border};
  }
  &:focus-visible {
    outline-offset: -4px;
  }
  &:last-child {
    padding-right: 44px;
  }
  &:disabled {
    cursor: default;
  }

  strong {
    font-family: ${fonts.display};
    font-size: 22px;
    line-height: 1.05;
  }
  span {
    font-size: 13px;
    opacity: 0.75;
  }

  em {
    font-style: normal;
    font-size: 13px;
    color: ${colors.spark};
  }

  ${({ $done }) =>
    $done &&
    css`
      color: #0f2419;
      background: ${colors.good};
      &:hover {
        background-color: ${colors.good};
      }
    `}

  @media (max-width: 700px) {
    min-height: 0;
  }
`
