import { Suspense } from 'react'
import { useRoutes } from 'react-router-dom'
import { routes } from './router'
import { SpinLoading } from 'antd-mobile'
import ErrorBoundary from '@/components/ErrorBoundary'

function App() {
  const element = useRoutes(routes)

  return (
    <ErrorBoundary>
      <Suspense
        fallback={
          <div className="global-loading">
            <SpinLoading style={{ '--size': '48px' } as React.CSSProperties} />
          </div>
        }
      >
        {element}
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
