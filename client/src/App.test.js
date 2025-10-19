import { render, screen } from '@testing-library/react';

// Mock the API module before importing App so Jest doesn't attempt to
// load the real `axios` package (some axios builds ship ESM and Jest
// will fail to parse it when node_modules is ignored by transformers).
jest.mock('./services/api', () => ({
    uploadFile: jest.fn(() => Promise.resolve({ path: 'http://localhost/mock-path' }))
}));

// Import App after mocking the api module
const App = require('./App').default;

test('renders learn react link', () => {
    render( < App / > );
    // The default CRA test looks for "learn react" which this app doesn't
    // include; update to assert the main heading exists instead to make the
    // test relevant and stable.
    const heading = screen.getByText(/Share File through Link/i);
    expect(heading).toBeInTheDocument();
});