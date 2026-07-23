import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockClientes as initialClientes, formatCurrency } from '../../data/mockData'
import { Plus, Search, Building2, Archive, ArchiveRestore } from 'lucide-react'

// TODO: ligar no backend — CRUD real via Supabase (Lúcio, Fase 2)

export default function ClientesLista() {
  const [clientes, setClientes] = useState(initialClientes)
  const [busca, setBusca] = useState('')  // SHOULD: busca por nome
  const [mostrarArquivados, setMostrarArquivados] = useState(false)
  const navigate = useNavigate()

  const filtrados = clientes
    .filter(c => mostrarArquivados ? true : c.status === 'ativo')
    .filter(c => !busca || c.nome.toLowerCase().includes(busca.toLowerCase()))

  function arquivar(id) {
    setClientes(prev => prev.map(c => c.id === id ? { ...c, status: 'arquivado' } : c))
  }

  function reativar(id) {
    setClientes(prev => prev.map(c => c.id === id ? { ...c, status: 'ativo' } : c))
  }

  const ativos = clientes.filter(c => c.status === 'ativo').length
  const arquivados = clientes.filter(c => c.status === 'arquivado').length

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Sub-central de Clientes</h1>
          <p className="text-sm text-slate-500 mt-0.5">{ativos} ativo{ativos !== 1 ? 's' : ''} · {arquivados} arquivado{arquivados !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => navigate('/clientes/novo')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition shadow-sm"
        >
          <Plus size={16} />
          Novo cliente
        </button>
      </div>

      {/* Busca + filtros — SHOULD */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={busca}
            onChange={e => setBusca(e.target.value)}
            placeholder="Buscar por nome..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800"
          />
        </div>
        <button
          onClick={() => setMostrarArquivados(v => !v)}
          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm transition ${mostrarArquivados ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
        >
          <Archive size={15} />
          {mostrarArquivados ? 'Ocultar arquivados' : 'Ver arquivados'}
        </button>
      </div>

      {/* Lista */}
      {filtrados.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm py-20 text-center">
          <Building2 size={32} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">
            {busca ? `Nenhum cliente encontrado para "${busca}".` : 'Nenhum cliente cadastrado.'}
          </p>
          {!busca && (
            <button onClick={() => navigate('/clientes/novo')} className="mt-3 text-violet-600 text-sm hover:underline">
              Cadastrar primeiro cliente
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtrados.map(c => (
            <div
              key={c.id}
              className={`bg-white rounded-2xl border shadow-sm p-5 transition hover:shadow-md ${c.status === 'arquivado' ? 'border-slate-100 opacity-70' : 'border-slate-100'}`}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${c.status === 'arquivado' ? 'bg-slate-100 text-slate-400' : 'bg-violet-100 text-violet-700'}`}>
                  {c.nome.charAt(0)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="font-semibold text-slate-900 hover:text-violet-700 cursor-pointer"
                      onClick={() => navigate(`/clientes/${c.id}`)}
                    >
                      {c.nome}
                    </span>
                    {c.status === 'arquivado' && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">
                        Arquivado
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500 mt-0.5">
                    {c.contato && <span>Contato: {c.contato}</span>}
                    {c.email && <span>{c.email}</span>}
                    {c.valorContrato ? <span className="text-emerald-600 font-medium">{formatCurrency(c.valorContrato)}/mês</span> : null}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => navigate(`/clientes/${c.id}`)}
                    className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
                  >
                    Abrir
                  </button>
                  {c.status === 'ativo' ? (
                    <button
                      onClick={() => { if (confirm(`Arquivar "${c.nome}"?`)) arquivar(c.id) }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
                      title="Arquivar cliente"
                    >
                      <Archive size={15} />
                    </button>
                  ) : (
                    <button
                      onClick={() => reativar(c.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
                      title="Reativar cliente"
                    >
                      <ArchiveRestore size={15} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
