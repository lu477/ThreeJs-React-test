import { useQuery } from '@tanstack/react-query'

interface Model {
  id: string
  name: string
  format: string
  sizeKb: number
}

async function fetchModels(): Promise<Model[]> {
  const res = await fetch('/api/models')
  if (!res.ok) throw new Error('Failed to fetch models')
  return res.json()
}

export function Library() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['models'],
    queryFn: fetchModels,
  })

  if (isLoading) return <p className="p-8 text-gray-400">Loading...</p>
  if (isError) return <p className="p-8 text-red-400">Failed to load models.</p>

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-4">Asset Library</h1>
      <div className="grid grid-cols-3 gap-4">
        {data?.map(model => (
          <div key={model.id} className="bg-gray-900 border border-gray-800 rounded-lg p-4">
            <p className="text-white font-medium">{model.name}</p>
            <p className="text-gray-400 text-sm mt-1">{model.format.toUpperCase()} · {(model.sizeKb / 1024).toFixed(1)} MB</p>
          </div>
        ))}
      </div>
    </div>
  )
}
