import { appConfig } from '@/shared/config/env'
import { PageLayout } from '@/widgets/page-layout'
import { StockPage } from '@/pages/stock'

export function App() {
  return (
    <PageLayout template={appConfig.template}>
      <StockPage />
    </PageLayout>
  )
}
