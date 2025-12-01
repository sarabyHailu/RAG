
// let embedder;
// let pipeline; // dynamic import pipeline function

// // Load the @xenova/transformers pipeline dynamically
// async function loadEmbedder() {
//   if (!pipeline) {
//     ({ pipeline } = await import("@xenova/transformers"));
//     // Use a small embedding model
//     embedder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
//   }
// }

// // Convert text to vector embedding
// async function embed(text) {
//   await loadEmbedder();
//   const output = await embedder(text);
//   return output.data[0]; // output.data is [1, embeddingSize]
// }

// // Cosine similarity between two vectors
// function cosineSimilarity(a, b) {
//   let dot = 0, aMag = 0, bMag = 0;
//   for (let i = 0; i < a.length; i++) {
//     dot += a[i] * b[i];
//     aMag += a[i] ** 2;
//     bMag += b[i] ** 2;
//   }
//   return dot / (Math.sqrt(aMag) * Math.sqrt(bMag));
// }

// // Retrieve top 3 relevant documents based on semantic similarity
// // async function retrieveRelevantDocs(query) {
// //   const queryEmbedding = await embed(query);

// //   const results = [];
// //   for (const doc of mineralData) {
// //     const text = `${doc.name}. ${doc.properties || doc.description}`;
// //     const docEmbedding = await embed(text);
// //     const similarity = cosineSimilarity(queryEmbedding, docEmbedding);
// //     results.push({ doc, similarity });
// //   }

// //   // Sort descending by similarity
// //   results.sort((a, b) => b.similarity - a.similarity);

// //   // Return top 3
// //   return results.slice(0, 3).map(r => r.doc);
// // }
// async function retrieveRelevantDocs(query) {
//   const queryEmbedding = await embed(query);
//   const results = [];

//   for (const doc of mineralData) {
//     const text = `${doc.name}. ${doc.properties || doc.description}`;
//     const docEmbedding = await embed(text);
//     const similarity = cosineSimilarity(queryEmbedding, docEmbedding);
//     results.push({ doc, similarity });
//   }

//   results.sort((a, b) => b.similarity - a.similarity);

//   // Only take high-similarity docs
//   const filtered = results.filter(r => r.similarity >= 0.1);

//   return filtered.slice(0, 3).map(r => r.doc);
// }

// // Main RAG function
// async function getRAGResponse(userQuery) {
//   const docs = await retrieveRelevantDocs(userQuery);

//   if (!docs || docs.length === 0) {
//     return "Sorry, I couldn't find information about that mineral.";
//   }

//   // Build a simple combined response
//   let response = "Here is what I found:\n\n";
//   docs.forEach(d => {
//     response += `🟡 **${d.name}**\n${d.properties || d.description}\n\n`;
//   });

//   return response;
// }

// module.exports = { getRAGResponse };
// const mineralData = require("../data/minerals.json");

// let pipelineFunc;
// let embedder;

// // Load Xenova Transformers pipeline dynamically
// async function loadEmbedder() {
//   if (!pipelineFunc) {
//     // Dynamic import to handle ESM module
//     const transformers = await import("@xenova/transformers");
//     pipelineFunc = transformers.pipeline;
//     embedder = await pipelineFunc("feature-extraction", "Xenova/all-MiniLM-L6-v2");
//   }
// }

// // Convert text to embedding vector
// async function embed(text) {
//   await loadEmbedder();
//   const output = await embedder(text);
//   return output.data ? output.data[0] : output[0];
// }

// // Cosine similarity function
// function cosineSimilarity(a, b) {
//   let dot = 0,
//     aMag = 0,
//     bMag = 0;
//   for (let i = 0; i < a.length; i++) {
//     dot += a[i] * b[i];
//     aMag += a[i] ** 2;
//     bMag += b[i] ** 2;
//   }
//   return dot / (Math.sqrt(aMag) * Math.sqrt(bMag));
// }

// // Retrieve relevant documents
// async function retrieveRelevantDocs(query) {
//   const q = query.trim().toLowerCase();

//   // 1️⃣ Exact keyword match first
//   const exactMatch = mineralData.filter(d => d.name.toLowerCase() === q);
//   if (exactMatch.length > 0) return exactMatch;

//   // 2️⃣ Optional: semantic search fallback
//   // Comment out if not needed for small dataset
//   if (false) {
//     const queryEmbedding = await embed(q);
//     const results = mineralData.map(d => {
//       const text = `${d.name}. ${d.properties || d.description}`;
//       const docEmbedding = embed(text); // async
//       return { doc: d, similarity: cosineSimilarity(queryEmbedding, docEmbedding) };
//     });

//     results.sort((a, b) => b.similarity - a.similarity);
//     const topDocs = results.filter(r => r.similarity >= 0.2).slice(0, 3).map(r => r.doc);
//     if (topDocs.length > 0) return topDocs;
//   }

//   // 3️⃣ If nothing matches
//   return [];
// }

// // Main RAG response
// async function getRAGResponse(userQuery) {
//   const docs = await retrieveRelevantDocs(userQuery);

//   if (!docs || docs.length === 0) {
//     return "Sorry, I couldn't find information about that mineral.";
//   }

//   // Build readable response
//   return docs
//     .map(d => `🟡 **${d.name}**\n${d.properties || d.description}`)
//     .join("\n\n");
// }

// module.exports = { getRAGResponse };
const mineralData = require("../data/minerals.json");

let pipelineFunc;
let embedder;

/**
 * Load Xenova transformers pipeline dynamically (ESM module)
 */
async function loadEmbedder() {
  if (!pipelineFunc) {
    const transformers = await import("@xenova/transformers");
    pipelineFunc = transformers.pipeline;
    embedder = await pipelineFunc("feature-extraction", "Xenova/all-MiniLM-L6-v2");
  }
}

/**
 * Convert text to embedding vector
 */
async function embed(text) {
  await loadEmbedder();
  const output = await embedder(text);
  return output.data ? output.data[0] : output[0];
}

/**
 * Cosine similarity for embeddings
 */
function cosineSimilarity(a, b) {
  let dot = 0, aMag = 0, bMag = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    aMag += a[i] ** 2;
    bMag += b[i] ** 2;
  }
  return dot / (Math.sqrt(aMag) * Math.sqrt(bMag));
}

/**
 * Normalize query to handle question-style inputs
 * e.g., "What is gold?" => "gold"
 */
function normalizeQuery(query) {
  return query
    .toLowerCase()
    .replace(/what is /g, "")
    .replace(/what about /g, "")
    .replace(/tell me about /g, "")
    .replace(/describe /g, "")
    .replace(/[?.!]/g, "")
    .trim();
}

/**
 * Retrieve relevant documents
 */
async function retrieveRelevantDocs(query) {
  const normalized = normalizeQuery(query);

  // 1️⃣ Exact match on mineral name
  const exactMatch = mineralData.filter(d => d.name.toLowerCase() === normalized);
  if (exactMatch.length > 0) return exactMatch;

  // 2️⃣ Optional: semantic similarity fallback
  if (false) { // Set to true for larger dataset
    const queryEmbedding = await embed(normalized);
    const results = [];
    for (let d of mineralData) {
      const text = `${d.name}. ${d.properties || d.description}`;
      const docEmbedding = await embed(text);
      const similarity = cosineSimilarity(queryEmbedding, docEmbedding);
      results.push({ doc: d, similarity });
    }
    results.sort((a, b) => b.similarity - a.similarity);
    const topDocs = results.filter(r => r.similarity >= 0.2).slice(0, 3).map(r => r.doc);
    if (topDocs.length > 0) return topDocs;
  }

  // 3️⃣ Nothing matches
  return [];
}

/**
 * Main RAG response
 */
async function getRAGResponse(userQuery) {
  const docs = await retrieveRelevantDocs(userQuery);

  if (!docs || docs.length === 0) {
    return "Sorry, I couldn't find information about that mineral.";
  }

  return docs
    .map(d => `🟡 **${d.name}**\n${d.properties || d.description}`)
    .join("\n\n");
}

module.exports = { getRAGResponse };
