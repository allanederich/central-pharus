import { useState } from 'react'
import { formatCurrency } from '../../../data/mockData'
import { Edit2, Check, X } from 'lucide-react'

// TODO: ligar no backend — persistência real via Supabase (Lúcio, Fase 2)

function Campo({ label, valor, tipo = 'text', placeholder = '', onSave }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(valor ?? '')

  function handleSave() {
    onSave(draft)
    setEditing(false)
  }

  function handleCancel() {
    setDraft(valor ?? '')
    setEditing(false)
  }

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs font-medium text-slate-500">{label}</label>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="opacity-0 group-hover:opacity-100 p-1 rounded text-slate-400 hover:text-slate-600 transition"
          >
            <Edit2 size={12} />
          </button>
        )}
      </div>

      {editing ? (
        <div className="space-y-2">
          {tipo === 'textarea' ? (
            <textarea
              rows={3}
              value={draft}
              onChange={e => setDraft(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-violet-300 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800 bg-white"
              autoFocus
            />
          ) : (
            <input
              type={tipo}
              value={draft}
              onChange={e => setDraft(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-violet-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800 bg-white"
              autoFocus
            />
          )}
          <div className="flex gap-1.5">
            <button onClick={handleSave} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-medium">
              <Check size={12} /> Salvar
            </button>
            <button onClick={handleCancel} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-xs">
              <X size={12} /> Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div
          className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-100 text-sm text-slate-800 cursor-text hover:border-slate-200 transition min-h-[38px]"
          onClick={() => setEditing(true)}
        >
          {valor
            ? tipo === 'number' && !isNaN(parseFloat(valor))
              ? formatCurrency(parseFloat(valor))
              : <span className="whitespace-pre-wrap break-words">{valor}</span>
            : <span className="text-slate-300 italic">{placeholder || 'Clique para preencher'}</span>}
        </div>
      )}
    </div>
  )
}

export default function SubAreaA({ cliente }) {
  const [dados, setDados] = useState({
    nome: cliente.nome,
    contato: cliente.contato,
    email: cliente.email,
    cnpj: cliente.cnpj,
    valorContrato: cliente.valorContrato ? String(cliente.valorContrato) : '',
    condicoesPagamento: cliente.condicoesPagamento,
    referenciaContrato: cliente.referenciaContrato,
  })

  function set(campo, val) {
    setDados(d => ({ ...d, [campo]: val }))
    // TODO: persistir via Supabase (Lúcio, Fase 2)
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Informações do cliente</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Campo label="Nome do cliente / empresa" valor={dados.nome} placeholder="Nome ou razão social" onSave={v => set('nome', v)} />
          <Campo label="Nome do contato principal" valor={dados.contato} placeholder="Responsável pelo contato" onSave={v => set('contato', v)} />
          <Campo label="E-mail" valor={dados.email} tipo="email" placeholder="email@empresa.com" onSave={v => set('email', v)} />
          <Campo label="CNPJ" valor={dados.cnpj} placeholder="00.000.000/0001-00" onSave={v => set('cnpj', v)} />
          <Campo label="Valor acordado em contrato (R$)" valor={dados.valorContrato} tipo="number" placeholder="0,00" onSave={v => set('valorContrato', v)} />
        </div>
        <div className="mt-4 space-y-4">
          <Campo label="Condições extras de pagamento" valor={dados.condicoesPagamento} tipo="textarea" placeholder="Ex: Pagamento no dia 5. Reajuste anual pelo IPCA. Desconto se anual..." onSave={v => set('condicoesPagamento', v)} />
          <Campo label="Referência ao contrato" valor={dados.referenciaContrato} tipo="textarea" placeholder="Cole aqui o link do Drive ou qualquer referência textual ao contrato" onSave={v => set('referenciaContrato', v)} />
        </div>
        <p className="text-xs text-slate-400 mt-4">Passe o mouse sobre um campo e clique no lápis para editar. Sem upload de arquivo — campo de texto/link conforme escopo.</p>
      </div>
    </div>
  )
}
