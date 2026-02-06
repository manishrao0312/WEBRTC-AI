const fetch = require("node-fetch");
const redis = require("../config/redis");

exports.getMatches = async (req, res) => {
  const userId = req.userId;
  const cacheKey = `matches:${userId}`;

  // 1️⃣ CHECK CACHE
  const cached = await redis.get(cacheKey);
  if (cached) {
    return res.json({
      source: "cache",
      data: JSON.parse(cached)
    });
  }

  // 2️⃣ CACHE MISS → CALL PYTHON
  const response = await fetch(
    `http://localhost:8000/match/${userId}`
  );
  const data = await response.json();

  // 3️⃣ STORE IN REDIS (TTL = 60s)
  await redis.set(cacheKey, JSON.stringify(data), {
    EX: 60
  });

  res.json({
    source: "python",
    data
  });
};
