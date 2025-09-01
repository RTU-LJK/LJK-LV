// src/pages/ErasmusPage.tsx
import ArticlesByPageId from "../components/articleListPage/ArticlesByPageId"
import type { ArticlesByPageIdRenderCtx } from "../components/articleListPage/ArticlesByPageId"
import { ArticlesList } from "../components/articleListPage/ArticleList"

const ERASMUS_PAGE_ID = 1020 

export default function ErasmusPage() {
  return (
    <ArticlesByPageId
      pageId={ERASMUS_PAGE_ID}
      perPage={7}
      render={({ articlesSlice, catDict }: ArticlesByPageIdRenderCtx) => (
        <ArticlesList
          articles={articlesSlice}
          catDict={catDict}
          routePrefix="/erasmus"
          title="Erasmus+"
        />
      )}
    />
  )
}
