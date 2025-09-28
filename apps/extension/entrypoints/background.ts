export default defineBackground(() => {
  console.log("AllSafe Cybersecurity Extension loaded", { id: browser.runtime.id });

  // Create context menu item for link checking
  browser.contextMenus.create({
    id: "checkLinkSafety",
    title: "Check Link Safety with AllSafe",
    contexts: ["link"],
  });

  // Handle context menu clicks
  browser.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "checkLinkSafety" && info.linkUrl) {
      // Send message to content script to show result
      if (tab?.id) {
        browser.tabs.sendMessage(tab.id, {
          action: "checkLink",
          url: info.linkUrl,
        });
      }
    }
  });

  // Listen for messages from content script
  browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "checkUrlSafety") {
      // Simple validation for demo purposes
      const url = message.url;
      const isSuspicious = url.includes("phishing") || url.includes("malware") || 
                          url.includes("scam") || !url.startsWith("https://");
      
      const result = isSuspicious 
        ? { isSafe: false, message: "⚠️ This link appears suspicious!" }
        : { isSafe: true, message: "✅ This link appears safe." };
      
      sendResponse(result);
    }
  });
});