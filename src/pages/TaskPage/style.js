import styled from 'styled-components'
import { colors, fonts } from '../../theme'

export const Stack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
`

export const Bar = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;

  > div {
    flex: 1;
    min-width: 220px;
  }
  h1 {
    font-family: ${fonts.display};
    font-size: clamp(18px, 2.4vw, 24px);
    overflow-wrap: anywhere;
  }
  p {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    margin: 4px 0 0;
    color: ${colors.muted};
  }
  p b {
    color: ${({ $type }) => colors[$type]};
  }
`

export const Chip = styled.span`
  color: ${colors.bad};
  font-weight: 600;
`

export const Clock = styled.div`
  font-family: ${fonts.display};
  font-size: 32px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({ $over }) => ($over ? colors.bad : colors.text)};

  small {
    margin-left: 6px;
    font-family: ${fonts.body};
    font-size: 14px;
    font-weight: 400;
    color: ${colors.muted};
  }
`

export const TimeLine = styled.div`
  height: 6px;
  border-radius: 99px;
  background: ${({ $over, $type, $part }) =>
    `linear-gradient(90deg, ${$over ? colors.bad : colors[$type]} ${$part * 100}%, ${colors.border} ${$part * 100}%)`};
`

export const Bench = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 16px;
  align-items: start;

  @media (max-width: 1040px) {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const Brief = styled.section`
  min-width: 0;
  padding: 8px 20px 22px;
  border-radius: 16px;
  background: ${colors.panel};
  scroll-margin-top: 12px;
`

export const Tabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
  border-bottom: 1px solid ${colors.border};

  button {
    padding: 12px 0 10px;
    border: 0;
    border-bottom: 3px solid transparent;
    background: none;
    color: ${colors.muted};
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  button[aria-selected='true'] {
    border-color: ${colors.text};
    color: ${colors.text};
  }
`

export const Pane = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  padding-top: 18px;

  &[hidden] {
    display: none;
  }
  h2 {
    margin-top: 8px;
    font-size: 16px;
  }
`

export const Description = styled.p`
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  line-height: 1.7;
`

export const Example = styled.div`
  padding: 12px 14px;
  border-radius: 12px;
  background: ${colors.sunken};

  dl {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 4px 14px;
    margin: 8px 0 0;
  }
  dt {
    color: ${colors.muted};
  }
  dd {
    margin: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    font-family: ${fonts.code};
    font-size: 14px;
  }
`

export const Hint = styled.article`
  padding-left: 14px;
  border-left: 4px solid ${colors.spark};

  small {
    display: block;
    margin-top: 6px;
    color: ${colors.muted};
  }
`

export const Work = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  min-width: 0;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin-left: auto;
`

export const Focus = styled.p`
  margin: 0 0 14px;
  padding: 10px 14px;
  border-radius: 10px;
  background: ${colors.sunken};
  color: ${colors.text};
  overflow-wrap: anywhere;

  strong {
    display: block;
    font-size: 13px;
    color: ${colors.bad};
  }
`
