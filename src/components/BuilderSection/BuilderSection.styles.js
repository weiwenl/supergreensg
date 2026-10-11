import styled from 'styled-components';
import { FONT_SERIF, tokens } from '../../theme';

export const Section = styled.section`
  & + & {
    margin-top: ${tokens.space.l}px;
  }
`;

export const Sentinel = styled.div`
  height: 1px;
`;

export const Header = styled.div`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${tokens.space.s}px;
  background: ${tokens.bgPage};
  /* bleed into the page gutters so cards never show beside the header */
  margin: 0 -${tokens.space.s}px;
  padding: ${tokens.space.s}px ${tokens.space.s}px ${tokens.space.xs}px;
  border-bottom: 1px solid ${tokens.strokeWeak};
  box-shadow: ${({ $stuck }) => ($stuck ? tokens.shadowRaised : 'none')};
  transition: box-shadow 150ms ease;

  /* Wide: the stuck state is a strip across the whole list column with only a
     bottom hairline — no radius, no shadow, nothing that reads as a card.
     It bleeds into the column gutters so it fully covers cards passing under. */
  @media (min-width: ${tokens.bpWide}px) {
    margin: 0 calc(-1 * ${tokens.gutterWide});
    padding: ${tokens.space.s}px ${tokens.gutterWide} ${tokens.space.xs}px;
    border-radius: 0;
    box-shadow: none;
    border-bottom: 1px solid ${tokens.strokeWeak};
  }
`;

export const Heading = styled.h2`
  margin: 0;
  font-family: ${FONT_SERIF};
  font-size: 20px;
  line-height: 28px;
  font-weight: 700;
  color: ${tokens.textBrand};
`;

export const Items = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${tokens.space.xs}px;
  padding-top: ${tokens.space.xs}px;
`;
