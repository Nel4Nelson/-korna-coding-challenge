import styled from 'styled-components';

interface AvatarProps {
  children: string;
  onClick?: () => void;
}

const AvatarContainer = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  user-select: none;
  
  &:hover {
    opacity: 0.9;
  }
`;

export const Avatar: React.FC<AvatarProps> = ({ children, onClick }) => {
  return <AvatarContainer onClick={onClick}>{children}</AvatarContainer>;
};