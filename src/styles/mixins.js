import { css } from 'styled-components';
import { tokens } from '../theme';

// Hover is opt-in only on devices that actually hover. Used as a tagged template.
export const hoverable = (...args) => css`
  @media (hover: hover) and (pointer: fine) {
    &:hover {
      ${css(...args)}
    }
  }
`;

// Shared press feedback for every pressable surface.
export const pressable = css`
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
`;

export const focusRing = css`
  &:focus-visible {
    outline: 2px solid ${tokens.strokeStrong};
    outline-offset: 2px;
  }
`;

export const focusRingOnDark = css`
  &:focus-visible {
    outline: 2px solid ${tokens.accent};
    outline-offset: 2px;
  }
`;

export const wide = (...args) => css`
  @media (min-width: ${tokens.bpWide}px) {
    ${css(...args)}
  }
`;
