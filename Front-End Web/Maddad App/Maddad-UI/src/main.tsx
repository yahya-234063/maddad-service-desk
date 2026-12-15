import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { Provider } from 'react-redux';
// import { store } from './app/store';
import { store } from './store/store.ts';
import { injectStore } from './API/axiosInstance'; // تأكد من المسار الصحيح

injectStore(store);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
