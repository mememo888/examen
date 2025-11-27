function Topbar({ user, onToggleSidebar }) {
  try {
    const getRoleBadge = (role) => {
      const styles = {
        superuser: 'bg-purple-100 text-purple-800',
        admin: 'bg-blue-100 text-blue-800',
        user: 'bg-green-100 text-green-800'
      };
      const labels = {
        superuser: 'Super Usuario',
        admin: 'Administrador',
        user: 'Usuario'
      };
      return { style: styles[role], label: labels[role] };
    };

    const badge = getRoleBadge(user.role);

    return (
      <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-10" data-name="topbar" data-file="components/Topbar.js">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button onClick={onToggleSidebar} className="text-gray-600 hover:text-gray-900">
              <div className="icon-menu text-xl"></div>
            </button>
            <h1 className="text-xl font-bold text-gray-900">Sistema de Administración</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <span className={`text-xs px-2 py-1 rounded-full ${badge.style}`}>{badge.label}</span>
            </div>
            <button onClick={logout} className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              Salir
            </button>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Topbar component error:', error);
    return null;
  }
}