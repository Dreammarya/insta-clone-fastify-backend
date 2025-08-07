import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

export class FileStorageService {
  private readonly uploadsDir = path.join(process.cwd(), "public", "uploads");

  constructor() {
    this.ensureUploadsDir();
  }

  private async ensureUploadsDir() {
    try {
      await fs.access(this.uploadsDir);
    } catch {
      await fs.mkdir(this.uploadsDir, { recursive: true });
    }
  }

  async saveFile(buffer: Buffer, originalFilename: string): Promise<string> {
    const fileExtension = path.extname(originalFilename);
    const uniqueFilename = `${randomUUID()}${fileExtension}`;
    const filePath = path.join(this.uploadsDir, uniqueFilename);

    await fs.writeFile(filePath, buffer);

    // Return the relative URL path
    return `/uploads/${uniqueFilename}`;
  }
}

export const fileStorageService = new FileStorageService();