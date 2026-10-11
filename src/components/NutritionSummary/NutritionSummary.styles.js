import styled from 'styled-components';
import { FONT_SERIF, tokens } from '../../theme';

export const Panel = styled.aside`
  /* Mobile: bottom sheet */
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  background: ${tokens.bgHeader};
  color: ${tokens.onDarkStrong};
  border-radius: ${tokens.radiusL}px ${tokens.radiusL}px 0 0;
  box-shadow: ${tokens.shadowOverlay};
  padding: ${tokens.space.s}px;
  padding-bottom: calc(${tokens.space.s}px + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  gap: ${tokens.space.xs}px;

  transform: translateY(${({ $shown }) => ($shown ? '0' : '100%')});
  visibility: ${({ $shown }) => ($shown ? 'visible' : 'hidden')};
  transition: transform 240ms ${tokens.easeOut},
    visibility 0s linear ${({ $shown }) => ($shown ? '0s' : '240ms')};

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    opacity: ${({ $shown }) => ($shown ? 1 : 0)};
    transition: opacity 120ms ease,
      visibility 0s linear ${({ $shown }) => ($shown ? '0s' : '120ms')};
  }

  /* Wide: full-height sidebar anchored to the right viewport edge. It is app
     structure, not a floating card — no radius, no shadow, no margin. */
  @media (min-width: ${tokens.bpWide}px) {
    position: sticky;
    top: 0;
    left: auto;
    right: auto;
    bottom: auto;
    z-index: auto;
    grid-column: 2;
    grid-row: 1 / -1;
    align-self: start;
    height: 100vh;
    overflow-y: auto;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
    /* the only seam between the header's dark green and the sidebar's */
    border-left: 1px solid ${tokens.strokeOnDark};
    padding: ${tokens.space.l}px ${tokens.space.m}px;
    gap: ${tokens.space.s}px;
    transform: none;
    opacity: 1;
    visibility: visible;
    transition: none;

    /* content stacks from the top; it must not shrink to fit 100vh */
    & > * {
      flex: 0 0 auto;
    }

    @supports (height: 100dvh) {
      height: 100dvh;
    }
  }

  /* Landscape tablet (1024x768): keep the same type size, tighten the rhythm. */
  @media (min-width: ${tokens.bpWide}px) and (max-height: 800px) {
    padding: ${tokens.space.m}px ${tokens.space.m}px;
    gap: ${tokens.space.xs}px;
  }
`;

export const TotalsRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${tokens.space.s}px;

  @media (min-width: ${tokens.bpWide}px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const TotalBlock = styled.div`
  min-width: 0;
`;

export const TotalLabel = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 1.5px;
  color: ${tokens.onDarkWeak};
`;

export const TotalValue = styled.p`
  margin: 0;
  font-family: ${FONT_SERIF};
  font-size: 32px;
  line-height: 40px;
  font-weight: 700;
  color: ${tokens.accent};
  font-variant-numeric: tabular-nums;

  @media (min-width: ${tokens.bpWide}px) {
    font-size: 36px;
    line-height: 44px;
  }
`;

export const TotalUnit = styled.span`
  font-family: inherit;
  font-size: 12px;
  font-weight: 400;
  color: ${tokens.onDarkWeak};
  margin-left: 4px;
`;

export const Stats = styled.div`
  display: flex;
  gap: ${tokens.space.s}px;
  justify-content: flex-end;

  @media (min-width: ${tokens.bpWide}px) {
    justify-content: space-between;
  }
`;

export const Stat = styled.div`
  text-align: center;
  min-width: 52px;
`;

export const StatValue = styled.p`
  margin: 0;
  font-family: ${FONT_SERIF};
  font-size: 20px;
  line-height: 28px;
  font-weight: 700;
  color: ${tokens.onDarkStrong};
  font-variant-numeric: tabular-nums;
`;

export const StatUnit = styled.span`
  font-family: inherit;
  font-size: 12px;
  font-weight: 400;
  color: ${tokens.onDarkWeak};
  margin-left: 2px;
`;

export const StatLabel = styled.p`
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 12px;
  line-height: 16px;
  color: ${tokens.onDarkWeak};
`;

export const StatDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex: none;
`;

export const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${tokens.space.xs}px;
`;

export const Chip = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  padding: 4px ${tokens.space.xs}px;
  border-radius: ${tokens.radiusS}px;
  font-size: 12px;
  line-height: 16px;
  background: ${({ $met }) => ($met ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.10)')};
  color: ${({ $met }) => ($met ? tokens.onDarkStrong : tokens.onDarkWeak)};
  font-variant-numeric: tabular-nums;
  transition: background-color 150ms ease, color 150ms ease;
`;

export const ChipExtra = styled.span`
  color: ${tokens.extraOnDark};
  font-weight: 600;
`;
