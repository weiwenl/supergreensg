import styled from 'styled-components';
import { tokens } from '../../theme';

export const Intro = styled.div`
  padding: ${tokens.space.m}px 0 ${tokens.space.s}px;

  @media (min-width: ${tokens.bpWide}px) {
    padding-top: 0;
  }
`;

export const Instruction = styled.p`
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  color: ${tokens.textStrong};
`;

export const Note = styled.p`
  margin: 4px 0 0;
  font-size: 14px;
  line-height: 20px;
  color: ${tokens.textWeak};
`;

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${tokens.space.xs}px;
`;
