/**
 * Download each friend's avatar (siteIcon in src/_data/friends.json) and store a
 * 160px square WebP copy in public/assets/friends/<host>.webp, so the page does not
 * depend on hashed or blocked third-party image URLs. Run again after changing
 * friends.json or when a friend changes their avatar.
 *
 * Usage: pnpm fetch-avatars
 * Behind a proxy: NODE_USE_ENV_PROXY=1 HTTPS_PROXY=http://host:port pnpm fetch-avatars
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SIZE = 160;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/assets/friends");
const friends = JSON.parse(fs.readFileSync(path.join(root, "src/_data/friends.json"), "utf8"));

fs.mkdirSync(outDir, { recursive: true });

let failed = 0;
for (const { siteTitle, siteUrl, siteIcon } of friends) {
	const file = path.join(outDir, `${new URL(siteUrl).hostname}.webp`);
	try {
		const res = await fetch(siteIcon, {
			headers: { "user-agent": "Mozilla/5.0 (friend-avatar-fetch)" },
			signal: AbortSignal.timeout(30_000),
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const input = Buffer.from(await res.arrayBuffer());
		await sharp(input).resize(SIZE, SIZE, { fit: "cover" }).webp({ quality: 82 }).toFile(file);
		console.log(`ok    ${siteTitle} -> ${path.relative(root, file)}`);
	} catch (e) {
		failed++;
		console.error(`FAIL  ${siteTitle} (${siteIcon}): ${e.message}`);
	}
}
process.exitCode = failed ? 1 : 0;
