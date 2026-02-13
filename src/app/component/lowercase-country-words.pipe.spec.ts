import { LowercaseCountryWordsPipe } from './lowercase-country-words.pipe';

describe('LowercaseCountryWordsPipe', () => {
  it('create an instance', () => {
    const pipe = new LowercaseCountryWordsPipe();
    expect(pipe).toBeTruthy();
  });
});
