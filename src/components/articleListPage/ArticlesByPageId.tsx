import { useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import { useArticlesByPageIdQuery, useArticleCategoriesQuery } from "../../hooks/useArticlesByPageId"
import type { Article } from "../../hooks/useArticlesByPageId"
import Pagination from "../../components/articleListPage/Pagination"

// ✅ named type export
export type ArticlesByPageIdRenderCtx = {
  articlesSlice: Article[]
  catDict: Record<string, string>
}

type Props = {
  pageId: number | string
  perPage?: number
  render: (ctx: ArticlesByPageIdRenderCtx) => React.ReactNode
}

export default function ArticlesByPageId({ pageId, perPage = 7, render }: Props) {
  const [sp, setSp] = useSearchParams()
  const page = Math.max(1, parseInt(sp.get("page") || "1", 10))

  const { data: articles = [], isLoading, isError, error } = useArticlesByPageIdQuery(pageId)
  const { data: catDict = {} } = useArticleCategoriesQuery()

  const total = articles.length
  const start = (page - 1) * perPage
  const end = start + perPage
  const slice = useMemo(() => articles.slice(start, end), [articles, start, end])

  const goTo = (p: number) => {
    if (p <= 1) setSp({})
    else setSp({ page: String(p) })
    window.scrollTo({ top: 0, behavior: "instant" })
  }

  if (isLoading) return <div className="min-h-screen flex items-center justify-center" />
  if (isError) return <div>{(error as Error)?.message ?? "Neizdevās ielādēt rakstus."}</div>

  return (
    <>
      {render({ articlesSlice: slice, catDict })}
      <Pagination page={page} perPage={perPage} totalItems={total} onChange={goTo} />
    </>
  )
}
