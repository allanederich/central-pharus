// TODO: ligar no backend — todos os dados abaixo são fictícios plausíveis

export const mockUser = {
  id: 'gabriel-pharus',
  name: 'Gabriel Damasceno',
  email: 'gabriel@pharusmarketing.com.br',
  avatar: 'GD',
  empresa: 'Pharus Marketing',
}

// ─── CLIENTES ────────────────────────────────────────────────────────────────

export const mockClientes = [
  {
    id: 'c1',
    nome: 'G7 Jurídico',
    contato: 'Rafael Monteiro',
    email: 'rafael@g7juridico.com.br',
    cnpj: '12.345.678/0001-90',
    valorContrato: 4500,
    condicoesPagamento: 'Pagamento no dia 5 de cada mês. Reajuste anual pelo IPCA.',
    referenciaContrato: 'https://drive.google.com/file/d/abc123/view',
    status: 'ativo',
    criadoEm: '2025-11-10',
    pesquisaEspecialista: {
      frente1: {
        teseCentral: 'Clareza jurídica como diferencial competitivo. Advogados que comunicam bem ganham mais clientes e cobram mais.',
        tesesdApoio: 'Comunicação clara reduz litígios. Clientes bem informados são mais fáceis de atender. Autoridade online atrai clientes pré-qualificados.',
        manifestoInimigo: 'Manifesto: advogado acessível sem perder técnica. Inimigo: o jargão desnecessário que afasta o cliente e faz o advogado parecer distante.',
        erroMercado: 'O mercado insiste em posts jurídicos técnicos demais. Rafael acredita que o cliente quer segurança, não informação.',
        historiaVirada: 'Em 2021, Rafael perdeu um cliente para um concorrente menos qualificado, mas com Instagram mais claro. Virou a chave na comunicação.',
      },
      frente2: {
        temperaturaVoz: 'Firme, acolhedor, direto. Tom de mentor, não de professor pedante. Explica como conversa, não como aula.',
        palavrasQuesao: 'Segurança jurídica, patrimônio protegido, decisão informada, clareza antes de assinar.',
        palavrasNaosao: 'Outrossim, doravante, nos termos da lei, consoante o exposto, com fulcro em.',
        ritmoHumor: 'Pausado, reflexivo. Humor sutil e raro — prefere autoridade tranquila. Não faz piadas sobre o sistema jurídico.',
      },
      frente3: {
        nunca: 'Nunca critica colegas nominalmente. Não faz conteúdo de "hacks" ou atalhos legais duvidosos. Não fala de política partidária.',
        temasPublicosEvita: 'Defende: planejamento patrimonial preventivo, contratos claros, herança tranquila. Evita: divórcio litigioso com détalhes, causas trabalhistas polêmicas.',
      },
      frente4: {
        historiasPessoais: 'Perdeu um tio para uma briga de herança que durou 8 anos. Essa história motivou a especialização em planejamento sucessório.',
        historiasProfissionais: 'Caso que salvou a empresa familiar do cliente da falência com um contrato social bem redigido. Apresentado no TED local em 2023.',
        repertorioCultural: 'Livros de filosofia estoica (Ryan Holiday), filmes de courtroom clássicos, podcasts de finanças comportamentais.',
      },
    },
    pesquisaPersona: {
      frente1: {
        retratoCompleto: 'Dono de empresa familiar, 45-60 anos, segunda ou terceira geração do negócio. Tem patrimônio mas não tem plano. Quer deixar legado para os filhos mas não sabe como fazer sem briga.',
        desejoProfundo: 'Saber que, quando não estiver mais aqui, o que construiu vai continuar intacto e ir para quem ele quer.',
        dorDiaria: 'Não sabe se o contrato da empresa está bem feito. Fica adiando a conversa sobre herança porque é desconfortável.',
        sentePensaNaoFala: 'Tem medo de morrer sem resolver. Sente culpa de não ter cuidado disso antes. Não fala porque parece fraqueza ou macabro.',
      },
      frente2: {
        palavrasDela: 'Patrimônio, família, legado, proteger o que construí, não quero briga lá na frente.',
        palavrasNaosao: 'Outorga, usufruto vitalício, inventário extrajudicial, regime de bens.',
        nivelConsciencia: 'Consciente do problema, mas não da solução específica. Sabe que precisa "fazer um planejamento", mas não sabe que isso é possível ou acessível.',
      },
      frente3: {
        jaTentou: 'Já tentou "resolver sozinho" e desistiu no meio. Já foi num advogado que explicou em legalês e não entendeu nada. Saiu sem contratar.',
        desconfia: 'Desconfia que vai ser caro e complicado. Ainda acredita que "dá pra deixar pra depois".',
        objecoesCrencas: 'Caro demais. Burocracia demais. Minha família não vai brigar. Não tenho tempo agora.',
        inimigo: 'A burocracia que afasta. O advogado que fala difícil. O próprio adiamento.',
      },
      frente4: {
        contextoDigital: 'No LinkedIn e WhatsApp. Lê Valor Econômico e Exame. Compra por indicação ou reputação — não por anúncio. Irritado com promessas vazias e linguagem técnica.',
      },
      sintese: {
        antes: {
          problema: 'Patrimônio familiar sem planejamento, herdeiros em risco de conflito',
          rotina: 'Adia a conversa sobre herança, foca só no operacional do negócio',
          sente: 'Ansiedade surda sobre o futuro, culpa por não ter resolvido',
          dizEmVozAlta: '"Tô pensando em fazer um planejamento" (há 3 anos)',
          pensaMasNaoFala: 'Medo de morrer sem resolver, vergonha de não ter feito isso antes',
          senteMasNaoFala: 'Peso de carregar essa responsabilidade sozinho',
          objcoesCrenca: '"É muito caro, não tenho tempo, minha família não vai brigar"',
          problemaConcrete: 'Empresa sem contrato social atualizado, sem testamento, sem holding',
          problemaExistencial: 'Medo de o legado se perder por falta de planejamento',
        },
        depois: {
          problema: 'Patrimônio protegido, plano claro, documentos assinados',
          rotina: 'Dorme tranquilo, foca no crescimento do negócio',
          sente: 'Alívio, orgulho de ter cuidado do que construiu',
          dizEmVozAlta: '"Finalmente resolvi isso. Demorei mas valeu."',
          pensaMasNaoFala: 'Satisfação silenciosa de ter cumprido o papel de pai/dono',
          senteMasNaoFala: 'Gratidão pelo profissional que tornou simples o que parecia impossível',
          novasCertezas: '"Era mais simples e barato do que eu pensava"',
          problemaConcrete: 'Holding constituída, testamento lavrado, contrato social revisado',
          problemaExistencial: 'Certeza de que o legado vai para quem ele quer',
        },
      },
    },
    agenda: [
      { id: 'a1', tipo: 'Entrega de copy', data: '2026-08-05', descricao: 'Entrega do pacote de posts do mês — 12 peças' },
      { id: 'a2', tipo: 'Reunião de alinhamento', data: '2026-08-12', descricao: 'Call mensal com Rafael para revisar resultados e planejar setembro' },
      { id: 'a3', tipo: 'Lançamento', data: '2026-09-01', descricao: 'Lançamento do e-book "Planejamento Patrimonial Descomplicado"' },
    ],
  },
  {
    id: 'c2',
    nome: 'Dra. Camila Fontes',
    contato: 'Camila Fontes',
    email: 'camila@camilafontes.med.br',
    cnpj: '23.456.789/0001-11',
    valorContrato: 3200,
    condicoesPagamento: 'Pagamento via Pix até o dia 1º de cada mês.',
    referenciaContrato: 'Contrato assinado em 2026-02-14 via DocuSign. ID: DS-892341',
    status: 'ativo',
    criadoEm: '2026-02-14',
    pesquisaEspecialista: { frente1: {}, frente2: {}, frente3: {}, frente4: {} },
    pesquisaPersona: { frente1: {}, frente2: {}, frente3: {}, frente4: {}, sintese: { antes: {}, depois: {} } },
    agenda: [
      { id: 'a4', tipo: 'Entrega de copy', data: '2026-07-28', descricao: 'Stories + carrossel de agosto' },
      { id: 'a5', tipo: 'Lançamento', data: '2026-10-15', descricao: 'Lançamento do programa de saúde feminina — sequência de e-mails + posts' },
    ],
  },
  {
    id: 'c3',
    nome: 'Prof. Marco Almeida',
    contato: 'Marco Almeida',
    email: 'marco@marcoalmeida.com',
    cnpj: '',
    valorContrato: 2800,
    condicoesPagamento: '50% na assinatura, 50% na entrega do mês.',
    referenciaContrato: '',
    status: 'ativo',
    criadoEm: '2026-04-01',
    pesquisaEspecialista: { frente1: {}, frente2: {}, frente3: {}, frente4: {} },
    pesquisaPersona: { frente1: {}, frente2: {}, frente3: {}, frente4: {}, sintese: { antes: {}, depois: {} } },
    agenda: [
      { id: 'a6', tipo: 'Reunião de alinhamento', data: '2026-07-30', descricao: 'Kick-off do lançamento do curso online' },
    ],
  },
  {
    id: 'c4',
    nome: 'Clínica Vittal',
    contato: 'Fernanda Ortiz',
    email: 'fernanda@vittal.com.br',
    cnpj: '34.567.890/0001-22',
    valorContrato: 5500,
    condicoesPagamento: 'Fatura mensal, vencimento dia 10. Boleto ou transferência.',
    referenciaContrato: 'https://drive.google.com/file/d/xyz789/view',
    status: 'arquivado',
    criadoEm: '2025-08-20',
    pesquisaEspecialista: { frente1: {}, frente2: {}, frente3: {}, frente4: {} },
    pesquisaPersona: { frente1: {}, frente2: {}, frente3: {}, frente4: {}, sintese: { antes: {}, depois: {} } },
    agenda: [],
  },
]

// ─── REGISTROS FINANCEIROS ─────────────────────────────────────────────────

export const mockRegistros = [
  { id: 'r1', clienteId: 'c1', clienteNome: 'G7 Jurídico', valor: 4500, data: '2026-07-05', descricao: 'Mensalidade julho — pacote completo', anexo: 'comprovante_g7_jul.pdf' },
  { id: 'r2', clienteId: 'c2', clienteNome: 'Dra. Camila Fontes', valor: 3200, data: '2026-07-01', descricao: 'Mensalidade julho', anexo: null },
  { id: 'r3', clienteId: 'c3', clienteNome: 'Prof. Marco Almeida', valor: 1400, data: '2026-07-08', descricao: '50% na assinatura do contrato', anexo: 'recibo_marco_entrada.pdf' },
  { id: 'r4', clienteId: 'c1', clienteNome: 'G7 Jurídico', valor: 4500, data: '2026-06-05', descricao: 'Mensalidade junho', anexo: null },
  { id: 'r5', clienteId: 'c2', clienteNome: 'Dra. Camila Fontes', valor: 3200, data: '2026-06-01', descricao: 'Mensalidade junho', anexo: 'nf_camila_jun.pdf' },
  { id: 'r6', clienteId: 'c4', clienteNome: 'Clínica Vittal', valor: 5500, data: '2026-05-10', descricao: 'Mensalidade maio', anexo: null },
  { id: 'r7', clienteId: 'c1', clienteNome: 'G7 Jurídico', valor: 4500, data: '2026-05-06', descricao: 'Mensalidade maio', anexo: null },
  { id: 'r8', clienteId: 'c2', clienteNome: 'Dra. Camila Fontes', valor: 3200, data: '2026-05-01', descricao: 'Mensalidade maio', anexo: null },
]

// ─── METAS ────────────────────────────────────────────────────────────────────

export const mockMetas = [
  { id: 'm1', tipo: 'mensal', periodo: '2026-07', valor: 12000 },
  { id: 'm2', tipo: 'mensal', periodo: '2026-08', valor: 14000 },
  { id: 'm3', tipo: 'trimestral', periodo: '2026-T3', valor: 38000 },
  { id: 'm4', tipo: 'semestral', periodo: '2026-S2', valor: 75000 },
  { id: 'm5', tipo: 'anual', periodo: '2026', valor: 150000 },
]

// ─── PROSPECTS ────────────────────────────────────────────────────────────────

export const mockProspects = [
  {
    id: 'p1',
    nome: 'Dr. João Carvalho',
    instagram: '@drjoaocarvalho',
    telefone: '(11) 99123-4567',
    email: 'joao@carvalhoadvocacia.com',
    anotacoes: 'Indicação da Ana Beatriz. Advogado trabalhista, tem ~8k seguidores. Reclamou que o conteúdo dele não converte. Interessado em pacote completo com estratégia.',
    estado: 'Em negociação',
    criadoEm: '2026-07-18',
  },
  {
    id: 'p2',
    nome: 'Nutricionista Priya Singh',
    instagram: '@priyanutriyoga',
    telefone: '(21) 98765-4321',
    email: 'priya@priyasaude.com',
    anotacoes: 'Veio pelo stories do G7. Tem 22k seguidores, lança um produto em outubro. Pediu proposta até 30/07.',
    estado: 'Aguardando retorno',
    criadoEm: '2026-07-20',
  },
  {
    id: 'p3',
    nome: 'Instituto Conecta RH',
    instagram: '@institutoconcectarh',
    telefone: '(11) 3456-7890',
    email: 'mkt@conectarh.com.br',
    anotacoes: 'Empresa de treinamentos corporativos. Tem site mas zero presença no Instagram. VP de Marketing falou em "começar do zero". Orçamento confirmado de R$5k/mês.',
    estado: 'Identificado',
    criadoEm: '2026-07-22',
  },
  {
    id: 'p4',
    nome: 'Coach Renata Lima',
    instagram: '@renatalima.coach',
    telefone: '(31) 97654-3210',
    email: 'renata@renatalima.com',
    anotacoes: 'Ex-cliente que parou o serviço em fev/26. Voltou a seguir o perfil. Mandei DM, respondeu que está avaliando retomar em agosto.',
    estado: 'Contato iniciado',
    criadoEm: '2026-07-10',
  },
  {
    id: 'p5',
    nome: 'Dr. Felipe Saraiva',
    instagram: '@felipesaraiva.odonto',
    telefone: '(85) 99876-5432',
    email: '',
    anotacoes: 'Dentista com clínica em Fortaleza. Muito engajado no Stories dos clientes. Primeiro contato foi positivo mas sumiu depois de receber proposta. Aguardando 2 semanas.',
    estado: 'Perdido',
    criadoEm: '2026-06-15',
  },
  {
    id: 'p6',
    nome: 'Escritório Brandão & Costa',
    instagram: '',
    telefone: '(11) 3333-4444',
    email: 'parceria@brandaocosta.adv.br',
    anotacoes: 'Escritório grande, 3 sócios. Precisam de copywriter para proposta de consultoria interna. Não é o perfil habitual mas o ticket vale a conversa.',
    estado: 'Ganho',
    criadoEm: '2026-05-20',
  },
  {
    id: 'p7',
    nome: 'Psicóloga Mariana Torres',
    instagram: '@marianatorres.psi',
    telefone: '(47) 98888-7777',
    email: 'mariana@mtorrespsi.com',
    anotacoes: 'Conheci no evento de marketing digital de Balneário. Tem público fiel mas não monetiza bem. Aberta a proposta de posicionamento.',
    estado: 'Identificado',
    criadoEm: '2026-07-21',
  },
]

// ─── HELPERS ─────────────────────────────────────────────────────────────────

export const ESTADOS_PIPELINE = [
  'Identificado',
  'Contato iniciado',
  'Em negociação',
  'Aguardando retorno',
  'Ganho',
  'Perdido',
]

export const ESTADOS_TERMINAIS = ['Ganho', 'Perdido']

export function calcularRealizadoPeriodo(registros, tipo, periodo) {
  return registros
    .filter(r => {
      const d = r.data
      if (tipo === 'mensal') return d.startsWith(periodo) // '2026-07'
      if (tipo === 'anual') return d.startsWith(periodo)  // '2026'
      if (tipo === 'trimestral') {
        const [ano, t] = periodo.split('-T')
        const mes = parseInt(d.split('-')[1])
        const trimMap = { '1': [1,2,3], '2': [4,5,6], '3': [7,8,9], '4': [10,11,12] }
        return d.startsWith(ano) && trimMap[t]?.includes(mes)
      }
      if (tipo === 'semestral') {
        const [ano, s] = periodo.split('-S')
        const mes = parseInt(d.split('-')[1])
        const semMap = { '1': [1,2,3,4,5,6], '2': [7,8,9,10,11,12] }
        return d.startsWith(ano) && semMap[s]?.includes(mes)
      }
      return false
    })
    .reduce((sum, r) => sum + r.valor, 0)
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-')
  return `${d}/${m}/${y}`
}

export function periodoLabel(tipo, periodo) {
  if (tipo === 'mensal') {
    const [y, m] = periodo.split('-')
    const meses = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']
    return `${meses[parseInt(m)-1]}/${y}`
  }
  if (tipo === 'trimestral') return periodo.replace('T', 'T')
  if (tipo === 'semestral') return periodo.replace('S', 'S')
  return periodo
}
