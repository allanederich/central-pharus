import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

// TODO: ligar no backend — persistência real via Supabase (Lúcio, Fase 2)

const FRENTES = [
  {
    id: 'frente1',
    titulo: 'Frente 1 — Quem o especialista é e o que defende',
    campos: [
      { id: 'teseCentral', label: 'Tese central do especialista', placeholder: 'Qual é a grande crença que define o trabalho dele? O que ele defende com mais intensidade?' },
      { id: 'tesesdApoio', label: 'Teses de apoio (3)', placeholder: 'Liste 3 ideias secundárias que sustentam a tese central.' },
      { id: 'manifestoInimigo', label: 'Manifesto e inimigo', placeholder: 'Se ele pudesse gritar uma verdade pro mundo, o que seria? Quem ou o que representa o oposto do que ele defende?' },
      { id: 'erroMercado', label: 'O que o mercado erra e no que ele acredita apesar de impopular', placeholder: 'Qual crença contrária ao senso comum ele sustenta? O que o mercado ignora que ele enxerga?' },
      { id: 'historiaVirada', label: 'História de virada', placeholder: 'Qual momento transformou a visão ou a trajetória dele? O antes e o depois.' },
    ],
  },
  {
    id: 'frente2',
    titulo: 'Frente 2 — Como o especialista fala',
    campos: [
      { id: 'temperaturaVoz', label: 'Temperatura da voz', placeholder: 'Quente ou frio? Formal ou informal? Intenso ou calmo? Autoritário ou convidativo?' },
      { id: 'palavrasQuesao', label: 'Palavras que são dele/dela', placeholder: 'Expressões recorrentes, gírias profissionais, termos que ele repete com naturalidade.' },
      { id: 'palavrasNaosao', label: 'Palavras que NÃO são dele/dela', placeholder: 'O que soa artificial na boca dele? Termos que ele nunca usaria espontaneamente.' },
      { id: 'ritmoHumor', label: 'Ritmo e humor', placeholder: 'Frases curtas ou longas? Usa humor? Ironia? Conta histórias ou vai direto ao ponto?' },
    ],
  },
  {
    id: 'frente3',
    titulo: 'Frente 3 — Os não-negociáveis do especialista',
    campos: [
      { id: 'nunca', label: 'O que ele nunca escreveria', placeholder: 'Tipos de conteúdo, posicionamentos, linguagens ou promessas que ele recusaria produzir.' },
      { id: 'temasPublicosEvita', label: 'Temas que defende publicamente e temas que evita', placeholder: 'Causas que ele abraça vs. assuntos que ele se recusa a entrar.' },
    ],
  },
  {
    id: 'frente4',
    titulo: 'Frente 4 — O arsenal de histórias e repertório',
    campos: [
      { id: 'historiasPessoais', label: 'Histórias pessoais que o formaram', placeholder: 'Experiências de vida que moldaram quem ele é e o que defende.' },
      { id: 'historiasProfissionais', label: 'Histórias profissionais que o definem', placeholder: 'Casos, resultados, erros ou conquistas profissionais que ele conta com orgulho.' },
      { id: 'repertorioCultural', label: 'Repertório cultural do especialista', placeholder: 'Livros, filmes, músicas, autores, podcasts, referências que ele consome ou cita.' },
    ],
  },
]

function CampoTextarea({ label, placeholder, value, onChange }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1.5">{label}</label>
      <textarea
        rows={3}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-violet-500 text-slate-800 bg-white placeholder:text-slate-300"
      />
    </div>
  )
}

function Acordeon({ frente, dados, onChange }) {
  const [aberto, setAberto] = useState(frente.id === 'frente1')

  return (
    <div className="border border-slate-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setAberto(a => !a)}
        className="w-full flex items-center justify-between px-5 py-4 bg-slate-50 hover:bg-slate-100 transition text-left"
      >
        <span className="text-sm font-semibold text-slate-700">{frente.titulo}</span>
        {aberto ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
      </button>
      {aberto && (
        <div className="p-5 bg-white space-y-4">
          {frente.campos.map(campo => (
            <CampoTextarea
              key={campo.id}
              label={campo.label}
              placeholder={campo.placeholder}
              value={dados[campo.id] ?? ''}
              onChange={v => onChange(campo.id, v)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function SubAreaB({ cliente }) {
  const [dados, setDados] = useState(
    Object.fromEntries(
      FRENTES.flatMap(f => f.campos.map(c => [
        c.id,
        (cliente.pesquisaEspecialista?.[f.id]?.[c.id]) ?? '',
      ]))
    )
  )

  function handleChange(campo, val) {
    setDados(d => ({ ...d, [campo]: val }))
    // TODO: persistir via Supabase (Lúcio, Fase 2)
  }

  return (
    <div className="space-y-3">
      <div className="bg-violet-50 border border-violet-100 rounded-xl px-4 py-3 text-xs text-violet-700 mb-4">
        Manual do Especialista — 14 campos em 4 frentes. Preencha diretamente ou cole do documento original.
        As respostas são texto livre; sem formato obrigatório.
      </div>
      {FRENTES.map(frente => (
        <Acordeon
          key={frente.id}
          frente={frente}
          dados={dados}
          onChange={handleChange}
        />
      ))}
    </div>
  )
}
