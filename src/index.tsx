import { createRoot } from 'react-dom/client';

import App from './App';

import './css/index.css';

const container = document.getElementById('root');

if (container) {
    const root = createRoot(container);
    root.render(
        <App />
    );
} else {
    console.error('The root container element was not found.');
}
