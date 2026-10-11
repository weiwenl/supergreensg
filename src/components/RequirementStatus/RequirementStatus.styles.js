import styled from 'styled-components';
import { tokens } from '../../theme';

export const Wrap = styled.span`
  font-size: 14px;
  line-height: 20px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
`;

export const Main = styled.span`
  color: ${({ $met }) => ($met ? tokens.textBrand : tokens.textWeak)};
  font-weight: ${({ $met }) => ($met ? 600 : 400)};
`;

export const Extra = styled.span`
  color: ${tokens.extraText};
  font-weight: 600;
`;
