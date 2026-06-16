const starts = [
  "💧 Drink water",
  "🌟 Stay hydrated",
  "🚀 Keep going",
  "❤️ Take care of yourself",
  "💪 Stay strong"
];

const ends = [
  "and stay healthy!",
  "for a better tomorrow!",
  "your body needs it!",
  "and keep shining!",
  "one sip at a time!",
  "you deserve good health!",
  "and feel refreshed!",
  "to boost your energy!"
];

function getRandomQuote() {
  return starts[Math.floor(Math.random() * starts.length)] +
         " " +
         ends[Math.floor(Math.random() * ends.length)];
}

function sendNotification() {
  new Notification("💧 HealthMate Reminder", {
    body: getRandomQuote(),
    icon: "assets/icons/icon-192.png"
  });
}

if ("Notification" in window) {
  Notification.requestPermission().then(permission => {
    if (permission === "granted") {

      // First notification immediately
      sendNotification();

      // Every 15 minutes
      setInterval(sendNotification, 15 * 60 * 1000);

      // Testing:
      //setInterval(sendNotification, 10000);
    }
  });
}