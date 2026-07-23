import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockClientes } from '../../data/mockData'
import { ArrowLeft, Info, BookOpen, User, Calendar } from 'lucide-react'
import SubAreaA from './sub-areas/SubAreaA'
import SubAreaB from './sub-areas/SubAreaB'
import SubAreaC from './sub-areas/SubAreaC'
import SubAreaD from './sub-areas/SubAreaD'

// TODO: ligar no backend — busca real via Supabase (Lúcio, Fase 2)

const TABS = [
  { id: 'a', label: 'Informações', icon: Info },
  { id: 'b', label: 'Especialista', icon: BookOpen },
  { id: 'c', label: 'Persona', icon: User },
  { id: 'd', label: 'Agenda', icon: Calendar },
]

export default function ClienteDetalhe() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState('a')

  const cliente = mockClientes.find(c => c.id === id)

  if (!cliente) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-500 text-sm mb-3">Cliente não encontrado.</p>
        <button onClick={() => navigate('/clientes')} className="text-violet-600 text-sm hover:underline">
          Voltar para clientes
        </button>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate('/clientes')}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-5 transition"
      >
        <ArrowLeft size={15} />
        Sub-central de clientes
      </button>

      {/* Header cliente */}
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center text-lg font-bold shrink-0">
          {cliente.nome.charAt(0)}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-bold text-slate-900">{cliente.nome}</h1>
            <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${cliente.status === 'ativo' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
              {cliente.status === 'ativo' ? 'Ativo' : 'Arquivado'}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">{cliente.email}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap
              ${tab === t.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <t.icon size={14} />
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'a' && <SubAreaA cliente={cliente} />}
      {tab === 'b' && <SubAreaB cliente={cliente} />}
      {tab === 'c' && <SubAreaC cliente={cliente} />}
      {tab === 'd' && <SubAreaD cliente={cliente} />}
    </div>
  )
}
