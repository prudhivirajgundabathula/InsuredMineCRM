const THRESHOLD = Number(process.env.CPU_THRESHOLD || 70);

let lastUsage = process.cpuUsage();
let lastTime = Date.now();

setInterval(() => {
  const currentUsage = process.cpuUsage(lastUsage);
  const now = Date.now();

  const elapsedMs = now - lastTime;

  // convert microseconds → %
  const cpuPercent =
    ((currentUsage.user + currentUsage.system) / 1000) /
    elapsedMs *
    100;

  console.log(`CPU Usage: ${cpuPercent.toFixed(2)}%`);

  if (cpuPercent >= THRESHOLD) {
    console.error("CPU threshold exceeded. Restarting...");
    process.exit(1);
  }

  lastUsage = process.cpuUsage();
  lastTime = now;
}, 3000);
