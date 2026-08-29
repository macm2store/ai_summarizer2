// background.js

// When the extension is first installed/updated:
chrome.runtime.onInstalled.addListener(() => {
    // Create a right-click context menu item
    chrome.contextMenus.create({
      id: "summarize-selection",
      title: "Summarize selected text",
      contexts: ["selection"], // only show when user selects text
    });
  });
  
  // When the user clicks our context menu
  chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId === "summarize-selection") {
      const selectedText = info.selectionText;
  
      if (!selectedText) return;
  
      try {
        // For now, we’ll just show the selected text in a notification.
        // Later, we will replace this with a fetch call to RapidAPI (via proxy).
        chrome.notifications.create({
          type: "basic",
          iconUrl: "icons/48.png",
          title: "AI Summarizer",
          message: "You selected:\n" + selectedText.slice(0, 200),
        });
      } catch (err) {
        console.error("Error in background script:", err);
      }
    }
  });
  