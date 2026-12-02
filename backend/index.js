const http = require('node:http');

const PORT = process.env.PORT || 3000;

/**
 * Send a JSON response with the given HTTP status code.
 * @param {http.ServerResponse} res
 * @param {number} statusCode
 * @param {object} payload
 */
function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

/**
 * Handle incoming HTTP requests.
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 */
function requestHandler(req, res) {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && pathname === '/health') {
    return sendJson(res, 200, {
      status: 'ok',
      service: 'job-application-agent',
    });
  }

  return sendJson(res, 404, { error: 'Not Found' });
}

/**
 * Create the HTTP server instance.
 * @returns {http.Server}
 */
function createServer() {
  return http.createServer(requestHandler);
}

if (require.main === module) {
  const server = createServer();
  let isShuttingDown = false;

  function shutdown(signal) {
    if (isShuttingDown) return;
    isShuttingDown = true;
    console.log(`Received ${signal}. Shutting down gracefully...`);

    server.close((err) => {
      if (err) {
        console.error('Error during server shutdown:', err);
        process.exit(1);
      }
      console.log('Server closed.');
      process.exit(0);
    });
  }

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  server.listen(PORT, () => {
    console.log(`job-application-agent listening on port ${PORT}`);
  });
}

module.exports = { createServer, requestHandler };
