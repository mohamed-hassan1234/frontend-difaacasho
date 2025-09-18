import { store } from '../redux/store';
import { resetUserState } from '../redux/reducer/userSlice';
import { resetAdminState } from '../redux/reducer/adminSlice';

export const completeLogout = () => {
  // Clear localStorage
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("role");
  
  // Reset Redux state
  store.dispatch(resetUserState());
  store.dispatch(resetAdminState());
};

export default completeLogout;