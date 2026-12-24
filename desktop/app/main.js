// 南洋暗影：星港风云 V3.0 白昼版 —— Electron 桌面版主进程
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

const APP_TITLE = '南洋暗影：星港风云 V3.0 · 白昼';
let win = null;

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    createWindow();
  });
  app.on('window-all-closed', () => app.quit());
}

function createWindow() {
  const isE2E = process.env.SP_E2E === '1';
  win = new BrowserWindow({
    width: isE2E ? 1280 : 1600,
    height: isE2E ? 720 : 900,
    minWidth: 1024,
    minHeight: 640,
    backgroundColor: '#04070d',
    title: APP_TITLE,
    icon: path.join(__dirname, 'icon.png'),
    show: false,
    autoHideMenuBar: true,
    fullscreenable: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
      spellcheck: false,
    },
  });
  win.once('ready-to-show', () => { if (!isE2E) win.show(); });

  // F11 / Alt+Enter 切换全屏（桌面软件惯例）
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11' || (input.alt && input.key === 'Enter')) {
      e.preventDefault();
      win.setFullScreen(!win.isFullScreen());
    }
  });
  // 禁止弹新窗口 / 跳转到外部页面；外链交给系统浏览器
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file:')) e.preventDefault();
  });
  win.on('closed', () => { win = null; });

  win.loadFile(path.join(__dirname, 'index.html'));
  if (isE2E) startE2E(win);
}

/* ---------- 自动化验收（仅 SP_E2E=1 时运行，用于发布前检查桌面壳内游戏可玩） ---------- */
function startE2E(w) {
  const fs = require('fs');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const shot = async (name) => {
    try {
      const img = await w.webContents.capturePage();
      fs.writeFileSync('/tmp/' + name, img.toPNG());
    } catch (e) {}
  };
  w.webContents.on('did-finish-load', async () => {
    const out = {};
    try {
      const t0 = Date.now();
      for (let i = 0; i < 300; i++) {
        const ok = await w.webContents.executeJavaScript('!!(window.__STARPORT__ && window.__STARPORT__.charKit && window.__STARPORT__.charKit.ready && Object.keys(__STARPORT__.carModels||{}).length>=30)');
        if (ok) break;
        await sleep(500);
      }
      out.readyMs = Date.now() - t0;
      out.assets = await w.webContents.executeJavaScript('(()=>{const S=__STARPORT__; return {cars:Object.keys(S.carModels||{}).length, clips:Object.keys(S.humanKit.clips).length, parts:Object.keys(S.humanKit.parts).length, weap:Object.keys(S.weaponKit||{}).length, desktopBridge: !!window.STARPORT_DESKTOP};})()');
      await sleep(800);
      await shot('sp_e2e_boot.png');
      await w.webContents.executeJavaScript('document.getElementById("startBtn").click()');
      let calm = 0;
      for (let i = 0; i < 140; i++) {
        await sleep(350);
        const st = await w.webContents.executeJavaScript('(()=>{const S=__STARPORT__; const d=document.getElementById("dialog"); return {st:S.state.started, paused:!!S.state.paused, cut:!!S.state.cutscene, dlg:d?d.className:"", ov:document.getElementById("overlay").className};})()');
        if (st.cut) await w.webContents.executeJavaScript('__STARPORT__.endCutscene(true)');
        else if (st.dlg.includes('on')) await w.webContents.executeJavaScript('document.getElementById("dialog").click()');
        else if (st.ov.includes('on')) await w.webContents.executeJavaScript('document.getElementById("overlay").click()');
        if (st.st && !st.paused && !st.cut && !st.dlg.includes('on') && !st.ov.includes('on')) { calm++; if (calm >= 3) break; } else calm = 0;
      }
      out.ingame = await w.webContents.executeJavaScript('(()=>{const S=__STARPORT__; return {started:S.state.started, heroHK:!!S.player.model.userData.hk, civs:S.civs.length, civHK:S.civs.filter(c=>c.model.userData.hk).length, cars:S.cars.length, traffic:S.traffic.length, navPts:S.NAV.pts.length, navbar:document.getElementById("navbar").className};})()');
      // 快进新手引导到出现（swiftshader 下帧慢）
      out.tut = await w.webContents.executeJavaScript('(()=>{const S=__STARPORT__; for(let i=0;i<40;i++) S.updateTut(0.05); return {on:S.TUT.on, idx:S.TUT.idx, cls:document.getElementById("tut").className};})()');
      await sleep(1200);
      await shot('sp_e2e_game.png');
      // F4 修改器
      w.webContents.sendInputEvent({ type: 'keyDown', keyCode: 'F4' });
      w.webContents.sendInputEvent({ type: 'keyUp', keyCode: 'F4' });
      await sleep(700);
      out.mod = await w.webContents.executeJavaScript('({open:__STARPORT__.modOpen, cls:document.getElementById("modmenu").className})');
      await shot('sp_e2e_mod.png');
      w.webContents.sendInputEvent({ type: 'keyDown', keyCode: 'F4' });
      w.webContents.sendInputEvent({ type: 'keyUp', keyCode: 'F4' });
      await sleep(500);
      out.modClosed = await w.webContents.executeJavaScript('__STARPORT__.modOpen');
      // M 大地图
      w.webContents.sendInputEvent({ type: 'keyDown', keyCode: 'M' });
      w.webContents.sendInputEvent({ type: 'keyUp', keyCode: 'M' });
      await sleep(900);
      out.bigmap = await w.webContents.executeJavaScript('__STARPORT__.bigmapOpen');
      await w.webContents.sendInputEvent({ type: 'keyDown', keyCode: 'F11' });
      w.webContents.sendInputEvent({ type: 'keyUp', keyCode: 'F11' });
      await sleep(900);
      out.fullscreen = w.isFullScreen();
      await shot('sp_e2e_map.png');
      out.title = w.getTitle();
      out.errors = [];
    } catch (err) { out.error = String(err && err.stack || err).slice(0, 400); }
    console.log('SP_E2E_RESULT ' + JSON.stringify(out));
    app.exit(0);
  });
}
