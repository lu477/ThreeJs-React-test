import { useState } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { Scene } from '../Scene'
import type { SceneConfig } from '../Scene'

const COLORS = [
  { label: 'Indigo', value: '#6366f1' },
  { label: 'Rose', value: '#f43f5e' },
  { label: 'Emerald', value: '#10b981' },
  { label: 'Amber', value: '#f59e0b' },
]

export function SceneEditor() {
  const [config, setConfig] = useState<SceneConfig>({ color: '#6366f1', wireframe: false })
  const [open, setOpen] = useState(false)

  return (
    <div className="relative w-full h-full">
      <Scene {...config} />

      <button
        onClick={() => setOpen(true)}
        className="absolute top-4 right-4 px-3 py-1.5 bg-gray-900 border border-gray-700 text-white text-sm rounded hover:bg-gray-800 transition-colors"
      >
        Settings
      </button>

      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="bg-gray-900 border border-gray-700 rounded-xl p-6 w-80 space-y-5">
            <DialogTitle className="text-white font-semibold text-lg">Scene Settings</DialogTitle>

            <div className="space-y-2">
              <p className="text-gray-400 text-sm">Color</p>
              <div className="flex gap-2">
                {COLORS.map(c => (
                  <button
                    key={c.value}
                    onClick={() => setConfig(prev => ({ ...prev, color: c.value }))}
                    className="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                    style={{
                      backgroundColor: c.value,
                      borderColor: config.color === c.value ? 'white' : 'transparent',
                    }}
                    title={c.label}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-gray-400 text-sm">Wireframe</p>
              <button
                onClick={() => setConfig(prev => ({ ...prev, wireframe: !prev.wireframe }))}
                className={`w-10 h-5 rounded-full transition-colors ${config.wireframe ? 'bg-indigo-600' : 'bg-gray-700'}`}
              >
                <span
                  className={`block w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${config.wireframe ? 'translate-x-5' : 'translate-x-0'}`}
                />
              </button>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-lg transition-colors"
            >
              Done
            </button>
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  )
}
