import test from 'node:test'
import assert from 'node:assert/strict'
import { checkoutUrl } from './links.ts'

test('repassa só utm_* e preserva os parâmetros do checkout', () => {
  assert.equal(
    checkoutUrl('https://pay.exemplo.com/abc?off=1', '?utm_source=ig&utm_campaign=bio%20link&foo=2'),
    'https://pay.exemplo.com/abc?off=1&utm_source=ig&utm_campaign=bio+link',
  )
})

test('placeholder nunca vira link quebrado', () => {
  assert.equal(checkoutUrl('[LINK_CHECKOUT_BASICO]', '?utm_source=ig'), '#planos')
})
