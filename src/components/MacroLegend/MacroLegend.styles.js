import styled from 'styled-components';
import { tokens } from '../../theme';

export const Row = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 12px;
`;

export const Item = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  line-height: 20px;
  color: ${tokens.textWeak};
`;

export const Dot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex: none;
`;

export const Value = styled.span`
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`;

export const Serving = styled.span`
  margin-left: auto;
  font-size: 12px;
  line-height: 16px;
  color: ${tokens.textWeak};
  font-variant-numeric: tabular-nums;
`;
