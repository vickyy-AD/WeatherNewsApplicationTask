import {filterNewsByWeather} from '../src/utils/filterNewsByWeather';

const sample = [
  {id: '1', title: 'Company wins big award', description: 'Celebrates success', url: 'http://x'},
  {id: '2', title: 'Market crash warning', description: 'Fear spreads', url: 'http://x'},
  {id: '3', title: 'Crime surge in city', description: 'Police warning', url: 'http://x'},
];

describe('filterNewsByWeather', () => {
  it('returns depressing news when cold', () => {
    const res = filterNewsByWeather(sample, 5);
    expect(res.find(a => a.id === '3')).toBeTruthy();
    expect(res.find(a => a.id === '2')).toBeTruthy();
    expect(res.find(a => a.id === '1')).toBeFalsy();
  });

  it('returns fear-related when hot', () => {
    const res = filterNewsByWeather(sample, 33);
    expect(res.find(a => a.id === '2')).toBeTruthy();
    expect(res.find(a => a.id === '1')).toBeFalsy();
  });

  it('returns happy when cool', () => {
    const res = filterNewsByWeather(sample, 20);
    expect(res.find(a => a.id === '1')).toBeTruthy();
    expect(res.find(a => a.id === '2')).toBeFalsy();
  });
});


