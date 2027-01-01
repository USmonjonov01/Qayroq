import styled from 'styled-components'
import { bevel, colors, fonts, solid } from '../../theme'

export const Lesson = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;

  header small {
    color: ${colors.muted};
  }
  h2 {
    font-family: ${fonts.display};
    font-size: 18px;
  }
  header p {
    margin: 6px 0 0;
    line-height: 1.6;
  }
  ul {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    padding-left: 14px;
    border-left: 4px solid ${colors.spark};
    line-height: 1.5;
  }
`

export const Example = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  gap: 8px;

  h3 {
    font-size: 15px;
  }
  pre,
  output {
    justify-self: stretch;
    margin: 0;
    padding: 12px 14px;
    overflow-x: auto;
    font-family: ${fonts.code};
    font-size: 13px;
    line-height: 1.6;
  }
  pre {
    background: ${colors.sunken};
    border-radius: 12px 12px 0 0;
  }
  output {
    display: block;
    margin-top: -8px;
    border-radius: 0 0 12px 12px;
    background: ${colors.console};
    color: ${colors.consoleText};
    white-space: pre-wrap;
  }
  p {
    margin: 0;
    color: ${colors.muted};
  }
`

export const Links = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;

  > a,
  > button {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border: 1px solid ${colors.border};
    border-radius: 12px;
    background: none;
    color: ${colors.text};
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  > a:hover,
  > button:hover {
    border-color: ${colors.spark};
  }
  b {
    display: grid;
    flex: none;
    place-items: center;
    width: 36px;
    height: 36px;
    background: ${solid.algorithm};
    color: #fff;
    clip-path: ${bevel(10)};
  }
  span {
    flex: 1;
    min-width: 0;
  }
  small {
    color: ${colors.muted};
  }
`

export const Video = styled.div`
  aspect-ratio: 16 / 9;

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    border-radius: 12px;
  }
`
