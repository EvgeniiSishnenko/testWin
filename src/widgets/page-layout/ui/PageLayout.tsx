import { useMemo, type PropsWithChildren, type ReactNode } from 'react'
import { appConfig, type PageTemplate } from '@/shared/config/env'
import styles from './PageLayout.module.scss'

interface PageLayoutProps {
  template?: PageTemplate
  headerContent?: ReactNode
  footerContent?: ReactNode
}

const templateToComponent: Record<PageTemplate, typeof DefaultLayout> = {
  default: DefaultLayout,
}

export function PageLayout({
  template = 'default',
  headerContent,
  footerContent,
  children,
}: PropsWithChildren<PageLayoutProps>) {
  const LayoutComponent = useMemo(
    () => templateToComponent[template] ?? DefaultLayout,
    [template],
  )

  return (
    <LayoutComponent
      headerContent={
        headerContent ?? <span>{appConfig.branding.logoText}</span>
      }
      footerContent={
        footerContent ?? <span>{appConfig.branding.tagline}</span>
      }
    >
      {children}
    </LayoutComponent>
  )
}

interface LayoutShellProps extends PropsWithChildren {
  headerContent: ReactNode
  footerContent: ReactNode
}

function DefaultLayout({
  headerContent,
  footerContent,
  children,
}: LayoutShellProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>{headerContent}</header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>{footerContent}</footer>
    </div>
  )
}
