function Sidebar({ isOpen, userRole }) {
  try {
    const menuItems = [
      { icon: 'layout-dashboard', label: 'Dashboard', href: 'dashboard.html', roles: ['superuser', 'admin', 'user'] },
      { icon: 'users', label: 'Usuarios', href: '#', roles: ['superuser', 'admin'] },
      { icon: 'settings', label: 'Configuración', href: '#', roles: ['superuser', 'admin'] },
      { icon: 'file-text', label: 'Reportes', href: '#', roles: ['superuser', 'admin', 'user'] },
      { icon: 'database', label: 'Base de Datos', href: '#', roles: ['superuser'] }
    ];

    const filteredItems = menuItems.filter(item => item.roles.includes(userRole));

    return (
      <aside 
        className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white shadow-lg transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} w-[var(--sidebar-width)] z-20`}
        data-name="sidebar" 
        data-file="components/Sidebar.js"
      >
        <nav className="p-4 space-y-2">
          {filteredItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-[var(--secondary-color)] hover:text-[var(--primary-color)] rounded-lg transition-colors"
            >
              <div className={`icon-${item.icon} text-lg`}></div>
              <span className="font-medium">{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}