import assert from 'node:assert/strict'
import { test } from 'node:test'
import { square } from '../src/square.mjs'
import { double } from '../src/double.mjs'
import { combined } from '../src/combined.mjs'

const required = new Set((process.env.REQUIRED_IMPLEMENTATIONS ?? '').split('\n'))

test('square and double honor their enabled contracts', () => {
  for (const [name, fn, expected] of [['square', square, [0, 9, 16]], ['double', double, [0, 6, -8]]]) {
    const outputs = [0, 3, -4].map(fn)
    if (required.has(`src/${name}.mjs`) || outputs.some(value => value !== null)) assert.deepEqual(outputs, expected)
  }
})

test('combined honors its enabled contract', () => {
  const outputs = [0, 3, -4].map(combined)
  if (required.has('src/combined.mjs') || outputs.some(value => value !== null)) assert.deepEqual(outputs, [0, 15, 8])
})
