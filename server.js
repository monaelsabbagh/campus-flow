import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, "campus-flow.json");
const PORT = Number(process.env.PORT) || 5173;
const isProd = process.env.NODE_ENV === "production";

async function loadSeedData() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      courses: Array.isArray(parsed.courses) ? parsed.courses : [],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      profile: {
        id: "1",
        theme: "light",
        ...(parsed.profile && typeof parsed.profile === "object"
          ? parsed.profile
          : {}),
      },
    };
  } catch (err) {
    console.warn(
      "[server] Failed to load campus-flow.json, starting with empty store:",
      err.message,
    );
    return {
      courses: [],
      tasks: [],
      profile: {
        id: "1",
        name: "Student Member",
        email: "student@campusflow.edu",
        major: "Computer Science",
        semester: "Fall 2026",
        theme: "light",
      },
    };
  }
}

let writeQueue = Promise.resolve();

function saveData(db) {
  const snapshot = JSON.stringify(db, null, 2) + "\n";
  writeQueue = writeQueue
    .catch(() => {})
    .then(async () => {
      const tmpFile = `${DATA_FILE}.tmp`;
      await fs.writeFile(tmpFile, snapshot, "utf-8");
      await fs.rename(tmpFile, DATA_FILE);
    });
  return writeQueue;
}

function nextId(items) {
  const numericIds = items
    .map((item) => Number(item.id))
    .filter((n) => Number.isFinite(n));
  const max = numericIds.length ? Math.max(...numericIds) : 0;
  return String(max + 1);
}

async function startServer() {
  const db = await loadSeedData();
  const app = express();

  app.use(express.json());

  // Courses API
  app.get("/api/courses", (_req, res) => {
    res.json(db.courses);
  });

  app.get("/api/courses/:id", (req, res) => {
    const course = db.courses.find(
      (c) => String(c.id) === String(req.params.id),
    );
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  });

  app.post("/api/courses", async (req, res, next) => {
    try {
      const payload = req.body && typeof req.body === "object" ? req.body : {};
      const course = {
        ...payload,
        id: payload.id != null ? String(payload.id) : nextId(db.courses),
      };
      db.courses.push(course);
      await saveData(db);
      res.status(201).json(course);
    } catch (err) {
      next(err);
    }
  });

  app.put("/api/courses/:id", async (req, res, next) => {
    try {
      const idx = db.courses.findIndex(
        (c) => String(c.id) === String(req.params.id),
      );
      if (idx === -1)
        return res.status(404).json({ message: "Course not found" });
      const updated = { ...req.body, id: String(req.params.id) };
      db.courses[idx] = updated;
      await saveData(db);
      res.json(updated);
    } catch (err) {
      next(err);
    }
  });

  app.patch("/api/courses/:id", async (req, res, next) => {
    try {
      const idx = db.courses.findIndex(
        (c) => String(c.id) === String(req.params.id),
      );
      if (idx === -1)
        return res.status(404).json({ message: "Course not found" });
      const updated = {
        ...db.courses[idx],
        ...req.body,
        id: String(req.params.id),
      };
      db.courses[idx] = updated;
      await saveData(db);
      res.json(updated);
    } catch (err) {
      next(err);
    }
  });

  app.delete("/api/courses/:id", async (req, res, next) => {
    try {
      const idx = db.courses.findIndex(
        (c) => String(c.id) === String(req.params.id),
      );
      if (idx === -1)
        return res.status(404).json({ message: "Course not found" });
      const [removed] = db.courses.splice(idx, 1);
      await saveData(db);
      res.json(removed);
    } catch (err) {
      next(err);
    }
  });

  // Tasks API
  app.get("/api/tasks", (req, res) => {
    let results = db.tasks;
    if (req.query.courseId !== undefined) {
      results = results.filter(
        (t) => String(t.courseId) === String(req.query.courseId),
      );
    }
    if (req.query.status !== undefined) {
      results = results.filter(
        (t) => String(t.status) === String(req.query.status),
      );
    }
    if (req.query.priority !== undefined) {
      results = results.filter(
        (t) => String(t.priority) === String(req.query.priority),
      );
    }
    res.json(results);
  });

  app.get("/api/tasks/:id", (req, res) => {
    const task = db.tasks.find((t) => String(t.id) === String(req.params.id));
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  });

  app.post("/api/tasks", async (req, res, next) => {
    try {
      const payload = req.body && typeof req.body === "object" ? req.body : {};
      const task = {
        ...payload,
        id: payload.id != null ? String(payload.id) : nextId(db.tasks),
        updatedAt: payload.updatedAt || new Date().toISOString(),
      };
      db.tasks.push(task);
      await saveData(db);
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  });

  app.put("/api/tasks/:id", async (req, res, next) => {
    try {
      const idx = db.tasks.findIndex(
        (t) => String(t.id) === String(req.params.id),
      );
      if (idx === -1)
        return res.status(404).json({ message: "Task not found" });
      const updated = {
        ...req.body,
        id: String(req.params.id),
        updatedAt: req.body?.updatedAt || new Date().toISOString(),
      };
      db.tasks[idx] = updated;
      await saveData(db);
      res.json(updated);
    } catch (err) {
      next(err);
    }
  });

  app.patch("/api/tasks/:id", async (req, res, next) => {
    try {
      const idx = db.tasks.findIndex(
        (t) => String(t.id) === String(req.params.id),
      );
      if (idx === -1)
        return res.status(404).json({ message: "Task not found" });
      const updated = {
        ...db.tasks[idx],
        ...req.body,
        id: String(req.params.id),
        updatedAt: req.body?.updatedAt || new Date().toISOString(),
      };
      db.tasks[idx] = updated;
      await saveData(db);
      res.json(updated);
    } catch (err) {
      next(err);
    }
  });

  app.delete("/api/tasks/:id", async (req, res, next) => {
    try {
      const idx = db.tasks.findIndex(
        (t) => String(t.id) === String(req.params.id),
      );
      if (idx === -1)
        return res.status(404).json({ message: "Task not found" });
      const [removed] = db.tasks.splice(idx, 1);
      await saveData(db);
      res.json(removed);
    } catch (err) {
      next(err);
    }
  });

  // Profile API
  app.get("/api/profile", (_req, res) => {
    res.json(db.profile);
  });

  app.get("/api/profile/:id", (req, res) => {
    if (String(db.profile.id) !== String(req.params.id)) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.json(db.profile);
  });

  app.post("/api/profile", async (req, res, next) => {
    try {
      const payload = req.body && typeof req.body === "object" ? req.body : {};
      db.profile = {
        ...db.profile,
        ...payload,
        id: String(payload.id || db.profile.id || "1"),
      };
      await saveData(db);
      res.status(201).json(db.profile);
    } catch (err) {
      next(err);
    }
  });

  app.put("/api/profile", async (req, res, next) => {
    try {
      const payload = req.body && typeof req.body === "object" ? req.body : {};
      db.profile = {
        ...db.profile,
        ...payload,
        id: String(payload.id || db.profile.id || "1"),
      };
      await saveData(db);
      res.json(db.profile);
    } catch (err) {
      next(err);
    }
  });

  app.patch("/api/profile", async (req, res, next) => {
    try {
      const payload = req.body && typeof req.body === "object" ? req.body : {};
      db.profile = {
        ...db.profile,
        ...payload,
        id: String(payload.id || db.profile.id || "1"),
      };
      await saveData(db);
      res.json(db.profile);
    } catch (err) {
      next(err);
    }
  });

  app.put("/api/profile/:id", async (req, res, next) => {
    try {
      const payload = req.body && typeof req.body === "object" ? req.body : {};
      db.profile = {
        ...db.profile,
        ...payload,
        id: String(req.params.id || "1"),
      };
      await saveData(db);
      res.json(db.profile);
    } catch (err) {
      next(err);
    }
  });

  app.patch("/api/profile/:id", async (req, res, next) => {
    try {
      const payload = req.body && typeof req.body === "object" ? req.body : {};
      db.profile = {
        ...db.profile,
        ...payload,
        id: String(req.params.id || "1"),
      };
      await saveData(db);
      res.json(db.profile);
    } catch (err) {
      next(err);
    }
  });

  // Catch-all 404 for unknown API routes
  app.use("/api", (_req, res) => {
    res.status(404).json({ message: "API route not found" });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, "dist");
    app.use(express.static(distDir));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Campus Flow server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
