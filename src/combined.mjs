import { square } from './square.mjs'
import { double } from './double.mjs'

export function combined(x) {
  return square(x) + double(x)
}
