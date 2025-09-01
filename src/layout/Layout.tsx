import { Outlet } from 'react-router-dom'
import Banner from '../components/global/Banner'
import Header from '../components/global/Header'
import ScrollToTopButton from '../components/global/ScrollToTopButton'
import Footer from '../components/global/Footer'
import CookieButton from '../components/global/CookieButton'
import CookieConsentModal from '../components/global/CookieConsentModal'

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
