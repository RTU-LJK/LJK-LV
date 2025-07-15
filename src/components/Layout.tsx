import { Outlet } from 'react-router-dom'
import Banner from './Banner'
import Header from './Header'
import ScrollToTopButton from './elements/ScrollToTopButton'
import Footer from './Footer'
import CookieButton from './elements/CookieButton'
import CookieConsentModal from './elements/CookieConsentModal'

export default function Layout({
  contrast,
  onContrastChange,
}: {
  contrast: string
  onContrastChange: (mode: string) => void
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Banner />                                            
      <Header contrast={contrast} onContrastChange={onContrastChange} />
      <main className="flex-1">
        <Outlet />                                          
      </main>
      <CookieConsentModal/>
      <CookieButton />
      <ScrollToTopButton />
      <Footer />
    </div>
  )
}
