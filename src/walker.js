import path from "node:path";
import fs from "node:fs";

const IGNORE_LIST = new Set([
  "node_modules",
  ".git",
  "dist",
  ".DS_Store",
  "package-lock.json",
]);

const isBinaryFile = (filePath) => {
  let fd;

  try {
    fd = fs.openSync(filePath, "r");
    const buffer = Buffer.alloc(512);
    const bytesRead = fs.readSync(fd, buffer, 0, 512, 0);

    if (bytesRead === 0) return false; // Empty file

    for (let i = 0; i < bytesRead; i++) {
      if (buffer[i] === 0x00) {
        return true; // Binary file
      }
    }

    return false;
  } finally {
    if (fd !== undefined) {
      fs.closeSync(fd);
    }
  }
};

const walkDirectory = (currentDir, validFiles) => {
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    if (!IGNORE_LIST.has(entry.name)) {
      const entryPath = path.join(currentDir, entry.name);

      if (entry.isFile()) {
        if (!isBinaryFile(entryPath)) {
          validFiles.add(entryPath);
        }
      } else if (entry.isDirectory()) {
        walkDirectory(entryPath, validFiles);
      }
    }
  }
};

export const collectFiles = (targets, outputFile = null) => {
  const validFiles = new Set();

  for (const target of targets) {
    let fullPath = path.resolve(target);

    if (!fs.existsSync(fullPath)) {
      throw new Error(`Lỗi: Không tìm thấy đường dẫn: ${target}`);
    }

    if (fs.statSync(fullPath).isFile()) {
      if (!IGNORE_LIST.has(path.basename(fullPath))) {
        if (!isBinaryFile(fullPath)) {
          validFiles.add(fullPath);
        }
      }
    } else if (fs.statSync(fullPath).isDirectory()) {
      walkDirectory(fullPath, validFiles);
    }
  }

  if (outputFile) {
    validFiles.delete(path.resolve(outputFile));
  }

  return Array.from(validFiles);
};
