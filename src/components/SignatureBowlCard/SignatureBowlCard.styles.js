import styled from 'styled-components';
import { FONT_SANS, FONT_SERIF, tokens } from '../../theme';
import { focusRing, hoverable, pressable } from '../../styles/mixins';

export const Card = styled.button`
  width: 100%;
  text-align: left;
  font-family: ${FONT_SANS};
  cursor: pointer;
  background: ${({ $selected }) => ($selected ? tokens.bgCardSelected : tokens.bgCard)};
  border: 2px solid ${({ $selected }) => ($selected ? tokens.strokeStrong : tokens.strokeWeak)};
  border-radius: ${tokens.radiusM}px;
  padding: ${tokens.space.s}px;
  display: flex;
  flex-direction: column;
  gap: ${tokens.space.xs}px;
  ${pressable}
  ${focusRing}

  ${hoverable`
    box-shadow: ${tokens.shadowRaised};
  `}
`;

export const Head = styled.div`
  display: flex;
  align-items: center;
  gap: ${tokens.space.xs}px;
`;

export const Name = styled.span`
  flex: 1;
  min-width: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: ${tokens.textStrong};
`;

export const Calories = styled.span`
  font-family: ${FONT_SERIF};
  font-size: 16px;
  line-height: 24px;
  font-weight: 700;
  color: ${tokens.textBrand};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`;

export const Unit = styled.span`
  font-family: ${FONT_SANS};
  font-size: 12px;
  font-weight: 400;
  color: ${tokens.textWeak};
  margin-left: 2px;
`;

export const Check = styled.span`
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  line-height: 1;
  border: 2px solid ${({ $selected }) => ($selected ? tokens.strokeStrong : tokens.strokeWeak)};
  background: ${({ $selected }) => ($selected ? tokens.strokeStrong : 'transparent')};
  color: ${tokens.onDarkStrong};
  transition: background-color 150ms ease, border-color 150ms ease;
`;

export const CheckGlyph = styled.span`
  opacity: ${({ $selected }) => ($selected ? 1 : 0)};
  transition: opacity 120ms ease;
`;
