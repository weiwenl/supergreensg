import styled from 'styled-components';
import { FONT_SERIF, tokens } from '../../theme';

export const Card = styled.div`
  background: ${({ $selected }) => ($selected ? tokens.bgCardSelected : tokens.bgCard)};
  border: 2px solid ${({ $selected }) => ($selected ? tokens.strokeStrong : tokens.strokeWeak)};
  border-radius: ${tokens.radiusM}px;
  padding: ${tokens.space.s}px;
  display: flex;
  flex-direction: column;
  gap: ${tokens.space.xs}px;
  transition: background-color 150ms ease, border-color 150ms ease;
`;

export const Head = styled.div`
  display: flex;
  align-items: center;
  gap: ${tokens.space.xs}px;
`;

export const TitleBlock = styled.div`
  flex: 1;
  min-width: 0;
`;

export const Name = styled.h3`
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: ${tokens.textStrong};
`;

export const CaloriesRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 4px;
`;

export const Calories = styled.span`
  font-family: ${FONT_SERIF};
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  color: ${tokens.textBrand};
  font-variant-numeric: tabular-nums;
`;

export const QtyNote = styled.span`
  font-size: 12px;
  line-height: 16px;
  color: ${tokens.textWeak};
  font-variant-numeric: tabular-nums;
`;
