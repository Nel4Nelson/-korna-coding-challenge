import styled from 'styled-components';

const LogoText = styled.div`
  font-family: 'GT Super', Georgia, serif;
  font-size: 28px;
  font-weight: 400;
  color: #242424;
  letter-spacing: -0.5px;
  cursor: pointer;
`;

export const Logo = () => {
  return <LogoText>Medium</LogoText>;
};