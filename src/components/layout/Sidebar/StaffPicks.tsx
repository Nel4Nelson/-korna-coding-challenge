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

const ArticleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ArticleItem = styled.article`
  display: flex;
  gap: 16px;
  cursor: pointer;
`;

const ArticleContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const ArticleHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
`;

const PublicationAvatar = styled.img`
  width: 20px;
  height: 20px;
  border-radius: 2px;
  object-fit: cover;
`;

const PublicationInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #242424;
`;

const InText = styled.span`
  color: #6B6B6B;
`;

const PublicationName = styled.span`
  font-weight: 500;
`;

const AuthorName = styled.span`
  color: #6B6B6B;
`;

const VerifiedBadge = styled.span`
  color: #1A8917;
  font-size: 12px;
`;

const ArticleTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  line-height: 20px;
  color: #242424;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-family: sohne, "Helvetica Neue", Helvetica, Arial, sans-serif;

  &:hover {
    color: #000;
  }
`;

const ArticleDate = styled.div`
  font-size: 13px;
  color: #6B6B6B;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const StarIcon = styled.span`
  color: #FFC017;
`;

const SeeFullList = styled.a`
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

interface StaffPickArticle {
  publication: string;
  publicationAvatar: string;
  author: string;
  isVerified?: boolean;
  title: string;
  date: string;
}

const staffPicks: StaffPickArticle[] = [
  {
    publication: 'Rooted',
    publicationAvatar: '/images/publication1.jpg',
    author: 'Joshua Samuel Brown',
    isVerified: true,
    title: 'The Four Stages of Life as Experienced Through Taiwanese Cuisine',
    date: 'Sep 11',
  },
  {
    publication: 'The Medium Handbook',
    publicationAvatar: '/images/publication2.jpg',
    author: 'Zulie @ Medium',
    title: 'How this brand strategist uses Medium to explore ideas, repurpose content, and land clients',
    date: '5d ago',
  },
  {
    publication: '',
    publicationAvatar: '/images/publication3.jpg',
    author: 'Jud Brewer MD PhD',
    title: 'From "I Have To" to "I Get To": How One Word Change Rewires Your Brain',
    date: 'Sep 20',
  },
];

export const StaffPicks = () => {
  return (
    <Section>
      <SectionTitle>Staff Picks</SectionTitle>
      <ArticleList>
        {staffPicks.map((article, index) => (
          <ArticleItem key={index}>
            <ArticleContent>
              <ArticleHeader>
                <PublicationAvatar src={article.publicationAvatar} alt={article.publication || article.author} />
                <PublicationInfo>
                  {article.publication ? (
                    <>
                      <InText>In</InText>
                      <PublicationName>{article.publication}</PublicationName>
                      <InText>by</InText>
                      <AuthorName>{article.author}</AuthorName>
                      {article.isVerified && <VerifiedBadge>✓</VerifiedBadge>}
                    </>
                  ) : (
                    <AuthorName>{article.author}</AuthorName>
                  )}
                </PublicationInfo>
              </ArticleHeader>
              <ArticleTitle>{article.title}</ArticleTitle>
              <ArticleDate>
                <StarIcon>⭐</StarIcon>
                <span>{article.date}</span>
              </ArticleDate>
            </ArticleContent>
          </ArticleItem>
        ))}
      </ArticleList>
      <SeeFullList>See the full list</SeeFullList>
    </Section>
  );
};