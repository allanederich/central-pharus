import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockRegistros, mockMetas, mockClientes, mockProspects, formatCurrency, calcularRealizadoPeriodo, ESTADOS_PIPELINE } from '../data/mockData'
import { DollarSign, Users, TrendingUp, Target, ArrowRight, CheckCircle } from 'lucide-react'

// TODO: ligar no backend — dados reais via Supabase (Lúcio, Fase 2)

const MES_ATUAL = '2026-07'
const ANO_ATUAL = '2026'

export default function Home() {
  const navigate = useNavigate()

  const metaMensal = mockMetas.find(m => m.tipo === 'mensal' && m.periodo === MES_ATUAL)
  const realizadoMes = calcularRealizadoPeriodo(mockRegistros, 'mensal', MES_ATUAL)
  const pctMeta = metaMensal ? Math.min(100, Math.round((realizadoMes / metaMensal.valor) * 100)) : 0
  const faltaMeta = metaMensal ? Math.max(0, metaMensal.valor - realizadoMes) : 0

  const clientesAtivos = mockClientes.filter(c => c.status === 'ativo').length
  const totalClientes = mockClientes.length

  const prospectsPorEstado = ESTADOS_PIPELINE.map(estado => ({
    estado,
    count: mockProspects.filter(p => p.estado === estado).length,
  }))

  const estadoColors = {
    'Identificado': 'bg-slate-100 text-slate-700',
    'Contato iniciado': 'bg-blue-100 text-blue-700',
    'Em negociação': 'bg-amber-100 text-amber-700',
    'Aguardando retorno': 'bg-orange-100 text-orange-700',
    'Ganho': 'bg-emerald-100 text-emerald-700',
    'Perdido': 'bg-red-100 text-red-700',
  }

  const ultimosRegistros = [...mockRegistros]
    .sort((a, b) => b.data.localeCompare(a.data))
    .slice(0, 4)

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Bom dia, Gabriel</h1>
        <p className="text-slate-500 text-sm mt-0.5">Julho 2026 — visão geral da operação</p>
      </div>

      {/* Cards de resumo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Faturamento do mês */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center">
              <DollarSign size={18} className="text-violet-600" />
            </div>
            <span className="text-xs text-slate-400 font-medium">Julho / 2026</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(realizadoMes)}</p>
          <p className="text-xs text-slate-500 mt-0.5">Faturamento do mês</p>
        </div>

        {/* Meta mensal */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Target size={18} className="text-emerald-600" />
            </div>
            {metaMensal ? (
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${pctMeta >= 100 ? 'bg-emerald-100 text-emerald-700' : pctMeta >= 70 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-600'}`}>
                {pctMeta}%
              </span>
            ) : null}
          </div>
          {metaMensal ? (
            <>
              <p className="text-2xl font-bold text-slate-900">{formatCurrency(metaMensal.valor)}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {pctMeta >= 100 ? 'Meta atingida!' : `Faltam ${formatCurrency(faltaMeta)}`}
              </p>
              <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${pctMeta >= 100 ? 'bg-emerald-500' : pctMeta >= 70 ? 'bg-amber-400' : 'bg-violet-500'}`}
                  style={{ width: `${pctMeta}%` }}
                />
              </div>
            </>
          ) : (
            <>
              <p className="text-2xl font-bold text-slate-400">—</p>
              <p className="text-xs text-slate-400 mt-0.5">Meta não configurada</p>
            </>
          )}
        </div>

        {/* Clientes ativos */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
              <CheckCircle size={18} className="text-blue-600" />
            </div>
            <span className="text-xs text-slate-400 font-medium">{totalClientes} total</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{clientesAtivos}</p>
          <p className="text-xs text-slate-500 mt-0.5">Clientes ativos</p>
        </div>

        {/* Prospects em andamento */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center">
              <TrendingUp size={18} className="text-amber-600" />
            </div>
            <span className="text-xs text-slate-400 font-medium">pipeline</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {mockProspects.filter(p => !['Ganho','Perdido'].includes(p.estado)).length}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Prospects ativos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline CRM */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-800">Pipeline CRM</h2>
            <button
              onClick={() => navigate('/crm')}
              className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
            >
              Ver tudo <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-2">
            {prospectsPorEstado.map(({ estado, count }) => (
              <div key={estado} className="flex items-center justify-between">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${estadoColors[estado]}`}>
                  {estado}
                </span>
                <span className="text-sm font-semibold text-slate-700">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Últimos recebimentos */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-800">Últimos recebimentos</h2>
            <button
              onClick={() => navigate('/financeiro')}
              className="text-xs text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
            >
              Ver tudo <ArrowRight size={12} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-0">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left pb-2 text-xs text-slate-400 font-medium">Data</th>
                  <th className="text-left pb-2 text-xs text-slate-400 font-medium">Cliente</th>
                  <th className="text-right pb-2 text-xs text-slate-400 font-medium">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {ultimosRegistros.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50 transition">
                    <td className="py-2.5 text-xs text-slate-500 whitespace-nowrap">
                      {r.data.split('-').reverse().join('/')}
                    </td>
                    <td className="py-2.5 font-medium text-slate-800 truncate max-w-[160px]">{r.clienteNome}</td>
                    <td className="py-2.5 text-right font-semibold text-emerald-700 whitespace-nowrap">
                      {formatCurrency(r.valor)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
