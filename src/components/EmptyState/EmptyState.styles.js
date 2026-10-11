import styled from 'styled-components';
import { tokens } from '../../theme';

export const Text = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${({ $onDark }) => ($onDark ? tokens.onDarkWeak : tokens.textWeak)};
`;
