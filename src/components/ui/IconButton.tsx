import type { ReactNode } from 'react';
import styled from 'styled-components';

interface IconButtonProps {
  children: ReactNode;
  onClick?: () => void;
}

const StyledIconButton = styled.button`
  background: transparent;
  border: none;
  padding: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }

  svg {
    display: block;
  }
`;

export const IconButton: React.FC<IconButtonProps> = ({ children, onClick }) => {
  return <StyledIconButton onClick={onClick}>{children}</StyledIconButton>;
};