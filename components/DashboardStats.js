function DashboardStats({ userRole }) {
  try {
    const stats = [
      { icon: 'users', label: 'Total Usuarios', value: '6', color: 'blue' },
      { icon: 'activity', label: 'Actividad Hoy', value: '24', color: 'green' },
      { icon: 'file-text', label: 'Documentos', value: '142', color: 'purple' },
      { icon: 'trending-up', label: 'Crecimiento', value: '+12%', color: 'orange' }
    ];

    const getColorClasses = (color) => {
      const colors = {
        blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
        green: { bg: 'bg-green-100', text: 'text-green-600' },
        purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
        orange: { bg: 'bg-orange-100', text: 'text-orange-600' }
      };
      return colors[color];
    };

    return (
      <div data-name="dashboard-stats" data-file="components/DashboardStats.js">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const colors = getColorClasses(stat.color);
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center`}>
                    <div className={`icon-${stat.icon} text-xl ${colors.text}`}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Bienvenido al Sistema</h3>
          <p className="text-gray-600 mb-4">
            Este es tu panel de control. Desde aquí puedes gestionar todas las funcionalidades del sistema según tu rol de usuario.
          </p>
          <div className="bg-[var(--secondary-color)] rounded-lg p-4">
            <p className="text-sm text-[var(--primary-color)] font-medium">
              Tu rol actual te permite acceder a las funcionalidades mostradas en el menú lateral.
            </p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DashboardStats component error:', error);
    return null;
  }
}