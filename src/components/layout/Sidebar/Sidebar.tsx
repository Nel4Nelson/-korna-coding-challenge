import styled from 'styled-components';
import { StaffPicks } from './StaffPicks';
import { RecommendedTopics } from './RecommendedTopics';
import { WhoToFollow } from './WhoToFollow';
import { ReadingList } from './ReadingList';

const SidebarContainer = styled.aside`
  width: 368px;
  flex-shrink: 0;
  padding-top: 40px;
`;

export const Sidebar = () => {
  return (
    <SidebarContainer>
      <StaffPicks />
      <RecommendedTopics />
      <WhoToFollow />
      <ReadingList />
    </SidebarContainer>
  );
};