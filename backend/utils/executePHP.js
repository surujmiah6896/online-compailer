import { writeFile, unlink } from "fs/promises";
import { randomUUID } from "crypto";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function executePHP(code) {
  const filename = `/tmp/code_${randomUUID()}.php`;

  try {
    // Write PHP code to temporary file
    await writeFile(filename, code);

    // Execute PHP file
    const { stdout, stderr } = await execAsync(`php ${filename}`, {
      timeout: 5000,
    });

    // Clean up
    await unlink(filename);

    return {
      output: stdout || "PHP code executed successfully",
      error: stderr || null,
    };
  } catch (error) {
    // Clean up on error
    try {
      await unlink(filename);
    } catch {}
    return { output: null, error: error.message };
  }
}
