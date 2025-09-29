import { useState } from 'react';
import styled from 'styled-components';
import { MenuIcon } from '../icons/MenuIcon';
import { WriteIcon } from '../icons/WriteIcon';
import { BellIcon } from '../icons/BellIcon';
import { IconButton } from '../ui/IconButton';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { SearchBar } from '../ui/SearchBar';
import { Avatar } from '../ui/Avatar';
import { Popover } from '../ui/Popover';

const HeaderContainer = styled.header`
  width: 100%;
  height: 65px;
  background-color: #FFFFFF;
  border-bottom: 1px solid #F2F2F2;
  display: flex;
  align-items: center;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 100;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 0 16px;
    height: 57px;
  }
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;

  @media (max-width: 768px) {
    gap: 12px;
  }
`;

const SearchBarWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  position: relative;

  @media (max-width: 768px) {
    gap: 16px;
  }
`;

const WriteButtonWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;

const BellIconWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;

const SearchIconMobile = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const AvatarWrapper = styled.div`
  position: relative;
`;

export const Header = () => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const handleAvatarClick = () => {
    setIsPopoverOpen(!isPopoverOpen);
  };

  return (
    <HeaderContainer>
      <LeftSection>
        <IconButton>
          <MenuIcon />
        </IconButton>
        <Logo />
        <SearchBarWrapper>
          <SearchBar />
        </SearchBarWrapper>
      </LeftSection>

      <RightSection>
        <SearchIconMobile>
          <IconButton>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4.5 10.5C4.5 7.18629 7.18629 4.5 10.5 4.5C13.8137 4.5 16.5 7.18629 16.5 10.5C16.5 13.8137 13.8137 16.5 10.5 16.5C7.18629 16.5 4.5 13.8137 4.5 10.5ZM20.5 19.5L17 16C18.5 14.5 19.5 12.4 19.5 10.5C19.5 5.8 15.7 2 10.5 2C5.3 2 1.5 5.8 1.5 10.5C1.5 15.2 5.3 19 10.5 19C12.4 19 14.3 18.3 15.9 17L19.4 20.5L20.5 19.5Z"
                fill="#242424"
              />
            </svg>
          </IconButton>
        </SearchIconMobile>

        <WriteButtonWrapper>
          <Button>
            <WriteIcon />
            Write
          </Button>
        </WriteButtonWrapper>

        <BellIconWrapper>
          <IconButton>
            <BellIcon />
          </IconButton>
        </BellIconWrapper>

        <AvatarWrapper>
          <Avatar onClick={handleAvatarClick}>M</Avatar>
          <Popover isOpen={isPopoverOpen} />
        </AvatarWrapper>
      </RightSection>
    </HeaderContainer>
  );
};