import { mockResidences } from '../data/mockResidences.js';

class ResidenceStore {
  constructor() {
    this.residences = [...mockResidences];
    this.categories = [...new Set(mockResidences.map(m => m.category))];
    this.subscribers = [];
  }

  // Get all residences
  getAll() {
    return this.residences;
  }

  // Get filtered residences by category
  getByCategory(category) {
    if (!category || category === 'all') return this.residences;
    return this.residences.filter(m => m.category === category);
  }

  // Search residences by text
  search(query) {
    if (!query) return this.residences;
    const lowerQuery = query.toLowerCase();
    return this.residences.filter(m =>
      m.title.toLowerCase().includes(lowerQuery) ||
      m.content.toLowerCase().includes(lowerQuery) ||
      m.location.toLowerCase().includes(lowerQuery) ||
      m.tags.some(t => t.toLowerCase().includes(lowerQuery))
    );
  }

  // Add a new residence (for the portfolio builder)
  addResidence(residenceData) {
    const newResidence = {
      id: `res_${Date.now()}`,
      date: new Date().toISOString().split('T')[0].replace(/-/g, '.'),
      ...residenceData
    };

    this.residences.unshift(newResidence); // Add to beginning
    this.notifySubscribers();
    return newResidence;
  }

  // Simple pub/sub pattern for UI updates
  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  notifySubscribers() {
    this.subscribers.forEach(callback => callback(this.residences));
  }
}

// Export a singleton instance
export const store = new ResidenceStore();
