import styled from 'styled-components';
import { ArticleCard } from './ArticleCard';

const FeedContainer = styled.div`
  width: 100%;
`;

// Mock data - replace with real data later
const articles = [
  {
    author: {
      name: 'Tosny',
      avatar: '/images/avatar1.jpg',
    },
    title: '7 Subscriptions I Will Never Cancel',
    description: 'Some subscriptions are just too useful for me to consider cancelling.',
    date: 'Sep 11',
    claps: '1.1K',
    comments: 38,
    image: '/images/article1.webp',
  },
  {
    publication: {
      name: 'Coding Beauty',
      avatar: '/images/publication1.jpg',
    },
    author: {
      name: 'Tari Ibaba',
      avatar: '/images/avatar2.jpg',
    },
    title: 'Microsoft Just Made MCP Even More Insane',
    description: 'This will absolutely transform the MCP ecosystem forever.',
    date: '2d ago',
    claps: '247',
    comments: 7,
    image: '/images/article2.webp',
    followReason: 'Artificial Intelligence',
  },
  {
    publication: {
      name: 'JavaGuides',
      avatar: '/images/publication2.jpg',
    },
    author: {
      name: 'Harry',
      avatar: '/images/avatar3.jpg',
    },
    title: 'Interviewer asked me why is 1 == 1 True but 1000 == 1000 False in Java?',
    description: "The maddening truth about Java's Integer caching and why it loves small numbers but betrays you at bigger ones.",
    date: 'Aug 17',
    claps: '995',
    comments: 28,
    image: '/images/article3.webp',
  },
  {
    publication: {
      name: 'Level Up Coding',
      avatar: '/images/publication3.jpg',
    },
    author: {
      name: 'Crafting-Code',
      avatar: '/images/avatar4.jpg',
    },
    title: 'I Was Tired of CSV Headaches... So I Built a Free, No-Signup Toolkit That Does It All in Browser',
    description: "Working with CSV, Excel, and JSON files shouldn't feel like punishment",
    date: 'Jun 20',
    claps: '40',
    comments: 3,
    image: '/images/article4.webp',
  },
  {
    publication: {
      name: 'DataDrivenInvestor',
      avatar: '/images/publication4.jpg',
    },
    author: {
      name: 'Keith Weaver',
      avatar: '/images/avatar5.jpg',
    },
    title: 'To Retire 7 Years Earlier, Stop Buying These 7 Things',
    description: 'Hint: Your daily "treat" might be costing you thousands.',
    date: 'Jul 28',
    claps: '151',
    comments: 5,
    image: '/images/article5.webp',
  },
];

export const ArticleFeed = () => {
  return (
    <FeedContainer>
      {articles.map((article, index) => (
        <ArticleCard key={index} {...article} />
      ))}
    </FeedContainer>
  );
};