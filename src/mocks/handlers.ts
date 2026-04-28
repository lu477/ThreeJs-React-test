import { http, HttpResponse } from 'msw'

export const handlers = [
  http.get('/api/models', () => {
    return HttpResponse.json([
      { id: '1', name: 'Warrior', format: 'glb', sizeKb: 2048 },
      { id: '2', name: 'Mage', format: 'glb', sizeKb: 1536 },
      { id: '3', name: 'Rogue', format: 'gltf', sizeKb: 3072 },
    ])
  }),
]
