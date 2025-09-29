import styled from 'styled-components';

const Section = styled.section`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #242424;
  margin-bottom: 16px;
  font-family: sohne, "Helvetica Neue", Helvetica, Arial, sans-serif;
`;

const TopicsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TopicChip = styled.button`
  padding: 8px 16px;
  background-color: #F2F2F2;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  color: #242424;
  cursor: pointer;
  transition: background-color 0.2s;
  font-family: sohne, "Helvetica Neue", Helvetica, Arial, sans-serif;

  &:hover {
    background-color: #E6E6E6;
  }
`;

const SeeMoreTopics = styled.a`
  display: inline-block;
  margin-top: 16px;
  font-size: 14px;
  color: #1A8917;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    color: #156d13;
  }
`;

const topics = [
  'Programming',
  'Web Development',
  'Leadership',
  'JavaScript',
  'Software Development',
  'Machine Learning',
  'Data Science',
];

export const RecommendedTopics = () => {
  return (
    <Section>
      <SectionTitle>Recommended topics</SectionTitle>
      <TopicsGrid>
        {topics.map((topic, index) => (
          <TopicChip key={index}>{topic}</TopicChip>
        ))}
      </TopicsGrid>
      <SeeMoreTopics>See more topics</SeeMoreTopics>
    </Section>
  );
};