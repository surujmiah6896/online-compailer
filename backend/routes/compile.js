import express from "express";
import { executeJavaScript } from "../utils/executeJavaScript.js";
import { executePHP } from "../utils/executePHP.js";

const router = express.Router();

router.post("/compile", async (req, res) => {
  const { code, language } = req.body;

  if (!code || !language) {
    return res.status(400).json({ error: "Code and language are required" });
  }

  try {
    let result;

    switch (language) {
      case "javascript":
        result = await executeJavaScript(code);
        break;
      case "php":
        result = await executePHP(code);
        break;
      default:
        return res.status(400).json({ error: "Unsupported language" });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Server error: " + error.message });
  }
});


export default router;
