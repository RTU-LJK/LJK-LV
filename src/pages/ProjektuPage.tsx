// src/pages/ErasmusPage.tsx
import ArticlesByPageId from "../components/articleListPage/ArticlesByPageId"
import type { ArticlesByPageIdRenderCtx } from "../components/articleListPage/ArticlesByPageId"
import { ArticlesList } from "../components/articleListPage/ArticleList"

const PROJEKTI_PAGE_ID = 1017 

export default function ErasmusPage() {
  return (
    <ArticlesByPageId
      pageId={PROJEKTI_PAGE_ID}
      perPage={7}
      render={({ articlesSlice, catDict }: ArticlesByPageIdRenderCtx) => (
        <ArticlesList
          articles={articlesSlice}
          catDict={catDict}
          routePrefix="/projekti"
          title="Projekti"
        />
      )}
    />
  )
}
