import { mockMemories } from '../data/mockMemories.js';

class MemoryStore {
  constructor() {
    this.memories = [...mockMemories];
    this.categories = [...new Set(mockMemories.map(m => m.category))];
    this.subscribers = [];
  }

  // Get all memories
  getAll() {
    return this.memories;
  }

  // Get filtered memories by category
  getByCategory(category) {
    if (!category || category === 'all') return this.memories;
    return this.memories.filter(m => m.category === category);
  }

  // Search memories by text
  search(query) {
    if (!query) return this.memories;
    const lowerQuery = query.toLowerCase();
    return this.memories.filter(m =>
      m.title.toLowerCase().includes(lowerQuery) ||
      m.content.toLowerCase().includes(lowerQuery) ||
      m.tags.some(t => t.toLowerCase().includes(lowerQuery))
    );
  }

  // Add a new memory (for the create view)
  addMemory(memoryData) {
    const newMemory = {
      id: `mem_${Date.now()}`,
      date: new Date().toISOString().split('T')[0].replace(/-/g, '.'),
      ...memoryData
    };

    this.memories.unshift(newMemory); // Add to beginning
    this.notifySubscribers();
    return newMemory;
  }

  // Simple pub/sub pattern for UI updates
  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  notifySubscribers() {
    this.subscribers.forEach(callback => callback(this.memories));
  }
}

// Export a singleton instance
export const store = new MemoryStore();
