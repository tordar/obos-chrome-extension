'use strict';

// Content script file will run in the context of web page.
// With content script you can manipulate the web pages using
// Document Object Model (DOM).
// You can also pass information to the parent extension.

// We execute this script by making an entry in manifest.json file
// under `content_scripts` property

// For more information on Content Scripts,
// See https://developer.chrome.com/extensions/content_scripts

// Function to check if current page is a Maxbo website
function isMaxboWebsite() {
  const hostname = window.location.hostname.toLowerCase();
  return hostname.includes('maxbo') || 
         hostname.includes('maxbo.no') || 
         hostname.includes('maxbo.com');
}

// Function to notify background script about page status
function notifyPageStatus() {
  const isMaxbo = isMaxboWebsite();
  
  chrome.runtime.sendMessage({
    type: 'PAGE_STATUS',
    payload: {
      isMaxbo: isMaxbo,
      url: window.location.href,
      title: document.title
    }
  });
}

// Check page status when script loads
notifyPageStatus();

// Listen for navigation changes (for SPAs)
let currentUrl = window.location.href;
const observer = new MutationObserver(() => {
  if (window.location.href !== currentUrl) {
    currentUrl = window.location.href;
    // Small delay to ensure page is loaded
    setTimeout(notifyPageStatus, 100);
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Listen for popstate events (back/forward navigation)
window.addEventListener('popstate', () => {
  setTimeout(notifyPageStatus, 100);
});

// Listen for message
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'COUNT') {
    console.log(`Current count is ${request.payload.count}`);
  }

  // Send an empty response
  // See https://github.com/mozilla/webextension-polyfill/issues/130#issuecomment-531531890
  sendResponse({});
  return true;
});
