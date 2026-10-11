import styled from 'styled-components';
import { tokens } from '../../theme';

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`;

export const Tag = styled.span`
  font-size: 12px;
  line-height: 16px;
  padding: 2px 8px;
  border-radius: ${tokens.radiusS}px;
  border: 1px solid ${tokens.strokeWeak};
  color: ${tokens.textWeak};
  white-space: nowrap;
`;

export const OnDark = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: ${tokens.onDarkWeak};
`;
