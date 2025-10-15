// Track tab activity times
let tabActivity = {};

// Initialize tab activity tracking
async function initializeTracking() {
  // Load existing activity data from storage
  const result = await chrome.storage.local.get('tabActivity');
  tabActivity = result.tabActivity || {};
  
  // Get all current tabs and mark them as active
  const tabs = await chrome.tabs.query({});
  const currentTime = Date.now();
  
  tabs.forEach(tab => {
    if (!tabActivity[tab.id]) {
      tabActivity[tab.id] = currentTime;
    }
  });
  
  // Save to storage
  await chrome.storage.local.set({ tabActivity });
}

// Update tab activity when tab is activated
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  tabActivity[activeInfo.tabId] = Date.now();
  await chrome.storage.local.set({ tabActivity });
});

// Update tab activity when tab is updated (e.g., user interacts with it)
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  // Only update if the tab content changed (user navigated) or became active
  if (changeInfo.status === 'complete' || changeInfo.url) {
    tabActivity[tabId] = Date.now();
    await chrome.storage.local.set({ tabActivity });
  }
});

// Track when a new tab is created
chrome.tabs.onCreated.addListener(async (tab) => {
  tabActivity[tab.id] = Date.now();
  await chrome.storage.local.set({ tabActivity });
});

// Clean up activity data when tabs are closed
chrome.tabs.onRemoved.addListener(async (tabId) => {
  delete tabActivity[tabId];
  await chrome.storage.local.set({ tabActivity });
});

// When a window gains focus, update the active tab
chrome.windows.onFocusChanged.addListener(async (windowId) => {
  if (windowId !== chrome.windows.WINDOW_ID_NONE) {
    try {
      const tabs = await chrome.tabs.query({ active: true, windowId: windowId });
      if (tabs.length > 0) {
        tabActivity[tabs[0].id] = Date.now();
        await chrome.storage.local.set({ tabActivity });
      }
    } catch (error) {
      console.error('Error updating tab activity on window focus:', error);
    }
  }
});

// Periodically clean up activity data for closed tabs (every 5 minutes)
setInterval(async () => {
  const tabs = await chrome.tabs.query({});
  const validTabIds = new Set(tabs.map(tab => tab.id));
  
  // Remove activity data for tabs that no longer exist
  Object.keys(tabActivity).forEach(tabId => {
    if (!validTabIds.has(parseInt(tabId))) {
      delete tabActivity[tabId];
    }
  });
  
  await chrome.storage.local.set({ tabActivity });
}, 5 * 60 * 1000); // 5 minutes

// Initialize on extension load
initializeTracking();
