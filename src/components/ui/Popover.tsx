import styled from 'styled-components';
import { SettingsIcon } from '../icons/SettingsIcon';
import { StarIcon } from '../icons/StarIcon';
import { HandshakeIcon } from '../icons/HandshakeIcon';
import { HelpIcon } from '../icons/HelpIcon';

interface PopoverProps {
  isOpen: boolean;
}

const PopoverContainer = styled.div<{ isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: white;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 280px;
  display: ${props => props.isOpen ? 'block' : 'none'};
  z-index: 1000;
`;

const UserSection = styled.div`
  padding: 16px;
  border-bottom: 1px solid #F2F2F2;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
`;

const UserAvatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 18px;
`;

const UserDetails = styled.div`
  flex: 1;
`;

const UserName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #242424;
  margin-bottom: 4px;
`;

const ViewProfile = styled.div`
  font-size: 13px;
  color: #71727A;
`;

const MenuItem = styled.div`
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #F2F2F2;
  }
`;

const MenuIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
`;

const MenuText = styled.div`
  font-size: 14px;
  color: #242424;
  flex: 1;
`;

const MenuSubtext = styled.div`
  font-size: 12px;
  color: #71727A;
  margin-top: 2px;
`;

const Divider = styled.div`
  height: 1px;
  background-color: #F2F2F2;
  margin: 8px 0;
`;

const BecomeAFriend = styled.div`
  padding: 12px 16px;
  font-size: 14px;
  color: #242424;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #F2F2F2;
  }
`;

const SignOut = styled.div`
  padding: 12px 16px;
  font-size: 14px;
  color: #242424;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #F2F2F2;
  }
`;

const Email = styled.div`
  padding: 12px 16px;
  font-size: 12px;
  color: #71727A;
`;

const Footer = styled.div`
  padding: 12px 16px;
  font-size: 12px;
  color: #71727A;
  border-top: 1px solid #F2F2F2;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const FooterLink = styled.span`
  cursor: pointer;
  
  &:hover {
    color: #242424;
  }
`;

export const Popover: React.FC<PopoverProps> = ({ isOpen }) => {
  return (
    <PopoverContainer isOpen={isOpen}>
      <UserSection>
        <UserInfo>
          <UserAvatar>M</UserAvatar>
          <UserDetails>
            <UserName>Ekwueme Michael</UserName>
            <ViewProfile>View profile</ViewProfile>
          </UserDetails>
        </UserInfo>
      </UserSection>

      <MenuItem>
        <MenuIcon><SettingsIcon /></MenuIcon>
        <MenuText>Settings</MenuText>
      </MenuItem>

      <MenuItem>
        <MenuIcon><StarIcon /></MenuIcon>
        <div>
          <MenuText>Membership</MenuText>
          <MenuSubtext>Member since Sep 2025</MenuSubtext>
        </div>
      </MenuItem>

      <MenuItem>
        <MenuIcon><HandshakeIcon /></MenuIcon>
        <MenuText>Partner Program</MenuText>
      </MenuItem>

      <MenuItem>
        <MenuIcon><HelpIcon /></MenuIcon>
        <MenuText>Help</MenuText>
      </MenuItem>

      <Divider />

      <BecomeAFriend>Become a Friend of Medium ⭐</BecomeAFriend>

      <Divider />

      <SignOut>Sign out</SignOut>
      <Email>ekw***********@gmail.com</Email>

      <Footer>
        <FooterLink>About</FooterLink>
        <FooterLink>Blog</FooterLink>
        <FooterLink>Careers</FooterLink>
        <FooterLink>Privacy</FooterLink>
        <FooterLink>Terms</FooterLink>
        <FooterLink>Text to speech</FooterLink>
        <FooterLink>More</FooterLink>
      </Footer>
    </PopoverContainer>
  );
};