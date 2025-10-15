// Utility function to extract domain from URL
function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    // Handle special chrome:// and other internal URLs
    if (urlObj.protocol === 'chrome:' || urlObj.protocol === 'chrome-extension:' || urlObj.protocol === 'edge:') {
      return `${urlObj.protocol}//`;
    }
    return urlObj.hostname;
  } catch (error) {
    return 'invalid-url';
  }
}

// Format time difference in human-readable format
function formatTimeDiff(minutes) {
  if (minutes < 60) {
    return `${Math.floor(minutes)}m`;
  }
  const hours = Math.floor(minutes / 60);
  return `${hours}h ${Math.floor(minutes % 60)}m`;
}

// Group tabs by domain
function groupTabsByDomain(tabs) {
  const groups = {};
  
  tabs.forEach(tab => {
    const domain = extractDomain(tab.url);
    if (!groups[domain]) {
      groups[domain] = [];
    }
    groups[domain].push(tab);
  });
  
  return groups;
}

// Display grouped tabs
function displayGroupedTabs(groups) {
  const container = document.getElementById('groupedTabs');
  container.innerHTML = '';
  
  const sortedDomains = Object.keys(groups).sort();
  
  if (sortedDomains.length === 0) {
    container.innerHTML = '<p class="empty-message">No tabs to display</p>';
    return;
  }
  
  sortedDomains.forEach(domain => {
    const tabs = groups[domain];
    const groupDiv = document.createElement('div');
    groupDiv.className = 'tab-group';
    
    const header = document.createElement('div');
    header.className = 'group-header';
    header.innerHTML = `
      <span>${domain}</span>
      <span class="tab-count">${tabs.length}</span>
    `;
    groupDiv.appendChild(header);
    
    tabs.forEach(tab => {
      const tabItem = document.createElement('div');
      tabItem.className = 'tab-item';
      
      const tabTitle = document.createElement('div');
      tabTitle.className = 'tab-title';
      tabTitle.textContent = tab.title || 'Untitled';
      tabTitle.title = tab.title; // Full title on hover
      tabTitle.addEventListener('click', () => {
        chrome.tabs.update(tab.id, { active: true });
        chrome.windows.update(tab.windowId, { focused: true });
      });
      
      tabItem.appendChild(tabTitle);
      groupDiv.appendChild(tabItem);
    });
    
    container.appendChild(groupDiv);
  });
}

// Display inactive tabs
async function displayInactiveTabs() {
  const container = document.getElementById('inactiveTabs');
  const INACTIVITY_THRESHOLD = 30 * 60 * 1000; // 30 minutes in milliseconds
  const currentTime = Date.now();
  
  // Get tab activity data from storage
  const result = await chrome.storage.local.get('tabActivity');
  const tabActivity = result.tabActivity || {};
  
  // Get all tabs
  const tabs = await chrome.tabs.query({});
  
  const inactiveTabs = [];
  
  tabs.forEach(tab => {
    const lastActive = tabActivity[tab.id] || currentTime;
    const inactiveTime = currentTime - lastActive;
    
    if (inactiveTime >= INACTIVITY_THRESHOLD) {
      inactiveTabs.push({
        ...tab,
        inactiveMinutes: inactiveTime / 60000
      });
    }
  });
  
  container.innerHTML = '';
  
  if (inactiveTabs.length === 0) {
    container.innerHTML = '<p class="empty-message">No inactive tabs found</p>';
    return;
  }
  
  // Sort by inactivity time (most inactive first)
  inactiveTabs.sort((a, b) => b.inactiveMinutes - a.inactiveMinutes);
  
  inactiveTabs.forEach(tab => {
    const tabItem = document.createElement('div');
    tabItem.className = 'tab-item';
    
    const tabTitle = document.createElement('div');
    tabTitle.className = 'tab-title';
    tabTitle.textContent = tab.title || 'Untitled';
    tabTitle.title = tab.title;
    
    const inactiveTime = document.createElement('span');
    inactiveTime.className = 'inactive-time';
    inactiveTime.textContent = formatTimeDiff(tab.inactiveMinutes);
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-btn';
    closeBtn.textContent = 'Close';
    closeBtn.addEventListener('click', async () => {
      await chrome.tabs.remove(tab.id);
      tabItem.remove();
      
      // If no more inactive tabs, show empty message
      if (container.children.length === 0) {
        container.innerHTML = '<p class="empty-message">No inactive tabs found</p>';
      }
    });
    
    tabItem.appendChild(tabTitle);
    tabItem.appendChild(inactiveTime);
    tabItem.appendChild(closeBtn);
    container.appendChild(tabItem);
  });
}

// Save all tabs to storage
async function saveAllTabs() {
  const tabs = await chrome.tabs.query({});
  
  const tabData = tabs.map(tab => ({
    url: tab.url,
    title: tab.title
  })).filter(tab => {
    // Filter out chrome:// and other invalid URLs
    return !tab.url.startsWith('chrome://') && 
           !tab.url.startsWith('chrome-extension://') &&
           !tab.url.startsWith('edge://');
  });
  
  await chrome.storage.local.set({ savedTabs: tabData });
  alert(`✅ Saved ${tabData.length} tabs successfully!`);
}

// Restore saved tabs
async function restoreSavedTabs() {
  const result = await chrome.storage.local.get('savedTabs');
  const savedTabs = result.savedTabs || [];
  
  if (savedTabs.length === 0) {
    alert('⚠️ No saved tabs found!');
    return;
  }
  
  // Open each saved tab
  for (const tab of savedTabs) {
    await chrome.tabs.create({ url: tab.url, active: false });
  }
  
  alert(`✅ Restored ${savedTabs.length} tabs!`);
}

// Initialize popup
async function initializePopup() {
  // Get all tabs and display them grouped by domain
  const tabs = await chrome.tabs.query({});
  const groups = groupTabsByDomain(tabs);
  displayGroupedTabs(groups);
  
  // Display inactive tabs
  await displayInactiveTabs();
  
  // Setup event listeners
  document.getElementById('saveTabs').addEventListener('click', saveAllTabs);
  document.getElementById('restoreTabs').addEventListener('click', restoreSavedTabs);
}

// Run initialization when popup opens
document.addEventListener('DOMContentLoaded', initializePopup);
