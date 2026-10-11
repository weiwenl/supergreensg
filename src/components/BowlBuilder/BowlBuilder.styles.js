import styled from 'styled-components';
import { tokens } from '../../theme';

export const Requirements = styled.p`
  margin: 0;
  padding: ${tokens.space.m}px 0 ${tokens.space.xs}px;
  font-size: 14px;
  line-height: 20px;
  color: ${tokens.textWeak};

  @media (min-width: ${tokens.bpWide}px) {
    padding-top: 0;
  }
`;
