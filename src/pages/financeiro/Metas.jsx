import { useState } from 'react'
import { mockMetas as initialMetas, mockRegistros, formatCurrency, calcularRealizadoPeriodo, periodoLabel } from '../../data/mockData'
import { Plus, Target, TrendingUp } from 'lucide-react'

// TODO: ligar no backend — CRUD real via Supabase (Lúcio, Fase 2)

const TIPOS = ['mensal', 'trimestral', 'semestral', 'anual']
const TIPO_LABELS = { mensal: 'Mensal', trimestral: 'Trimestral', semestral: 'Semestral', anual: 'Anual' }

function periodoOptions(tipo) {
  const meses = ['01','02','03','04','05','06','07','08','09','10','11','12']
  const anos = ['2025','2026','2027']
  if (tipo === 'mensal') return anos.flatMap(a => meses.map(m => `${a}-${m}`))
  if (tipo === 'trimestral') return anos.flatMap(a => ['T1','T2','T3','T4'].map(t => `${a}-${t}`))
  if (tipo === 'semestral') return anos.flatMap(a => ['S1','S2'].map(s => `${a}-${s}`))
  if (tipo === 'anual') return anos
  return []
}

function BarraProgresso({ pct, meta, realizado }) {
  const cor = pct >= 100 ? 'bg-emerald-500' : pct >= 70 ? 'bg-amber-400' : 'bg-violet-500'
  return (
    <div className="mt-2">
      <div className="flex justify-between text-xs text-slate-500 mb-1">
        <span>Realizado: <strong className="text-slate-800">{formatCurrency(realizado)}</strong></span>
        <span className={`font-bold ${pct >= 100 ? 'text-emerald-600' : pct >= 70 ? 'text-amber-600' : 'text-violet-600'}`}>{pct}%</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${cor}`} style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>
      <p className="text-xs text-slate-400 mt-1">
        {pct >= 100
          ? `Excedeu em ${formatCurrency(realizado - meta)}`
          : `Faltam ${formatCurrency(Math.max(0, meta - realizado))}`}
      </p>
    </div>
  )
}

function ModalNovaMeta({ metas, onSave, onClose }) {
  const [tipo, setTipo] = useState('mensal')
  const [periodo, setPeriodo] = useState('2026-07')
  const [valor, setValor] = useState('')

  function handleTipo(t) {
    setTipo(t)
    setPeriodo(periodoOptions(t)[0] ?? '')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!periodo || !valor) return
    const existe = metas.find(m => m.tipo === tipo && m.periodo === periodo)
    if (existe) {
      alert(`Já existe uma meta ${TIPO_LABELS[tipo].toLowerCase()} para ${periodoLabel(tipo, periodo)}.`)
      return
    }
    onSave({ id: `m${Date.now()}`, tipo, periodo, valor: parseFloat(valor.replace(',', '.')) })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-base font-semibold text-slate-800">Nova meta</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Período</label>
            <div className="grid grid-cols-4 gap-1 mb-3">
              {TIPOS.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleTipo(t)}
                  className={`py-1.5 rounded-lg text-xs font-medium transition ${tipo === t ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {TIPO_LABELS[t]}
                </button>
              ))}
            </div>
            <select
              value={periodo}
              onChange={e => setPeriodo(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
            >
              {periodoOptions(tipo).map(p => (
                <option key={p} value={p}>{periodoLabel(tipo, p)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Valor da meta (R$) <span className="text-red-500">*</span></label>
            <input
              required
              type="number"
              min="0"
              step="0.01"
              placeholder="0,00"
              value={valor}
              onChange={e => setValor(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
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

export default function FinanceiroMetas() {
  const [metas, setMetas] = useState(initialMetas)
  const [showModal, setShowModal] = useState(false)
  const [tipoFiltro, setTipoFiltro] = useState('todos')

  function handleSave(nova) {
    setMetas(prev => [...prev, nova])
    setShowModal(false)
  }

  const metasFiltradas = tipoFiltro === 'todos' ? metas : metas.filter(m => m.tipo === tipoFiltro)

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Metas de faturamento</h1>
          <p className="text-sm text-slate-500 mt-0.5">Configure metas por período e acompanhe o progresso.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition shadow-sm"
        >
          <Plus size={16} />
          Nova meta
        </button>
      </div>

      {/* Filtros de tipo */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {['todos', ...TIPOS].map(t => (
          <button
            key={t}
            onClick={() => setTipoFiltro(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${tipoFiltro === t ? 'bg-violet-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            {t === 'todos' ? 'Todos' : TIPO_LABELS[t]}
          </button>
        ))}
      </div>

      {metasFiltradas.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm py-20 text-center">
          <Target size={32} className="text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">Nenhuma meta configurada ainda.</p>
          <button onClick={() => setShowModal(true)} className="mt-3 text-violet-600 text-sm hover:underline">
            Criar primeira meta
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {metasFiltradas
            .sort((a, b) => b.periodo.localeCompare(a.periodo))
            .map(meta => {
              const realizado = calcularRealizadoPeriodo(mockRegistros, meta.tipo, meta.periodo)
              const pct = Math.round((realizado / meta.valor) * 100)
              return (
                <div key={meta.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <span className="text-xs font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full uppercase tracking-wide">
                        {TIPO_LABELS[meta.tipo]}
                      </span>
                      <h3 className="text-base font-semibold text-slate-800 mt-1.5">
                        {periodoLabel(meta.tipo, meta.periodo)}
                      </h3>
                    </div>
                    <TrendingUp size={18} className={pct >= 100 ? 'text-emerald-500' : 'text-slate-300'} />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(meta.valor)}</p>
                  <BarraProgresso pct={pct} meta={meta.valor} realizado={realizado} />
                </div>
              )
            })}
        </div>
      )}

      {showModal && (
        <ModalNovaMeta
          metas={metas}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
