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

const UserList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const UserCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`;

const UserAvatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
`;

const UserInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const UserName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #242424;
  margin-bottom: 4px;
  font-family: sohne, "Helvetica Neue", Helvetica, Arial, sans-serif;
`;

const UserType = styled.div`
  font-size: 13px;
  color: #6B6B6B;
  margin-bottom: 4px;
`;

const UserBio = styled.div`
  font-size: 13px;
  color: #6B6B6B;
  line-height: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const FollowButton = styled.button`
  padding: 6px 16px;
  background-color: transparent;
  border: 1px solid #242424;
  border-radius: 20px;
  font-size: 14px;
  color: #242424;
  cursor: pointer;
  transition: all 0.2s;
  font-family: sohne, "Helvetica Neue", Helvetica, Arial, sans-serif;
  white-space: nowrap;

  &:hover {
    background-color: #242424;
    color: #fff;
  }
`;

const SeeMoreSuggestions = styled.a`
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

interface User {
  name: string;
  avatar: string;
  type?: string;
  bio: string;
}

const users: User[] = [
  {
    name: 'Maxime',
    avatar: '/images/avatar4.jpg',
    bio: 'Tech lead sharing stories at the edge of burnout...',
  },
  {
    name: 'Code Like A Girl',
    avatar: '/images/avatar3.jpg',
    type: 'Publication',
    bio: 'Welcome to Code Like A Girl, a space that...',
  },
  {
    name: 'Adarsh Gupta',
    avatar: '/images/avatar5.jpg',
    bio: 'I build things. Sometimes I sell them. Mail me at...',
  },
];

export const WhoToFollow = () => {
  return (
    <Section>
      <SectionTitle>Who to follow</SectionTitle>
      <UserList>
        {users.map((user, index) => (
          <UserCard key={index}>
            <UserAvatar src={user.avatar} alt={user.name} />
            <UserInfo>
              <UserName>{user.name}</UserName>
              {user.type && <UserType>{user.type}</UserType>}
              <UserBio>{user.bio}</UserBio>
            </UserInfo>
            <FollowButton>Follow</FollowButton>
          </UserCard>
        ))}
      </UserList>
      <SeeMoreSuggestions>See more suggestions</SeeMoreSuggestions>
    </Section>
  );
};