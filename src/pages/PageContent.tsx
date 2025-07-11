// src/pages/PageContent.tsx
import { useOutletContext } from 'react-router-dom'

type Context = {
  page: { slug: string; title: string; content: string }
  styles: { bg: string; text: string }
}

export default function PageContent() {
  const { page, styles } = useOutletContext<Context>()

  return (
    <section style={{ background: styles.bg, color: styles.text }}>
      <div className="py-8 max-w-[800px] mx-auto">
        <article
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </section>
  )
}
