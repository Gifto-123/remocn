/**
 * Transcribe narration into a Caption[] JSON (the official @remotion/captions format).
 *
 * Usage:
 *   pnpm exec tsx scripts/transcribe.ts <audio file> <output captions.json>
 *
 * Example:
 *   pnpm exec tsx scripts/transcribe.ts public/audio/my-video/narration.wav src/data/my-video/captions.json
 *
 * Needs ffmpeg on your PATH (Whisper wants 16 kHz audio). The first run downloads
 * whisper.cpp and the model into ./whisper.cpp (add that folder to .gitignore).
 */
import { execFileSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import {
  downloadWhisperModel,
  installWhisperCpp,
  toCaptions,
  transcribe,
} from '@remotion/install-whisper-cpp';

const WHISPER_VERSION = '1.5.5';
const MODEL = 'medium.en'; // English only. Change here for another model or language.

const main = async () => {
  const [input, output] = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
  if (!input || !output) {
    console.error('Usage: pnpm exec tsx scripts/transcribe.ts <audio file> <output captions.json>');
    process.exit(2);
  }
  if (!fs.existsSync(input)) {
    console.error(`✖ Audio file not found: ${input}`);
    process.exit(2);
  }

  const whisperPath = path.join(process.cwd(), 'whisper.cpp');
  await installWhisperCpp({ to: whisperPath, version: WHISPER_VERSION });
  await downloadWhisperModel({ model: MODEL, folder: whisperPath });

  // Whisper needs 16 kHz mono audio.
  const wavPath = path.join(os.tmpdir(), `whisper-input-${Date.now()}.wav`);
  execFileSync('ffmpeg', ['-i', input, '-ar', '16000', '-ac', '1', wavPath, '-y'], {
    stdio: 'inherit',
  });

  const whisperCppOutput = await transcribe({
    model: MODEL,
    whisperPath,
    whisperCppVersion: WHISPER_VERSION,
    inputPath: wavPath,
    tokenLevelTimestamps: true,
  });

  const { captions } = toCaptions({ whisperCppOutput });

  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, JSON.stringify(captions, null, 2));
  fs.rmSync(wavPath, { force: true });

  console.log(`✔ Wrote ${captions.length} caption words to ${output}`);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
