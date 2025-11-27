async function initializeUsers() {
  try {
    const existingUsers = await trickleListObjects('user', 10);
    if (existingUsers.items.length > 0) {
      return;
    }

    const users = [
      { username: 'superadmin1', password: 'super123', role: 'superuser', name: 'Super Admin 1' },
      { username: 'superadmin2', password: 'super456', role: 'superuser', name: 'Super Admin 2' },
      { username: 'admin1', password: 'admin123', role: 'admin', name: 'Administrador 1' },
      { username: 'admin2', password: 'admin456', role: 'admin', name: 'Administrador 2' },
      { username: 'user1', password: 'user123', role: 'user', name: 'Usuario 1' },
      { username: 'user2', password: 'user456', role: 'user', name: 'Usuario 2' }
    ];

    for (const user of users) {
      await trickleCreateObject('user', user);
    }
  } catch (error) {
    console.error('Error initializing users:', error);
  }
}

async function authenticateUser(username, password) {
  try {
    await initializeUsers();
    
    const users = await trickleListObjects('user', 100);
    const user = users.items.find(u => 
      u.objectData.username === username && u.objectData.password === password
    );

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify({
        id: user.objectId,
        username: user.objectData.username,
        name: user.objectData.name,
        role: user.objectData.role
      }));
      return { success: true };
    }

    return { success: false, message: 'Usuario o contraseña incorrectos' };
  } catch (error) {
    console.error('Authentication error:', error);
    return { success: false, message: 'Error al autenticar' };
  }
}

function getCurrentUser() {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
}

function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}