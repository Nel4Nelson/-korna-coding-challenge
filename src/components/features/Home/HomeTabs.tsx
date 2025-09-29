import { type TabConfig, TabsWithUrlState } from '../../ui/TabsWithUrlState';
import { ArticleFeed } from './ArticleFeed';
import styled from 'styled-components';

const TabsContainer = styled.div`
  width: 100%;
`;

const ContentWrapper = styled.div`
  padding: 40px 0 0 0;

  @media (max-width: 768px) {
    padding: 24px 0 0 0;
  }
`;

export function HomeTabs() {
  const tabs: TabConfig[] = [
    {
      value: 'for-you',
      label: 'For you',
      tooltip: 'Recommended stories based on your reading history',
      content: (
        <ContentWrapper>
          <ArticleFeed />
        </ContentWrapper>
      ),
    },
    {
      value: 'featured',
      label: 'Featured',
      tooltip: 'Featured stories from publications you follow',
      content: (
        <ContentWrapper>
          <div>Featured content</div>
        </ContentWrapper>
      ),
    },
  ];

  return (
    <TabsContainer>
      <TabsWithUrlState
        tabs={tabs}
        defaultTab="for-you"
        basePath="/"
        queryParam="tab"
      />
    </TabsContainer>
  );
}