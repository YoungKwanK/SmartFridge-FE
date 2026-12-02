// 폰의 localhost:8080 요청을 USB로 PC의 localhost:8080(로컬 백엔드)에 넘긴다. USB를 다시 꽂으면 다시 실행해야 함
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT
  || (process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Android', 'Sdk'));
const adb = sdk ? join(sdk, 'platform-tools', process.platform === 'win32' ? 'adb.exe' : 'adb') : 'adb';

execFileSync(adb, ['reverse', 'tcp:8080', 'tcp:8080'], { stdio: 'inherit' });
console.log('adb reverse: 폰 localhost:8080 → PC localhost:8080');
