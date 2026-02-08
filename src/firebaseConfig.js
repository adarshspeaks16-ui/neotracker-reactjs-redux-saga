// Local Authentication Service (using localStorage)
// This is a demo implementation for quick setup.
// For production, integrate with Firebase or another auth service.

export const authService = {
  // Simulate user signup
  signup: async (email, password) => {
    if (email && password && password.length >= 6) {
      const user = {
        uid: Math.random().toString(36).substr(2, 9),
        email: email,
        displayName: email.split('@')[0]
      };
      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem(`user_${email}`, JSON.stringify({ email, password }));
      return user;
    }
    throw new Error("Invalid credentials");
  },

  // Simulate user signin
  signin: async (email, password) => {
    const storedUser = localStorage.getItem(`user_${email}`);
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      if (userData.password === password) {
        const user = {
          uid: Math.random().toString(36).substr(2, 9),
          email: email,
          displayName: email.split('@')[0]
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        return user;
      }
    }
    throw new Error("Invalid email or password");
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },

  // Sign out
  signOut: async () => {
    localStorage.removeItem('currentUser');
  },

  // Listen for auth state changes
  onAuthStateChanged: (callback) => {
    const user = authService.getCurrentUser();
    setTimeout(() => callback(user), 0);
    return () => {}; // unsubscribe function
  }
};

export default authService;

