import styled from 'styled-components';
import { SearchIcon } from '../icons/SearchIcon';

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #F2F2F2;
  border-radius: 24px;
  padding: 8px 16px;
  flex: 1;
  max-width: 240px;
`;

const SearchInput = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #71727A;
  font-size: 14px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;

  &::placeholder {
    color: #71727A;
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

export const SearchBar = () => {
  return (
    <SearchContainer>
      <IconWrapper>
        <SearchIcon />
      </IconWrapper>
      <SearchInput type="text" placeholder="Search" />
    </SearchContainer>
  );
};