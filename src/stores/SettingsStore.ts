import {makeAutoObservable} from 'mobx';
import {SettingsState, TemperatureUnit} from '../types';

export class SettingsStore {
  state: SettingsState = {
    temperatureUnit: 'metric',
    preferredCategories: ['general'],
  };

  constructor() {
    makeAutoObservable(this);
  }

  setTemperatureUnit(unit: TemperatureUnit) {
    this.state.temperatureUnit = unit;
  }

  toggleCategory(category: string) {
    const set = new Set(this.state.preferredCategories);
    if (set.has(category)) {
      set.delete(category);
    } else {
      set.add(category);
    }
    this.state.preferredCategories = Array.from(set);
    
    // Ensure at least one category is selected
    if (this.state.preferredCategories.length === 0) {
      this.state.preferredCategories = ['general'];
    }
  }
}

export const settingsStore = new SettingsStore();



