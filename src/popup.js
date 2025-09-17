'use strict';

(function () {
  // Copy discount code functionality
  function setupCopyButton() {
    const copyBtn = document.getElementById('copyBtn');
    
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          // Copy the discount code
          await navigator.clipboard.writeText('110343');
          
          // Visual feedback
          const originalIcon = copyBtn.innerHTML;
          copyBtn.innerHTML = '<div class="copy-icon" style="background: #10b981;"></div>';
          
          setTimeout(() => {
            copyBtn.innerHTML = originalIcon;
          }, 1000);
          
        } catch (err) {
          console.error('Failed to copy discount code:', err);
          // Fallback for older browsers
          const textArea = document.createElement('textarea');
          textArea.value = '110343';
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
        }
      });
    }
  }

  // Initialize the popup
  document.addEventListener('DOMContentLoaded', () => {
    setupCopyButton();
  });

  // Communicate with background file by sending a message
  chrome.runtime.sendMessage(
    {
      type: 'GREETINGS',
      payload: {
        message: 'Hello, my name is Pop. I am from Popup.',
      },
    },
    (response) => {
      console.log(response.message);
    }
  );
})();
