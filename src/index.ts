
import {app} from "./app.js";

const PORT = 3000;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}!! yay!`);
  console.log(`📝 Try: http://localhost:${PORT}/health`);
});

