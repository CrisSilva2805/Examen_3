import { useEffect, useState } from 'react'
import { Spinner } from '../../../components/atoms/Spinner'
import { Pagination } from '../../../components/molecules/Pagination'
import { getCategories } from '../services/categories.service'
import type { Category } from '../types'

export function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    setError(false)

    getCategories(page, 4)
      .then((res) => {
        setCategories(res.categories)
        setTotalPages(res.totalPages)
      })
      .catch(() => {
        setError(true)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [page])

  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl font-bold">Categorías</h2>

      {isLoading && <Spinner label="Cargando categorías..." />}

      {!isLoading && error && (
        <p className="text-red-700">Error al cargar las categorías.</p>
      )}

      {!isLoading && !error && categories.length === 0 && (
        <p>No hay categorías disponibles</p>
      )}

      {!isLoading && !error && categories.length > 0 && (
        <>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="min-w-[220px] rounded-lg border border-stone-200 bg-white p-4"
              >
                <h3 className="font-semibold">{cat.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{cat.description}</p>
              </div>
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            isLoading={isLoading}
            onPageChange={setPage}
          />
        </>
      )}
    </section>
  )
}