// Toast hook
import { useDispatch } from 'react-redux';
import { addToast, removeToast } from '../providers/store';

export function useToast() {
  const dispatch = useDispatch();

  const toast = (message, type = 'info', duration = 3500) => {
    const id = Date.now();
    dispatch(addToast({ id, message, type }));
    setTimeout(() => dispatch(removeToast(id)), duration);
  };

  return {
    success: (msg) => toast(msg, 'success'),
    error: (msg) => toast(msg, 'error'),
    warning: (msg) => toast(msg, 'warning'),
    info: (msg) => toast(msg, 'info'),
  };
}

