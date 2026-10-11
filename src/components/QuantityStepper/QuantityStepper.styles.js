import styled from 'styled-components';
import { FONT_SERIF, tokens } from '../../theme';
import { focusRing, hoverable } from '../../styles/mixins';

export const Wrap = styled.div`
  display: flex;
  align-items: center;
  flex: none;
`;

// 48x48 hit area around a 40x40 visual circle.
export const HitArea = styled.button`
  width: 48px;
  height: 48px;
  padding: 0;
  border: none;
  background: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  ${focusRing}

  /* The reveal of "−" is opacity only — animating width would trigger layout. */
  opacity: ${({ $shown }) => ($shown ? 1 : 0)};
  visibility: ${({ $shown }) => ($shown ? 'visible' : 'hidden')};
  transition: opacity 120ms ease,
    visibility 0s linear ${({ $shown }) => ($shown ? '0s' : '120ms')};
`;

export const Circle = styled.span`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  line-height: 1;
  font-weight: 600;
  border: 1.5px solid ${tokens.strokeStrong};
  background: ${({ $filled }) => ($filled ? tokens.strokeStrong : 'transparent')};
  color: ${({ $filled }) => ($filled ? tokens.onDarkStrong : tokens.textBrand)};

  transition: transform 160ms ${tokens.easeOut}, background-color 150ms ease,
    border-color 150ms ease, color 150ms ease;

  ${hoverable`
    background: ${({ $filled }) => ($filled ? '#00502e' : 'rgba(0,56,32,0.08)')};
  `}

  ${HitArea}:active & {
    transform: scale(0.94);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
    ${HitArea}:active & {
      transform: none;
    }
  }
`;

export const Count = styled.span`
  min-width: 28px;
  text-align: center;
  font-family: ${FONT_SERIF};
  font-size: 16px;
  font-weight: 700;
  color: ${tokens.textBrand};
  font-variant-numeric: tabular-nums;
  opacity: ${({ $shown }) => ($shown ? 1 : 0)};
  transition: opacity 120ms ease;
`;
