import styled from 'styled-components';
import { Tooltip } from '../../ui/Tooltip';
import { ClapIcon } from '../../icons/ClapIcon';
import { CommentIcon } from '../../icons/CommentIcon';
import { BookmarkIcon } from '../../icons/BookmarkIcon';
import { MoreIcon } from '../../icons/MoreIcon';
import { DismissIcon } from '../../icons/DismissIcon';
import { StarFilledIcon } from '../../icons/StarFilledIcon';
import { DocumentIcon } from '../../icons/DocumentIcon';

interface ArticleCardProps {
  author: {
    name: string;
    avatar: string;
  };
  title: string;
  description: string;
  date: string;
  claps: string;
  comments: number;
  image: string;
  followReason?: string;
  publication?: {
    name: string;
    avatar: string;
  };
}

const Card = styled.article`
  padding: 32px 0;
  border-bottom: 1px solid #F2F2F2;

  @media (max-width: 768px) {
    padding: 24px 0;
  }
`;

const FollowReason = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #6B6B6B;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 12px;
    margin-bottom: 12px;
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  svg {
    width: 14px;
    height: 14px;
  }

  @media (max-width: 768px) {
    svg {
      width: 12px;
      height: 12px;
    }
  }
`;

const CardContent = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 56px;

  @media (max-width: 768px) {
    gap: 14px;
  }
`;

const TextContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const AuthorSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;

  @media (max-width: 768px) {
    gap: 6px;
    margin-bottom: 8px;
  }
`;

const AuthorAvatar = styled.img`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
  object-position: top;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`;

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #242424;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

const AuthorName = styled.span`
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;

const InText = styled.span`
  color: #6B6B6B;
`;

const PublicationName = styled.span`
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 700;
  line-height: 24px;
  color: #242424;
  margin: 0 0 8px 0;
  cursor: pointer;
  font-family: sohne, "Helvetica Neue", Helvetica, Arial, sans-serif;

  &:hover {
    color: #000;
  }

  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 20px;
    margin: 0 0 4px 0;
  }
`;

const Description = styled.p`
  font-size: 16px;
  line-height: 20px;
  color: #6B6B6B;
  margin: 0 0 12px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-family: source-serif-pro, Georgia, Cambria, "Times New Roman", Times, serif;

  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 18px;
    margin: 0 0 8px 0;
    -webkit-line-clamp: 3;
  }
`;

const MetaAndActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const MetaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 12px;
  }
`;

const DateWithStar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    gap: 6px;
  }
`;

const StarIconWrapper = styled.div`
  display: flex;
  align-items: center;
  svg {
    width: 16px;
    height: 16px;
  }

  @media (max-width: 768px) {
    svg {
      width: 14px;
      height: 14px;
    }
  }
`;

const DateText = styled.span`
  font-size: 13px;
  color: #6B6B6B;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #6B6B6B;
  cursor: pointer;
  
  svg {
    width: 16px;
    height: 16px;
  }

  @media (max-width: 768px) {
    gap: 4px;
    font-size: 12px;

    svg {
      width: 14px;
      height: 14px;
    }
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 768px) {
    gap: 2px;
  }
`;

const ActionButton = styled.button`
  background: transparent;
  border: none;
  padding: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;
  color: #6B6B6B;

  &:hover {
    background-color: #F2F2F2;
  }

  svg {
    width: 20px;
    height: 20px;
  }

  @media (max-width: 768px) {
    padding: 4px;

    svg {
      width: 18px;
      height: 18px;
    }
  }
`;

const ImageSection = styled.div`
  flex-shrink: 0;
`;

const FeaturedImage = styled.img`
  width: 200px;
  height: 134px;
  object-fit: cover;
  cursor: pointer;

  &:hover {
    opacity: 0.92;
  }

  @media (max-width: 768px) {
    width: 112px;
    height: 112px;
  }
`;

export const ArticleCard = ({
  author,
  title,
  description,
  date,
  claps,
  comments,
  image,
  followReason,
  publication,
}: ArticleCardProps) => {
  return (
    <Card>
      {followReason && (
        <FollowReason>
          <IconWrapper>
            <DocumentIcon />
          </IconWrapper>
          <span>Because you follow <strong>{followReason}</strong></span>
        </FollowReason>
      )}

      <CardContent>
        <TextContent>
          <AuthorSection>
            {publication ? (
              <>
                <AuthorAvatar src={publication.avatar} alt={publication.name} />
                <AuthorInfo>
                  <InText>In</InText>
                  <PublicationName>{publication.name}</PublicationName>
                  <InText>by</InText>
                  <AuthorName>{author.name}</AuthorName>
                </AuthorInfo>
              </>
            ) : (
              <>
                <AuthorAvatar src={author.avatar} alt={author.name} />
                <AuthorInfo>
                  <AuthorName>{author.name}</AuthorName>
                </AuthorInfo>
              </>
            )}
          </AuthorSection>

          <Title>{title}</Title>
          <Description>{description}</Description>

          <MetaAndActions>
            <MetaInfo>
              <DateWithStar>
                <StarIconWrapper>
                  <StarFilledIcon />
                </StarIconWrapper>
                <DateText>{date}</DateText>
              </DateWithStar>

              <Tooltip content={`${claps} claps`}>
                <MetaItem>
                  <ClapIcon />
                  <span>{claps}</span>
                </MetaItem>
              </Tooltip>

              <Tooltip content={`${comments} responses`}>
                <MetaItem>
                  <CommentIcon />
                  <span>{comments}</span>
                </MetaItem>
              </Tooltip>
            </MetaInfo>

            <Actions>
              <Tooltip content="Dismiss">
                <ActionButton>
                  <DismissIcon />
                </ActionButton>
              </Tooltip>

              <Tooltip content="Save">
                <ActionButton>
                  <BookmarkIcon />
                </ActionButton>
              </Tooltip>

              <Tooltip content="More">
                <ActionButton>
                  <MoreIcon />
                </ActionButton>
              </Tooltip>
            </Actions>
          </MetaAndActions>
        </TextContent>

        <ImageSection>
          <FeaturedImage src={image} alt={title} />
        </ImageSection>
      </CardContent>
    </Card>
  );
};