import { contextBridge } from 'electron';

// Electron API를 렌더러 프로세스에 안전하게 노출
contextBridge.exposeInMainWorld('electronAPI', {
  // 필요한 API를 여기에 추가할 수 있습니다
  platform: process.platform,
});
