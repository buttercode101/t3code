// oxlint-disable effecttsgo/node-builtin-import -- Build-time asset generation runs before native tooling starts.
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";
import * as NodeZlib from "node:zlib";
import * as NodeURL from "node:url";

const REPO_ROOT = NodePath.resolve(NodeURL.fileURLToPath(import.meta.url), "../../..");
const OUTPUT = NodePath.join(REPO_ROOT, "assets", "generated");
const SAGE = [181, 213, 167] as const;
const DARK = [23, 30, 24] as const;
const WHITE = [255, 255, 255] as const;
const SAMPLES = [0.25, 0.75] as const;

type RGBA = readonly [number, number, number, number];

function roundedRectContains(
  x: number,
  y: number,
  left: number,
  top: number,
  width: number,
  height: number,
  radius: number,
): boolean {
  const qx = Math.abs(x - (left + width / 2)) - (width / 2 - radius);
  const qy = Math.abs(y - (top + height / 2)) - (height / 2 - radius);
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inside = Math.min(Math.max(qx, qy), 0);
  return outside + inside <= radius;
}

function pixelAt(x: number, y: number, size: number, variant: "icon" | "mark" | "notification"): RGBA {
  const scale = 1024 / size;
  const sx = x * scale;
  const sy = y * scale;
  const inBar =
    roundedRectContains(sx, sy, 230, 535, 112, 275, 56) ||
    roundedRectContains(sx, sy, 456, 310, 112, 500, 56) ||
    roundedRectContains(sx, sy, 682, 415, 112, 395, 56);
  if (inBar) {
    const color = variant === "notification" ? WHITE : SAGE;
    return [color[0], color[1], color[2], 255];
  }
  if (variant === "icon" && roundedRectContains(sx, sy, 36, 36, 952, 952, 205)) {
    return [DARK[0], DARK[1], DARK[2], 255];
  }
  return [0, 0, 0, 0];
}

function crc32(buffer: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ ((crc & 1) === 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const typeBuffer = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, checksum]);
}

function renderPng(size: number, variant: "icon" | "mark" | "notification"): Buffer {
  const rowLength = size * 4 + 1;
  const raw = Buffer.alloc(rowLength * size);
  for (let y = 0; y < size; y += 1) {
    const rowOffset = y * rowLength;
    raw[rowOffset] = 0;
    for (let x = 0; x < size; x += 1) {
      const sums = [0, 0, 0, 0];
      for (const oy of SAMPLES) {
        for (const ox of SAMPLES) {
          const color = pixelAt(x + ox, y + oy, size, variant);
          sums[0] += color[0];
          sums[1] += color[1];
          sums[2] += color[2];
          sums[3] += color[3];
        }
      }
      const offset = rowOffset + 1 + x * 4;
      raw[offset] = Math.round(sums[0] / 4);
      raw[offset + 1] = Math.round(sums[1] / 4);
      raw[offset + 2] = Math.round(sums[2] / 4);
      raw[offset + 3] = Math.round(sums[3] / 4);
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  header[10] = 0;
  header[11] = 0;
  header[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", header),
    pngChunk("IDAT", NodeZlib.deflateSync(raw, { level: 9 })),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

function createIco(entries: readonly { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  const directory = Buffer.alloc(entries.length * 16);
  let offset = 6 + directory.length;
  for (const [index, entry] of entries.entries()) {
    const start = index * 16;
    directory[start] = entry.size === 256 ? 0 : entry.size;
    directory[start + 1] = entry.size === 256 ? 0 : entry.size;
    directory[start + 2] = 0;
    directory[start + 3] = 0;
    directory.writeUInt16LE(1, start + 4);
    directory.writeUInt16LE(32, start + 6);
    directory.writeUInt32LE(entry.png.length, start + 8);
    directory.writeUInt32LE(offset, start + 12);
    offset += entry.png.length;
  }
  return Buffer.concat([header, directory, ...entries.map((entry) => entry.png)]);
}

/**
 * Generate deterministic, dependency-free PNG/ICO assets for the provisional Agent Platform identity.
 * Native builds call this before Expo/Electron reads the brand asset manifest.
 */
export function generateAgentPlatformIcons(repoRoot = REPO_ROOT): void {
  const output = NodePath.join(repoRoot, "assets", "generated");
  NodeFS.mkdirSync(output, { recursive: true });
  const sizes = [16, 32, 48, 64, 128, 180, 192, 256, 512, 1024] as const;
  const iconPngs = new Map<number, Buffer>();
  for (const size of sizes) {
    const png = renderPng(size, "icon");
    iconPngs.set(size, png);
    NodeFS.writeFileSync(NodePath.join(output, `agent-platform-icon-${size}.png`), png);
  }
  NodeFS.writeFileSync(NodePath.join(output, "agent-platform-icon.png"), iconPngs.get(1024)!);
  NodeFS.writeFileSync(
    NodePath.join(output, "agent-platform-mark.png"),
    renderPng(1024, "mark"),
  );
  NodeFS.writeFileSync(
    NodePath.join(output, "agent-platform-notification.png"),
    renderPng(96, "notification"),
  );
  NodeFS.writeFileSync(
    NodePath.join(output, "agent-platform-icon.ico"),
    createIco([16, 32, 48, 64, 128, 256].map((size) => ({ size, png: iconPngs.get(size)! }))),
  );
  NodeFS.writeFileSync(
    NodePath.join(output, "agent-platform.webmanifest"),
    JSON.stringify(
      {
        name: "Agent Platform",
        short_name: "Agent Platform",
        start_url: "/",
        display: "standalone",
        background_color: "#101310",
        theme_color: "#101310",
        icons: [
          { src: "/icons/agent-platform-icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/agent-platform-icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      null,
      2,
    ) + "\n",
  );
}
