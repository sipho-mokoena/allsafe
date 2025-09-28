export default defineContentScript({
  matches: ["<all_urls>"],
  runAt: "document_end",

  main() {
    console.log("AllSafe Content Script loaded");

    // Listen for messages from background script
    browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === "checkLink") {
        checkLinkSafety(message.url);
      }
    });

    // Function to check link safety and show result
    async function checkLinkSafety(url: string) {
      try {
        // Send message to background script for checking
        const result = await browser.runtime.sendMessage({
          action: "checkUrlSafety",
          url: url,
        });

        // Show result near the link
        showResultNearLink(url, result);
      } catch (error) {
        console.error("Error checking link safety:", error);
      }
    }

    // Function to show result near the link
    function showResultNearLink(
      url: string,
      result: { isSafe: boolean; message: string },
    ) {
      // Create notification element
      const notification = document.createElement("div");
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        padding: 15px;
        border-radius: 8px;
        font-family: Arial, sans-serif;
        font-size: 14px;
        max-width: 300px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        border: 1px solid ${result.isSafe ? "#bbf7d0" : "#fecaca"};
        background-color: ${result.isSafe ? "#dcfce7" : "#fee2e2"};
        color: ${result.isSafe ? "#166534" : "#991b1b"};
      `;

      notification.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <strong>AllSafe Cybersecurity</strong>
            <p style="margin: 8px 0 0 0;">${result.message}</p>
            <p style="margin: 8px 0 0 0; font-size: 12px; opacity: 0.8;">URL: ${url}</p>
          </div>
          <button id="close-notification" style="
            background: none;
            border: none;
            font-size: 18px;
            cursor: pointer;
            padding: 0;
            margin: 0;
            line-height: 1;
            color: inherit;
          ">&times;</button>
        </div>
      `;

      document.body.appendChild(notification);

      // Add close functionality
      const closeBtn = notification.querySelector("#close-notification");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          document.body.removeChild(notification);
        });
      }

      // Auto-remove after 10 seconds
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 10000);
    }
  },
});
