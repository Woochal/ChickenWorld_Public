import Router from './Router/Router';
import { BrowserRouter } from 'react-router-dom';
import GlobalStyles from './Style/GlobalStyles';
import { ThemeProvider } from 'styled-components';
import { Theme } from './Style/Theme';
import { RecoilRoot } from 'recoil';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// QueryClient 인스턴스 생성
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60, // 1분
      cacheTime: 1000 * 60 * 5, // 5분
      retry: 1,
      refetchOnWindowFocus: false, // 윈도우 포커스시 자동 리페치 비활성화
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RecoilRoot>
        <BrowserRouter>
          <ThemeProvider theme={Theme}>
            <GlobalStyles />
            <Router />
          </ThemeProvider>
        </BrowserRouter>
      </RecoilRoot>
      {/* 개발 시 디버깅 도구 */}
      {/* <ReactQueryDevtools initialIsOpen={false} />  */}
    </QueryClientProvider>
  );
};

export default App;
