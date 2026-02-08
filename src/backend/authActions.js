// Authentication Action Creators
export const setUser = (user) => ({
  type: "SET_USER",
  user: user
});

export const clearUser = () => ({
  type: "CLEAR_USER"
});

export const setAuthLoading = (isLoading) => ({
  type: "SET_AUTH_LOADING",
  isLoading: isLoading
});

export const setAuthError = (error) => ({
  type: "SET_AUTH_ERROR",
  error: error
});

// Wishlist Action Creators
export const addToWishlist = (asteroid) => ({
  type: "ADD_TO_WISHLIST",
  asteroid: asteroid
});

export const removeFromWishlist = (asteroidId) => ({
  type: "REMOVE_FROM_WISHLIST",
  asteroidId: asteroidId
});

export const setWishlist = (wishlist) => ({
  type: "SET_WISHLIST",
  wishlist: wishlist
});

export const setWishlistLoading = (isLoading) => ({
  type: "SET_WISHLIST_LOADING",
  isLoading: isLoading
});
