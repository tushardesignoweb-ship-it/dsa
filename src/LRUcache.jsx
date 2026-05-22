import { useState } from 'react';
import React from 'react';

// LRU Cache implementation
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return null;
    
    // Remove and re-insert to mark as most recently used
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Remove least recently used (first element in Map)
      const lruKey = this.cache.keys().next().value;
      this.cache.delete(lruKey);
    }
    this.cache.set(key, value);
  }
}

// Create cache with capacity for 3 tabs
const tabCache = new LRUCache(3);

const TabbedInterface = () => {
  const [tabs, setTabs] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [tabCounter, setTabCounter] = useState(1);

  const openNewTab = () => {
    const newTabId = `tab-${tabCounter}`;
    const content = `Tab ${tabCounter} Content`;
    
    // Store content in cache
    tabCache.put(newTabId, content);
    
    setTabs([...tabs, { id: newTabId }]);
    setActiveTab(newTabId);
    setTabCounter(tabCounter + 1);
  };

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    // Accessing tab content marks it as recently used
    tabCache.get(tabId);
  };

  const closeTab = (tabId) => {
    const newTabs = tabs.filter(tab => tab.id !== tabId);
    setTabs(newTabs);
    if (activeTab === tabId) {
      setActiveTab(newTabs[0]?.id || null);
    }
  };

  const getCacheContents = () => {
    return Array.from(tabCache.cache.entries()).map(([key, value]) => ({
      key,
      value
    }));
  };

  return (
    <div className="tabbed-interface">
      <button onClick={openNewTab}>Open New Tab</button>
      
      <div className="tabs">
        {tabs.map(tab => (
          <div key={tab.id} className={`tab ${activeTab === tab.id ? 'active' : ''}`}>
            <span onClick={() => switchTab(tab.id)}>{tab.id}</span>
            <button onClick={() => closeTab(tab.id)}>×</button>
          </div>
        ))}
      </div>

      <div className="tab-content">
        {activeTab && (
          <div>
            <h3>{tabCache.get(activeTab) || 'Content Expired - Reloaded'}</h3>
            <p>Last loaded: {new Date().toLocaleTimeString()}</p>
          </div>
        )}
      </div>

      <div className="cache-status">
        <h4>Current Cache Contents (LRU to MRU):</h4>
        <ul>
          {getCacheContents().map((entry, index) => (
            <li key={entry.key}>
              {index + 1}. {entry.key} - {entry.value}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TabbedInterface;