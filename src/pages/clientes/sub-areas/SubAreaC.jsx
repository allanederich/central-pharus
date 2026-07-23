import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

// TODO: ligar no backend — persistência real via Supabase (Lúcio, Fase 2)

const FRENTES_PERSONA = [
  {
    id: 'frente1',
    titulo: 'Frente 1 — Quem ela é e o que ela sente',
    campos: [
      { id: 'retratoCompleto', label: 'Retrato completo', placeholder: 'Quem é essa pessoa? Idade, profissão, estágio de vida, contexto familiar, nível de consciência sobre o problema.' },
      { id: 'desejoProfundo', label: 'Desejo profundo', placeholder: 'O que ela quer de verdade — além do produto/serviço? O estado emocional, o reconhecimento, a transformação.' },
      { id: 'dorDiaria', label: 'Dor diária', placeholder: 'O que a incomoda todo dia? O problema concreto que ela sente mas talvez não saiba nomear.' },
      { id: 'sentePensaNaoFala', label: 'O que ela sente e pensa mas não fala', placeholder: 'As crenças e medos que ela carrega mas não verbaliza por vergonha, insegurança ou por parecer fraqueza.' },
    ],
  },
  {
    id: 'frente2',
    titulo: 'Frente 2 — Como ela fala',
    campos: [
      { id: 'palavrasDela', label: 'Palavras dela', placeholder: 'Expressões reais que ela usa pra descrever o problema, o desejo, a frustração. Como ela fala — não como você fala sobre ela.' },
      { id: 'palavrasNaosao', label: 'Palavras que NÃO são dela', placeholder: 'Jargões técnicos, termos do especialista ou da indústria que soam artificial pra ela.' },
      { id: 'nivelConsciencia', label: 'Nível de consciência', placeholder: 'Inconsciente do problema? Consciente do problema, não da solução? Consciente da solução, não do especialista? Totalmente consciente?' },
    ],
  },
  {
    id: 'frente3',
    titulo: 'Frente 3 — Jornada e objeções',
    campos: [
      { id: 'jaTentou', label: 'O que já tentou e por que acha que não funcionou', placeholder: 'Soluções anteriores que tentou (incluindo nada fazer). Por que acha que falhou — mesmo que a razão real seja outra.' },
      { id: 'desconfia', label: 'O que desconfia e o que ainda acredita', placeholder: 'Qual ceticismo ela carrega sobre esse tipo de solução? O que ainda acredita ser possível?' },
      { id: 'objecoesCrencas', label: 'Objeções e crenças limitantes', placeholder: 'Preço, tempo, esforço, medo de errar novamente, "não é pra mim", "já tentei tudo"...' },
      { id: 'inimigo', label: 'Inimigo comum', placeholder: 'O que ela culpa pela situação atual? O sistema, a falta de tempo, o mercado, ela mesma?' },
    ],
  },
  {
    id: 'frente4',
    titulo: 'Frente 4 — Contexto digital',
    campos: [
      { id: 'contextoDigital', label: 'Onde ela vive, o que consome, o que a irrita e como compra', placeholder: 'Redes que usa, tipo de conteúdo que consome, o que a faz parar de rolar o feed, o que a faz desconfiar, como ela toma decisão de compra.' },
    ],
  },
]

const DIMENSOES_SINTESE = [
  'Qual problema enfrenta',
  'Qual rotina vive',
  'O que sente genuinamente',
  'O que diz em voz alta',
  'O que pensa mas não fala',
  'O que sente mas não fala',
  'Objeções (antes) / Novas certezas (depois)',
  'Problema concreto',
  'Problema existencial',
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

function TabelaSintese({ sintese, onChange }) {
  const [aberto, setAberto] = useState(false)

  function set(dim, lado, val) {
    const key = dim.replace(/\s+/g, '_').toLowerCase()
    onChange({ ...sintese, [lado]: { ...sintese[lado], [key]: val } })
  }

  function getVal(dim, lado) {
    const key = dim.replace(/\s+/g, '_').toLowerCase()
    return sintese?.[lado]?.[key] ?? ''
  }

  return (
    <div className="border border-slate-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setAberto(a => !a)}
        className="w-full flex items-center justify-between px-5 py-4 bg-amber-50 hover:bg-amber-100 transition text-left"
      >
        <span className="text-sm font-semibold text-amber-800">Sintese — Antes e Depois da solução</span>
        {aberto ? <ChevronDown size={16} className="text-amber-500" /> : <ChevronRight size={16} className="text-amber-500" />}
      </button>
      {aberto && (
        <div className="p-5 bg-white overflow-x-auto">
          <p className="text-xs text-slate-400 mb-4">Preencha cada célula com texto livre. A tabela compara o estado da persona antes e depois da solução.</p>
          <table className="w-full text-sm border-collapse min-w-[520px]">
            <thead>
              <tr>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 w-[180px]">Dimensão</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-600 bg-red-50 border border-slate-200">Antes</th>
                <th className="text-left px-3 py-2.5 text-xs font-semibold text-slate-600 bg-emerald-50 border border-slate-200">Depois</th>
              </tr>
            </thead>
            <tbody>
              {DIMENSOES_SINTESE.map(dim => (
                <tr key={dim}>
                  <td className="px-3 py-2 border border-slate-100 text-xs text-slate-600 font-medium bg-slate-50 align-top">{dim}</td>
                  <td className="p-1 border border-slate-100">
                    <textarea
                      rows={2}
                      value={getVal(dim, 'antes')}
                      onChange={e => set(dim, 'antes', e.target.value)}
                      placeholder="—"
                      className="w-full px-2 py-1.5 text-xs text-slate-800 resize-none focus:outline-none focus:ring-1 focus:ring-violet-400 rounded bg-transparent placeholder:text-slate-200"
                    />
                  </td>
                  <td className="p-1 border border-slate-100">
                    <textarea
                      rows={2}
                      value={getVal(dim, 'depois')}
                      onChange={e => set(dim, 'depois', e.target.value)}
                      placeholder="—"
                      className="w-full px-2 py-1.5 text-xs text-slate-800 resize-none focus:outline-none focus:ring-1 focus:ring-violet-400 rounded bg-transparent placeholder:text-slate-200"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default function SubAreaC({ cliente }) {
  const [dados, setDados] = useState(
    Object.fromEntries(
      FRENTES_PERSONA.flatMap(f => f.campos.map(c => [
        c.id,
        (cliente.pesquisaPersona?.[f.id]?.[c.id]) ?? '',
      ]))
    )
  )
  const [sintese, setSintese] = useState(
    cliente.pesquisaPersona?.sintese ?? { antes: {}, depois: {} }
  )

  function handleChange(campo, val) {
    setDados(d => ({ ...d, [campo]: val }))
    // TODO: persistir via Supabase (Lúcio, Fase 2)
  }

  function handleSintese(val) {
    setSintese(val)
    // TODO: persistir via Supabase (Lúcio, Fase 2)
  }

  return (
    <div className="space-y-3">
      <div className="bg-violet-50 border border-violet-100 rounded-xl px-4 py-3 text-xs text-violet-700 mb-4">
        Manual da Persona — 12 campos em 4 frentes + tabela Antes/Depois. Cole do documento original ou preencha direto.
      </div>
      {FRENTES_PERSONA.map(frente => (
        <Acordeon
          key={frente.id}
          frente={frente}
          dados={dados}
          onChange={handleChange}
        />
      ))}
      <TabelaSintese sintese={sintese} onChange={handleSintese} />
    </div>
  )
}
