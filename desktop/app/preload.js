// 预加载：只暴露桌面标识，不向页面开放任何 Node 能力
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('STARPORT_DESKTOP', { desktop: true, version: '1.0.0', platform: process.platform });
