import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from './App.jsx'

test('renders the project heading', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toContain('<h1>The Phantom +8</h1>')
})
