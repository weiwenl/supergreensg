import styled from 'styled-components';
import { tokens } from './theme';

export const Shell = styled.div`
  min-height: 100vh;
  background: ${tokens.bgPage};

  /* Wide: the app is one full-width grid. Column 1 = header + list,
     column 2 = the nutrition sidebar, which spans both rows so the header's
     dark green continues down the right edge of the viewport. */
  @media (min-width: ${tokens.bpWide}px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) ${tokens.asideW}px;
    grid-template-rows: auto 1fr;

    @supports (min-height: 100dvh) {
      min-height: 100dvh;
    }
  }
`;

export const Main = styled.main`
  padding: 0 ${tokens.space.s}px;
  /* --sheet-h is the measured height of the mobile bottom sheet, so the last
     card is never hidden behind it. */
  padding-bottom: calc(var(--sheet-h, 0px) + ${tokens.space.l}px);

  @media (min-width: ${tokens.bpWide}px) {
    grid-column: 1;
    grid-row: 2;
    min-width: 0;
    /* The sidebar never overlays the list on wide, so --sheet-h resolves to 0
       here: this shorthand replaces the mobile padding-bottom entirely. */
    padding: ${tokens.space.l}px 0 ${tokens.space.xl}px;
  }
`;

/* The list's inner block. Mirrors AppHeader's Inner exactly, so header text
   and list content sit on the same left edge. */
export const Column = styled.div`
  min-width: 0;

  @media (min-width: ${tokens.bpWide}px) {
    max-width: ${tokens.listMax}px;
    margin: 0 auto;
    padding: 0 ${tokens.gutterWide};
  }
`;
