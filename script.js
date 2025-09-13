// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
    .then(reg => console.log('✅ Service Worker registered', reg))
    .catch(err => console.error('❌ SW registration failed', err));
}

// Example: Fetch a random joke
document.getElementById('fetchData').addEventListener('click', async () => {
  const jokeBox = document.getElementById('jokeBox');
  try {
    const res = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await res.json();
    jokeBox.innerHTML = `<strong>${data.setup}</strong><br>${data.punchline}`;
  } catch (err) {
    jokeBox.textContent = "⚠️ Failed to fetch joke (maybe offline?)";
  }
});

