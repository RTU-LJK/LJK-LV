import ArticlesByPageId from "../components/articleListPage/ArticlesByPageId"
import type { ArticlesByPageIdRenderCtx } from "../components/articleListPage/ArticlesByPageId"
import { ArticlesList } from "../components/articleListPage/ArticleList"

const AKTUALITATES_PAGE_ID = 1005

export default function ParKoledzuAktualitatesPage() {
  return (
    <ArticlesByPageId
      pageId={AKTUALITATES_PAGE_ID}
      perPage={7}
      render={({ articlesSlice, catDict }: ArticlesByPageIdRenderCtx) => (
        <ArticlesList
          articles={articlesSlice}
          catDict={catDict}
          routePrefix="/par-koledzu/aktualitates"
          title="Aktualitātes"
        />
      )}
    />
  )
}
