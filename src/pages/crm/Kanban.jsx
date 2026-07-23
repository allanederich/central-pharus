import { useState } from 'react'
import { mockProspects as initialProspects, ESTADOS_PIPELINE, ESTADOS_TERMINAIS } from '../../data/mockData'
import { List, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// TODO: ligar no backend — estado real via Supabase (Lúcio, Fase 2)
// TODO: drag-and-drop real com @hello-pangea/dnd ou similar (Fase 2 se necessário)

const BADGE_TEXT = {
  'Identificado':      'text-slate-600',
  'Contato iniciado':  'text-blue-600',
  'Em negociação':     'text-amber-600',
  'Aguardando retorno':'text-orange-600',
  'Ganho':             'text-emerald-600',
  'Perdido':           'text-red-600',
}

const COL_HEADER = {
  'Identificado':      'border-slate-300 bg-slate-50',
  'Contato iniciado':  'border-blue-300 bg-blue-50',
  'Em negociação':     'border-amber-300 bg-amber-50',
  'Aguardando retorno':'border-orange-300 bg-orange-50',
  'Ganho':             'border-emerald-300 bg-emerald-50',
  'Perdido':           'border-red-300 bg-red-50',
}

export default function CRMKanban() {
  const [prospects, setProspects] = useState(initialProspects)
  const [dragging, setDragging] = useState(null)
  const navigate = useNavigate()

  function handleDragStart(e, prospect) {
    if (ESTADOS_TERMINAIS.includes(prospect.estado)) return
    setDragging(prospect)
    e.dataTransfer.effectAllowed = 'move'
  }

  function handleDragOver(e) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  function handleDrop(e, estado) {
    e.preventDefault()
    if (!dragging) return
    if (ESTADOS_TERMINAIS.includes(dragging.estado)) return
    setProspects(prev => prev.map(p => p.id === dragging.id ? { ...p, estado } : p))
    setDragging(null)
  }

  function handleDragEnd() {
    setDragging(null)
  }

  const columns = ESTADOS_PIPELINE.map(estado => ({
    estado,
    cards: prospects.filter(p => p.estado === estado),
  }))

  return (
    <div className="p-6 flex flex-col h-full min-h-0">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Kanban — CRM</h1>
          <p className="text-sm text-slate-500 mt-0.5">Arraste cards entre colunas para mover prospects</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/crm')}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm hover:bg-slate-50 transition"
          >
            <List size={15} />
            Lista
          </button>
        </div>
      </div>

      {/* Kanban board — scroll horizontal contido */}
      <div className="flex-1 overflow-x-auto min-h-0">
        <div className="flex gap-4 h-full min-w-max pb-4">
          {columns.map(col => {
            const terminal = ESTADOS_TERMINAIS.includes(col.estado)
            return (
              <div
                key={col.estado}
                className="w-[220px] flex flex-col gap-3"
                onDragOver={terminal ? undefined : handleDragOver}
                onDrop={terminal ? undefined : e => handleDrop(e, col.estado)}
              >
                {/* Coluna header */}
                <div className={`flex items-center justify-between px-3 py-2 rounded-xl border ${COL_HEADER[col.estado]}`}>
                  <span className={`text-xs font-semibold ${BADGE_TEXT[col.estado]}`}>
                    {col.estado}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{col.cards.length}</span>
                </div>

                {/* Cards */}
                <div className="flex flex-col gap-2 min-h-[100px]">
                  {col.cards.map(p => (
                    <div
                      key={p.id}
                      draggable={!terminal}
                      onDragStart={e => handleDragStart(e, p)}
                      onDragEnd={handleDragEnd}
                      className={`bg-white rounded-xl border border-slate-100 p-3 shadow-sm transition
                        ${!terminal ? 'cursor-grab active:cursor-grabbing hover:shadow-md' : 'opacity-75'}
                        ${dragging?.id === p.id ? 'opacity-50 scale-95' : ''}
                      `}
                    >
                      <p className="text-sm font-semibold text-slate-800 leading-tight">{p.nome}</p>
                      {p.instagram && (
                        <p className="text-xs text-slate-400 mt-0.5">{p.instagram}</p>
                      )}
                      {p.anotacoes && (
                        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">{p.anotacoes}</p>
                      )}
                      <p className="text-xs text-slate-300 mt-1.5">
                        {p.criadoEm?.split('-').reverse().join('/')}
                      </p>
                    </div>
                  ))}
                  {col.cards.length === 0 && (
                    <div className="flex-1 rounded-xl border-2 border-dashed border-slate-100 flex items-center justify-center min-h-[80px]">
                      <p className="text-xs text-slate-300">Vazio</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
