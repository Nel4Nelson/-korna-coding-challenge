import styled from 'styled-components';
import { type ReactNode } from 'react';
import { Tooltip } from './Tooltip';

interface TabsProps {
    value: string;
    onValueChange: (value: string) => void;
    children: ReactNode;
}

interface TabsListProps {
    children: ReactNode;
}

interface TabsTriggerProps {
    value: string;
    children: ReactNode;
    isActive?: boolean;
    onClick?: () => void;
    tooltip?: string;
}

interface TabsContentProps {
    value: string;
    children: ReactNode;
    className?: string;
}

const TabsContainer = styled.div`
  width: 100%;
`;

const TabsListContainer = styled.div`
  display: flex;
  gap: 32px;
  border-bottom: 1px solid #F2F2F2;

  @media (max-width: 768px) {
    gap: 24px;
  }
`;

const TabsTriggerButton = styled.button<{ isActive: boolean }>`
  background: none;
  border: none;
  padding: 16px 0;
  font-size: 14px;
  color: ${props => props.isActive ? '#242424' : '#71727A'};
  cursor: pointer;
  position: relative;
  font-weight: ${props => props.isActive ? '400' : '400'};
  transition: color 0.2s;
  font-family: sohne, "Helvetica Neue", Helvetica, Arial, sans-serif;

  &:hover {
    color: #242424;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 1px;
    background-color: #242424;
    opacity: ${props => props.isActive ? '1' : '0'};
    transition: opacity 0.2s;
  }

  @media (max-width: 768px) {
    padding: 12px 0;
    font-size: 14px;
  }
`;

const TabsContentContainer = styled.div`
  padding: 0;
`;

export const Tabs = ({ children }: TabsProps) => {
    return (
        <TabsContainer>
            {children}
        </TabsContainer>
    );
};

export const TabsList = ({ children }: TabsListProps) => {
    return <TabsListContainer>{children}</TabsListContainer>;
};

export const TabsTrigger = ({ children, isActive = false, onClick, tooltip }: TabsTriggerProps) => {
    const button = (
        <TabsTriggerButton isActive={isActive} onClick={onClick}>
            {children}
        </TabsTriggerButton>
    );

    if (tooltip) {
        return <Tooltip content={tooltip}>{button}</Tooltip>;
    }

    return button;
};

export const TabsContent = ({ children, className = '' }: TabsContentProps) => {
    return <TabsContentContainer className={className}>{children}</TabsContentContainer>;
};