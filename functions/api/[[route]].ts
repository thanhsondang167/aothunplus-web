import { Hono } from 'hono'
import { handle } from 'hono/cloudflare-pages'

// Cloudflare D1 Database Binding
type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>().basePath('/api')

// Helper to convert ArrayBuffer to Base64 (for Cloudflare Workers)
function arrayBufferToBase64(buffer: ArrayBuffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

// --- Settings Routes ---
app.get('/settings', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM settings').all()
    const settingsObj: any = {}
    const categorySeoObj: any = {}
    const workflowStepsArr: any[] = []
    
    for (const curr of (results as any[])) {
      if (curr.key.startsWith('categorySeo_')) {
        const catId = curr.key.replace('categorySeo_', '');
        try {
          categorySeoObj[catId] = JSON.parse(curr.value);
        } catch (e) {
          console.error(`Failed to parse categorySeo for ${catId}`);
        }
      } else if (curr.key.startsWith('workflowStep_')) {
        const index = parseInt(curr.key.replace('workflowStep_', ''));
        try {
          workflowStepsArr[index] = JSON.parse(curr.value);
        } catch (e) {
          console.error(`Failed to parse workflowStep at index ${index}`);
        }
      } else {
        settingsObj[curr.key] = curr.value
      }
    }
    
    if (Object.keys(categorySeoObj).length > 0) {
      settingsObj.categorySeo = JSON.stringify(categorySeoObj);
    }
    
    if (workflowStepsArr.length > 0) {
      // Filter out any empty slots if they exist
      settingsObj.workflowSteps = JSON.stringify(workflowStepsArr.filter(Boolean));
    }
    
    return c.json(settingsObj)
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

app.put('/settings', async (c) => {
  try {
    const settings = await c.req.json()
    const stmts = []
    
    for (const [key, value] of Object.entries(settings)) {
      if (key === 'categorySeo' && typeof value === 'string') {
        try {
          const categorySeoObj = JSON.parse(value);
          for (const [catId, catData] of Object.entries(categorySeoObj)) {
            const catKey = `categorySeo_${catId}`;
            const catValue = JSON.stringify(catData);
            stmts.push(
              c.env.DB.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = ?').bind(catKey, catValue, catValue)
            )
          }
        } catch (e) {
          console.error('Failed to parse categorySeo during save');
        }
      } else if (key === 'workflowSteps' && typeof value === 'string') {
        try {
          const workflowStepsArr = JSON.parse(value);
          if (Array.isArray(workflowStepsArr)) {
            // First, delete all existing workflow steps to handle deletions
            stmts.push(
              c.env.DB.prepare("DELETE FROM settings WHERE key LIKE 'workflowStep_%'")
            );
            // Then insert the new ones
            workflowStepsArr.forEach((step, index) => {
              const stepKey = `workflowStep_${index}`;
              const stepValue = JSON.stringify(step);
              stmts.push(
                c.env.DB.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = ?').bind(stepKey, stepValue, stepValue)
              )
            });
          }
        } catch (e) {
          console.error('Failed to parse workflowSteps during save');
        }
      } else {
        stmts.push(
          c.env.DB.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = ?').bind(key, value, value)
        )
      }
    }
    
    // Execute sequentially to avoid 1MB batch limit
    for (const stmt of stmts) {
      await stmt.run();
    }
    
    return c.json({ success: true })
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

// --- Products Routes ---
app.get('/products', async (c) => {
  const category = c.req.query('category')
  const isFeatured = c.req.query('isFeatured')
  let results;
  
  if (category) {
    results = (await c.env.DB.prepare('SELECT * FROM products WHERE category = ? ORDER BY id DESC').bind(category).all()).results
  } else if (isFeatured === 'true') {
    results = (await c.env.DB.prepare('SELECT * FROM products WHERE isFeatured = 1 ORDER BY id DESC').all()).results
  } else {
    results = (await c.env.DB.prepare('SELECT * FROM products ORDER BY id DESC').all()).results
  }
  return c.json(results)
})

app.post('/products', async (c) => {
  const { title, desc, img, category, isFeatured } = await c.req.json()
  const result = await c.env.DB.prepare('INSERT INTO products (title, desc, img, category, isFeatured) VALUES (?, ?, ?, ?, ?) RETURNING id').bind(title, desc, img, category, isFeatured ? 1 : 0).first()
  return c.json({ id: result?.id, title, desc, img, category, isFeatured })
})

app.put('/products/:id', async (c) => {
  const id = c.req.param('id')
  const { title, desc, img, category, isFeatured } = await c.req.json()
  await c.env.DB.prepare('UPDATE products SET title = ?, desc = ?, img = ?, category = ?, isFeatured = ? WHERE id = ?').bind(title, desc, img, category, isFeatured ? 1 : 0, id).run()
  return c.json({ success: true })
})

app.delete('/products/:id', async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM products WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

// --- News Routes ---
app.get('/news', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM news ORDER BY createdAt DESC').all()
  return c.json(results)
})

app.get('/news/:slug', async (c) => {
  const slug = c.req.param('slug')
  const article = await c.env.DB.prepare('SELECT * FROM news WHERE slug = ?').bind(slug).first()
  if (!article) return c.json({ error: 'News not found' }, 404)
  return c.json(article)
})

app.post('/news', async (c) => {
  const { title, slug, excerpt, content, img } = await c.req.json()
  try {
    const result = await c.env.DB.prepare('INSERT INTO news (title, slug, excerpt, content, img) VALUES (?, ?, ?, ?, ?) RETURNING id').bind(title, slug, excerpt, content, img).first()
    return c.json({ id: result?.id, title, slug, excerpt, content, img })
  } catch (e: any) {
    return c.json({ error: e.message }, 500)
  }
})

app.put('/news/:id', async (c) => {
  const id = c.req.param('id')
  const { title, slug, excerpt, content, img } = await c.req.json()
  await c.env.DB.prepare('UPDATE news SET title = ?, slug = ?, excerpt = ?, content = ?, img = ? WHERE id = ?').bind(title, slug, excerpt, content, img, id).run()
  return c.json({ success: true })
})

app.delete('/news/:id', async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM news WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

// --- Upload Route ---
app.post('/upload', async (c) => {
  const body = await c.req.parseBody()
  const image = body['image'] as File
  if (!image) return c.json({ error: 'No image provided' }, 400)
  
  const arrayBuffer = await image.arrayBuffer()
  const base64 = arrayBufferToBase64(arrayBuffer)
  const base64Image = `data:${image.type};base64,${base64}`
  
  return c.json({ url: base64Image, id: Date.now().toString() })
})

export const onRequest = handle(app)
