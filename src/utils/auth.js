export const loginUser = (email, password) => {
  if (email && password) {
    localStorage.setItem("user", JSON.stringify({ email }));
    return true;
  }
  return false;
};

export const logoutUser = () => {
  localStorage.removeItem("user");
};

export const isAuthenticated = () => {
  return localStorage.getItem("user") !== null;
};
