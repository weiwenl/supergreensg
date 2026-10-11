import { createGlobalStyle } from 'styled-components';
import { FONT_SANS, tokens } from '../theme';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: ${tokens.bgPage};
  }
  body {
    font-family: ${FONT_SANS};
    color: ${tokens.textStrong};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overscroll-behavior-y: none;
  }
  button {
    font-family: inherit;
    color: inherit;
  }
`;

export default GlobalStyle;
