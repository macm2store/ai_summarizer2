chrome.runtime.onInstalled.addListener(() => {
  console.log("AI Summarizer Extension installed");
});

// Context menu to summarize selected URL text
chrome.contextMenus.create({
  id: "summarizeText",
  title: "Summarize article from URL",
  contexts: ["selection"],
});

// Simple URL validator
function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

chrome.contextMenus.onClicked.addListener(async (info) => {
  if (info.menuItemId === "summarizeText") {
    const selectedUrl = info.selectionText;

    if (!isValidUrl(selectedUrl)) {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/128.png",
        title: "AI Summarizer",
        message: "⚠️ Please select a valid URL.",
      });
      return;
    }

    try {
      // Call RapidAPI summarizer using fetch
      const response = await fetch(
        `https://article-extractor-and-summarizer.p.rapidapi.com/summarize?url=${encodeURIComponent(
          selectedUrl
        )}&length=3`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-key": "76e24473b3mshb4a91b7a77793f0p117c53jsn1a193d75e0bb", // replace with your key
            "x-rapidapi-host": "article-extractor-and-summarizer.p.rapidapi.com",
          },
        }
      );

      const data = await response.json();
      const summary = data.summary || "No summary found";

      // Show result in Chrome notification
      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/128.png",
        title: "AI Summary",
        message: summary,
      });
    } catch (error) {
      console.error("Error summarizing:", error);

      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/128.png",
        title: "AI Summarizer",
        message: "❌ Failed to summarize. Check console.",
      });
    }
  }
});
