import type { RouteRecord } from 'vite-react-ssg'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Thanks } from './pages/Thanks'
import { NotFound } from './pages/NotFound'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home />, entry: 'src/pages/Home.tsx' },
      { path: 'obrigado', element: <Thanks />, entry: 'src/pages/Thanks.tsx' },
      { path: '404', element: <NotFound />, entry: 'src/pages/NotFound.tsx' },
      { path: '*', element: <NotFound />, entry: 'src/pages/NotFound.tsx' },
    ],
  },
]
