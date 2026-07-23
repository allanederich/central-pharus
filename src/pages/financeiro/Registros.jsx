import { useState } from 'react'
import { mockRegistros as initialRegistros, mockClientes, formatCurrency } from '../../data/mockData'
import { Plus, Paperclip, ExternalLink, ChevronDown } from 'lucide-react'

// TODO: ligar no backend — CRUD real via Supabase (Lúcio, Fase 2)
// TODO: upload real de arquivo via Supabase Storage (Lúcio, Fase 2)

function ModalNovoRegistro({ clientes, onSave, onClose }) {
  const [form, setForm] = useState({
    clienteId: '',
    clienteNome: '',
    valor: '',
    data: new Date().toISOString().split('T')[0],
    descricao: '',
    anexo: null,
  })

  function set(field, val) {
    setForm(f => ({ ...f, [field]: val }))
  }

  function handleCliente(id) {
    const c = clientes.find(c => c.id === id)
    set('clienteId', id)
    set('clienteNome', c?.nome ?? '')
  }

  function handleFile(e) {
    const file = e.target.files?.[0]
    set('anexo', file ? file.name : null)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.clienteId || !form.valor || !form.data) return
    onSave({
      ...form,
      id: `r${Date.now()}`,
      valor: parseFloat(form.valor.replace(',', '.')),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-base font-semibold text-slate-800">Novo recebimento</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Cliente / Projeto <span className="text-red-500">*</span></label>
              <select
                required
                value={form.clienteId}
                onChange={e => handleCliente(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              >
                <option value="">Selecione...</option>
                {clientes.filter(c => c.status === 'ativo').map(c => (
                  <option key={c.id} value={c.id}>{c.nome}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Valor (R$) <span className="text-red-500">*</span></label>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                placeholder="0,00"
                value={form.valor}
                onChange={e => set('valor', e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              />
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
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Descrição / Observação</label>
            <textarea
              rows={2}
              value={form.descricao}
              onChange={e => set('descricao', e.target.value)}
              placeholder="Ex: Mensalidade julho — pacote completo"
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Comprovante / Nota fiscal</label>
            <label className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-dashed border-slate-300 cursor-pointer hover:border-violet-400 hover:bg-violet-50 transition">
              <Paperclip size={15} className="text-slate-400" />
              <span className="text-sm text-slate-500">{form.anexo ?? 'Selecionar PDF ou imagem...'}</span>
              <input type="file" accept=".pdf,image/*" onChange={handleFile} className="hidden" />
            </label>
            <p className="text-xs text-slate-400 mt-1">PDF ou imagem, máx. 10 MB. TODO: upload real via Supabase Storage.</p>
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

export default function FinanceiroRegistros() {
  const [registros, setRegistros] = useState(initialRegistros)
  const [showModal, setShowModal] = useState(false)

  const sorted = [...registros].sort((a, b) => b.data.localeCompare(a.data))
  const totalMes = registros
    .filter(r => r.data.startsWith('2026-07'))
    .reduce((s, r) => s + r.valor, 0)

  function handleSave(novo) {
    setRegistros(prev => [novo, ...prev])
    setShowModal(false)
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Recebimentos</h1>
          <p className="text-sm text-slate-500 mt-0.5">Total julho/2026: <span className="font-semibold text-emerald-700">{formatCurrency(totalMes)}</span></p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition shadow-sm"
        >
          <Plus size={16} />
          Novo recebimento
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {sorted.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-slate-400 text-sm">Nenhum recebimento registrado ainda.</p>
            <button onClick={() => setShowModal(true)} className="mt-3 text-violet-600 text-sm hover:underline">
              Registrar primeiro recebimento
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">Data</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Cliente</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Descrição</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Anexo</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide whitespace-nowrap">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {sorted.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50 transition">
                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                      {r.data.split('-').reverse().join('/')}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">{r.clienteNome}</td>
                    <td className="px-4 py-3 text-slate-600 max-w-[240px] truncate" title={r.descricao}>{r.descricao || '—'}</td>
                    <td className="px-4 py-3">
                      {r.anexo ? (
                        <a
                          href="#"
                          onClick={e => e.preventDefault()}
                          className="inline-flex items-center gap-1 text-xs text-violet-600 hover:underline"
                          title={r.anexo}
                        >
                          <Paperclip size={12} />
                          <span className="max-w-[120px] truncate">{r.anexo}</span>
                          <ExternalLink size={10} />
                        </a>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-emerald-700 whitespace-nowrap">
                      {formatCurrency(r.valor)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-slate-200 bg-slate-50">
                <tr>
                  <td colSpan={4} className="px-4 py-3 text-sm font-semibold text-slate-700">Total geral</td>
                  <td className="px-4 py-3 text-right font-bold text-slate-800 whitespace-nowrap">
                    {formatCurrency(registros.reduce((s, r) => s + r.valor, 0))}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <ModalNovoRegistro
          clientes={mockClientes}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
