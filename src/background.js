'use strict';

// With background scripts you can communicate with popup
// and contentScript files.
// For more information on background script,
// See https://developer.chrome.com/extensions/background_pages

// Function to update extension icon
function updateIcon(tabId, isActive) {
  const iconPath = isActive 
    ? {
        "16": "icons/Vector-aktiv-16.png",
        "128": "icons/Vector-aktiv-128.png"
      }
    : {
        "16": "icons/Vector-inaktiv-16.png", 
        "128": "icons/Vector-inaktiv-128.png"
      };

  chrome.action.setIcon({
    tabId: tabId,
    path: iconPath
  });
}

// Function to open popup automatically
function openPopup(tabId) {
  chrome.action.openPopup();
}

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'GREETINGS') {
    const message = `Hi ${
      sender.tab ? 'Con' : 'Pop'
    }, my name is Bac. I am from Background. It's great to hear from you.`;

    // Log message coming from the `request` parameter
    console.log(request.payload.message);
    // Send a response message
    sendResponse({
      message,
    });
  }
  
  if (request.type === 'PAGE_STATUS') {
    const { isMaxbo, url, title } = request.payload;
    
    console.log(`Page status update: ${isMaxbo ? 'Maxbo' : 'Non-Maxbo'} - ${title}`);
    
    // Update icon based on whether it's a Maxbo site
    if (sender.tab) {
      updateIcon(sender.tab.id, isMaxbo);
      
      // Open popup automatically when on Maxbo site
      if (isMaxbo) {
        // Small delay to ensure page is fully loaded
        setTimeout(() => {
          openPopup(sender.tab.id);
        }, 500);
      }
    }
    
    sendResponse({ success: true });
  }
});

// Handle tab updates (when user navigates to a new page)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Only process when the page is fully loaded
  if (changeInfo.status === 'complete' && tab.url) {
    const isMaxbo = tab.url.toLowerCase().includes('maxbo');
    updateIcon(tabId, isMaxbo);
    
    // Open popup automatically when navigating to Maxbo site
    if (isMaxbo) {
      setTimeout(() => {
        openPopup(tabId);
      }, 500);
    }
  }
});

// Handle tab activation (when user switches between tabs)
chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab.url) {
      const isMaxbo = tab.url.toLowerCase().includes('maxbo');
      updateIcon(activeInfo.tabId, isMaxbo);
      
      // Open popup automatically when switching to Maxbo tab
      if (isMaxbo) {
        setTimeout(() => {
          openPopup(activeInfo.tabId);
        }, 500);
      }
    }
  });
});
