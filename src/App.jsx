// Main App Entry
import { Provider } from 'react-redux';
import { store } from './providers/store';
import { AppRouter } from './routes/AppRouter';
import { ToastContainer } from './components/common/index';
import './styles/variables.css';
import './styles/global.css';
import './styles/components.css';

function App() {
  return (
    <Provider store={store}>
      <ToastContainer />
      <AppRouter />
    </Provider>
  );
}

export default App;
