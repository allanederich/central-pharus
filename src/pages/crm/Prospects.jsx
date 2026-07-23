import { useState } from 'react'
import { mockProspects as initialProspects, ESTADOS_PIPELINE, ESTADOS_TERMINAIS } from '../../data/mockData'
import { Plus, LayoutGrid, List } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// TODO: ligar no backend — CRUD real via Supabase (Lúcio, Fase 2)

const BADGE = {
  'Identificado':      'bg-slate-100 text-slate-700 border-slate-200',
  'Contato iniciado':  'bg-blue-100 text-blue-700 border-blue-200',
  'Em negociação':     'bg-amber-100 text-amber-700 border-amber-200',
  'Aguardando retorno':'bg-orange-100 text-orange-700 border-orange-200',
  'Ganho':             'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Perdido':           'bg-red-100 text-red-600 border-red-200',
}

function ModalProspect({ prospect, onSave, onClose }) {
  const isNovo = !prospect
  const [form, setForm] = useState(prospect ?? {
    nome: '', instagram: '', telefone: '', email: '', anotacoes: '', estado: 'Identificado',
  })

  function set(f, v) { setForm(p => ({ ...p, [f]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nome) return
    onSave({ ...form, id: form.id ?? `p${Date.now()}`, criadoEm: form.criadoEm ?? new Date().toISOString().split('T')[0] })
  }

  const terminal = ESTADOS_TERMINAIS.includes(form.estado)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 shrink-0">
          <h2 className="text-base font-semibold text-slate-800">{isNovo ? 'Novo prospect' : 'Editar prospect'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Nome <span className="text-red-500">*</span></label>
            <input
              required
              value={form.nome}
              onChange={e => set('nome', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              placeholder="Ex: João Silva"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Instagram</label>
              <input
                value={form.instagram}
                onChange={e => set('instagram', e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
                placeholder="@perfil"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Telefone / WhatsApp</label>
              <input
                value={form.telefone}
                onChange={e => set('telefone', e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
                placeholder="(11) 99999-9999"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">E-mail</label>
            <input
              type="email"
              value={form.email}
              onChange={e => set('email', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              placeholder="contato@exemplo.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Estado no pipeline</label>
            <select
              value={form.estado}
              onChange={e => set('estado', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
            >
              {ESTADOS_PIPELINE.map(e => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
            {terminal && (
              <p className="text-xs text-amber-600 mt-1 bg-amber-50 border border-amber-100 rounded px-2 py-1">
                Estado terminal: {form.estado === 'Ganho' ? 'Prospect fechado — considere criar um cliente na sub-central.' : 'Prospect encerrado. Para reabrir negociação, crie um novo registro.'}
              </p>
            )}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Anotações livres</label>
            <textarea
              rows={4}
              value={form.anotacoes}
              onChange={e => set('anotacoes', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              placeholder="Cole observações, contexto da conversa, indicações..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 shrink-0">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition">Cancelar</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function CRMProspects() {
  const [prospects, setProspects] = useState(initialProspects)
  const [filtroEstado, setFiltroEstado] = useState('todos')
  const [showModal, setShowModal] = useState(false)
  const [editando, setEditando] = useState(null)
  const navigate = useNavigate()

  const filtrados = filtroEstado === 'todos'
    ? prospects
    : prospects.filter(p => p.estado === filtroEstado)

  function handleSave(p) {
    setProspects(prev => {
      const idx = prev.findIndex(x => x.id === p.id)
      if (idx >= 0) { const arr = [...prev]; arr[idx] = p; return arr }
      return [p, ...prev]
    })
    setShowModal(false)
    setEditando(null)
  }

  function handleEstado(id, novoEstado) {
    setProspects(prev => prev.map(p => p.id === id ? { ...p, estado: novoEstado } : p))
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">CRM / Prospecção</h1>
          <p className="text-sm text-slate-500 mt-0.5">{prospects.length} prospects cadastrados</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/crm/kanban')}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm hover:bg-slate-50 transition"
          >
            <LayoutGrid size={15} />
            Kanban
          </button>
          <button
            onClick={() => { setEditando(null); setShowModal(true) }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition shadow-sm"
          >
            <Plus size={16} />
            Novo prospect
          </button>
        </div>
      </div>

      {/* Filtro por estado */}
      <div className="flex gap-2 mb-5 flex-wrap">
        <button
          onClick={() => setFiltroEstado('todos')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${filtroEstado === 'todos' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
        >
          Todos ({prospects.length})
        </button>
        {ESTADOS_PIPELINE.map(e => {
          const count = prospects.filter(p => p.estado === e).length
          return (
            <button
              key={e}
              onClick={() => setFiltroEstado(e)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition border ${filtroEstado === e ? 'bg-slate-800 text-white border-slate-800' : `${BADGE[e]} hover:opacity-80`}`}
            >
              {e} ({count})
            </button>
          )
        })}
      </div>

      {/* Lista */}
      <div className="space-y-3">
        {filtrados.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm py-16 text-center">
            <p className="text-slate-400 text-sm">Nenhum prospect neste estado.</p>
          </div>
        ) : filtrados.map(p => (
          <div key={p.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition">
            <div className="flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-semibold text-slate-900">{p.nome}</span>
                  {p.instagram && (
                    <span className="text-xs text-slate-400">{p.instagram}</span>
                  )}
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${BADGE[p.estado]}`}>{p.estado}</span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500 mb-2">
                  {p.telefone && <span>{p.telefone}</span>}
                  {p.email && <span>{p.email}</span>}
                  {p.criadoEm && <span>Cadastrado: {p.criadoEm.split('-').reverse().join('/')}</span>}
                </div>
                {p.anotacoes && (
                  <p className="text-sm text-slate-600 line-clamp-2">{p.anotacoes}</p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={p.estado}
                  onChange={e => handleEstado(p.id, e.target.value)}
                  disabled={ESTADOS_TERMINAIS.includes(p.estado)}
                  className="text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {ESTADOS_PIPELINE.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
                <button
                  onClick={() => { setEditando(p); setShowModal(true) }}
                  className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
                >
                  Editar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <ModalProspect
          prospect={editando}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditando(null) }}
        />
      )}
    </div>
  )
}
