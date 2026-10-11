import styled from 'styled-components';
import { tokens } from '../../theme';
import { focusRingOnDark, hoverable } from '../../styles/mixins';

export const TabList = styled.div`
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: ${tokens.radiusM}px;
  background: rgba(0, 0, 0, 0.22);

  @media (min-width: ${tokens.bpWide}px) {
    max-width: 480px;
  }
`;

export const Tab = styled.button`
  flex: 1;
  height: 44px;
  padding: 0 ${tokens.space.xs}px;
  border: none;
  border-radius: ${tokens.radiusS}px;
  cursor: pointer;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  background: ${({ $active }) => ($active ? tokens.accent : 'transparent')};
  color: ${({ $active }) => ($active ? tokens.accentText : tokens.onDarkWeak)};

  /* Tabs are used often: colour only, no motion beyond the press. */
  transition: transform 160ms ${tokens.easeOut}, background-color 150ms ease,
    border-color 150ms ease, color 150ms ease;
  &:active {
    transform: scale(0.97);
  }
  @media (prefers-reduced-motion: reduce) {
    transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
    &:active {
      transform: none;
    }
  }

  ${focusRingOnDark}

  ${hoverable`
    background: ${({ $active }) => ($active ? '#e0ad14' : 'rgba(255,255,255,0.08)')};
  `}
`;
