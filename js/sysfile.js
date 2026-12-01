/* Citrouille Tarte 2000 - what a system file holds when it is opened as text
   The drive keeps the system files as a name and a size (tools/system-files.txt, by way of
   js/disk.js). Nothing of their insides is stored. When Notepad, Command Prompt's type or
   Image Viewer asks for one, it is made here from the file's name and size, and it is the
   same every time: the same file always gives the same bytes.

   A program file (.dll .exe .cpl .drv .sys .ocx) gets what a real one has at the top: an MZ
   header, the DOS stub, a PE header, the section table (.text .data .rsrc .reloc), an import
   table naming the files on this machine it uses, an export table, a version resource with
   the machine's own names, then code-like filler up to the size. A registry hive, an event
   log, a code page table and a cursor get the structure of their own kind. */

var SYSFILE = (function () {

  var COMPANY = 'Citrouille Corporation';
  var PRODUCT = 'Citrouille Tarte 2000';
  var VERSION = '5.00.2195.1';
  var COPYRIGHT = '(C) Copyright 1979-2000 Citrouille Corporation.';
  var COMPUTER = 'ASHBROW-7Q4K2M';
  var RETAIL = '1999-12-07T05:00';

  var PE_KINDS = { dll: 1, exe: 1, cpl: 1, drv: 1, sys: 1, ocx: 1 };
  var OTHER_KINDS = { hive: 1, evt: 1, nls: 1, cur: 1 };

  /* ---------- the kind of a file ---------- */

  function extOf(name) {
    var i = name.lastIndexOf('.');
    return i < 0 ? '' : name.slice(i + 1).toLowerCase();
  }
  function kindOf(node) {
    if (!node || node.type !== 'file') return '';
    var k = node.gen || extOf(node.name);
    return PE_KINDS[k] || OTHER_KINDS[k] ? k : '';
  }
  /* A file made here is one with nothing of its own: no text typed into it, no picture or
     sound behind it. A program file with a body of its own is a file the owner wrote. */
  function can(node) {
    if (!kindOf(node)) return false;
    if (node.src) return false;
    if (typeof node.body === 'string' && node.body.length) return false;
    return true;
  }

  /* ---------- a generator that gives the same numbers every time ---------- */

  function hashOf(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = (h + (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0;
    }
    return h >>> 0;
  }
  function rng(seed) {
    var s = (seed >>> 0) || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5; s >>>= 0;
      return s;
    };
  }

  /* the length of the file in bytes: inside its size in KB, so that Explorer's rounding
     up gives that size back */
  function lengthOf(node, r) {
    var kb = Math.max(1, node.size || 1);
    return kb * 1024 - (r() % 1000);
  }

  /* ---------- writing bytes ---------- */

  function put8(b, o, v) { if (o >= 0 && o < b.length) b[o] = v & 255; }
  function put16(b, o, v) { put8(b, o, v); put8(b, o + 1, v >>> 8); }
  function put32(b, o, v) { put16(b, o, v & 65535); put16(b, o + 2, (v >>> 16) & 65535); }
  function putAscii(b, o, s) {
    for (var i = 0; i < s.length; i++) put8(b, o + i, s.charCodeAt(i));
    return o + s.length;
  }
  /* text as 16-bit characters, the way a resource holds it; gives where it ends */
  function putWide(b, o, s) {
    for (var i = 0; i < s.length; i++) put16(b, o + i * 2, s.charCodeAt(i));
    return o + s.length * 2;
  }
  function fillZero(b, from, to) { for (var i = from; i < to && i < b.length; i++) b[i] = 0; }
  function align(n, a) { return Math.ceil(n / a) * a; }

  /* the seconds since 1970 of a date written 1999-12-07T05:00 */
  function stamp(text) {
    var m = /^(\d+)-(\d+)-(\d+)T(\d+):(\d+)/.exec(text || RETAIL) || /^(\d+)-(\d+)-(\d+)T(\d+):(\d+)/.exec(RETAIL);
    return Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) / 1000);
  }

  /* ---------- what a program calls ---------- */

  var API = {
    'kernel.dll': 'CloseHandle CreateFileA CreateFileMappingA CreateProcessA CreateThread DeleteCriticalSection EnterCriticalSection ExitProcess FindClose FindFirstFileA FindNextFileA FlushFileBuffers FreeLibrary GetCommandLineA GetCurrentProcess GetCurrentProcessId GetCurrentThreadId GetEnvironmentVariableA GetFileAttributesA GetFileSize GetLastError GetModuleFileNameA GetModuleHandleA GetProcAddress GetProcessHeap GetStartupInfoA GetSystemDirectoryA GetSystemInfo GetTickCount GetVersionExA GlobalAlloc GlobalFree HeapAlloc HeapCreate HeapDestroy HeapFree HeapReAlloc InitializeCriticalSection InterlockedDecrement InterlockedIncrement LeaveCriticalSection LoadLibraryA LocalAlloc LocalFree MapViewOfFile MultiByteToWideChar OpenProcess QueryPerformanceCounter ReadFile SetEvent SetFilePointer SetLastError Sleep TerminateProcess UnmapViewOfFile VirtualAlloc VirtualFree VirtualProtect WaitForSingleObject WideCharToMultiByte WriteFile lstrcmpA lstrcmpiA lstrcpyA lstrlenA',
    'user.dll': 'AdjustWindowRectEx BeginPaint CallWindowProcA CreateWindowExA DefWindowProcA DestroyWindow DispatchMessageA DrawTextA EndPaint GetClientRect GetDC GetDlgItem GetKeyState GetMessageA GetSystemMetrics GetWindowLongA GetWindowRect InvalidateRect LoadCursorA LoadIconA LoadStringA MessageBoxA MoveWindow PeekMessageA PostMessageA PostQuitMessage RegisterClassA ReleaseDC SendMessageA SetCursor SetFocus SetTimer SetWindowLongA SetWindowPos SetWindowTextA ShowWindow TranslateMessage UpdateWindow wsprintfA',
    'gdi.dll': 'BitBlt CreateCompatibleBitmap CreateCompatibleDC CreateDIBSection CreateFontIndirectA CreatePen CreateSolidBrush DeleteDC DeleteObject GetDeviceCaps GetObjectA GetStockObject GetTextExtentPoint32A LineTo MoveToEx Rectangle SelectObject SetBkColor SetBkMode SetTextColor StretchBlt TextOutA',
    'advapi.dll': 'AdjustTokenPrivileges CloseServiceHandle ControlService CreateServiceA DeregisterEventSource GetUserNameA LookupPrivilegeValueA OpenProcessToken OpenSCManagerA OpenServiceA RegCloseKey RegCreateKeyExA RegDeleteKeyA RegDeleteValueA RegEnumKeyExA RegEnumValueA RegOpenKeyExA RegQueryValueExA RegSetValueExA RegisterEventSourceA ReportEventA StartServiceA',
    'shell.dll': 'DragAcceptFiles DragFinish DragQueryFileA ExtractIconA FindExecutableA SHBrowseForFolderA SHChangeNotify SHFileOperationA SHGetFileInfoA SHGetMalloc SHGetPathFromIDListA SHGetSpecialFolderLocation ShellAboutA ShellExecuteA Shell_NotifyIconA',
    'comctl.dll': 'CreateStatusWindowA CreateToolbarEx DrawStatusTextA ImageList_Add ImageList_Create ImageList_Destroy ImageList_Draw ImageList_GetImageCount InitCommonControls InitCommonControlsEx PropertySheetA',
    'comdlg.dll': 'ChooseColorA ChooseFontA FindTextA GetOpenFileNameA GetSaveFileNameA PrintDlgA ReplaceTextA',
    'ole.dll': 'CLSIDFromString CoCreateInstance CoInitialize CoTaskMemAlloc CoTaskMemFree CoUninitialize OleInitialize OleRun OleUninitialize StringFromGUID2',
    'oleaut.dll': 'SafeArrayCreate SysAllocString SysFreeString SysStringLen VariantClear VariantInit',
    'citcrt.dll': '_XcptFilter __dllonexit __getmainargs __p__fmode __set_app_type __setusermatherr _adjust_fdiv _controlfp _except_handler3 _exit _initterm exit free malloc memcmp memcpy memmove memset printf qsort sprintf strcat strchr strcmp strcpy strlen strncmp strncpy strrchr strstr swprintf wcscpy wcslen',
    'tardll.dll': 'RtlAllocateHeap RtlEnterCriticalSection RtlFreeHeap RtlInitUnicodeString RtlLeaveCriticalSection RtlUnwind ZwClose ZwCreateFile ZwOpenFile ZwQuerySystemInformation ZwReadFile ZwTerminateProcess ZwWriteFile',
    'rpcrt.dll': 'NdrClientCall2 RpcBindingFree RpcBindingFromStringBindingA RpcServerListen RpcServerRegisterIf RpcStringBindingComposeA UuidCreate',
    'secur.dll': 'AcquireCredentialsHandleA DeleteSecurityContext FreeContextBuffer InitializeSecurityContextA QuerySecurityPackageInfoA',
    'tarmm.dll': 'PlaySoundA mciSendCommandA mciSendStringA midiOutOpen mixerOpen sndPlaySoundA timeBeginPeriod timeGetTime waveOutClose waveOutOpen waveOutPrepareHeader waveOutWrite',
    'shlwapi.dll': 'PathAppendA PathCombineA PathFileExistsA PathFindFileNameA PathIsDirectoryA SHGetValueA SHSetValueA StrCmpIA StrStrIA',
    'version.dll': 'GetFileVersionInfoA GetFileVersionInfoSizeA VerQueryValueA',
    'imm.dll': 'ImmAssociateContext ImmGetCompositionStringA ImmGetContext ImmReleaseContext ImmSetCompositionWindow',
    'mpr.dll': 'WNetAddConnection2A WNetCloseEnum WNetEnumResourceA WNetGetConnectionA WNetGetUserA WNetOpenEnumA',
    'netapi.dll': 'NetApiBufferFree NetShareEnum NetUserEnum NetUserGetInfo NetWkstaGetInfo',
    'setupapi.dll': 'SetupCloseInfFile SetupDiEnumDeviceInfo SetupDiGetClassDevsA SetupGetLineTextA SetupInstallFromInfSectionA SetupOpenInfFileA',
    'hal.dll': 'HalAllocateCommonBuffer HalGetBusData HalMakeBeep HalSetBusData KeStallExecutionProcessor',
    'tarkrnl.exe': 'DbgPrint ExAllocatePool ExFreePool IoCompleteRequest IoCreateDevice IoCreateSymbolicLink IoDeleteDevice IofCompleteRequest KeInitializeEvent KeSetEvent KeWaitForSingleObject MmMapIoSpace ObReferenceObjectByHandle RtlInitUnicodeString ZwClose ZwOpenKey',
    '*': 'DllCanUnloadNow DllGetClassObject DllRegisterServer DllUnregisterServer'
  };
  var apiLists = {};
  function apiOf(name) {
    name = name.toLowerCase();
    if (!apiLists[name]) apiLists[name] = (API[name] || '').split(' ').filter(function (x) { return x; });
    return apiLists[name];
  }

  /* some of a list, the same ones for the same file, in the order they are in */
  function some(list, count, r) {
    var out = [], i, j, t;
    var idx = [];
    for (i = 0; i < list.length; i++) idx.push(i);
    for (i = idx.length - 1; i > 0; i--) { j = r() % (i + 1); t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    idx = idx.slice(0, Math.min(count, list.length)).sort(function (a, c) { return a - c; });
    for (i = 0; i < idx.length; i++) out.push(list[idx[i]]);
    return out;
  }

  /* messages a program carries in its resources */
  var MESSAGES = [
    'Access is denied.', 'The system cannot find the file specified.', 'The parameter is incorrect.',
    'Not enough storage is available to process this command.', 'The operation completed successfully.',
    'Do you want to save changes to %s?', 'Initialization failed.', 'Cannot open the file.',
    'The device is not ready.', 'The file is in use by another process.', 'Unknown error.',
    'Please wait while the setup is processed.', 'Citrouille Tarte 2000', 'Program Manager',
    'This operation requires an interactive window station.', 'Out of memory.', 'Invalid handle.'
  ];

  /* ---------- the version resource ---------- */

  function wideBytes(s) {
    var a = [];
    for (var i = 0; i < s.length; i++) { a.push(s.charCodeAt(i) & 255); a.push(s.charCodeAt(i) >>> 8); }
    a.push(0); a.push(0);
    return a;
  }
  function pad4(a) { while (a.length % 4) a.push(0); return a; }
  /* a block of the version resource: its length, the length of its value, its type, its
     key as 16-bit text, then the value and the blocks inside it */
  function block(key, valueLen, type, valueBytes, children) {
    var body = wideBytes(key);
    var a = [0, 0, valueLen & 255, valueLen >>> 8, type, 0];
    a = a.concat(body);
    pad4(a);
    if (valueBytes) { a = a.concat(valueBytes); pad4(a); }
    (children || []).forEach(function (c) { a = a.concat(c); pad4(a); });
    a[0] = a.length & 255; a[1] = a.length >>> 8;
    return a;
  }
  function dword(v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; }

  function versionInfo(node, kind) {
    var fileName = node.name;
    var internal = fileName.replace(/\.[^.]*$/, '');
    var strings = [
      ['CompanyName', COMPANY], ['FileDescription', describe(node, kind)], ['FileVersion', VERSION],
      ['InternalName', internal], ['LegalCopyright', COPYRIGHT], ['OriginalFilename', fileName],
      ['ProductName', PRODUCT], ['ProductVersion', VERSION]
    ].map(function (p) {
      var val = wideBytes(p[1]);
      return block(p[0], val.length / 2, 1, val, null);
    });
    var table = block('040904B0', 0, 1, null, strings);
    var stringInfo = block('StringFileInfo', 0, 1, null, [table]);
    var translation = block('Translation', 4, 0, dword(0x04B00409), null);
    var varInfo = block('VarFileInfo', 0, 1, null, [translation]);
    var type = kind === 'exe' ? 1 : (kind === 'sys' || kind === 'drv' ? 3 : 2);
    var fixed = [].concat(dword(0xFEEF04BD), dword(0x10000), dword(0x00050000), dword(0x08930001),
                          dword(0x00050000), dword(0x08930001), dword(0x3F), dword(0), dword(0x40004),
                          dword(type), dword(0), dword(0), dword(0));
    return block('VS_VERSION_INFO', 52, 0, fixed, [stringInfo, varInfo]);
  }

  /* what the file is, in a few words, for its version resource */
  function describe(node, kind) {
    if (node.desc) return node.desc;
    if (node.app && window.APPS && APPS.registry && APPS.registry[node.app]) {
      return String(APPS.registry[node.app].label).replace('\n', ' ');
    }
    var base = node.name.replace(/\.[^.]*$/, '');
    base = base.charAt(0).toUpperCase() + base.slice(1);
    return base + ' ' + ({ exe: 'Application', dll: 'Library', cpl: 'Control Panel', drv: 'Driver', sys: 'Driver', ocx: 'Control' }[kind] || 'Module');
  }

  /* ---------- the filler ---------- */

  /* bytes that turn up again and again in x86 code: push ebp, mov ebp,esp, calls, returns */
  var OPCODES = [0x55, 0x8B, 0xEC, 0x83, 0xEC, 0x56, 0x57, 0x53, 0x33, 0xC0, 0xE8, 0xFF, 0x15, 0x8B, 0x45, 0x08,
                 0x5D, 0xC2, 0x08, 0x00, 0xC3, 0x68, 0x6A, 0x00, 0x50, 0x51, 0x85, 0xC0, 0x74, 0x75, 0x0F, 0x84,
                 0x89, 0x5E, 0x5F, 0x5B, 0xCC, 0x90, 0x3B, 0x8D, 0x4D, 0xF8, 0xFC, 0x33, 0xC9, 0xEB, 0x0C, 0x74];
  function fillCode(b, from, to, r) {
    for (var i = from; i < to && i < b.length; i++) {
      var v = r();
      if ((v & 7) < 5) b[i] = OPCODES[(v >>> 3) % OPCODES.length];
      else if ((v & 7) === 5) b[i] = 0;
      else b[i] = (v >>> 8) & 255;
    }
  }
  /* data: mostly zeros, with small numbers and now and then an address */
  function fillData(b, from, to, r) {
    for (var i = from; i < to && i < b.length; i += 4) {
      var v = r();
      var k = v & 15;
      if (k < 9) continue;
      if (k < 13) { put32(b, i, (v >>> 4) & 0xFFFF); continue; }
      put32(b, i, 0x77E80000 + ((v >>> 4) & 0xFFFFF));
    }
  }
  /* relocation blocks: a page, a size, then entries of 0x3000 and an offset in the page */
  function fillReloc(b, from, to, r) {
    var o = from, page = 0x1000;
    while (o + 16 < to && o + 16 < b.length) {
      var n = 8 + (r() % 40) * 2;
      var size = 8 + n * 2;
      if (o + size > to) break;
      put32(b, o, page); put32(b, o + 4, size);
      var off = r() % 64;
      for (var i = 0; i < n; i++) {
        off += 4 + (r() % 20);
        put16(b, o + 8 + i * 2, 0x3000 | (off & 0xFFF));
      }
      page += 0x1000;
      o += size;
    }
  }
  /* a string table: sixteen strings to a block, each a length and then its characters */
  function fillStrings(b, from, to, r) {
    var o = from;
    while (o + 40 < to && o + 40 < b.length) {
      for (var k = 0; k < 16 && o + 40 < to; k++) {
        var m = MESSAGES[r() % MESSAGES.length];
        if (r() % 5 === 0) { put16(b, o, 0); o += 2; continue; }
        put16(b, o, m.length);
        o = putWide(b, o + 2, m);
      }
    }
    return o;
  }
  function fillRandom(b, from, to, r) {
    for (var i = from; i < to && i < b.length; i++) {
      var v = r();
      b[i] = (v & 3) === 0 ? 0 : (v >>> 8) & 255;
    }
  }

  /* ---------- a program file ---------- */

  function defaultImports(node, kind) {
    if (node.imp === '-') return [];
    if (node.imp) return node.imp.split(/\s+/).filter(function (x) { return x; });
    if (kind === 'sys') return ['tarkrnl.exe', 'hal.dll'];
    if (kind === 'exe') return ['kernel.dll', 'user.dll', 'gdi.dll', 'advapi.dll', 'shell.dll', 'comctl.dll'];
    return ['kernel.dll', 'user.dll', 'gdi.dll', 'advapi.dll'];
  }
  function exportsOf(node, kind, r) {
    if (kind === 'exe' || kind === 'sys') return [];
    if (kind === 'cpl') return ['CPlApplet'];
    if (kind === 'ocx') return apiOf('*').slice();
    var own = apiOf(node.name);
    return own.length ? some(own, 40, r) : apiOf('*').slice();
  }

  /* a library is named in an import table the way Windows 2000's are: the name in capitals, the extension not */
  function shownName(file) {
    var m = /^(.*)\.dll$/i.exec(file);
    return m ? m[1].toUpperCase() + '.dll' : file;
  }

  function buildPE(node, kind, len, r) {
    var b = new Uint8Array(len);
    var isDll = kind !== 'exe' && kind !== 'sys';
    var sections = kind === 'sys' ? ['.text', '.data', 'INIT', '.rsrc', '.reloc'] : ['.text', '.data', '.rsrc', '.reloc'];
    var shares = kind === 'sys' ? [0.55, 0.10, 0.05, 0.22, 0.08] : [0.55, 0.10, 0.27, 0.08];
    var when = stamp(node.mtime);

    /* the DOS header and its stub */
    putAscii(b, 0, 'MZ');
    put16(b, 2, 0x90); put16(b, 4, 3); put16(b, 8, 4); put16(b, 12, 0xFFFF); put16(b, 16, 0xB8);
    put16(b, 24, 0x40);
    var PE = 0xC0;
    put32(b, 0x3C, PE);
    var stub = [0x0E, 0x1F, 0xBA, 0x0E, 0x00, 0xB4, 0x09, 0xCD, 0x21, 0xB8, 0x01, 0x4C, 0xCD, 0x21];
    stub.forEach(function (v, i) { put8(b, 0x40 + i, v); });
    putAscii(b, 0x4E, 'This program cannot be run in DOS mode.\r\r\n$');
    /* the Rich header a compiler leaves, its numbers hidden by a key */
    var key = r();
    put32(b, 0x80, 0x536E6144 ^ key); put32(b, 0x84, key); put32(b, 0x88, key); put32(b, 0x8C, key);
    for (var i = 0; i < 4; i++) {
      put32(b, 0x90 + i * 8, ((0x0100 + i * 3) << 16 | (0x1000 + (r() & 0xFFF))) ^ key);
      put32(b, 0x94 + i * 8, (1 + (r() & 63)) ^ key);
    }
    putAscii(b, 0xB0, 'Rich'); put32(b, 0xB4, key);

    /* where the sections are */
    var HDR = 0x400, rest = Math.max(0, len - HDR), raws = [], used = 0, s;
    for (s = 0; s < sections.length - 1; s++) {
      var size = Math.floor(rest * shares[s] / 0x200) * 0x200;
      raws.push(size); used += size;
    }
    raws.push(Math.max(0, rest - used));
    var vas = [], va = 0x1000, ptrs = [], ptr = HDR;
    for (s = 0; s < sections.length; s++) {
      vas.push(va); ptrs.push(ptr);
      var virt = raws[s] + (sections[s] === '.data' ? 0x1000 : 0);
      va += align(Math.max(virt, 0x1000), 0x1000);
      ptr += raws[s];
    }
    var T = 0, D = 1, R = sections.length - 2, L = sections.length - 1;
    var imageSize = va;

    /* the import and export tables, at the top of .text */
    var textRaw = ptrs[T], textEnd = textRaw + raws[T];
    function rva(off) { return vas[T] + (off - textRaw); }
    var plan = [];
    defaultImports(node, kind).forEach(function (dll) {
      if (dll.toLowerCase() === node.name.toLowerCase()) return;
      var pool = apiOf(dll);
      if (!pool.length) pool = apiOf('*');
      plan.push({ dll: dll, funcs: some(pool, 3 + (r() % 14), r) });
    });
    var exp = exportsOf(node, kind, r);

    function importBytes(p) {
      var n = 20 * (p.length + 1);
      p.forEach(function (d) {
        n += 8 * (d.funcs.length + 1);
        d.funcs.forEach(function (f) { n += align(2 + f.length + 1, 2); });
        n += align(d.dll.length + 1, 2);
      });
      return n;
    }
    function exportBytes(e) {
      if (!e.length) return 0;
      var n = 40 + e.length * 10 + align(node.name.length + 1, 2);
      e.forEach(function (f) { n += f.length + 1; });
      return n;
    }
    var room = raws[T] - 0x100;
    while (plan.length && importBytes(plan) > room * 0.6) plan.pop();
    while (exp.length > 1 && importBytes(plan) + exportBytes(exp) > room) exp.pop();
    if (importBytes(plan) + exportBytes(exp) > room) exp = [];

    var dir = {};
    var o = textRaw;
    if (plan.length) {
      var descAt = o, descEnd = o + 20 * (plan.length + 1);
      var ilt = descEnd, iltEnd = ilt;
      plan.forEach(function (d) { d.ilt = iltEnd; iltEnd += 4 * (d.funcs.length + 1); });
      var iat = iltEnd, iatEnd = iat;
      plan.forEach(function (d) { d.iat = iatEnd; iatEnd += 4 * (d.funcs.length + 1); });
      var at = iatEnd;
      plan.forEach(function (d) {
        d.hints = [];
        d.funcs.forEach(function (f) { d.hints.push(at); put16(b, at, 1 + (r() % 400)); putAscii(b, at + 2, f); at += align(2 + f.length + 1, 2); });
        d.nameAt = at; d.shown = shownName(d.dll); putAscii(b, at, d.shown); at += align(d.shown.length + 1, 2);
      });
      plan.forEach(function (d, i) {
        var p = descAt + i * 20;
        put32(b, p, rva(d.ilt)); put32(b, p + 12, rva(d.nameAt)); put32(b, p + 16, rva(d.iat));
        d.hints.forEach(function (h, k) { put32(b, d.ilt + k * 4, rva(h)); put32(b, d.iat + k * 4, rva(h)); });
      });
      dir.imp = [rva(descAt), 20 * (plan.length + 1)];
      dir.iat = [rva(iat), iatEnd - iat];
      o = at;
    }
    o = align(o, 4);
    if (exp.length) {
      var ex = o, fnAt = ex + 40, nmAt = fnAt + exp.length * 4, ordAt = nmAt + exp.length * 4;
      var strAt = ordAt + exp.length * 2;
      var modAt = strAt; putAscii(b, modAt, node.name); strAt += align(node.name.length + 1, 2);
      var names = exp.slice().sort();
      names.forEach(function (n, i) {
        put32(b, fnAt + i * 4, rva(textRaw + 0x400 + i * 0x40 + (r() % 0x20)));
        put32(b, nmAt + i * 4, rva(strAt));
        put16(b, ordAt + i * 2, i);
        strAt = putAscii(b, strAt, n) + 1;
      });
      put32(b, ex + 4, when); put32(b, ex + 12, rva(modAt)); put32(b, ex + 16, 1);
      put32(b, ex + 20, names.length); put32(b, ex + 24, names.length);
      put32(b, ex + 28, rva(fnAt)); put32(b, ex + 32, rva(nmAt)); put32(b, ex + 36, rva(ordAt));
      dir.exp = [rva(ex), strAt - ex];
      o = strAt;
    }
    var entry = vas[T] + align(o - textRaw, 16) + 0x40;

    /* the section contents */
    fillCode(b, o, textEnd, r);
    fillData(b, ptrs[D], ptrs[D] + raws[D], r);
    var dataStrings = [PRODUCT, COMPANY, node.name];
    var dp = ptrs[D] + 0x20;
    dataStrings.forEach(function (t) { dp = putAscii(b, dp, t) + 1; dp = align(dp, 4); });
    if (kind === 'sys') fillCode(b, ptrs[2], ptrs[2] + raws[2], r);

    var ver = versionInfo(node, kind);
    var rs = ptrs[R];
    /* the resource tree: type 16 (version), name 1, language 0x409, then the data entry */
    put32(b, rs + 12, 0x00010000); put32(b, rs + 16, 16); put32(b, rs + 20, 0x80000018);
    put32(b, rs + 24 + 12, 0x00010000); put32(b, rs + 24 + 16, 1); put32(b, rs + 24 + 20, 0x80000030);
    put32(b, rs + 48 + 12, 0x00010000); put32(b, rs + 48 + 16, 0x409); put32(b, rs + 48 + 20, 0x48);
    var dataAt = 0x58;
    put32(b, rs + 0x48, vas[R] + dataAt); put32(b, rs + 0x4C, ver.length);
    ver.forEach(function (v, i) { put8(b, rs + dataAt + i, v); });
    var after = align(dataAt + ver.length, 16);
    var strEnd = fillStrings(b, rs + after, rs + Math.floor(raws[R] * 0.45), r);
    fillRandom(b, strEnd, rs + raws[R], r);
    fillReloc(b, ptrs[L], ptrs[L] + raws[L], r);

    /* the headers */
    var h = PE;
    putAscii(b, h, 'PE');
    put16(b, h + 4, 0x14C); put16(b, h + 6, sections.length); put32(b, h + 8, when);
    put16(b, h + 20, 0xE0);
    put16(b, h + 22, isDll ? 0x210E : (kind === 'exe' ? 0x010F : 0x010E));
    var oh = h + 24;
    put16(b, oh, 0x10B); put8(b, oh + 2, 6); put8(b, oh + 3, 0);
    put32(b, oh + 4, raws[T]);
    put32(b, oh + 8, raws[D] + raws[R]);
    put32(b, oh + 12, 0x1000);
    put32(b, oh + 16, entry); put32(b, oh + 20, vas[T]); put32(b, oh + 24, vas[D]);
    var base = kind === 'exe' ? 0x01000000 : (kind === 'sys' ? 0x10000 : (0x74000000 + (r() % 0x80) * 0x10000));
    put32(b, oh + 28, base); put32(b, oh + 32, 0x1000); put32(b, oh + 36, 0x200);
    put16(b, oh + 40, 5); put16(b, oh + 44, 5); put16(b, oh + 48, kind === 'exe' ? 4 : 5);
    put32(b, oh + 56, imageSize); put32(b, oh + 60, HDR);
    put16(b, oh + 68, kind === 'sys' ? 1 : (node.name.toLowerCase() === 'cmd.exe' ? 3 : 2));
    put32(b, oh + 72, 0x100000); put32(b, oh + 76, 0x1000); put32(b, oh + 80, 0x100000); put32(b, oh + 84, 0x1000);
    put32(b, oh + 92, 16);
    function setDir(i, pair) { if (pair) { put32(b, oh + 96 + i * 8, pair[0]); put32(b, oh + 100 + i * 8, pair[1]); } }
    setDir(0, dir.exp); setDir(1, dir.imp); setDir(2, [vas[R], raws[R]]); setDir(5, [vas[L], raws[L]]); setDir(12, dir.iat);
    var sh = oh + 224;
    var flags = { '.text': 0x60000020, '.data': 0xC0000040, 'INIT': 0xE2000020, '.rsrc': 0x40000040, '.reloc': 0x42000040 };
    sections.forEach(function (name, i) {
      var p = sh + i * 40;
      putAscii(b, p, name);
      put32(b, p + 8, raws[i] + (name === '.data' ? 0x1000 : 0)); put32(b, p + 12, vas[i]);
      put32(b, p + 16, raws[i]); put32(b, p + 20, ptrs[i]); put32(b, p + 36, flags[name]);
    });
    return b;
  }

  /* ---------- a registry hive ---------- */

  var HIVE_KEYS = {
    system: ['Select', 'ControlSet001', 'CurrentControlSet', 'MountedDevices', 'Setup', 'Services', 'Control', 'Enum', 'Hardware Profiles', 'DriverDatabase', 'Class', 'Keyboard Layout', 'Session Manager', 'Windows'],
    software: ['Classes', 'Citrouille', 'Tarte', 'CurrentVersion', 'Run', 'Policies', 'Uninstall', 'Setup', 'Fonts', 'Cryptography', 'ODBC', 'Description', 'Program Files', 'App Paths'],
    sam: ['SAM', 'Domains', 'Account', 'Users', 'Names', 'Administrator', 'Guest', 'Builtin', 'Aliases', 'Groups'],
    security: ['Policy', 'Accounts', 'Cache', 'SAM', 'Secrets', 'PolAdtEv', 'PolAcDmN', 'PolPrDmN', 'PolSecretEncryptionKey'],
    user: ['Console', 'Control Panel', 'Desktop', 'Environment', 'Keyboard Layout', 'Software', 'Citrouille', 'AppEvents', 'EventLabels', 'Schemes', 'Sounds', 'Colors', 'Cursors', 'Mouse']
  };
  var HIVE_VALUES = ['DisplayName', 'ImagePath', 'Start', 'Type', 'ErrorControl', 'Group', 'DependOnService', 'Description', 'InstallDate', 'ProductName', 'Version', 'Default', 'Path', 'Wallpaper', 'ScreenSaveTimeOut'];

  function buildHive(node, len, r) {
    var b = new Uint8Array(len);
    var n = node.name.toLowerCase().replace(/\.log$/, '');
    var pool = HIVE_KEYS[n === 'default' || n === 'userdiff' ? 'user' : (HIVE_KEYS[n] ? n : 'user')];
    putAscii(b, 0, 'regf'); put32(b, 4, 1 + (r() & 255)); put32(b, 8, 1 + (r() & 255));
    put32(b, 12, stamp(node.mtime)); put32(b, 20, 1); put32(b, 24, 3); put32(b, 32, 1);
    put32(b, 36, 0x20); put32(b, 40, Math.max(0, len - 4096));
    putWide(b, 0x30, '\\Device\\Harddisk0\\Partition1\\Citrouille\\Config\\' + node.name);
    var at = 4096;
    while (at + 64 < len) {
      var end = Math.min(len, at + 4096);
      putAscii(b, at, 'hbin'); put32(b, at + 4, at - 4096); put32(b, at + 8, end - at);
      var o = at + 32;
      while (o + 96 < end) {
        var v = r(), kind = v % 6, size;
        if (kind < 2) {
          var name = pool[(v >>> 4) % pool.length];
          size = align(0x50 + name.length, 8);
          put32(b, o, -size); putAscii(b, o + 4, 'nk'); put16(b, o + 6, 0x20);
          put32(b, o + 8, stamp(node.mtime)); put32(b, o + 0x14, r() & 0xFFFF0);
          put16(b, o + 0x4C, name.length); putAscii(b, o + 0x50, name);
        } else if (kind < 4) {
          var vn = HIVE_VALUES[(v >>> 4) % HIVE_VALUES.length];
          size = align(0x18 + vn.length, 8);
          put32(b, o, -size); putAscii(b, o + 4, 'vk'); put16(b, o + 6, vn.length);
          put32(b, o + 8, 4); put32(b, o + 12, r() & 0xFFFF); put32(b, o + 16, 1 + (r() % 7));
          putAscii(b, o + 0x14, vn);
        } else if (kind === 4) {
          var text = MESSAGES[(v >>> 4) % MESSAGES.length];
          size = align(8 + text.length * 2 + 2, 8);
          put32(b, o, -size); putWide(b, o + 4, text);
        } else {
          size = 8 + (r() % 8) * 8;
          put32(b, o, -size); put32(b, o + 4, 0x666C); put16(b, o + 4, 0x666C);
          for (var k = 8; k < size; k += 4) put32(b, o + k, 0x20 + (r() & 0xFFF) * 8);
        }
        o += size;
      }
      at = end;
    }
    return b;
  }

  /* ---------- an event log ---------- */

  function buildEvt(node, len, r) {
    var b = new Uint8Array(len);
    var when = stamp(node.mtime);
    var sources = ['EventLog', 'Service Control Manager', 'Print', 'Application Popup', 'Tcpip'];
    var messages = ['The Event log service was started.', 'The Print Spooler service entered the running state.',
                    'The Service Control Manager started.', 'The system was started.'];
    putAscii(b, 4, 'LfLe'); put32(b, 0, 0x30); put32(b, 8, 1); put32(b, 12, 1); put32(b, 16, 0x30);
    put32(b, 36, 0x80000); put32(b, 44, 0x30);
    put32(b, 40, 0x93A80);
    var o = 0x30, num = 1;
    while (num <= 60) {
      var src = sources[r() % sources.length], msg = messages[r() % messages.length];
      var srcAt = o + 56, compAt = putWide(b, srcAt, src), strAt = putWide(b, compAt, COMPUTER);
      var strEnd = putWide(b, strAt, msg);
      var size = align(strEnd - o + 4, 4);
      if (o + size + 0x30 > len) break;
      put32(b, o, size); putAscii(b, o + 4, 'LfLe'); put32(b, o + 8, num);
      put32(b, o + 12, when + num * 60); put32(b, o + 16, when + num * 60);
      put32(b, o + 20, 6000 + (r() % 100)); put16(b, o + 24, 4); put16(b, o + 26, 1);
      put32(b, o + 36, strAt - o); put32(b, o + 44, strAt - o);
      put32(b, o + size - 4, size);
      o += size; num++;
    }
    put32(b, 20, o); put32(b, 24, num); put32(b, 28, 1);
    return b;
  }

  /* ---------- a code page or locale table ---------- */

  function buildNls(node, len, r) {
    var b = new Uint8Array(len);
    put16(b, 0, 13); put16(b, 2, 1252 & 0xFFFF); put16(b, 4, 1); put16(b, 6, 2);
    putAscii(b, 8, 'NLS');
    var word = 0, o = 16;
    while (o + 2 <= len) {
      if (r() % 9 === 0) word = r() & 0xFFFF; else word = (word + 1) & 0xFFFF;
      put16(b, o, word);
      o += 2;
    }
    return b;
  }

  /* ---------- a cursor ---------- */

  /* A 32 by 32 picture drawn into a grid, 1 where the shape is. */
  function grid() {
    var g = [];
    for (var y = 0; y < 32; y++) { g.push([]); for (var x = 0; x < 32; x++) g[y].push(0); }
    return g;
  }
  function px(g, x, y) { if (x >= 0 && x < 32 && y >= 0 && y < 32) g[y][x] = 1; }
  function rect(g, x, y, w, h) { for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) px(g, x + i, y + j); }
  function line(g, x0, y0, x1, y1, t) {
    var steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
    for (var s = 0; s <= steps; s++) {
      var x = Math.round(x0 + (x1 - x0) * s / steps), y = Math.round(y0 + (y1 - y0) * s / steps);
      rect(g, x, y, t || 1, t || 1);
    }
  }
  function tri(g, x0, y0, x1, y1, x2, y2) {
    for (var y = 0; y < 32; y++) for (var x = 0; x < 32; x++) {
      var d1 = (x - x1) * (y0 - y1) - (x0 - x1) * (y - y1);
      var d2 = (x - x2) * (y1 - y2) - (x1 - x2) * (y - y2);
      var d3 = (x - x0) * (y2 - y0) - (x2 - x0) * (y - y0);
      if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) px(g, x, y);
    }
  }
  function arrow(g, ox, oy) {
    for (var i = 0; i < 12; i++) rect(g, ox, oy + i, i + 1, 1);
    rect(g, ox, oy + 12, 4, 1);
    tri(g, ox, oy + 12, ox + 5, oy + 12, ox + 2, oy + 17);
    rect(g, ox + 3, oy + 12, 3, 8);
  }
  function hourglass(g, ox, oy, w, h) {
    rect(g, ox, oy, w, 1); rect(g, ox, oy + h - 1, w, 1);
    tri(g, ox + 1, oy + 1, ox + w - 2, oy + 1, ox + w / 2, oy + h / 2);
    tri(g, ox + 1, oy + h - 2, ox + w - 2, oy + h - 2, ox + w / 2, oy + h / 2);
  }
  function shapeOf(stem) {
    var g = grid(), hot = [0, 0];
    switch (stem) {
      case 'arrow': arrow(g, 4, 2); hot = [4, 2]; break;
      case 'up': tri(g, 16, 3, 8, 14, 24, 14); rect(g, 13, 14, 6, 14); hot = [16, 3]; break;
      case 'cross': rect(g, 15, 4, 2, 24); rect(g, 4, 15, 24, 2); hot = [16, 16]; break;
      case 'ibeam': rect(g, 11, 4, 10, 2); rect(g, 11, 26, 10, 2); rect(g, 15, 6, 2, 20); hot = [16, 16]; break;
      case 'help': arrow(g, 3, 2); rect(g, 18, 14, 8, 2); rect(g, 24, 16, 2, 4); rect(g, 20, 20, 6, 2); rect(g, 20, 22, 2, 3); rect(g, 20, 27, 2, 2); hot = [3, 2]; break;
      case 'busy': case 'wait': hourglass(g, 9, 4, 14, 24); hot = [16, 16]; break;
      case 'working': arrow(g, 3, 2); hourglass(g, 16, 14, 11, 16); hot = [3, 2]; break;
      case 'no': for (var a = 0; a < 360; a += 3) { var t = a * Math.PI / 180; rect(g, Math.round(16 + Math.cos(t) * 11), Math.round(16 + Math.sin(t) * 11), 3, 3); } line(g, 8, 8, 24, 24, 3); hot = [16, 16]; break;
      case 'move': line(g, 16, 3, 16, 29, 2); line(g, 3, 16, 29, 16, 2); tri(g, 16, 1, 11, 8, 21, 8); tri(g, 16, 31, 11, 24, 21, 24); tri(g, 1, 16, 8, 11, 8, 21); tri(g, 31, 16, 24, 11, 24, 21); hot = [16, 16]; break;
      case 'size1': line(g, 6, 6, 26, 26, 2); tri(g, 3, 3, 12, 5, 5, 12); tri(g, 29, 29, 20, 27, 27, 20); hot = [16, 16]; break;
      case 'size2': line(g, 16, 5, 16, 27, 2); tri(g, 16, 1, 10, 9, 22, 9); tri(g, 16, 31, 10, 23, 22, 23); hot = [16, 16]; break;
      case 'size3': line(g, 26, 6, 6, 26, 2); tri(g, 29, 3, 20, 5, 27, 12); tri(g, 3, 29, 12, 27, 5, 20); hot = [16, 16]; break;
      case 'size4': line(g, 5, 16, 27, 16, 2); tri(g, 1, 16, 9, 10, 9, 22); tri(g, 31, 16, 23, 10, 23, 22); hot = [16, 16]; break;
      case 'pen': line(g, 6, 26, 22, 8, 3); tri(g, 4, 29, 6, 22, 11, 27); hot = [4, 29]; break;
      case 'hand': rect(g, 12, 3, 3, 14); rect(g, 15, 10, 3, 8); rect(g, 18, 11, 3, 8); rect(g, 21, 13, 3, 8); rect(g, 10, 16, 14, 10); rect(g, 7, 14, 4, 6); hot = [13, 3]; break;
      default: arrow(g, 4, 2);
    }
    return { g: g, hot: hot };
  }

  /* a 1-bit cursor file: the header, one 32 by 32 image with a two colour palette, the
     colour bits and then the mask. The fill is 1 in the grid, and its outline is made here. */
  function buildCur(node, len, r) {
    var m = /^(.+)_([ilm])\.cur$/i.exec(node.name) || [0, 'arrow', 'm'];
    var shape = shapeOf(m[1].toLowerCase()), g = shape.g, variant = m[2].toLowerCase();
    var x, y, size = 40 + 8 + 128 + 128, b = new Uint8Array(6 + 16 + size);
    put16(b, 2, 2); put16(b, 4, 1);
    b[6] = 32; b[7] = 32; b[8] = 2;
    put16(b, 10, shape.hot[0]); put16(b, 12, shape.hot[1]);
    put32(b, 14, size); put32(b, 18, 22);
    var h = 22;
    put32(b, h, 40); put32(b, h + 4, 32); put32(b, h + 8, 64); put16(b, h + 12, 1); put16(b, h + 14, 1);
    put32(b, h + 20, 256);
    put32(b, h + 32, 2);
    put32(b, h + 40, 0); put32(b, h + 44, 0x00FFFFFF);
    var xorAt = h + 48, andAt = xorAt + 128;
    for (y = 0; y < 32; y++) {
      var row = 31 - y;
      for (x = 0; x < 32; x++) {
        var fill = g[y][x] === 1, edge = false;
        if (!fill) {
          for (var j = -1; j <= 1 && !edge; j++) for (var i = -1; i <= 1; i++) {
            var yy = y + j, xx = x + i;
            if (yy >= 0 && yy < 32 && xx >= 0 && xx < 32 && g[yy][xx] === 1) { edge = true; break; }
          }
        }
        /* colour bit 1 is white, and mask bit 1 lets the screen through */
        var white = false, see = true;
        if (variant === 'm') { if (fill) { white = false; see = false; } else if (edge) { white = true; see = false; } }
        else if (variant === 'l') { if (fill) { white = true; see = false; } else if (edge) { white = false; see = false; } }
        else { if (fill) { white = true; see = true; } else if (edge) { white = false; see = false; } }
        if (white) b[xorAt + row * 4 + (x >> 3)] |= 0x80 >> (x & 7);
        if (see) b[andAt + row * 4 + (x >> 3)] |= 0x80 >> (x & 7);
      }
    }
    return b;
  }

  /* ---------- asking for a file ---------- */

  function bytes(node) {
    var kind = kindOf(node);
    if (!kind) return null;
    var r = rng(hashOf(node.name.toLowerCase() + '|' + (node.size || 1)));
    var len = lengthOf(node, r);
    if (PE_KINDS[kind]) return buildPE(node, kind, len, r);
    if (kind === 'hive') return buildHive(node, len, r);
    if (kind === 'evt') return buildEvt(node, len, r);
    if (kind === 'nls') return buildNls(node, len, r);
    if (kind === 'cur') return buildCur(node, len, r);
    return null;
  }

  /* What a text editor makes of bytes. Notepad turns a zero byte into a blank, and shows
     anything past the plain letters as the Windows-1252 character with that number. The
     characters are the ones the pixel fonts have; any other becomes one of those. */
  var CP1252 = [0x20AC, 32, 0x201A, 0x0192, 0x201E, 0x2026, 0x2020, 0x2021, 0x02C6, 0x2030, 0x0160, 0x2039, 0x0152, 32, 0x017D, 32,
                32, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2013, 0x2014, 0x02DC, 0x2122, 0x0161, 0x203A, 0x0153, 32, 0x017E, 0x0178];
  var map = null;
  function charMap(allowed) {
    if (map) return map;
    var ok = {}, i;
    for (i = 0; i < allowed.length; i++) ok[allowed.charAt(i)] = true;
    map = new Uint16Array(256);
    for (i = 0; i < 256; i++) {
      var c;
      if (i === 10 || i === 13) c = String.fromCharCode(i);
      else if (i < 32 || i === 127) c = ' ';
      else if (i < 127) c = String.fromCharCode(i);
      else if (i < 160) c = String.fromCharCode(CP1252[i - 128]);
      else c = String.fromCharCode(i);
      if (allowed && c.charCodeAt(0) > 126 && !ok[c]) c = allowed.charAt(i % allowed.length);
      map[i] = c.charCodeAt(0);
    }
    return map;
  }

  function text(node, allowed) {
    var b = bytes(node);
    if (!b) return null;
    var m = charMap(allowed || '');
    var out = [], codes = new Array(8192), n = b.length;
    for (var i = 0; i < n; i += 8192) {
      var end = Math.min(n, i + 8192), k = 0;
      for (var j = i; j < end; j++) codes[k++] = m[b[j]];
      codes.length = k;
      out.push(String.fromCharCode.apply(null, codes));
      codes.length = 8192;
    }
    return out.join('');
  }

  /* a cursor as a picture Image Viewer can draw */
  function imageSrc(node) {
    if (kindOf(node) !== 'cur') return null;
    var b = bytes(node), s = '';
    for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return 'data:image/x-icon;base64,' + window.btoa(s);
  }

  return { can: can, bytes: bytes, text: text, imageSrc: imageSrc, kindOf: kindOf };
})();
