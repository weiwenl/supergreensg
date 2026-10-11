import styled from 'styled-components';
import { tokens } from '../../theme';

export const Track = styled.div`
  display: flex;
  gap: 1px;
  height: 4px;
  border-radius: 99px;
  overflow: hidden;
  background: ${({ $onDark }) => ($onDark ? 'rgba(255,255,255,0.14)' : tokens.strokeWeak)};
`;

export const Segment = styled.div`
  width: ${({ $pct }) => $pct}%;
  background: ${({ $color }) => $color};
  opacity: ${({ $muted }) => ($muted ? 0.55 : 1)};
  transition: width 200ms ${tokens.easeInOut};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
