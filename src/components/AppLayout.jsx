import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  LayoutDashboard, DollarSign, Target, Users, Kanban, Building2, LogOut, Menu, X, ChevronDown, ChevronRight
} from 'lucide-react'

const NAV = [
  {
    label: 'Home',
    icon: LayoutDashboard,
    to: '/home',
  },
  {
    label: 'Financeiro',
    icon: DollarSign,
    children: [
      { label: 'Recebimentos', to: '/financeiro' },
      { label: 'Metas', to: '/financeiro/metas', icon: Target },
    ],
  },
  {
    label: 'CRM / Prospecção',
    icon: Users,
    children: [
      { label: 'Lista', to: '/crm' },
      { label: 'Kanban', to: '/crm/kanban', icon: Kanban },
    ],
  },
  {
    label: 'Sub-central',
    icon: Building2,
    to: '/clientes',
  },
]

function NavItem({ item, collapsed }) {
  const location = useLocation()
  const [open, setOpen] = useState(
    item.children?.some(c => location.pathname === c.to) ?? false
  )

  if (item.children) {
    const active = item.children.some(c => location.pathname === c.to)
    return (
      <div>
        <button
          onClick={() => setOpen(o => !o)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition
            ${active ? 'text-white bg-white/10' : 'text-indigo-200 hover:text-white hover:bg-white/8'}
          `}
        >
          <item.icon size={18} className="shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </>
          )}
        </button>
        {!collapsed && open && (
          <div className="ml-7 mt-1 flex flex-col gap-0.5">
            {item.children.map(c => (
              <NavLink
                key={c.to}
                to={c.to}
                end
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm transition
                  ${isActive ? 'text-white bg-violet-500 font-semibold' : 'text-indigo-300 hover:text-white hover:bg-white/8'}`
                }
              >
                {c.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <NavLink
      to={item.to}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition
        ${isActive ? 'text-white bg-violet-600 shadow-sm' : 'text-indigo-200 hover:text-white hover:bg-white/8'}`
      }
    >
      <item.icon size={18} className="shrink-0" />
      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  )
}

export default function AppLayout({ user, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 flex flex-col bg-indigo-950 transition-all duration-200
          lg:relative lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${collapsed ? 'w-[60px]' : 'w-[240px]'}
        `}
      >
        {/* Logo area */}
        <div className="flex items-center justify-between h-16 px-3 border-b border-white/8">
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-violet-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                P
              </div>
              <div className="min-w-0">
                <p className="text-white text-sm font-semibold leading-tight truncate">Pharus</p>
                <p className="text-indigo-400 text-xs truncate">Marketing</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-violet-500 flex items-center justify-center text-white font-bold text-sm mx-auto">
              P
            </div>
          )}
          <button
            onClick={() => setCollapsed(c => !c)}
            className="hidden lg:flex p-1 rounded-lg text-indigo-400 hover:text-white hover:bg-white/8 transition"
            title={collapsed ? 'Expandir' : 'Recolher'}
          >
            <Menu size={16} />
          </button>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-lg text-indigo-400 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
          {NAV.map(item => (
            <NavItem key={item.label} item={item} collapsed={collapsed} />
          ))}
        </nav>

        {/* User footer */}
        <div className="p-2 border-t border-white/8">
          <div className={`flex items-center gap-2.5 px-2 py-2 rounded-xl ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user.avatar}
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-white text-xs font-medium truncate">{user.name}</p>
                <p className="text-indigo-400 text-xs truncate">{user.empresa}</p>
              </div>
            )}
            {!collapsed && (
              <button
                onClick={onLogout}
                className="p-1 rounded-lg text-indigo-400 hover:text-white hover:bg-white/8 transition"
                title="Sair"
              >
                <LogOut size={15} />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile header */}
        <header className="lg:hidden flex items-center h-14 px-4 bg-white border-b border-slate-200 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <Menu size={20} />
          </button>
          <span className="ml-3 font-semibold text-slate-800">Central Pharus</span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
