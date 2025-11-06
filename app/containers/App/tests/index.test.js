import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

import App from '../index';

describe('<App />', () => {
  it('should render the app wrapper', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    expect(screen.getByText(/React\.js Boilerplate/i)).toBeInTheDocument();
  });
});
