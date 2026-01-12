require("dotenv").config();

const app = require("./app");
const connectDB = require("./database");

require("./utils/cpuMonitor");
require("./jobs/scheduledMessage.job");

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error(" Failed to start server");
    console.error(err.message || err);

    // Exit with failure so PM2/Docker can restart
    process.exit(1);
  }
})();
