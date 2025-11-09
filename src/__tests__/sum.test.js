import { sum } from '../sum';
describe.skip('my beverage', () => {
  test('Sum of two numbers', () => {
    expect(sum(1, 2)).toBe(6);
  });
});
