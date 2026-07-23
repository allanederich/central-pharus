import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

// TODO: ligar no backend — inserção real via Supabase (Lúcio, Fase 2)

export default function ClienteNovo() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nome: '', contato: '', email: '', cnpj: '',
    valorContrato: '', condicoesPagamento: '', referenciaContrato: '',
  })

  function set(f, v) { setForm(p => ({ ...p, [f]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nome) return
    // TODO: salvar no backend via Supabase
    // Por ora: volta pra lista e mostra mensagem
    alert(`Cliente "${form.nome}" salvo! (protótipo — sem persistência real ainda)`)
    navigate('/clientes')
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <button
        onClick={() => navigate('/clientes')}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-5 transition"
      >
        <ArrowLeft size={15} />
        Voltar para clientes
      </button>

      <h1 className="text-xl font-bold text-slate-900 mb-6">Novo cliente</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Nome do cliente / empresa <span className="text-red-500">*</span></label>
          <input
            required
            value={form.nome}
            onChange={e => set('nome', e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
            placeholder="Ex: G7 Jurídico"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Nome do contato principal</label>
            <input
              value={form.contato}
              onChange={e => set('contato', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              placeholder="Ex: Rafael Monteiro"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">E-mail</label>
            <input
              type="email"
              value={form.email}
              onChange={e => set('email', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              placeholder="contato@empresa.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">CNPJ</label>
            <input
              value={form.cnpj}
              onChange={e => set('cnpj', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              placeholder="00.000.000/0001-00"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Valor acordado em contrato (R$)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.valorContrato}
              onChange={e => set('valorContrato', e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
              placeholder="0,00"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Condições extras de pagamento</label>
          <textarea
            rows={2}
            value={form.condicoesPagamento}
            onChange={e => set('condicoesPagamento', e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
            placeholder="Ex: Pagamento no dia 5. Reajuste anual pelo IPCA."
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Referência ao contrato</label>
          <textarea
            rows={2}
            value={form.referenciaContrato}
            onChange={e => set('referenciaContrato', e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
            placeholder="Cole o link do Drive ou qualquer referência textual"
          />
          <p className="text-xs text-slate-400 mt-1">Campo de texto livre — cole link ou referência. Sem upload de arquivo (cravado em escopo).</p>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => navigate('/clientes')}
            className="px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition"
          >
            Criar cliente
          </button>
        </div>
      </form>
    </div>
  )
}
