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
  cursor: pointer;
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

const ArticleTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  line-height: 20px;
  color: #242424;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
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

interface ReadingListArticle {
  publication: string;
  publicationAvatar: string;
  author: string;
  title: string;
  date: string;
}

const readingList: ReadingListArticle[] = [
  {
    publication: 'Write A Catalyst',
    publicationAvatar: '/images/publication3.jpg',
    author: 'Crafting-Code',
    title: 'How to Make $10K/Month as a Solo Developer Without Selling Courses',
    date: '5d ago',
  },
  {
    publication: 'Write A Catalyst',
    publicationAvatar: '/images/publication2.jpg',
    author: 'Crafting-Code',
    title: 'How to Make $10K/Month as a Solo Developer Without Selling Courses',
    date: '5d ago',
  },
];

export const ReadingList = () => {
  return (
    <Section>
      <SectionTitle>Your Reading list</SectionTitle>
      <ArticleList>
        {readingList.map((article, index) => (
          <ArticleItem key={index}>
            <ArticleHeader>
              <PublicationAvatar src={article.publicationAvatar} alt={article.publication} />
              <PublicationInfo>
                <InText>In</InText>
                <PublicationName>{article.publication}</PublicationName>
                <InText>by</InText>
                <AuthorName>{article.author}</AuthorName>
              </PublicationInfo>
            </ArticleHeader>
            <ArticleTitle>{article.title}</ArticleTitle>
            <ArticleDate>
              <StarIcon>⭐</StarIcon>
              <span>{article.date}</span>
            </ArticleDate>
          </ArticleItem>
        ))}
      </ArticleList>
    </Section>
  );
};