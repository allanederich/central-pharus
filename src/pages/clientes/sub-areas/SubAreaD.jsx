import { useState } from 'react'
import { Plus, Pencil, Trash2, Calendar } from 'lucide-react'

// TODO: ligar no backend — CRUD real via Supabase (Lúcio, Fase 2)

const TIPOS_MARCO = ['Lançamento', 'Entrega de copy', 'Reunião de alinhamento', 'Kick-off', 'Milestone', 'Outro']

const TIPO_COLORS = {
  'Lançamento':            'bg-violet-100 text-violet-700 border-violet-200',
  'Entrega de copy':       'bg-blue-100 text-blue-700 border-blue-200',
  'Reunião de alinhamento':'bg-slate-100 text-slate-700 border-slate-200',
  'Kick-off':              'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Milestone':             'bg-amber-100 text-amber-700 border-amber-200',
  'Outro':                 'bg-gray-100 text-gray-600 border-gray-200',
}

function ModalMarco({ marco, onSave, onClose }) {
  const isNovo = !marco
  const [form, setForm] = useState(marco ?? { tipo: TIPOS_MARCO[0], data: '', descricao: '' })

  function set(f, v) { setForm(p => ({ ...p, [f]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.data) return
    onSave({ ...form, id: form.id ?? `a${Date.now()}` })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-base font-semibold text-slate-800">{isNovo ? 'Novo marco' : 'Editar marco'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Tipo do marco</label>
            <select
              value={form.tipo}
              onChange={e => set('tipo', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
            >
              {TIPOS_MARCO.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Data <span className="text-red-500">*</span></label>
            <input
              required
              type="date"
              value={form.data}
              onChange={e => set('data', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Descrição</label>
            <textarea
              rows={3}
              value={form.descricao}
              onChange={e => set('descricao', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              placeholder="Ex: Entrega do pacote de 12 posts do mês"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition">Cancelar</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function SubAreaD({ cliente }) {
  const [marcos, setMarcos] = useState(cliente.agenda ?? [])
  const [showModal, setShowModal] = useState(false)
  const [editando, setEditando] = useState(null)

  function handleSave(marco) {
    setMarcos(prev => {
      const idx = prev.findIndex(m => m.id === marco.id)
      if (idx >= 0) { const arr = [...prev]; arr[idx] = marco; return arr }
      return [...prev, marco]
    })
    setShowModal(false)
    setEditando(null)
    // TODO: persistir via Supabase (Lúcio, Fase 2)
  }

  function handleDelete(id) {
    if (!confirm('Remover este marco?')) return
    setMarcos(prev => prev.filter(m => m.id !== id))
    // TODO: deletar via Supabase (Lúcio, Fase 2)
  }

  const sorted = [...marcos].sort((a, b) => a.data.localeCompare(b.data))
  const hoje = new Date().toISOString().split('T')[0]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-700">Agenda de marcos</h2>
        <button
          onClick={() => { setEditando(null); setShowModal(true) }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition"
        >
          <Plus size={13} />
          Novo marco
        </button>
      </div>

      {sorted.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm py-16 text-center">
          <Calendar size={28} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">Nenhum marco cadastrado.</p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-3 text-violet-600 text-sm hover:underline"
          >
            Adicionar primeiro marco
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="divide-y divide-slate-50">
            {sorted.map(marco => {
              const passado = marco.data < hoje
              return (
                <div key={marco.id} className={`flex items-start gap-4 px-5 py-4 hover:bg-slate-50 transition group ${passado ? 'opacity-60' : ''}`}>
                  <div className="shrink-0 text-center min-w-[44px]">
                    <p className="text-xs text-slate-400 font-medium">
                      {marco.data.split('-')[2]}/{marco.data.split('-')[1]}
                    </p>
                    <p className="text-xs text-slate-400">{marco.data.split('-')[0]}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${TIPO_COLORS[marco.tipo] ?? TIPO_COLORS['Outro']}`}>
                        {marco.tipo}
                      </span>
                      {passado && <span className="text-xs text-slate-400">passado</span>}
                    </div>
                    <p className="text-sm text-slate-800">{marco.descricao || '—'}</p>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition shrink-0">
                    <button
                      onClick={() => { setEditando(marco); setShowModal(true) }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                      title="Editar"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => handleDelete(marco.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                      title="Remover"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {showModal && (
        <ModalMarco
          marco={editando}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditando(null) }}
        />
      )}
    </div>
  )
}
