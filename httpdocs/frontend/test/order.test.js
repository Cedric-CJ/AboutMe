import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inspect, order, examples } from '../src/orderCheck.js'

const states = (...args) => inspect(...args).map(item => item.status)

test('only flag differences, compare prices as cents and normalize standards', () => {
  assert.deepEqual(states(examples.extra), ['different','match','match'])
  assert.deepEqual(states({ ...order, price:'420.0', standard:' en  10217-7 ' }), ['match','match','match'])
  assert.deepEqual(states({ ...order, price:'420,01', standard:'EN 10217-1' }), ['match','different','different'])
  assert.deepEqual(states(examples.missing), ['match','match','missing'])
})

test('failed extraction, a missing price and a literal zero are distinct', () => {
  const result = inspect(examples.unclear, true)
  assert.deepEqual(result.slice(0,2).map(row => [row.raw,row.status]), [['0','unknown'],['0','unknown']])
  assert.equal(examples.unclear.quantity, '7')
  assert.deepEqual(states({ ...order, price:'0' }), ['match','different','match'])
  assert.deepEqual(states({ ...order, price:'', quantity:'' }), ['missing','missing','match'])
})

test('reject invalid amounts and partial numbers', () => {
  for (const price of ['1e2','-2','420,001','420 EUR','1,2.3']) {
    assert.equal(inspect({ ...order, price })[1].status, 'invalid')
  }
  for (const quantity of ['0','6.1','-1','6e0','70000']) {
    assert.equal(inspect({ ...order, quantity })[0].status, 'invalid')
  }
})
