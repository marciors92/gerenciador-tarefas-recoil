import React from 'react';
import ReactDOM from 'react-dom/client';
import { RecoilRoot } from 'recoil';
import { App } from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* RecoilRoot deve envolver a aplicação para que os átomos e seletores funcionem */}
    <RecoilRoot>
      <App />
    </RecoilRoot>
  </React.StrictMode>
);