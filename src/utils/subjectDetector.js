// Simple keyword-based subject detection.
// Improve or replace with ML if needed.
function detectSubject(text) {
  if (!text || typeof text !== "string") return "General";
  const lower = text.toLowerCase();

  // Biology
  const bioKeywords = ["photosynthesis", "mitochondria", "cell", "dna", "gene", "ecosystem", "organism", "photosynthes"];
  if (bioKeywords.some(k => lower.includes(k))) return "Biology";

  // Physics
  const physKeywords = ["newton", "force", "velocity", "acceleration", "energy", "momentum", "gravity", "thermodynamics"];
  if (physKeywords.some(k => lower.includes(k))) return "Physics";

  // Mathematics
  const mathKeywords = ["equation", "algebra", "calculus", "integral", "derivative", "matrix", "probability", "geometry"];
  if (mathKeywords.some(k => lower.includes(k))) return "Mathematics";

  // History
  const historyKeywords = ["war", "revolution", "king", "empire", "ancient", "medieval", "treaty", "colonial"];
  if (historyKeywords.some(k => lower.includes(k))) return "History";

  // Computer Science
  const csKeywords = ["computer", "programming", "algorithm", "data structure", "database", "graphql", "node.js", "node", "react", "javascript", "python"];
  if (csKeywords.some(k => lower.includes(k))) return "Computer Science";

  return "General";
}

module.exports = detectSubject;