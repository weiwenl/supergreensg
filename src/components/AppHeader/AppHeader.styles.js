import styled from 'styled-components';
import { FONT_SERIF, tokens } from '../../theme';

export const Header = styled.header`
  background: ${tokens.bgHeader};

  /* Wide: column 1, row 1 — full-bleed dark green across the list column.
     The sidebar carries the same dark green down column 2. */
  @media (min-width: ${tokens.bpWide}px) {
    grid-column: 1;
    grid-row: 1;
  }
`;

export const Inner = styled.div`
  padding: calc(${tokens.space.m}px + env(safe-area-inset-top)) ${tokens.space.s}px ${tokens.space.s}px;

  /* Same max-width + gutter as App.styles Column, so header content and list
     content share one left edge. */
  @media (min-width: ${tokens.bpWide}px) {
    max-width: ${tokens.listMax}px;
    margin: 0 auto;
    padding: calc(${tokens.space.m}px + env(safe-area-inset-top)) ${tokens.gutterWide} ${tokens.space.m}px;
  }
`;

export const BrandPill = styled.p`
  display: inline-block;
  margin: 0 0 ${tokens.space.s}px;
  padding: 4px 10px;
  border-radius: ${tokens.radiusS}px;
  background: ${tokens.accent};
  color: ${tokens.accentText};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
`;

export const Title = styled.h1`
  margin: 0;
  font-family: ${FONT_SERIF};
  font-size: 24px;
  line-height: 32px;
  font-weight: 700;
  color: ${tokens.onDarkStrong};
`;

export const Subtitle = styled.p`
  margin: 0 0 ${tokens.space.s}px;
  font-size: 14px;
  line-height: 20px;
  color: ${tokens.onDarkWeak};
`;
