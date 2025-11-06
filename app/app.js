/**
 * app.js
 *
 * This is the entry file for the application, only setup and boilerplate
 * code.
 */

// Import all the third party stuff
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { HistoryRouter } from 'redux-first-history/rr6';
import { createReduxHistory } from 'utils/history';
import 'sanitize.css/sanitize.css';

// Import root app
import App from 'containers/App';

// Import CSS reset and Global Styles
import 'styles/theme.scss';

import configureStore from './configureStore';

// Import all initialization stuff
import { registerOpenSans } from './init';

registerOpenSans();

// Create redux store with history
const initialState = {};
const store = configureStore(initialState);
const history = createReduxHistory(store);
const MOUNT_NODE = document.getElementById('app');
const root = createRoot(MOUNT_NODE);

const render = () => {
  root.render(
    <Provider store={store}>
      <HistoryRouter history={history}>
        <App />
      </HistoryRouter>
    </Provider>
  );
};

if (module.hot) {
  // Hot reloadable React components and translation json files
  // modules.hot.accept does not accept dynamic dependencies,
  // have to be constants at compile-time
  module.hot.accept(['containers/App'], () => {
    render();
  });
}

render();
