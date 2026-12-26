const path = require("path");
const fs = require("fs");
const fsp = fs.promises;
require("dotenv").config({ path: path.join(__dirname, ".env") });
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173"
}));

app.use(express.json({ limit: "20kb" }));

const handleLeadSubmission = async (req, res) => {
  try {
    const { name, phone, email, message, source } = req.body || {};

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof phone !== "string" ||
      !phone.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Name and phone are required."
      });
    }

    const enterpriseId = process.env.TELECRM_ENTERPRISE_ID;
    const token = process.env.TELECRM_ASYNC_TOKEN;

    if (!enterpriseId || !token) {
      return res.status(500).json({
        success: false,
        message: "TeleCRM is not configured."
      });
    }

    const fields = {
      name: name.trim(),
      phone: phone.trim()
    };

    if (typeof email === "string" && email.trim()) {
      fields.email = email.trim();
    }

    // Include only if "message" is a valid field API name
    // in your TeleCRM workspace.
    if (typeof message === "string" && message.trim()) {
      fields.message = message.trim();
    }

    if (typeof source === "string" && source.trim()) {
      fields.source = source.trim();
    }

    const url =
      `https://next-api.telecrm.in/enterprise/` +
      `${encodeURIComponent(enterpriseId)}/autoupdatelead`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ fields }),
      signal: AbortSignal.timeout(15000)
    });

    const body = await response.text();
    let result;

    try {
      result = JSON.parse(body);
    } catch {
      result = {};
    }

    if (!response.ok || result.status === "Error") {
      console.error("TeleCRM request failed:", response.status, body);
      return res.status(502).json({
        success: false,
        message: "TeleCRM could not process the enquiry."
      });
    }

    return res.json({
      success: true,
      message: "Enquiry sent to TeleCRM."
    });
  } catch (error) {
    console.error("TeleCRM integration error:", error.message);

    return res.status(502).json({
      success: false,
      message: "Unable to submit the enquiry."
    });
  }
};

app.post("/api/telecrm/leads", handleLeadSubmission);
app.post("/api/leads", handleLeadSubmission);

// ============================================================================
// BLOG VIEW COUNTER (Persistent JSON Store with Atomic Writes)
// ============================================================================

const BLOG_VIEWS_DB_PATH =
  process.env.BLOG_VIEWS_DB_PATH ||
  path.join(__dirname, "data", "blog-views.json");

let blogViewsCache = {};
let blogViewsWriteChain = Promise.resolve();

function loadBlogViewsSync() {
  try {
    const dir = path.dirname(BLOG_VIEWS_DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (fs.existsSync(BLOG_VIEWS_DB_PATH)) {
      const raw = fs.readFileSync(BLOG_VIEWS_DB_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        blogViewsCache = Object.fromEntries(
          Object.entries(parsed).filter(
            ([k, v]) => typeof k === "string" && typeof v === "number" && Number.isFinite(v) && v >= 0
          )
        );
      }
    }
  } catch (err) {
    console.error("Failed to load blog views store:", err.message);
    blogViewsCache = {};
  }
}

function persistBlogViews() {
  const snapshot = JSON.stringify(blogViewsCache, null, 2);
  blogViewsWriteChain = blogViewsWriteChain
    .then(async () => {
      const dir = path.dirname(BLOG_VIEWS_DB_PATH);
      await fsp.mkdir(dir, { recursive: true });
      const tmpPath = `${BLOG_VIEWS_DB_PATH}.tmp`;
      await fsp.writeFile(tmpPath, snapshot, "utf8");
      await fsp.rename(tmpPath, BLOG_VIEWS_DB_PATH);
    })
    .catch((err) => {
      console.error("Failed to persist blog views:", err.message);
    });
  return blogViewsWriteChain;
}

loadBlogViewsSync();

app.get("/api/blogs/views", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  return res.json({
    success: true,
    views: blogViewsCache
  });
});

app.post("/api/blogs/:id/view", async (req, res) => {
  const rawId = req.params && req.params.id;
  if (typeof rawId !== "string" || !/^[a-zA-Z0-9_-]{1,200}$/.test(rawId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid blog identifier."
    });
  }

  const current = Number(blogViewsCache[rawId] || 0);
  const next = current + 1;
  blogViewsCache[rawId] = next;

  await persistBlogViews();

  return res.json({
    success: true,
    id: rawId,
    views: next
  });
});

// In Railway production, Nginx listens on PORT (8080) and proxies /api to port 5000
const port = process.env.SERVER_PORT || 5000;

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
