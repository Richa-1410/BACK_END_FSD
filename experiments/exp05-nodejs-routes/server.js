import http from 'http';

const PORT = Number(process.env.PORT) || 3001;

let items = [
  { id: 1, name: 'Node.js Handbook' },
  { id: 2, name: 'MongoDB Guide' }
];
let nextId = 3;

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;
  const itemMatch = pathname.match(/^\/items\/(\d+)$/);

  try {
    // GET /items
    if (req.method === 'GET' && pathname === '/items') {
      return sendJson(res, 200, items);
    }

    // GET /items/:id
    if (req.method === 'GET' && itemMatch) {
      const id = Number(itemMatch[1]);
      const item = items.find((entry) => entry.id === id);
      if (!item) return sendJson(res, 404, { error: 'Item not found' });
      return sendJson(res, 200, item);
    }

    // POST /items
    if (req.method === 'POST' && pathname === '/items') {
      const body = await parseJsonBody(req);
      if (!body.name) {
        return sendJson(res, 400, { error: 'Field "name" is required' });
      }
      const created = { id: nextId++, name: body.name };
      items.push(created);
      return sendJson(res, 201, created);
    }

    // PUT /items/:id
    if (req.method === 'PUT' && itemMatch) {
      const id = Number(itemMatch[1]);
      const item = items.find((entry) => entry.id === id);
      if (!item) return sendJson(res, 404, { error: 'Item not found' });

      const body = await parseJsonBody(req);
      if (!body.name) {
        return sendJson(res, 400, { error: 'Field "name" is required' });
      }
      item.name = body.name;
      return sendJson(res, 200, item);
    }

    // DELETE /items/:id
    if (req.method === 'DELETE' && itemMatch) {
      const id = Number(itemMatch[1]);
      const index = items.findIndex((entry) => entry.id === id);
      if (index === -1) return sendJson(res, 404, { error: 'Item not found' });

      const [deleted] = items.splice(index, 1);
      return sendJson(res, 200, { message: 'Item deleted', deleted });
    }

    return sendJson(res, 404, { error: 'Route not found' });
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`Node.js CRUD routes server listening on http://localhost:${PORT}`);
});
