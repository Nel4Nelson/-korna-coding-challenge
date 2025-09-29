import { Outlet } from 'react-router';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar/Sidebar';
import { GlobalStyles } from './GlobalStyles';
import styled from 'styled-components';

const AppContainer = styled.div`
  width: 100%;
  overflow-x: hidden;
`;

const PageLayout = styled.div`
  max-width: 1336px;
  margin: 0 auto;
  padding: 0 64px;
  display: flex;
  gap: 64px;

  @media (max-width: 1024px) {
    padding: 0 24px;
    gap: 0;
  }

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const MainContent = styled.main`
  flex: 1;
  max-width: 728px;
  min-width: 0;

  @media (max-width: 1024px) {
    max-width: 100%;
  }
`;

const SidebarWrapper = styled.div`
  @media (max-width: 1024px) {
    display: none;
  }
`;

export function App() {
  return (
    <>
      <GlobalStyles />
      <AppContainer>
        <Header />
        <PageLayout>
          <MainContent>
            <Outlet />
          </MainContent>
          <SidebarWrapper>
            <Sidebar />
          </SidebarWrapper>
        </PageLayout>
      </AppContainer>
    </>
  );
}

export default App;