import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { mockUser } from './data/mockData'
import Login from './pages/Login'
import AppLayout from './components/AppLayout'
import Home from './pages/Home'
import FinanceiroRegistros from './pages/financeiro/Registros'
import FinanceiroMetas from './pages/financeiro/Metas'
import CRMProspects from './pages/crm/Prospects'
import CRMKanban from './pages/crm/Kanban'
import ClientesLista from './pages/clientes/ClientesLista'
import ClienteDetalhe from './pages/clientes/ClienteDetalhe'
import ClienteNovo from './pages/clientes/ClienteNovo'

// TODO: ligar no backend — auth real via Supabase (Lúcio, Fase 2)
function App() {
  const [authed, setAuthed] = useState(false)
  const [user] = useState(mockUser)

  if (!authed) {
    return <Login onLogin={() => setAuthed(true)} />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout user={user} onLogout={() => setAuthed(false)} />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="financeiro" element={<FinanceiroRegistros />} />
          <Route path="financeiro/metas" element={<FinanceiroMetas />} />
          <Route path="crm" element={<CRMProspects />} />
          <Route path="crm/kanban" element={<CRMKanban />} />
          <Route path="clientes" element={<ClientesLista />} />
          <Route path="clientes/novo" element={<ClienteNovo />} />
          <Route path="clientes/:id" element={<ClienteDetalhe />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
