# Citrouille Tarte 2000

A browser reimplementation of the Citrouille desktop from Chron. 800x600, scaled to fit
whatever window you open it in.

Open `index.html` in any browser. No server needed.

## Dev shortcuts

| URL | Effect |
| --- | --- |
| `index.html` | normal boot, once the page is clicked |
| `index.html#dev` | skip the click and the boot screen |
| `index.html#dev:finder,minesweeper,solitaire` | skip boot and open those apps |
| `index.html#dev:citrouille-search,twotabs` | as above, plus a second browser tab so the inactive tab styling is visible |
| `index.html#dev:path=C:\My Documents` | skip boot and open a folder in Explorer, or a file in the program its type opens with |
| `index.html#dev:jsbars` | skip boot and draw the scroll bars the way Firefox gets them, from `js/scrollbars.js`, even in Chrome or Edge; it combines with the rest, as in `#dev:jsbars,notepad`. Setting `localStorage` `c2k.jsbars` to `1` does the same for every load |

App ids: `file-explorer`, `struggle-of-nations-2`, `my-computer`, `homework`, `good-mail`,
`recycle-bin`, `citrouille-search`, `minesweeper`, `solitaire`, `cleanmgr`, `defrag`, `backup`, `horns-3`, `finder`, `welcome`.

The Entertainment programs are `cdplayer`, `sound` (Sound Recorder) and `mplayer` (Citrouille Media Player).
`recycle-bin`, `citrouille-search`, `minesweeper`, `solitaire`, `charmap`, `dialer`, `hypertrm`, `wab`, `horns-3`, `finder`, `welcome`.
`recycle-bin`, `citrouille-search`, `minesweeper`, `solitaire`, `horns-3`, `finder`, `welcome`,
`magnify`, `osk`, `narrator`, `utilman`.

## What works

- A switched-off black screen until you click, then the boot screen with an animating
  progress bar, then the desktop.
- Desktop icons: click to select, drag a marquee to select several, double click to open,
  right click for a context menu.
- Windows: drag, resize from the corner, minimise, maximise, close, correct z-order,
  double click the title bar to maximise.
- Taskbar with buttons for open windows, quick launch, tray, and a live clock.
- Quick Launch icons, the entries pinned on the Start menu, and those inside Programs and Favourites
  can be dragged into a new order (a line shows where one will go); Sort by Name on an entry's menu
  puts its folder back in name order. Programs, Documents and the rest below the line stay put.
- Start menu, including Run, which starts a program by the name it has or by the name of its file (`calc`, `sol`, `minesweeper.exe`), and the Shut Down dialog (Log off, Shut down, Restart, Stand by).
- **Citrouille Search** (`js/browser.js`, `search.exe` in `C:\Program Files\Citrouille Search`; on the
  desktop, Quick Launch and Start > Programs): a tabbed browser drawn after the browser windows of
  `Vokando-Buravetian fancy.png`, with Back, Forward, Refresh, an address box with its list of
  recent pages, and a menu button for new tabs and windows, Home, Favourites, History, View Source,
  Internet Options and Help. It shows the pages of `js/web.js` and nothing from the real network.
  A tab can be slid along the strip to a new place, or dropped
  away from the strip to open in a window of its own with its Back and Forward list, or dropped on
  another browser window's strip to move into that window (Escape puts it back; a window's only tab
  can join another window but does not open a new one). The menu's Show All History opens `about:history` (every page of the last Internet Options days, up
  to 500, by Today, Yesterday and Older, with a box to narrow them, Delete and Clear History), and
  Organise Favourites opens `about:favourites` (Rename, Move Up, Move Down, Delete).
  Its home and results pages are laid out as a plain search engine of 2000, with Web, News and
  Directory tabs (News and Directory are unavailable for now) and Search and Surprise Me. Words,
  or anything without a dot, are searched for in the page index. Links open with a click, in
  a new tab with Ctrl+click or the middle button, and have their own right-click menu. Alt+Left,
  Alt+Right, Alt+Home, F5 and F6 work; a real browser keeps Ctrl+T and Ctrl+W for itself, so tabs
  are opened and closed with + and X. An address typed in Run or the taskbar's Address bar opens
  here, as do `.htm` and `.html` files. Internet Options sets the home page
  (and Reset Web Settings puts it back), clears the history, keeps the pages in Temporary Internet
  Files (the newest fifty; Delete Files empties it), and sets Colours, Fonts and Accessibility for
  pages, AutoComplete of addresses, and Content Advisor, which with a supervisor password never shows
  the sites listed. Its Advanced boxes Underline links, Show pictures, Use smooth scrolling, Show
  friendly HTTP error messages, Use inline AutoComplete, Search from the Address bar, Reuse windows
  for launching shortcuts and Empty Temporary Internet Files folder take effect too.
  Favourites and history are kept in `localStorage` as `c2k.search.favourites` and
  `c2k.search.history`.
- **Finder**: the Current Events 3 chat room, replaying the transcript from the artwork.
  You can type into it.
- **Minesweeper** (`js/minesweeper.js`, Start > Programs > Accessories > Games, `minesweeper.exe` in
  `C:\Citrouille\System`): a Windows 2000 style game with pictures of its own. The cells, flags,
  question marks, mines, numbers, the three-digit seven-segment mine counter and timer, and the
  smiley button (smiling, surprised while a square is held, dead, wearing sunglasses) are drawn
  pixel by pixel by `tools/build-minesweeper-art.py` into `assets/ui/minesweeper.png`, and the
  edges round the field are `border-image`s from the same script. The window is exactly the game
  (16px a square, 24 across and 67 down round it). Left click opens a square, right click cycles
  flag, question mark and nothing, both buttons (or the middle one) on a number opens the squares
  round it once as many flags as the number are placed, and the first square opened is never a
  mine. The timer starts at 1 on the first click. The Game menu has New (F2), Beginner (9 by 9,
  10 mines), Intermediate (16 by 16, 40), Expert (30 by 16, 99), Custom... (Height 9 to 24, Width 8
  to 30, Mines 10 up to (height - 1) x (width - 1)), Marks (?), Colour (off greys the board), Sound
  (a tick a second and a tune on a win or a loss, off by default), Best Times... (the Fastest Mine
  Sweepers box, with Reset Scores) and Exit; the Help menu has Contents (F1), Search for Help on...,
  Using Help and About Minesweeper. A win in a new best time asks for a name. The choices and the
  best times are kept in `localStorage` as `c2k.minesweeper`. `Minesweeper.seed(n)` makes the next
  fields repeatable, which the checks use.
- **Solitaire** (`js/solitaire.js`, the same Games folder, `sol.exe`): Klondike, with seven row
  stacks, the deck and its waste and four suit stacks. Click the deck to turn one card or three
  (Draw One and Draw Three), click the empty deck to turn the waste over again, drag a card or a run
  to another row stack or a suit stack (it goes where it overlaps most among the places it may go,
  and snaps back otherwise), double-click a card to send it to a suit stack, right-click the table
  or press Ctrl+A to send every card that can go. Game menu: Deal (F2), Undo (Ctrl+Z, one move),
  Deck... (twelve card backs), Options... and Exit. Options: Draw One or Three; Scoring Standard
  (waste to row stack 5, to suit stack 10, row stack to suit stack 10, turning a row stack card 5,
  suit stack back to row stack -15, turning the waste over again -100 in Draw One and -20 from the
  third time in Draw Three, -2 every 10 seconds in a timed game, and 700000 divided by the seconds
  as a bonus on a win after 30 seconds), Vegas (a stake of $52, $5 a card on a suit stack, one pass
  in Draw One and three in Draw Three, and Keep running score carries the total from deal to deal)
  or None; Timed game, Status bar (Score and Time), Outline dragging (a dotted outline follows the
  pointer and the cards move only when dropped). A win runs the cards-bouncing cascade over the
  table (a click ends it) and asks "Deal again?". The options and the card back are kept in
  `localStorage` as `c2k.solitaire`; a game in play is not. A pointer position is read against the
  table's own rectangle and `WM.screenScale()`, so it is right at every scale. `Solitaire.seed(n)`
  makes the next deals repeatable. The card art is described under **Assets**; it is this
  machine's own drawing and the suits are the usual four (what the Chron setting calls the suits
  and the cards is not decided).
- **System Tools** (Start > Programs > Accessories > System Tools, their files in `C:\Citrouille\System`):
  three programs modelled on Windows 2000's, sharing `js/systools.js` (sizes as the shell writes
  them, the progress box, and the opener a drive's Properties sheet would call for each program:
  `SYSTOOLS.openFor('defrag', 'C:')`, which gives nothing for the floppy or the disc, as the
  real ones list hard disks only). Each has F1 Help and a book in Help under System Tools.
  - **Disk Cleanup** (`js/diskcleanup.js`, `cleanmgr.exe`, or Run `cleanmgr`): a Drive Selection box
    (hard disks only), "Disk Cleanup is calculating how much space you will be able to free",
    then the "Disk Cleanup for (C:)" sheet. The Disk Cleanup tab lists Downloaded Program Files
    (`C:\Citrouille\Downloaded Program Files`), Temporary Internet Files
    (`C:\Citrouille\Web\Temporary Internet Files`), Recycle Bin and Temporary files
    (`C:\Citrouille\Temp`) with check boxes and sizes, the total gained, the description of the picked
    item and View Files (Explorer on the folder, or the bin). Compress old files (the C: drive is FAT),
    Temporary Offline Files and the Content Indexer's catalogue are not listed. The More Options tab has
    Tarte components (opens the Tarte Components Wizard) and Installed programs (Add/Remove Programs).
    OK asks "Are you sure you want to perform these actions?", shows the cleaning progress and then
    really empties the bin and the folders of every file not in use (the same rule Explorer's Delete
    follows); opened again, the sizes read 0 bytes.
  - **Disk Defragmenter** (`js/defrag.js`, `dfrg.exe`): Windows 2000's `dfrg.msc` as a console with no
    tree: the menus Action, View and Help, the list of hard disks (Volume, Session Status, File
    System, Capacity, Free Space, % Free Space), the bands "Estimated disk usage before / after
    defragmentation" drawn as stripes (red fragmented, blue contiguous, green system files, white
    free), the buttons Analyse, Defragment, Pause (Resume), Stop and View Report, and the legend. The
    analysis ends with "Analysis is complete for: (C:)" (View Report, Defragment, Close), the report is
    Windows' Analysis Report (volume size, cluster size, used and free space, total, file and free
    space fragmentation, the file, pagefile and directory figures, and the most fragmented files;
    Print says there is no printer and Save As writes a text file), and defragmenting animates the
    lower band and ends with "Defragmentation is complete". The fragmentation is made from the
    machine's files: a FAT volume of 4,095 MB has 64 KB clusters, each file and folder takes whole
    clusters, and a fifth of the files (more than half of the big ones) are scattered in two to nine
    pieces by a repeatable hash of their paths, so the same disk always shows the same picture.
    Defragmenting packs the files and the drive keeps the files it packed (`frag` on the drive node,
    saved with the kept disk); a file made later is scattered again until the next defragmentation.
    Stop leaves the disk as it was.
  - **Backup** (`js/backup.js` the engine, `js/backupui.js`, `js/backupwiz.js`, `js/backupwin.js`,
    `backup.exe`): the window with the tabs Welcome, Backup, Restore and Schedule Jobs, the menus Job
    (New, Load Selections, Save Selections as a `.bks` file), View, Tools (Backup Wizard, Restore Wizard,
    Create an Emergency Repair Disk, Report, Options with General, Restore, Backup Type and Backup Log)
    and Help. The tree of check boxes (My Documents, My Computer with its drives and System State) is
    three-state like the real one. The Backup Wizard (What to Back Up, Items to Back Up, Where to Store
    the Backup with only File as the media type, Completing, and Advanced: Type of Backup, How to Back Up,
    Media Options, Backup Label, When to Back Up) and the Backup tab's Start Backup (Backup Job
    Information, Advanced, Schedule) write a real `.bkf` into the disk: a file whose `bkf` field holds the
    sets, each with the paths, sizes and a copy of what every file holds, and a log in
    `C:\Citrouille\Backup Logs`. Normal, Copy, Incremental and Differential differ by remembering what
    was backed up (a file's size and text), Daily is the same as Differential here. A backup to the floppy
    that does not fit says "There is not enough space on the disk." and writes nothing; the disc is
    read-only. Files in use are skipped and logged. The Restore Wizard and the Restore tab read a `.bkf`
    (Import File, or double click it in a folder) and restore to the original location, an alternate
    location (the folder structure is kept under the drive's letter) or a single folder, replacing nothing,
    only older files or always, with the Restore Progress box. Create an Emergency Repair Disk asks for a
    blank formatted floppy in A: and writes `setup.log`, `autoexec.nt` and `config.nt` there, and with
    the registry box ticked copies the hives to `C:\Citrouille\Repair`. Add Job on Schedule Jobs goes
    through the Backup Wizard and, with "Later", the Scheduled Task Wizard of Control Panel, preset with
    Backup and skipping its program page; the task runs Backup with the job (`APPS.run('backup', null,
    null, { job: id })`), and the calendar shows the Backup icon on the days a job's task falls.
- **Character Map** (`js/charmap.js`, Start > Programs > Accessories > System Tools, `charmap.exe`):
  Windows 2000's window, which has no menu bar. The Font list holds the machine's fonts, Arial
  first; the grid shows the characters of the font sixteen across, in the pixel family for 16 px
  (`ACCESSORIES.fonts.familiesAtPx`), and the character under the pointer is shown enlarged at
  32 px while the button is held (the Space bar switches it on and off from the keyboard). The
  arrow keys, Page Up and Down, Home and End and Ctrl+Home and Ctrl+End move through the grid.
  The status bar gives the Unicode value and name, `U+0041: Latin Capital Letter A`, and the key
  that types it, `Keystroke: Shift+A` or `Keystroke: Alt+0233` (a US keyboard; the Windows-1252
  bytes for Alt). A face holds what the machine's own pixel fonts hold (`tools/PixelFont.cs`):
  Windows-1252 and a few arrows and shapes, so Greek and Cyrillic are not offered; Symbol,
  Webdings, Marlett and Citdings hold the bytes 0x20 to 0xFF, whose status text is
  `Character Code: 0x41`. Select puts the character in Characters to copy, a double click does
  too, and Copy puts that text on the machine's clipboard (`APPS.setClip`), which Notepad and
  Taperlettre paste from (the font is not carried across). Advanced view adds Character set
  (Unicode, Windows: Western, and Windows: Symbol for the symbol faces), Group by (All, Unicode
  Subrange and Unicode Category, each of which opens its list of groups beside the window), Go to
  Unicode (four hex digits) and Search for (words that begin a word of the name, as `euro`; Search
  becomes Reset). The names are `js/charnames.js`, written by `tools/build-charnames.py` from
  Python's `unicodedata` for Basic Latin, Latin-1, Latin Extended-A, Greek, basic Cyrillic,
  punctuation, currency, arrows and shapes, and stay English in every language. The window menu
  has About Character Map (a window may now give `win.sysItems`).
- **Phone Dialer** (`js/dialer.js`, Accessories > Communications, `dialer.exe`): the small Phone Dialer
  of Windows 98 and NT 4 (Windows 2000's own has directories and conferences): a Number to dial
  box that keeps the numbers dialled, Dial, the twelve keys, and eight Speed dial buttons. Every
  key and every digit typed sounds its dual tone, the row and the column frequency of a telephone
  (697, 770, 852 and 941 Hz with 1209, 1336 and 1477 Hz) summed as a short wave and played through
  `SND.openSrc`. Menus: Connect (Dial, Hang Up, Exit), Edit (Speed Dial..., Cut, Copy, Paste,
  Delete), Tools (Connect Using..., Dialing Properties..., which opens Phone and Modem Options,
  Show Log... and Log Calls) and Help. Speed Dial saves eight names and numbers; a button with no
  number opens Program Speed Dial. The machine has no modem (Phone and Modem Options finds none to
  install), so Dial says `There are no phone lines available.` and Connect Using lists none.
  `Dialer.modems()` reads `localStorage` `c2k.cpl.modems`, a list of `{ name }`; with one, Dial shows
  the Dialing box with its Hang Up button, rings for four seconds and ends as a call nobody
  answers. Log Calls writes each call to `c2k.dialer.log` and Show Log opens it in Notepad as
  `C:\Citrouille\dialer.log`. The numbers, speed dial and the choice are in `c2k.dialer`.
- **HyperTerminal** (`js/hypertrm.js` and the terminal in `js/vtterm.js`, Accessories > Communications
  > HyperTerminal, `hypertrm.exe`): File, Edit, View, Call, Transfer and Help menus, a toolbar and a
  status bar (`Connected 0:00:12`, the emulation, `2400 8-N-1`, SCROLL, CAPS, NUM, Capture, Print
  echo). It starts with Connection Description (name and icon), then Connect To (country, area code,
  phone number, Connect using: the modems, Direct to Com1 and Direct to Com2, with Configure... giving
  the port's bits per second, data bits, parity, stop bits and flow control) and, for a modem, Connect
  (Dial, Modify...). A connection Direct to a port is open as soon as it is called and its time
  runs; what is typed goes out of the port, where nothing answers, and shows only if ASCII Setup's
  Echo typed characters locally is on, as on a real serial line (a Return alone is a carriage return,
  so it stays on the line unless Send line ends with line feeds is on). Properties has the Connect To
  and Settings tabs (keys as Terminal or Windows, what Backspace sends, the emulation, backscroll
  lines, ASCII Setup, ANSI Terminal Setup, Input Translation). The screen is 80 by 24, white on black,
  in Citrouille Mono, with a backscroll buffer, and reads ANSI and VT100 sequences (cursor moves,
  erase, insert and delete, scrolling regions, colours, bold, underline, reverse); every emulation
  but TTY reads them alike. Capture Text writes what arrives to a file, with Stop, Pause and
  Resume. Send File and Receive File ask for a protocol and then wait, as nothing answers. A
  saved connection is a text file `.ht` under `HyperTerminal data file` in `C:\Citrouille\Start
  Menu\Programs\Accessories\Communications\HyperTerminal`, beside the program's shortcut, as
  Windows keeps them, and opens in HyperTerminal. A modem line, if one is ever installed
  (`c2k.cpl.modems`), takes AT commands at the keyboard (`AT` answers `OK`) and dialling ends in
  `NO CARRIER`.
- **Address Book** (`js/addrbook.js`, Accessories, `wab.exe`): the Windows Address Book of Outlook
  Express 5. Toolbar New, Properties, Delete, Find People, Print and Action; a tree of Folders and
  Groups (Shared Contacts, Main Identity's Contacts, its groups, and the folders made with New
  Folder); a list with Name, E-Mail Address, Business Phone and Home Phone, sortable by clicking a
  heading or View > Sort By. A contact's property sheet has Name (names, Display, Nickname,
  e-mail addresses with Add, Edit, Remove and Set as Default), Home, Business, Personal, Other,
  NetMeeting and Digital IDs; a group has Group (members chosen with Select Members, or New
  Contact) and Group Details. Find People searches the Address Book by name, e-mail, address,
  phone and other, and by criteria on the Advanced tab; the Internet directory services in its
  Look in list fail as without a network. Import and Export do vCard 2.1 (`.vcf`), the book's
  own `.wab` and a text file of comma separated values, read by its headings. Send Mail says there
  is no mail client; Dial opens Phone Dialer with the number. It starts with no contacts. The book
  is kept in `localStorage` `c2k.wab` and written as `C:\Citrouille\Application Data\Address
  Book\Main Identity.wab` (JSON under a heading line, not Windows' binary file).
- **Accessibility** (Start > Programs > Accessories > Accessibility; `magnify.exe`, `osk.exe`,
  `narrator.exe` and `utilman.exe` in `C:\Citrouille\System`; `js/utilman.js`, `js/magnify.js`,
  `js/osk.js`, `js/narrator.js`): the four programs of Windows 2000's Accessibility folder, each
  with its Help topic (F1, the Help menu, and the Accessibility book in Help), a notice with "Do
  not show this message again" when it first starts, and an entry in Utility Manager.
  - **Magnifier**: a view of the screen at 1 to 9 times, docked at the top until it is dragged to
    the bottom or a side (or dropped elsewhere, where it floats), resized by its inner edge, and
    moved by dragging inside it, where the pointer is a hand. A docked view takes its strip off the
    work area (`--wa-t`, `--wa-b`, `--wa-l` and `--wa-r` on the screen): maximised windows and the
    desktop fit in what is left. Magnifier Settings: Magnification level; Tracking (Follow mouse
    cursor, Follow keyboard focus, Follow text editing); Presentation (Invert colours, Start
    Minimised, Show Magnifier); Help and Exit. The picture is a copy of the screen's markup in an
    iframe of the same page, with the same style sheets, magnified by CSS `zoom`, so the pixel fonts
    and sprites stay exactly as sharp as they are on the screen (a zoom of a whole number repeats
    each pixel). It is made again, at most about twelve times a second, whenever a mutation observer,
    typing, scrolling or a form control says the screen changed, and only slid when the pointer
    moves. It is the screen without itself. A copy cannot know `:hover` or `:active` (the browser's
    own), the pointer or the caret, so the pointer is drawn into the view from `assets/cursors` and
    the caret from `CPLFX.caretAt()`. Colours are inverted with a CSS filter. The cost is one
    `cloneNode` of the screen (a few hundred elements), a walk over it to copy what was typed and
    how far panes are scrolled, and one style and layout pass of the iframe. Settings are kept as
    `c2k.magnify`.
  - **On-Screen Keyboard**: the Enhanced (with the numeric keypad) or Standard keyboard, 101 or
    102 keys, with lights for Num, Caps and Scroll lock. The File, Keyboard (Enhanced and Standard,
    Regular Layout, 101, 102 and 106 keys), Settings (Always on Top, Use Click Sound, Typing Mode,
    Font) and Help menus; Block Layout and 106 keys are listed and dimmed. A key goes to the window
    that had the keyboard: pressing a key of the picture does not take the focus, and the machine's
    active window is put back as it was, and the key is handed over by `CPLFX.deliver`, the path
    StickyKeys and FilterKeys use, so a text box types it and the page's handlers see it. Shift,
    Ctrl, Alt and the Citrouille logo key latch as StickyKeys does (once for the next key, twice
    until pressed a third time); Caps Lock and Num Lock toggle, and follow the real keys. Typing
    Mode: Click to select; Hover to select (a minimum time); Joystick or key to select (a scanning
    interval, with a key of the keyboard, or a game port button, as the switch), which lights the
    rows, then the groups of four keys, then the key. Kept as `c2k.osk`.
  - **Narrator**: Announce events on screen, Read typed characters, Move mouse pointer to the
    active item (only while the pointer is drawn by the machine, since a page cannot move the real
    one), Start Narrator minimised, Voice... (Voice Settings, dials from 1 to 9 for speed, volume
    and pitch) and Exit. It reads, with the browser's `speechSynthesis`, the title of a window that
    comes forward and in a dialog its message and buttons, a menu as it opens and each item as it
    is lit, the control that takes the keyboard (with the state of a check box or option button),
    and the characters typed; CTRL silences it, CTRL+SHIFT+SPACEBAR reads the window,
    CTRL+SHIFT+ENTER the item and CTRL+SHIFT+INSERT the item in detail. The voice is one whose
    language is that of menus and dialogs, when there is one, and the words Narrator adds are in
    the dictionaries. Where there is no speech or no voice it cannot open and says so (the wording
    of Windows 2000's Help topic "Narrator could not open."). Everything it says goes through one
    engine object (`NARRATOR.setEngine`), which the checks replace. Kept as `c2k.narrator`.
  - **Utility Manager**: Narrator, Magnifier and On-Screen Keyboard with their status (Running or
    Not running), Start and Stop, and for each "Start automatically when Citrouille starts" and
    "Start automatically when Utility Manager starts" (Narrator's is on until cleared, so Narrator
    speaks as soon as Utility Manager opens, as the real one's did). The Citrouille logo key and U
    open it. Kept as `c2k.utilman`. The three programs call `UTILMAN.register` and
    `UTILMAN.changed()`, so the window and the programs agree. The logon boxes are left alone:
    Windows 2000's Log On to Windows box had no Utility Manager button.
- **My Computer / File Explorer / Homework**: browse a fake filesystem, open text files
  in Notepad. Dragging from an empty part of a folder draws the selection rectangle,
  which picks every icon or name it touches; with Ctrl it adds to what is picked.
- **Keyboard in Explorer and on the desktop**: Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+Z, Ctrl+A,
  Delete, Shift+Delete, F2, F3 (Search), F5, F4 and F6 (the address bar), Enter,
  Alt+Enter, Backspace, Alt+Left and Alt+Right, Shift+F10, the arrow keys, and typing the
  start of a name to pick it.
- **The Recycle Bin**: its Properties (the desktop icon's menu, File > Properties in the
  bin's window, Alt+Enter) are Windows 2000's sheet: a Global tab, with "Configure drives
  independently" or "Use one setting for all drives", "Do not move files to the Recycle
  Bin. Remove files immediately when deleted.", the size slider (a percentage of each
  drive, 10% to begin with) and "Display delete confirmation dialog"; and a tab for each
  hard disk, with the disk's size and the bin's largest size in megabytes. C: is 4,095 MB,
  so 10% is 409 MB. Apply stays grey until something changes; the settings are kept as
  `c2k.cpl.recycle` and put back at startup. They are in force: a delete asks to send the
  file, folder or items to the Recycle Bin unless the confirmation is off; with nothing
  kept a delete asks "Are you sure you want to delete" and removes the file for good (as
  Shift+Delete, the bin and the floppy do, always after asking); when the bin would pass
  its size the oldest items are emptied from it to make room, which also takes their
  Undo; an item larger than the whole bin is offered for permanent deletion ("is too
  large for the Recycle Bin"); dragging onto the bin asks the same. The desktop's My
  Computer and Recycle Bin, the ones the system made, cannot be deleted or moved off the
  desktop. A shortcut to either, such as the pin a drag to the Start button makes (one
  pin only), is an ordinary shortcut that can be cut, deleted and renamed, and files
  dropped on a shortcut to the bin are deleted. By design shortcuts have no arrow over
  their icons, which Windows 2000 drew, here or anywhere.
- **The font viewer**: a font in the Fonts folder opens (double click, Open, or from any
  Explorer window or Search) in a window titled with its typeface and kind, "Arial
  (TrueType)", as fontview.exe showed it: typeface name, file size, version and copyright
  at the top beside Done and Print, then the alphabet in both cases, the figures, and the
  pangram at 12, 18, 24, 36, 48, 60 and 72 points in the machine's pixel font for each
  size (the same families as Taperlettre; 60 pt, 80 pixels, has none and falls to the
  scalable outline), with a scroll bar when it is taller than the window. A font file
  that is not one of the machine's fonts says it is not a valid font file. The versions
  and copyright lines are in the table at the top of `js/fontview.js`. The Fonts folder
  is an ordinary folder: it has none of the real one's View > List Fonts By Similarity,
  Hide Variations or Font icon, and shows file names rather than typeface names.
- **Keyboard everywhere else**: Alt+F4 closes the window in front (on the desktop it is
  Shut Down) and Alt+Space drops its window menu. Every menu bar answers to Alt or F10,
  Alt and a heading's letter, the arrows, Enter and Escape, and every menu, the Start menu
  included, to the arrows, Enter, Escape and the underlined letters, which show while the
  keyboard is in use. In a dialog Enter presses the default button, Escape is Cancel, and
  Tab and Shift+Tab move between the controls; in Open and Save As the file list takes
  the arrows, Enter and Backspace. The shortcut keys each menu lists work: Notepad's
  Ctrl+N, Ctrl+O, Ctrl+S, Ctrl+P, Ctrl+Z, Ctrl+X, Ctrl+C, Ctrl+V, Ctrl+A, F5, Ctrl+F and
  F3, Paint's and Taperlettre's, and Task Manager's F5. Ctrl+N, Ctrl+T, Ctrl+W, Ctrl+Tab,
  Ctrl+Esc and the Windows key are kept by the browser or the computer running it, so
  they are listed but never arrive; Alt+F4 may close the browser window too.
- **Calculator**: the standard calculator, with memory, percent, square root, reciprocal
  and keyboard entry, including Ctrl+L, Ctrl+R, Ctrl+M and Ctrl+P for the memory keys.
- **Command Prompt**: DIR, CD, COPY, MOVE, DEL, REN, MD, RD, TYPE, ECHO, SET, PATH, START
  and the other everyday commands, on the machine's own disks. Typing the name of a
  program or a document opens it, and a `.bat` file runs line by line. The up and down
  arrows recall commands, F3 types out the last one, Tab finishes a name and Ctrl+C
  abandons the line.
- **Citrouille Paint**: pencil, brush, airbrush, eraser, fill, pick colour, magnifier,
  line, rectangle and ellipse, all drawn without smoothing; flip, rotate, invert and
  resize; saves `.bmp` files and sets the wallpaper. The menus' shortcut keys work
  wherever the window's focus is, Ctrl+L included for the Colour Box.
- **Taperlettre**: the word processor that opens `.doc` files, with fonts, bold, cunaric,
  underline, alignment, bullets, Find and Insert Date and Time. Ctrl+B, Ctrl+I and Ctrl+U
  set the style, Ctrl+L, Ctrl+E and Ctrl+R align the paragraph, and Tab types a tab.
  The ruler (View > Ruler) is WordPad's: it counts 72 pixels to the inch, numbers every whole inch that fits in the text's width
  (rebuilt when the window resizes) and shows the
  indents and tab stops of the paragraph the caret is in, or of the selected paragraphs, with
  a marker left off where they differ. Dragging the upper triangle sets the first line, the
  lower triangle the left indent (the first line stays where it is), the box under them both
  together and the triangle at the right end the right indent; a dotted guide line follows the
  drag and the markers snap to sixteenths of an inch. A click on the lower half of the ruler
  sets a tab stop (an L), dragging one moves it and dragging it off the ruler clears it. Tab
  runs to the paragraph's next stop, or to the next half inch past the last. Format >
  Paragraph... has Left, Right and First line boxes (inches, or a number followed by cm, mm,
  pt or pi) beside Alignment, and Format > Tabs... sets and clears stops by position. A
  paragraph keeps its indents as inline margins and text-indent and its stops as `data-tabs`,
  so they are saved in the `.doc`; a bulleted paragraph's text sits at its left indent with
  the bullet 24 pixels before it. Copy and Cut keep the markup beside the machine's text
  clipboard, so a paste in Taperlettre brings back paragraph formats, fonts and objects while
  a paste elsewhere gets plain text. A click on an object (a picture or an icon) selects it
  with a hatched frame and eight handles that size it, the corners freely and with Shift
  keeping the shape, from 8 pixels (24 by 36 for an icon) to 1600; Escape or a click
  elsewhere deselects, and the size is saved in the `.doc`. Taperlettre keeps its own undo
  list (Ctrl+Z, Ctrl+Y) of the page's markup, so indents, tab stops, font changes, pastes and
  object sizes undo as well as typing.
  Its fonts are Windows 2000's stock set,
  each traced from the real font: Arial, Arial Black, Citdings (Wingdings), Citrouille Mono,
  Citrouille Sans Serif (Microsoft Sans Serif), Comic Sans CT (Comic Sans MS), Courier New,
  Giorgia (Georgia), Impact, Loxbury (Tahoma), Lucida Console, Lucida Sans Universal (Lucida
  Sans Unicode), Marlett, Symbol, Times New Curan (Times New Roman), Trebuchet CT (Trebuchet
  MS), Valdino Linetype (Palatino Linotype), Verdana and Webdings, listed alphabetically as
  Windows does. They come in the sizes WordPad offers a TrueType font (8, 9, 10, 11, 12, 14,
  16, 18, 20, 22, 24, 26, 28, 36, 48 and 72 points, at 96 dots to the inch, so 8 pt is 11
  px), each one a pixel font of its own in regular and bold (the bold of a font with none is
  the one GDI makes up). Notepad's Set Font... offers the same fonts and sizes and sets one
  for the whole document. The size box and the Font dialog's Size list
  set it, and a document keeps its sizes when saved. As in WordPad, the font and size
  boxes and the Font dialog's fields can be typed into: any size from 1 to 1638 points
  (decimals allowed), with WordPad's own messages for anything else, and any font name,
  which the machine draws in Loxbury when it has no such font. Every size up to 36 pt has
  its own pixel font; a larger size that is not in the list is drawn from the installed
  outline and cut to whole pixels by an SVG filter. None of the fonts has a cunaric, so
  cunaric is the browser's slant of the upright pixel font. A character a font has no glyph
  for is drawn in Loxbury at the same size: the stack is the font, then "Citrouille UI" at
  that size, then the generic family, so Latin text never comes from Loxbury while the
  Krenish-Gwerinish runes, the Japanese Akasoran uses and the signs for the krone, pysau,
  scilling and wynn exist in every size, regular and bold (`css/script-fonts.css`).
- **Control Panel**: Start > Settings, or My Computer. The 22 applets Windows 2000
  Professional had by default, each with all its tabs, OK, Cancel and an Apply that lights
  when something changes. Every setting is remembered (localStorage `c2k.cpl.*`), and where
  the machine has nothing to change, that is all a setting does. The applets can be opened
  and given shortcuts, but not deleted, renamed or added to. What really works:
  - **System** (also My Computer's Properties, Explorer's Properties in My Computer, and
    Windows+Pause where the browser lets it through): the owner, Tarlen Ashbrow, the
    product's name as VER prints it, the memory Task Manager reports; the computer's name
    and workgroup can be changed. My Computer's Manage opens Computer Management. User
    Profiles' Change Type... opens Change Profile Type, its Roaming profile greyed, there
    being no roaming profile; Delete is greyed, the profile being in use. Copy To... opens
    Copy To, with Browse... for a folder and Change... for the user or group permitted to
    use the copy, but the copy fails with the shell's copy error, the profile's NTUSER
    being in use while the owner is logged on. Environment Variables' New..., Edit... and
    Delete keep the user's and the system's variables, and a Command Prompt opened after
    that starts with them. Hardware Profiles' Properties, Copy, Rename and Delete keep
    the profiles (the machine boots without asking which, there being one set of
    hardware). Identification Changes' More... keeps a primary DNS suffix, which the full
    computer name shows. A device's Driver tab lists its driver files, Update Driver...
    runs the Upgrade Device Driver Wizard to its end, where it finds no better driver, and
    Uninstall takes the device off the lists until the next startup, when Plug and Play
    finds it again.
  - **Add/Remove Programs**: the programs under Program Files, with sizes. Remove deletes
    the program's folder and the shortcuts Setup made, so it no longer starts. Calculator,
    Citrouille Paint and Sound Recorder are Tarte components, removed and put back in the Tarte
    Components Wizard. The shell, Notepad, Command Prompt and Task Manager are neither.
    Tarte Actualisation, here and in Add Printer, opens Citrouille Search at
    `actualisation.citrouille.com`, which no server answers: the browser shows its "page cannot
    be displayed" page, worded as Internet Explorer 5's, the same one as for any site it
    cannot show.
  - **Accessibility Options**, on the machine's own keyboard handling: StickyKeys holds a
    Shift, Ctrl or Alt pressed on its own for the next key, locks it when pressed twice and
    goes off when two are held together, and a latched modifier holds for the next mouse
    click as well; FilterKeys, with Windows' default settings,
    ignores a key held for less than a second and a held key's repeats; ToggleKeys sounds a
    high tone for Caps Lock, Num Lock or Scroll Lock turned on and a low one for off;
    SoundSentry flashes the active caption bar, the active window or the screen, as its
    Settings choose, whenever a system sound plays; High Contrast puts on the High Contrast
    Black scheme. Their keyboard shortcuts work as Windows' did, Shift five times, right
    Shift held for 8 seconds, Num Lock held for 5, left Alt+left Shift+Print Screen or Num
    Lock, with Windows' warning and its rising and falling sweep when the General tab asks
    for them, and Automatic reset turns them all off after the idle time. Each feature's
    Settings is Windows 2000's, and every option in it works: Use shortcut; StickyKeys'
    locking on a second press, two keys at once turning it off and its sounds; FilterKeys'
    Ignore repeated keystrokes (BounceKeys) or Ignore quick keystrokes and slow down the
    repeat rate, each with its Advanced Settings and test box, and its beeps; High
    Contrast's scheme, Windows 2000's High Contrast Black (large) by default; MouseKeys' top speed, acceleration, Ctrl and Shift, and the Num Lock
    state it works in. StickyKeys, FilterKeys and MouseKeys can show their status in the
    tray, StickyKeys' with the latched and locked keys.
  - **Mouse**: the double-click speed is the machine's (the browser's own double-click is
    set aside), the buttons can be swapped, the Files and Folders choice is Folder Options'
    single or double click, and Pointers shows a pointer for each of Windows' fifteen
    kinds. Swapped, the right button focuses a text box, puts the caret where it is pressed
    and selects as it drags, and the left one gives the shortcut menu without moving the
    caret. The pointer schemes are Tarte Standard, the same with large or extra large
    pointers (every pixel 2 or 3 pixels square), Tarte Black (a black body in a white
    outline) and Tarte Inverted, which the machine draws itself, as Windows' own Inverted
    pointers are made, with a black outline round a body that inverts the screen under it;
    and the pointer shadow, for every
    pointer the machine has at 1x, 2x and 3x; Save As... and Delete keep and remove pointer
    schemes of the owner's own, and Use Default stays greyed, no pointer having been
    changed from its scheme's, there being no other pointer files. A pointer speed or acceleration other than the
    default, Snap To, or Accessibility Options' MouseKeys (the numeric keypad with Num Lock
    on: the arrows' keys move, 5 clicks, + double clicks, / and - pick the button, 0 holds it
    and . lets it go) have the machine draw the pointer itself; see Known gaps for the catch.
  - **Date/Time**: the Time Zone tab lists every zone in the Weltenzyklopädie's "List of
    time zones", and its map slides so the chosen zone sits in the middle. The machine's
    clock is CUT plus the zone's offset; the default, Therundian Standard Time, is Kanland's,
    so the clock is the wiki's CUT clock. Daylight saving can be ticked only for a zone the
    wiki gives a summer time; the wiki gives no dates for it, so the machine's rule is its
    own: an hour ahead from the last Protadag of Ungertre to the last Protadag of Mithalgull.
  - **Keyboard**: a repeat delay or rate other than the default makes the machine repeat a
    held key itself, from a quarter of a second to one second and from about 2.5 to 30
    characters a second, as Windows' sliders did; at the defaults the computer running the
    page repeats the key as it always has. The test box follows the sliders before they are
    applied. A Cursor blink rate other than the default, or Accessibility Options' blink
    rate or width, has the machine draw the caret of its text boxes, text areas and
    Taperlettre's page itself,
    the browser's own hidden: a bar of the width set, inverting what is under it, blinking
    at the rate set or, at None, not at all.
  - **Keyboard** and **Regional Options**' Input Locales: the installed input locales,
    Kanish (Kanland) the default. The tray's indicator shows the current one's code; a
    click on it lists them to switch, and Left Alt+Shift steps through them. Set as
    Default makes the default the current one too, and Enable indicator on taskbar hides
    or shows it.
  - **Regional Options**: sixteen locales, Kanish (Kanland) first, each with its own numbers,
    currency, time and dates on the Rundean calendar. The time style is every clock's: the
    tray, Date/Time, Command Prompt's TIME, Notepad's F5 and Taperlettre's Insert Date and
    Time, through `RUNDEAN.formatTime`; long dates are the tray's and the calendar's.
    Month and weekday names follow the locale's tradition, not the menus' language: the Old
    Fellnorian months and the weekdays ending in -dag for every Germanic language, Gweraeg and
    Kanish (Athanasia included); the Curance months in Cunarian and Voseni form, with weekdays
    named after the planets, for Cunarian and Voseni; Akasoran's own. The short forms are the
    wiki's (Mva, Sva ... and Pro, Def ...). A leap year skips century years not divisible by
    400, as the Aeon timeline's leap cycles say. The sets are in `js/regional.js`.
  - **Printers**: Add Printer installs one, after which Print and Page Setup in the programs
    give their dialogs instead of asking for a printer. Nothing is attached to the port, so
    every job fails to print, as on a real machine, and waits in the printer's queue.
    The Ports tab adds, deletes (unless a printer uses the port) and configures local ports,
    LPT's timeout and COM's port settings kept; New Driver... and Server Properties' Add...
    run the Add Printer Driver Wizard, and Printing Preferences' Advanced... keeps the paper
    size and copy count. Have Disk..., here and in the hardware wizards, asks for the
    manufacturer's disk in A: and finds no driver information on it, as Windows did.
  - **Power Options**: Turn off monitor blacks the screen after its time with no key pressed
    and the mouse still, over the screen saver if that is on, until the next key or
    movement, which does nothing else; the default scheme, Home/Office Desk, turns it off
    after 20 minutes, as Windows 2000's did. Save As... and Delete keep and remove power schemes of the owner's own. Always show icon on the taskbar puts the
    plug in the tray: a click lists the power schemes to switch to, a double click opens
    Power Options, and its shortcut menu has Adjust Power Properties. Stand by, in the Shut
    Down dialog or after the scheme's System standby time, darkens the screen until a key
    or a mouse button, and with Prompt for password when computer goes off standby the
    machine comes back as Computer Locked; Ctrl-Alt-Delete (or Ctrl+Alt+End, or a click on
    the box) gives Unlock Computer, where the owner's empty password unlocks it.
  - **Network and Dial-up Connections**: one Local Area Connection, connected: double-click it (or its taskbar icon, with
    Show icon in taskbar when connected) for Status, with how long it has been up and the packets
    Citrouille Search's pages have made; while it is disabled, Citrouille Search cannot show Web pages.
    TCP/IP's Advanced... keeps its IP Settings, DNS and WINS tabs, though nothing uses them.
  - **Users and Passwords**: the one user Log Off mentions. Users must enter a user name and
    password starts the machine on the logon desktop, the desktop colour with Log On to
    Citrouille and the owner's name filled in, before anything of the desktop shows or the
    startup sound plays; his account has no password, so an empty one logs him on, and
    anything else gets Windows' Logon Message. Require users to press Ctrl-Alt-Delete puts
    the Welcome box first. A browser keeps Ctrl+Alt+Delete for the computer it runs on, so
    Ctrl+Alt+End or a click on the box's prompt is taken for it too. Logged on, the same keys
    give Citrouille Security, Windows 2000's Windows Security: the logon information, and
    Lock Computer, Log Off..., Shut Down..., Change Password..., Task Manager and Cancel, each
    doing what Windows' did. Change Password sets the owner's password, kept (as a digest)
    with Users and Passwords' settings, so it holds after a restart; from then on Log On to
    Citrouille, Unlock Computer and the password on coming back from standby want it, and
    changing it to nothing takes it away again. Wherever the machine says to press
    Ctrl-Alt-Delete, as Users and Passwords does, Ctrl+Alt+End stands in for it. Log Off
    logs the owner off as Windows 2000 did: Start's Log Off Citrouille... and Citrouille
    Security's Log Off... ask "Are you sure you want to log off?" (the Shut Down dialog's
    choice does not), every program closes, Saving your settings... shows a moment, and
    the logon desktop comes up, Welcome first if Ctrl-Alt-Delete is required. Without
    "Users must enter a user name and password" the machine logs straight back on, as
    Windows' automatic logon did. Each logon starts a fresh session: the startup sound,
    Task Scheduler's "When I log on" tasks, Getting Started if it shows at startup, and a
    new Logon Date.
  - **Phone and Modem Options**: locations, with every country and its telephone code from
    the Weltenzyklopädie (`js/countries.js`). Area code rules are kept with their location,
    and Advanced's telephony providers can be removed and added again; none has settings
    of its own to configure.
  - **Scheduled Tasks**: a task runs at its time on the machine's clock while the page is
    open, or when the machine starts, opening its program as a double-click would, and its
    pop-up description gives the Next Run Time, Last Run Time and Status ("Could not start"
    once the program is gone). Times that pass while the page is closed are missed, as on a
    switched-off computer. The run history is kept with the tasks. A task's Browse... picks
    its program, and Set password... wants the owner's own password, anything else ending on
    Windows' logon failure.
  - **Internet Options**: Move Folder... moves the Temporary Internet Files folder after
    Windows' log off, View Files... opens it and View Objects... opens Downloaded Program
    Files. **Offline Files**: Delete Files... and Advanced... keep their choices; there are no
    offline files to view or delete.
  - **Display**: Appearance has Windows 2000's colour schemes, Brick to Wheat and the four
    High Contrast ones, with Windows' own colours for every item, as its registry kept them
    under `Control Panel\Appearance\Schemes`; Tarte Classic is Windows Classic and Tarte
    Standard the machine's own look, with Windows' own (large) and (extra large) schemes,
    each with its sizes and fonts as Windows kept them. Each item's Size, Colour 1, Colour 2
    (the title bars' second gradient colour), Font, font Size, font Colour, B and I work:
    caption height and buttons, border width, scroll bar size, menu height, icon size and
    spacing, and the caption, menu, tooltip and status bar, message box and icon fonts. The
    fonts are the machine's installed ones, Loxbury (Tahoma) from 4 to 48 pixels regular and
    bold as Taperlettre has them; the Fonts folder lists the others. Loxbury,
    Citrouille Sans Serif and Times New Curan are the names the real Tahoma, Microsoft Sans
    Serif and Times New Roman go by here, and a look saved under the old names is read
    under the new. The Colour buttons pick from the sixteen-colour drop-down or
    Other..., Save As... keeps what is on the screen as a scheme of the owner's own, which
    Delete removes again (the system's schemes cannot be deleted), and the preview shows the result before
    it is applied. A scheme redraws the title bar buttons, check boxes, option buttons,
    sunken edges and arrows in its colours, and the programs' own style sheets and the colours they
    set on elements have their system colours swapped, and the pictures Windows put through
    CreateMappedBitmap (Paint's tools, Taperlettre's toolbar and format bar, Help's buttons)
    have their black, grey, silver and white turned into the scheme's text, shadow, face and
    highlight. Effects: Fade, the default, fades menus and tooltips
    in, Scroll unrolls them, no
    transition effects shows them at once, the window frame is dragged and sized as the
    inverting outline when Show window contents while dragging is cleared, the access keys
    stay underlined when the keyboard indicators are not hidden, large icons draw the
    desktop's 32px icons at 48px pixel for pixel, smoothing swaps the pixel font for the
    installed, smoothed Tahoma, and Change Icon... gives My Computer, My Documents and the
    Recycle Bin another of the machine's large icons. Settings: the screen area is 640 by
    480, 800 by 600 or 1024 by 768, asked about with Windows' 15-second "Do you want to keep
    these settings?"; 256 Colours draws as Windows 2000 did at 256 colours: every colour on the screen
    rounded to the 216-colour cube of Windows' halftone palette, captions in their first
    colour without the gradient, and the wallpaper dithered; and
    High Colour to 16 bits. Every one of these does something only when it differs from the
    default; the boot screen keeps 800 by 600.
  - **Administrative Tools** (Computer Management, Event Viewer, Services and the rest),
    **Internet Options** and the others keep what is set.
- **Folder Options**: Start > Settings, Control Panel, or Explorer's Tools menu. Folders
  open in the same window or their own (Ctrl+double-click does the other), by single or
  double click; the full path in the title or address bar; hidden extensions; pop-up
  descriptions; and File Types, where Change... picks the program for a type.
- **Help**: Start > Help, F1, any program's Help Topics, or a `.chm` file in
  `C:\Citrouille\Help`. Contents, Index and Search over 62 topics about the machine's own
  programs and settings, modelled on Windows 2000 Professional's Help (its procedure
  topics: a "To ..." label, numbered steps, Notes, Related Topics); the topics are in
  `js/help.js`. Contents is a tree of books inside books: Introducing Citrouille Tarte 2000,
  Files and folders, Accessories, Games (a book each for Minesweeper and Solitaire), System Tools (a book each for Disk Cleanup, Disk Defragmenter and Backup), Personalising
  your computer, and Control Panel with one book
  for each of its 22 applets (Display's holds five topics). Alt+C, Alt+N and Alt+S bring up
  the tabs, Alt+O the Options menu, Alt+Left and Alt+Right go Back and Forward, Alt+D and
  Alt+L are Display and List Topics, F6 moves between the tabs and the topic, and the arrows
  and Enter work the Contents tree (Right opens a book, Left closes it or goes up to the book
  that holds it). A topic describes only what the machine does: where a real procedure needs
  a thing the machine has not got (a network, a modem, a game controller) the topic says so.
  Every control a step names in bold (`b()` in `js/help.js`) is a string of the machine, as
  `js/lang/catalogue.js` lists it; typed text and key names are set with `t()`, and the label
  over a task in a topic with several is `h()`. A topic's translation is one entry
  `help:<id>` in each language's dictionary, with the same `<b>`, `<ol>` and `<ul>` as the
  English; the names of controls in it are the dictionary's own translations of them.
- **Startup** (Start > Programs > Startup, the folder
  `C:\Citrouille\Start Menu\Programs\Startup`): what is put in it opens at every logon.
- **Getting Started**: greets the user after every startup, once the desktop is up and
  the startup sound has begun, until "Show this screen at startup" is cleared (kept in
  `localStorage` as `c2k.welcome.show`). Register Now opens what Tarte Actualisation
  opens, Discover Tarte opens Help, and Connect to the
  Internet the Network Connection Wizard. It is also `welcome.exe` in
  `C:\Citrouille\System`, under Start > Programs > Accessories > System Tools. Under
  `#dev` it stays shut; `#dev:welcome` opens it.
- **Entertainment** (Start > Programs > Accessories > Entertainment): three programs that play sound,
  each with a Help topic in the Entertainment book, a file in `C:\Citrouille\System`, the Run box
  and `start`.
  - **CD Player** (`js/cdplayer.js`, `cdplayer.exe`), after the Deluxe CD Player of Windows 2000.
    The compact disc drive D: is its drive: the tracks are the `.cda`, `.wav` and `.mp3` files in the root
    of D: and in a `Music` folder on it, in the order of their names. `drive\D` holds a short
    audio disc, `Track01.cda` to `Track04.cda` (made by `tools/build-cd-disc.py`), so D: is an
    **Audio CD (D:)** in Explorer, with the player's icon, as the real one names a disc of audio;
    with the disc out it is a Compact Disc, with nothing to read, as before. AutoPlay on the audio
    disc opens CD Player and plays it. Menus Disc, View (Normal View, Tiny View, and the display:
    Track Time Elapsed, Track Time Remaining, CD Time Elapsed, CD Time Remaining; clicking the
    time goes through them), Options (Playlist..., Preferences..., and the five modes the Help
    lists: Standard, Random, Repeat Track, Repeat All, Preview), Internet (Download Track Names,
    which finds none) and Help (F1). Buttons Play, Pause, Stop,
    Previous Track, Skip Back, Skip Forward, Next Track and Eject, a volume slider (a share of the
    tray's volume) and Mute; the status bar gives the length of the disc and of the track. Eject
    takes the disc out and the player says **No Disc** and **Please insert an audio CD**; Eject
    again closes the tray, and a disc taken out in Explorer is noticed too. Playlist (Disc
    Settings) holds the artist, the title, a name for each track and the order; Preferences the
    time display and the Preview time. All of it is kept in `localStorage` as `c2k.cdplayer`.
  - **Sound Recorder** (`js/sndrec.js`, `sndrec.exe`, registry id `sound`), after `sndrec32`, which
    replaces the plain player this program was. A sound is kept as samples, so the menus work
    on it: File (New, Open, Save, Save As, Revert, Properties with Format Conversion and
    Convert Now, Exit), Edit (Copy, Paste Insert, Paste Mix, Insert File, Mix with File, Delete
    Before and After Current Position, which ask first, Audio Properties, which opens Sounds and
    Multimedia), Effects (Increase Volume (by 25%), Decrease Volume, Increase Speed (by 100%),
    Decrease Speed, Add Echo, Reverse). Position and Length, the wave display (the green line, which
    a sound it cannot edit does not have), the slider and the buttons Rewind, Fast Forward,
    Play, Stop and Record. Save writes a plain PCM `.wav` into the machine's disk (the file's
    `src` is a data URL and `wave` its header); a new sound is 11.025 kHz, 8 Bit, Mono. Record
    asks the browser for the microphone (`getUserMedia`; the browser shows its own permission
    prompt), takes it through the Web Audio API at the sound's format, for at most 60 seconds at
    a time, over the sound from the slider on. A machine with no microphone, or one the person
    refuses, gets "There is no sound recording device." A sound that is not plain PCM (an
    `.mp3`) plays but is not edited.
  - **Citrouille Media Player** (`js/mplayer.js`, `mplayer2.exe`), after the Windows Media Player
    6.4 of Windows 2000, with no library and no channels, as the 6.4 had none. Menus File (Open,
    Open URL, which finds no server, Close, Properties, Exit), View
    (Standard, Compact, Minimal, Full Screen, Statistics, Captions, Always on Top, Zoom, Options,
    Playback with Auto Rewind and Repeat), Play, Favorites, Go and Help. The display is a
    `<video>`, so a video file the browser can play shows its picture; a sound shows the bars
    (or the waves) of its spectrum, from an `AnalyserNode` (not over `file://`, where the browser
    would silence the sound). Seek bar, Play, Pause, Stop, Previous, Rewind, Fast Forward, Next
    (the other media files of the folder), Mute and the volume. A file the browser cannot play
    says "Invalid file format." Opening: `.mp3`, `.ogg`, `.avi`, `.mpg`, `.mpeg`, `.mp4` and `.webm`
    open here (the types are in `js/fs.js`), `.wav` in Sound Recorder, as in Windows 2000.
  - What the real programs have that these lack: CD Player's album database, Internet download and
    upload, drive menu for several drives, Album Options and track Intro length per track; Sound
    Recorder's Save As format Change, compressed formats (it plays an `.mp3` but cannot edit it),
    OLE link and insert, and scrolling of the wave display (it shows the whole sound); Media
    Player's captions files, Media Guide, Organize Favorites' folders, playlists (`.asx`), the
    Zoom of a window to a size other than the four, and the Statistics of a real stream.
- **Good Mail**: three-message inbox.
- **Struggle of Nations 2** and **Horns 3**: stub screens, deliberately.

## Where to add content

| File | Holds |
| --- | --- |
| `js/web.js` | every page in the in-world web. Add `url: {title, keywords, html}` entries and Citrouille Search indexes them automatically. |
| `drive\` | everything on the machine's disks. See **The disk** below. |
| `tools\system-files.txt` | the names, sizes and descriptions of the system files on C:. See **System files** below. |
| `js/apps.js` | the chat transcript (`CHAT`), the roster (`ROSTER`), the mailbox (`MAIL`), and every app. |
| `js/main.js` | desktop icon layout, Start menu contents. |
| `js/savers.js` | the screen savers other than Blank (Starfield, Marquee) and their Settings dialogs. Add a kind to `run` and `KINDS`, and to `has` and `settings` if it has settings. |

Citrouille Search also searches real, small old-style sites found by [Wiby](https://wiby.me/), listed in
`js/wiby-index.js` (made by `tools/build-wiby-index.py`, which asks Wiby's search service ahead of time,
since the page itself may not call it). Sites that do not load, may not be framed, or are not shown through the relay are
taken out (`tools/measure-sites.mjs`, then `tools/check-relay.mjs`). Results show ten to a page with each site's own words (Wiby's terms
ask for a link to wiby.me with its results, which the results page does not carry yet); a site opens in a sandboxed frame inside the browser, so it is fetched from its real server.
Without the relay, clicks inside a frame do not move the address box or Back. Only sites that work over https are listed, since
a page served over https may not show a plain http one.
The Weltenzyklopädie may not be framed, so `js/wikireader.js` asks its public service (`api.php`) for
each page and puts it together in the wiki's own Nostalgia skin, under `kn.weltenzyklopadie.org/articles/`
(its miraheze.org addresses lead there too). It can be read, searched and its source and history seen;
logging in and editing are not possible. The Weltwörterbuch is shown the same way under
`kn.weltworterbuch.org/articles/`.
Right-clicking a page gives Save Picture As (or Video or Audio), and Save Target As on a link to such a
file: the file is copied to the machine's disk, which holds a few megabytes in all.
Real sites and the wiki are made for larger screens than the machine's 800x600, so at the Zoom menu's
100% they are drawn at four fifths of full size (the menu has 50% to 200%; 125% is full size).
The wiki's dates (edits, history, recent changes) are given in Chron's calendar, as the wiki's own
gadget gives them.
Citrouille Search's results include the encyclopedia's articles, Library and Portal pages and the
dictionary's entries, Appendix and Reconstruction pages, asked of the wikis as the search is made.
Searches ignore accents. The wikis' own search does not, so the accented words they use are listed in
`js/wiki-words.js`, and `python tools/build-wiki-words.py` refreshes the list.
Drop-down lists in real sites and the wikis open as the machine's own, since a browser draws theirs with
the real computer's pointer.
A tab takes the site's own icon (its `/favicon.ico`, or through the relay the one the page names).
While a page loads, its tab turns a ring in the icon's place and reads "Loading..." until the page has a
title, as the tabbed browsers of about 2002 did.
An optional relay (`relay/`, a Cloudflare Worker; its address goes in `js/relay-config.js`) makes the
address box, History and Back follow links inside real sites and lets any address be visited. Run the script again to refresh the list.

The web holds no other pages but Citrouille Search's own yet. Everything in `drive\` is placeholder
text built only from names already visible in the Citrouille artwork. None of it is canon.

## The disk

The machine's drives are the folders in `drive\`: `drive\C` is C:, `drive\A` is A:,
`drive\D` is D:. A new single-letter folder, such as `drive\E`, becomes another drive.
To add a file to the machine, put it in the matching folder and double click
`build-disk.bat`, then reload the page.

The build step is needed because a page opened from a file is not allowed to read a
folder. `build-disk.bat` runs `tools\build-disk.ps1`, which reads `drive\` and writes
`js\disk.js`, and the machine boots from that. Never edit `js\disk.js` by hand; it is
rewritten on every build.

| What you put in | What the machine does with it |
| --- | --- |
| a text file: `.txt` `.ini` `.bat` `.log` `.inf` | copies the text in, so Notepad opens it |
| a `.doc` written as text, plain or with tags such as `<b>` and `<p>` | copies it in, so Taperlettre opens it with its formatting |
| a picture: `.bmp` `.png` `.gif` `.jpg` | opens it in Image Viewer, straight from `drive\` |
| a sound: `.wav` | plays it in Sound Recorder, straight from `drive\`, and the recorder can read its samples back (a page opened from a file cannot read `drive\`, and then the sound plays but is not edited) |
| a sound or video: `.mp3` `.ogg` `.avi` `.mpg` `.mpeg` `.mp4` `.webm` | opens in Citrouille Media Player, straight from `drive\`, as far as the browser can play it |
| a non-text file containing only a line like `size: 88 KB` | a placeholder: it is listed as an 88 KB file and opens the way a real one would (gibberish in Notepad for a `.doc`, "No preview available" for a picture) |
| any other file | listed at its real size |
| a line in `tools\system-files.txt` | a system file kept as a name and a size, with its insides made when it is opened (see **System files** below) |

`desktop.ini`, `Thumbs.db` and hidden or system files are skipped. Google Drive puts a
`desktop.ini` in every folder, so they would otherwise show up everywhere. `.gitkeep` is
skipped too: git does not store empty folders, so each empty folder in `drive\` holds one
to keep it.

The shell's own folders work like real ones:

- `C:\Citrouille\Desktop` is the desktop. A file put there shows up as a desktop icon.
- `C:\Citrouille\Start Menu`, `Start Menu\Programs` and `Quick Launch` are read the same
  way.
- The event sounds are the files in `C:\Citrouille\Media`. Replace one, keeping its name,
  to change the sound. Starting up, shutting down and the Recycle Bin have the machine's
  own; the rest are Windows 2000's, from the winsounds.com pack, and play where Windows
  2000's default scheme played them: `chord.wav` when a message box opens (information,
  warning and error alike; a question is silent), `ding.wav` when Alt and a letter, or a
  letter in an open menu, means nothing, `start.wav` when Explorer or Help goes to a
  folder or topic, and `notify.wav` for new mail. `chimes`, `tada`, `ringin`, `ringout`
  and the three `ir_` sounds are on the disk as they were on Windows 2000, played by
  nothing. `start.wav` and `ir_begin.wav` came compressed as Microsoft ADPCM, which
  browsers do not play, so they are decoded to plain 16-bit PCM, the same samples.
- The applications put their own `.exe` files and shortcuts in at boot, next to whatever
  the disk holds. They are not files in `drive\`.

If one of the shell's folders is missing from `drive\`, the machine makes it empty rather
than failing.

### System files

`tools\system-files.txt` lists the files of a Windows 2000 style install: the libraries,
programs, drivers, Control Panel applets and code pages of `C:\Citrouille\System`, the
drivers of `System\drivers`, the registry hives and event logs of `C:\Citrouille\Config`,
and the stock cursors of `C:\Citrouille\Cursors`. One file to a line: path, size in KB,
kind, flags, description and the files it imports (the header of the file explains the
columns). `build-disk.ps1` reads it, makes the folders and writes the files into
`js\disk.js` as a name and a size. Change a name or a size in the table and build again;
nothing else needs touching. A `~` before a size marks one that is believable but was not
remembered from Windows 2000.

These files are stand-ins. They are not the real `js\` and `assets\` files, which stay
where they are because the page loads them before the disk exists. The sizes are Windows
2000's (a kernel library of 692 KB, an event log of 64 KB) and not those of the code. The
insides are not stored: `js\sysfile.js` makes them when a file is opened, from its name
and size, so the same file always gives the same bytes. Notepad, Command Prompt's `type`
and Open With show what a real one would:

- a program file (`.dll` `.exe` `.cpl` `.drv` `.sys` `.ocx`) starts with `MZ`, the DOS
  stub ("This program cannot be run in DOS mode."), the Rich header and a PE header, then
  the sections `.text` `.data` `.rsrc` `.reloc` (drivers have `INIT` too), an import table
  naming the files of this machine (`KERNEL.dll`, `USER.dll`, ...) with the function names
  each uses, an export table, and a version resource: Citrouille Corporation, Citrouille
  Tarte 2000, version 5.00.2195.1 and the file description. The rest is code-like filler up
  to the size. The programs the machine makes for its own applications, such as
  `calc.exe`, get the same header, with the application's name as the description.
- a registry hive starts with `regf` and holds `hbin` blocks of keys and values, an event
  log starts with `LfLe` and holds a few records, a code page (`.nls`) is a table of
  words.
- a cursor (`.cur`) is a real 32 by 32 cursor file of 326 bytes, drawn in black and white,
  and Image Viewer shows it. The shapes are the machine's own stand-ins and not the
  artwork under `assets\cursors`.

A zero byte shows as a blank in Notepad, as it does in Windows 2000, so the 16-bit text of
a version resource reads `C i t r o u i l l e`.

A line marked `u` is in use: it cannot be deleted, renamed or moved, nor can the folder it
is in. The others are ordinary files that can be deleted and restored from the Recycle Bin.
Each file also carries a date (`mtime` on the node, set by `@date` in the table, 7 December
1999 5:00 AM like the rest of Windows 2000) that survives a checkout, which a file date in
`drive\` would not. The machine does not show dates anywhere yet.

Hidden and system files work as in Windows 2000. A line's flags can carry `h` (hidden), `s`
(system) and `r` (read-only), and a line of kind `attr` or `file` gives them to something
already in `drive\`. Hidden files are left out of Explorer, the Open and Save dialogs, the
Start menu, the desktop and Find, and Command Prompt's `dir` leaves out hidden and system
ones unless it is given `/a` (or `/a:h`, `/a:s`, `/a:r`, `/a:d`, `/a:-h` and so on).
Folder Options > View decides the rest: "Show hidden files and folders" lists the hidden
ones, drawn dimmed, but one that is hidden and system stays out while "Hide protected
operating system files" is ticked, and unticking that asks first. Both choices are
`hidden` and `hideProtected` in `SHELL.folderOpts`, kept in localStorage as
`c2k.cpl.folder`. The root of C: has `pagefile.sys` (181 MB, the size of the machine's
paging file), `boot.ini`, the boot loader `tarldr` and `tardetect.com`, all hidden and
system; `C:\Recycled` and `Uninstall Information` are hidden and system, and `C:\Citrouille\Inf`
is hidden. Properties has no attribute boxes and Command Prompt has no `attrib`, so there
is nothing yet to change them from inside the machine. The read-only flag is kept and not
acted on.

Double clicking a `.cpl` file (in Explorer, Find, the Start menu or the Run box) opens the
Control Panel applet it stands for, by the same route as the applet's own icon in Control
Panel, and the file wears that applet's icon. The seventh column of the table names the
applet (`main.cpl` is Mouse, `desk.cpl` Display, `sysdm.cpl` System and so on). Opening any
other placeholder program or library says there is no program associated with it, the same
as for any other file the machine does not run. A line with
kind `note` gives a description and imports to a file that is already in `drive\` (such as
`gdi.dll`), and one with kind `file` gives a date to a text file in `drive\` (the `.inf`
files in `C:\Citrouille\Inf`). `C:\Citrouille\Repair\setup.log` is written from the table at
each build, so it lists every file in it.

## Type

The UI does not use a system font. `tools/PixelFont.cs` builds real TrueType fonts whose
glyphs are the exact 1-bit bitmaps GDI produces for **Tahoma at 11px** (everything, shown
as Loxbury in Taperlettre and the Fonts folder) and **Microsoft Sans Serif Bold at 11px**
(window captions only, which is what the artwork uses). Every outline is axis-aligned rectangles on whole-pixel boundaries, so the type
stays hard-edged at 11px and at every integer multiple of it, the way the artwork looks.

Rebuild them with:

```
powershell -File "tools\build-fonts.ps1"
```

That regenerates `assets/fonts/*.ttf` and `css/fonts.css`, which embeds them as data URIs.
They have to be embedded: browsers refuse to fetch fonts over `file://`. It also rebuilds
Taperlettre's font sizes, those of the other stock fonts included; see **Assets**. A full
run is slow, so `-Only 'Arial,Verdana'` builds just those faces (by the
name the machine shows, the family or the real font), several can run side by side, and
`-CssOnly` then writes `css/font-sizes.css` from the files that are there. A face that is
not installed stops the build; GDI would quietly hand back another one. The runes, kana and
signs go through `tools\build-script-fonts.ps1` the same way.

Things worth knowing if you touch this:

- Use `font-size:11px` only. Any other size puts the outlines off the pixel grid. The
  sized families in `css/font-sizes.css` are the exception: each is used at the pixel size
  its name ends in.
- Keep every `line-height` **even**. The font's content box is 14px (ascent 12, descent 2),
  so an odd line-height gives a half-pixel of leading and the baseline lands off-grid. Make
  heights and paddings add up to whole pixels around the 14px line: a 21px button is 3px +
  14px + 4px, a 19px field 2px + 14px + 3px.
- The other stock fonts are built by `PixelFont.BuildFace`, which differs from the UI
  fonts in four ways: the baseline is the face's own ascent from `GetTextMetrics` (in a
  symbol face "x" is a picture), a character the face lacks is left out so the browser falls
  back to the UI font and not to an empty box, the backslash is mirrored from the slash
  only where the face draws it as a yen sign, and Symbol, Wingdings (Citdings), Webdings and
  Marlett are asked for with `SYMBOL_CHARSET`, so each character 0x20 to 0xFF draws the
  picture at that byte, as WordPad shows a letter typed in them.
  Marlett differs from the real font in two places: the Windows flag (the glyph of "W") is a
  Microsoft logo, so the Tarte logo's pumpkin as a one-colour picture stands in its place, in the
  flag's ink box and on its baseline (`tools/marlett-pumpkin.txt`, from `tools/cut-marlett-pumpkin.py`,
  with hand-drawn pictures for 5 to 12 px; `PixelFont.SetGlyphOverride`), and a key the font has
  no picture for draws nothing, as in the real font, and not GDI's empty box.
- Anything centred in an odd amount of room (`text-align:center`, `margin:auto`, flex or
  grid centring) lands on a half pixel and blurs. Windows centres with whole numbers and
  puts the odd pixel on the right or below; `win2k.css` does the same with `.pxc` (for an
  invisible box such as a button label's span) and `.pxm` (for a visible one such as an
  icon), described under "whole-pixel centring" there. In a row centred on a 21px button
  or a 19px field, a 14px label gets a 15px box.
- Advances come from `GetCharABCWidths`, not `MeasureText`, which pads every string.
- Side bearings do **not** come from `GetCharABCWidths`. It reports `abcA = -1` for most
  Tahoma glyphs, but that is an overhang allowance, not where ink starts: measured, every
  glyph's ink begins exactly at the pen. Trusting it shifts the whole font a pixel left
  and clips the first character of anything sitting against a clipping edge. Glyph x is
  measured from the pen instead.
- Glyphs are traced from raw GDI with `NONANTIALIASED_QUALITY`; anything that goes through
  ClearType adds a fringe pixel to every stem and fattens the whole face.

## Scaling

Whole-pixel scaling by default: 1x, 2x, 3x depending on the window, never anything in
between, because a fractional scale resamples the sprites and the type. Right-click the
black space around the screen to switch to stretch-to-fit; the choice is remembered. The
setting belongs to the page, not the machine, so it is not in any of the machine's menus.

Three traps, all of which produced soft or bumpy edges before they were fixed:

- Scale with `zoom`, not `transform`. A transform makes the browser either draw every box
  and letter again at the new size, each smoothed on its own, or (on a `will-change`
  layer) stretch the layer's texture with smoothing, on the GPU and in software alike.
  `zoom` re-lays-out at the target size so everything rasterises natively.
- What has to land on whole pixels is **device** pixels, not CSS pixels. On a display
  running at 125% or 150%, `devicePixelRatio` is not 1, so an integer CSS scale is still a
  fractional device scale. `fit()` picks the integer device scale first and works back to
  the CSS zoom that produces it.
- The screen is centred in the window, and an odd number of spare device pixels would put
  all of it on a half pixel. `fit()` takes the odd pixel off the stage's right or bottom.

Stretch-to-fit works like an emulator: the screen is drawn at 800x600 and that picture is
enlarged pixel by pixel (nearest neighbour), so each pixel comes out one or two device
pixels wide, unevenly, but nothing is smoothed. No CSS scaling can do that, because the
browser ignores `image-rendering` on page layers. It uses the HTML-in-Canvas API instead
(`drawElementImage` and the canvas `paint` event, present in Edge 158): the screen sits
inside a canvas as a drawable child, still laid out and clickable, the canvas copies it
into its 800x600 bitmap whenever it changes, and the canvas is shown at the stretched size
with `image-rendering:pixelated`. Two limits:

- It needs the page served over http(s), such as GitHub Pages or any local server.
  Opened straight from disk, the browser treats every picture as another site's and
  leaves it out of the copy, so there, and in browsers without the API, stretch-to-fit
  falls back to scaling with a transform, which is smoothed.
- Switching the setting moves the screen in or out of the canvas, which resets the scroll
  positions of anything scrolled inside it.

## Scroll bars

`css/win2k.css` draws the classic scroll bar with `::-webkit-scrollbar` rules, which Chrome
and Edge follow and Firefox ignores. Where `CSS.supports('selector(::-webkit-scrollbar)')`
is false, `js/scrollbars.js` draws the same bar itself (`#dev:jsbars`, or `localStorage`
`c2k.jsbars` set to `1`, forces that in Chrome and Edge too):

- Every element on the screen whose overflow is `auto` or `scroll` gets one, including
  those made later, which a MutationObserver finds.
- The element hides the browser's own bar (`scrollbar-width:none`) and makes its right or
  bottom border 16px wider, so its content narrows exactly as it would for a real bar. Its
  sunken edge, a `border-image`, keeps its own width, so the bar sits inside it.
- The bar is a set of plain boxes laid over that border, inserted straight after the
  element and styled by the `.jsb` rules, which repeat the `::-webkit-scrollbar` ones.

At 1x the two are identical pixel for pixel, thumbs included: the script sizes the thumb
by Edge's formula, the track times the visible part, rounded, never under 17px. Edge works
it out in device pixels, so at 2x and above its thumb can come out half a screen pixel
longer or shorter, where the script's stays on whole screen pixels. Pressing follows
Windows 2000 rather than Edge: an arrow scrolls one line of the pane (14px in Notepad,
16px in a list), the track a whole page, both repeat while held, and a dragged thumb
springs back when the pointer strays more than eight bar widths to the side.

## Assets

All sliced at 1:1 out of the original files, nothing redrawn:

| Asset | Source |
| --- | --- |
| `assets/wallpaper.png` | layer 1 of `citrouille 2000.pdn` |
| `assets/icons/*.png` | layer 2 of the same file, which holds the icons on transparency |
| `assets/ui/start.png`, `sep.png`, `ql-*.png`, `tray-*.png` | layer 4, one sprite per part, so the Start button can actually depress |
| `assets/ui/start-pumpkin.png` | the pumpkin of `assets/ui/start.png` (x 4 to 18, y 3 to 16), its button face made clear, by `tools/cut-start-pumpkin.py`; the button is now drawn in CSS with its word as text, so that the word follows the language, and in Kanish it is `start.png` pixel for pixel |
| `assets/ui/notes16.png` | the Notes icon, lifted out of the quick launch strip |
| `assets/ui/finder-icon.png` | supplied, the real Finder icon |
| `assets/ui/btn-*.png` | the title bar buttons, from the Finder window on layer 3 |
| `assets/ui/tb-*.png` | Explorer's Back, Forward and Up buttons, cut at 1:1 from a Windows 2000 screenshot (Wikipedia, `File:Windows 2000 scaling at 200%.png`), whose fonts are scaled but whose toolbar bitmaps are not |
| `assets/finder/*.png` | the Finder toolbar icons and the WEBPAPER banner, layer 3 |
| `assets/browser/*.png` | Citrouille Search's tab strip, tab, toolbar buttons, address list button and site icons, cut pixel for pixel from `Maps/Vokando-Buravetian fancy.png` by `tools/build-browser-art.py`; a button state the artwork does not show is the other state's face with this button's arrow, the tab's right end is the left one mirrored (where two tabs meet, their sides are straight and a pixel apart), and a tab that is not in front (the artwork has only one) is the same tab with its face greyed |
| `assets/browser/loading.gif` | the ring of dots a loading tab shows, drawn by `tools/build-loading-gif.py` |
| `assets/icons24/`, `js/icons24.js` | the Start menu's 24px icons, every 32px picture shrunk by nearest neighbour by `tools/build-icons24.py`; run it after adding or changing a 32px icon |
| `assets/icons/search-browser32.png`, `search-browser16.png` | Citrouille Search's icons: `Organisations/Citrouille/Citrouille search icon.png` (36 by 34) shrunk to 32 by 30 by nearest neighbour and centred in a 32 square, that shrunk to 24 for the Start menu (`search-browser24.png`), and `assets/ui/pumpkin16.png` |
| `assets/icons/run.png`, `find.png`, `help.png`, `shutdown.png` | the 32px block of the Windows 98 sheet |
| `assets/icons/folder16.png` | the 16px block of the same sheet |
| `assets/icons/file16.png`, `file32.png` | the plain page that shortcuts and files of an unknown type show: the Windows 98 icon pack's `file_windows-1` and `-0` (cut to its outline), with the Windows flag taken off and the Citrouille pumpkin put on, by `tools/build-file-icon.ps1`. The 32px pumpkin is the Start button's, pixel for pixel; the 16px one is drawn small from its colours |
| `assets/icons/finder32.png` | the supplied 16px Finder icon at an exact 2x, which is lossless for pixel art |
| `assets/icons/desktop16.png`, `taskmgr16.png`, `taskmgr32.png`, `clock16.png`, `volctl16.png`, `multimedia16.png`, `multimedia32.png`, `search16.png`, `search32.png`, `folder-open16.png`, `sm-run16.png` | copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`desktop-4`, `computer_taskmgr-1` and `-0`, `clock-0`, `mixer_sound-1`, `multimedia-5` and `-0`, `search_file-2` and `-1`, `directory_open_cool-4`, `application_hourglass_small-5`) |
| `assets/ui/check.png`, `check-dis.png`, `radio.png`, `radio-on.png` | the check mark and option button faces, drawn pixel by pixel so no browser control shows inside the machine |
| `assets/icons/calc16.png`, `calc32.png`, `cmd16.png`, `cmd32.png`, `paint16.png`, `paint32.png`, `taper16.png`, `taper32.png`, `file-doc16.png`, `file-doc32.png`, `printer16.png` | copied unchanged from the same Windows 98 icon pack (`calculator-1` and `-0`, `console_prompt-1` and `-0`, `paint_old-1` and `-0`, `write_wordpad-0` and `-1`, `write_file-0` and `-1`, `printer-4`) |
| `assets/icons/control16.png`, `control32.png`, `display16.png`, `display32.png`, `timedate16.png`, `timedate32.png`, `fonts16.png`, `fonts32.png`, `mmsys16.png`, `mmsys32.png`, `help-book16.png`, `help-page16.png`, `file-chm16.png`, `file-chm32.png` | copied unchanged from the same pack (`directory_control_panel-1` and `-2`, `display_properties-0` and `-2`, `time_and_date-1` and `-0`, `directory_fonts-2` and `-1`, `loudspeaker_rays-1` and `-0`, `help_book_small-1`, `help_sheet-1`, `help_sheet-1` and `-0`) |
| `assets/icons/msg-info16.png`, `msg-info32.png`, `msg-warning*`, `msg-error*`, `msg-question*` | the message box symbols, each box showing its kind's: copied unchanged from the same pack (`msg_information`, `msg_warning`, `msg_error` and `msg_question`, `-2` for 16px and `-0` for 32px) |
| `assets/icons/imgview16.png`, `imgview32.png` | Image Viewer's icon, cut at 1:1 from the picture windows' title bars in `Maps/Vokando-Buravetian fancy.png`, where it is 15x15 and sits in the corner of the 16px square; the 32px one is that at an exact 2x, as no larger version is drawn anywhere |
| `assets/ui/glyphs/*.png` | Citrouille Paint's tool buttons, the glyphs on Taperlettre's toolbar and format bar, and Help's Hide, Show and Options buttons (`hp-*.png`), drawn pixel by pixel by `tools/build-glyphs.ps1` |
| `assets/cursors/move*.png` | the four-way arrow Move from a window menu shows, drawn by `tools/build-cursors.ps1` like the other pointers |
| `assets/cursors/hand*.png` | the hand shown over Help's links and, with single-click opening, over icons: not drawn but copied pixel for pixel from Windows' own, cursor resource 108 in `comctl32.dll` version 5.82 (kept in `C:\Windows\WinSxS`), written out by the same script |
| `assets/cursors/large/`, `xlarge/`, `inverted/`, `black/`, `shadow/` and each of the first four with `-shadow` | Mouse Properties' pointer schemes: every pointer above, made from the 1x ones by `tools/build-cursors.ps1`: each pixel 2 or 3 pixels square for large and extra large (at most 128 pixels across, the most a browser shows), black and white swapped for Black; for Inverted, as Windows' own `arrow_i.cur` and the rest in `C:\Windows\Cursors` are, the pointer as it looks over white and, at 1x, its black outline (`-edge`) and its body (`-body`), which `js/cplfx.js` inverts the screen with; and for the shadow a copy of the pointer two pixels down and to the right in black at a third |
| `assets/cursors/help*.png`, `working*.png`, `cross*.png`, `pen*.png`, `up*.png` | Help Select, Working In Background, Precision Select, Handwriting and Alternate Select, shown only in Mouse Properties' Pointers list: copied pixel for pixel from Windows' classic pointers in `user32.dll` (cursor resources 112, 111, 103, 113 and 104), each cropped to its outline, by `tools/build-cursors.ps1`. Windows' cross inverted the screen under it, which a picture cannot, so its 2-pixel lines are black with a white edge, as Windows Black draws its cross |
| `assets/cursors/no*.png` | the "no drop" pointer over a place that refuses a dragged file: copied pixel for pixel from `ole32.dll`'s drag-and-drop cursor resource 1, unchanged since Windows 95, cropped to its 20x20 outline, written out by the same script |
| `assets/ui/tzmap.png` | Date/Time's world map, 356 by 184 like Windows 2000's: the user's `Maps/Chron_Timezones.png` with its land and sea told apart by their fill colours, reduced to 356 pixels wide by area averaging and put in Windows' two colours, navy sea and green land, by `tools/build-tz-map.py` |
| `assets/ui/tray-kn.png` | the user's own input locale indicator, kept as drawn |
| `assets/ui/tray-ak.png`, `-av`, `-cu`, `-fl`, `-gw`, `-kg`, `-kr`, `-sw`, `-vn` | the other codes, drawn to match it by `tools/build-tray-locales.py`: its box and colours, the letters in the machine's 11px UI font (`assets/fonts/CitrouilleUI-Regular.ttf`) on KN's top row, centred by their ink. The script draws KN the same way first and stops unless it matches `tray-kn.png` pixel for pixel |
| `assets/ui/welcome-banner.png` | the logo on Getting Started's banner, cut from `assets/tarte-logo.png` by `tools/build-welcome-banner.py`: the pumpkin (from column 1113, where the "e" of Tarte ends) moved in front of the "Tarte / Citrouille / 2000" lettering with 50px between them, then reduced to 46px tall by area averaging, since it is smooth art and not pixel art. It stays transparent over the banner's black-to-orange gradient |
| `assets/tarte-logo.png` | `Tarte 2000 logo.png` from the Chron artwork, unchanged: the source for the banner above |
| `assets/icons/register32.png`, `tour32.png`, `connworld32.png` | Getting Started's Register Now, Discover Tarte and Connect to the Internet: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`registration-0`, `help_book_computer-0`, `connected_world-0`) |
| `assets/boot.png` | `Citrouille Tarte 2000 loading.png`, with the progress bar cleared and its two lines of text taken out, by `tools/build-boot.py`; the text is written over it in the UI font, so that it follows the language (see **Languages**), and in Kanish it lands on the artwork's pixels |
| `assets/ui/boot-copyright.png` | "Copyright ©" cut at 1:1 from `Citrouille Tarte 2000 loading.png` by `tools/build-boot.py`, since its "y" and its copyright sign are not the UI font's; shown in Kanish only, every other language writing its own word for Copyright as text |
| `assets/fonts/sizes/CitrouilleUI-*.woff`, `CitrouilleMono-*.woff` | Taperlettre's font sizes, not sliced but traced like the UI fonts by `tools/build-fonts.ps1` from the installed Tahoma and Consolas, regular and bold: every pixel size from 4 to 48 (3 to 36 pt, so a typed 13 or 10.5 has one too) plus 64, 80 and 96 px, the two larger WordPad sizes and the font viewer's 60 pt. `CitrouilleUI-21-Bold.woff` is Tahoma Bold at 21 px, which is 16 pt. Only the sizes `css/fonts.css` lacks are built: 185 files, 2.0 MB in all, packed as WOFF (the same font, zlib-compressed). Every pixel size up to 96 would add another 4.5 MB |
| `assets/fonts/sizes/Citrouille<Name>-<px>-<Weight>.woff` | the rest of Windows 2000's stock fonts at the same 48 sizes, traced by `tools/build-fonts.ps1` through `PixelFont.BuildFace` from the fonts installed on the machine that builds them: `Arial` (Arial), `ArialBlack` (Arial Black), `Verdana` (Verdana), `Impact` (Impact), `CourierNew` (Courier New), `LucidaConsole` (Lucida Console), `TimesNewCuran` (Times New Roman), `Giorgia` (Georgia), `ValdinoLinetype` (Palatino Linotype), `LucidaSansUniversal` (Lucida Sans Unicode), `Citdings` (Wingdings), `SansSerif` (Microsoft Sans Serif, shown as Citrouille Sans Serif), `ComicSansCT` (Comic Sans MS), `TrebuchetCT` (Trebuchet MS), `Symbol`, `Webdings`, `Marlett`. Regular and bold; where the real font has no bold (Lucida Console, Lucida Sans Unicode, Microsoft Sans Serif, Arial Black, Impact and the four symbol fonts) the bold is the one GDI makes up, as Windows draws them. 1,632 files, 19.6 MB |
| `assets/fonts/sizes/CitrouilleScript-<px>-<runes, gothic, signs, signs-bold>.woff` | the runes (Segoe UI Historic), the Japanese (MS UI Gothic) and the signs (Tahoma) of `css/script-fonts.css` at every size but 11 px (80 px included), which is embedded; built by `tools/build-script-fonts.ps1`, 188 files, 3.3 MB. The runes and the Japanese have no bold, so one file serves both weights |
| `drive/C/Citrouille/Fonts/*.ttf` | placeholders in the form `size: 276 KB`, one for each stock font, as `loxbury.ttf` and `citmono.ttf` are: `arial.ttf`, `ariblk.ttf`, `verdana.ttf`, `impact.ttf`, `cour.ttf`, `lucon.ttf`, `times.ttf`, `giorgia.ttf`, `valdino.ttf`, `l_10646.ttf` (Lucida Sans Universal), `citdings.ttf`, `citsans.ttf`, `comic.ttf`, `trebuc.ttf`, `symbol.ttf`, `webdings.ttf`, `marlett.ttf`. The sizes are plausible Windows 2000 ones, from memory, not measured |
| `css/font-sizes.css` | written by the same build step: one `@font-face` per size, family named by pixel size (`"Citrouille UI 21"`). It loads the files by `url()` rather than embedding them, so a browser fetches only the sizes a document uses. Over `file://` a browser that refuses to fetch fonts draws those sizes in the installed Tahoma or Consolas instead, through a `local()` fallback. It also names the installed outlines themselves (`"Citrouille UI Scalable"`, `"Citrouille Arial Scalable"` and so on), which Taperlettre uses for a size above 48 px that has no pixel font |
| `assets/icons/` `access16.png`, `access32.png`, `joystick16.png`, `joystick32.png`, `inetopt16.png`, `inetopt32.png`, `keyboard32.png`, `mouse16.png`, `mouse32.png`, `telephony16.png`, `telephony32.png`, `power16.png`, `power32.png`, `scanner16.png`, `scanner32.png`, `system16.png`, `system32.png`, `users16.png`, `users32.png`, `hardware16.png`, `hardware32.png`, `appwiz16.png`, `appwiz32.png`, `admintools16.png`, `admintools32.png`, `netconn16.png`, `netconn32.png`, `printers16.png`, `printers32.png`, `schedtasks16.png`, `schedtasks32.png`, `regional16.png`, `regional32.png`, `printer32.png`, `addprinter16.png`, `addprinter32.png`, `netwiz16.png`, `netwiz32.png`, `inetconn32.png`, `lan16.png`, `lan32.png`, `lan-unplugged16.png`, `netproto16.png`, `addtask16.png`, `addtask32.png`, `task16.png`, `task32.png`, `components16.png`, `components32.png`, `cdinstall32.png`, `folder-open32.png`, `kbdelay32.png`, `kbrate32.png`, `mousespeed32.png`, `mousesnap32.png`, `settings16.png`, `key16.png`, `compmgmt16.png`, `compmgmt32.png`, `tools16.png`, `eventlog16.png`, `eventlog32.png`, `services16.png`, `services32.png`, `perf16.png`, `perf32.png`, `secpol16.png`, `secpol32.png`, `odbc16.png`, `odbc32.png`, `comsvc16.png`, `comsvc32.png` | the Control Panel applets, their folders' items, wizards and consoles: copied unchanged from the Windows 98 icon pack in `assets/win98_icons`, in the same order (`accessibility-5`, `accessibility-3`, `joystick-1`, `joystick-3`, `internet_options-3`, `internet_options-4`, `keyboard-4`, `mouse-3`, `mouse-1`, `telephony-5`, `telephony-3`, `ac_plug-1`, `ac_plug-0`, `scanner_camera-5`, `scanner_camera-3`, `computer-1`, `computer-3`, `users_key-5`, `users_key-3`, `hardware-1`, `hardware-3`, `appwizard-1`, `appwizard-3`, `directory_admin_tools-1`, `directory_admin_tools-3`, `directory_network_conn-1`, `directory_network_conn-3`, `template_printer-3`, `template_printer-4`, `template_sched_task-2`, `template_sched_task-3`, `globe_map-4`, `globe_map-5`, `printer-5`, `printer_feeding_slot-1`, `printer_feeding_slot-0`, `internet_connection_wiz-5`, `internet_connection_wiz-3`, `internet_connection_wiz-3`, `network_normal_two_pcs-1`, `network_normal_two_pcs-2`, `conn_pcs_no_network`, `network-1`, `template_sched_task-0`, `template_sched_task-1`, `template_sched_task-0`, `sched_tasks`, `package-0`, `package-1`, `installer-2`, `directory_open_cool-5`, `keyboard_delay`, `keyboard_repeat_rate`, `mouse_speed`, `mouse_snap`, `settings_gear-5`, `key_padlock-1`, `computer-1`, `computer_gear`, `tools_gear-1`, `catalog-0`, `event_log`, `gears-1`, `gears-0`, `bar_graph-0`, `bar_graph-1`, `certificate_seal_lock-0`, `certificate_seal_lock-1`, `odbc-1`, `odbc-3`, `gears_3-1`, `gears_3-0`) |
| `assets/icons/tarte16.png`, `tarte32.png` | the Tarte logo, which System Properties shows: the Start button's 15x14 pumpkin from `assets/ui/start.png` (x 4 to 18, y 3 to 16), every pixel that is not the button face, on a clear 16x16 one row down; the 32px one is it at an exact 2x |
| `css/script-fonts.css` | written by `tools/build-script-fonts.ps1`, which traces glyphs like `tools/build-fonts.ps1` does (GDI, `NONANTIALIASED_QUALITY`, through `tools/PixelFont.cs`) and adds them to the Citrouille UI family by `unicode-range`, embedded at 11px and as `CitrouilleScript-*.woff` files loaded by `url()` for each of the other sizes (`"Citrouille UI 21"` and so on), so a rune or a kana typed in Taperlettre at any size is drawn in pixels of that size: the Krenish-Gwerinish runes from the installed Segoe UI Historic (`seguihis.ttf`), every rune the user's script converter's `krenogwero` table writes, U+102D0 included; the Japanese of the Akasoran dates from MS UI Gothic (`msgothic.ttc`), the Japanese Windows 2000 UI font, at 11px, where GDI draws its embedded bitmaps; and the Kanish krone, pysau and scilling signs (U+20AD, U+03A8, U+A7A8) from Tahoma, which the Tahoma set in `css/fonts.css` lacks |
| `assets/icons/minesweeper-source34.png` | the user's `mindsweeper icon 32.png` (`Organisations/Citrouille`), copied unchanged. It is 34 by 34, not 32 |
| `assets/icons/minesweeper32.png`, `minesweeper16.png` | Minesweeper's icons, by `tools/build-minesweeper-icons.py`: the 32px one is the source shrunk 34 to 32 with no smoothing and no averaging (nearest neighbour, which drops source rows and columns 8 and 25; those rows are copies of their neighbours, so nothing is lost); the 16px one is that shrunk with no smoothing and no averaging, keeping the pixel at the odd column and odd row of each 2 by 2 block, so it has only colours the artwork has (black, white and two greys) |
| `assets/ui/minesweeper.png`, `ms-field.png`, `ms-outer.png` | Minesweeper's pictures, drawn pixel by pixel in the style of Windows 2000's by `tools/build-minesweeper-art.py` (the sheet's layout is in the script's header): sixteen 16px cells, the twelve 13 by 23 seven-segment digits and five 24px face buttons, and the 3px sunken edge round the field and the 3px raised edge round the game as `border-image`s. The classic colours; the digits' shapes, flag and mine are this machine's own |
| `assets/icons/solitaire32.png`, `solitaire16.png` | Solitaire's icons: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`game_solitaire-0` and `-1`). No Citrouille artwork exists for it |
| `assets/icons/magnify32.png`, `magnify16.png`, `osk32.png`, `osk16.png`, `narrator32.png`, `narrator16.png` | Magnifier's, On-Screen Keyboard's and Narrator's icons: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`magnifying_glass-0` and `-1`, `screen_keyboard-0` and `-1`, `loudspeaker_rays-0` and `-1`). Utility Manager uses `access32.png` and `access16.png`, already here. No Citrouille artwork exists for any of them |
| `assets/ui/cards.png`, `cardbacks.png`, `cardslots.png` | Solitaire's cards, drawn pixel by pixel by `tools/build-cards.py`: the 52 faces (71 by 96, thirteen across and clubs, diamonds, hearts and spades down, the corners left clear, the rank with a small suit beside it so a stack shows both, pips laid out as on playing cards, a jack, queen and king drawn as plain pictures), twelve backs of the machine's own designs (crosshatch, weave, castle, island, hand of cards, robot, roses, fish, shell, pyramids, sun, night), and three pictures of an empty place (a pile, a deck that can be turned over, a deck that cannot). The size and the order of the suits are those of Windows' `cards.dll`; none of the pictures are. The suits are the usual four |
| `assets/icons/cdplayer32.png`, `cdplayer16.png` | CD Player's icons, and the icon of D: while an audio disc is in: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`cd_audio_cd-0` and `-1`). No Citrouille artwork exists for it |
| `assets/icons/mplayer32.png`, `mplayer16.png` | Citrouille Media Player's icons: copied unchanged from the same pack (`active_movie-1` and `-0`, the ActiveMovie of Windows Media Player 6.4's day). No Citrouille artwork exists for it |
| `assets/icons/sndrec32.png`, `sndrec16.png` | Sound Recorder's icons: copied unchanged from the same pack (`microphone-0` and `-1`). No Citrouille artwork exists for it |
| `assets/ui/media-glyphs.png` | the pictures on the transport buttons of the three programs (play, stop, pause, record, rewind, fast forward, previous, next, skip back and forward, eject, speaker, muted speaker), sixteen 16 by 16 cells across with the greyed copy of each in the row below, drawn pixel by pixel by `tools/build-media-art.py` |
| `drive/D/Track01.cda.wav` to `Track04.cda.wav` | the audio disc in D:, four short tunes of sine tones, 8 Bit Mono at 11.025 kHz, made by `tools/build-cd-disc.py`: not recorded from anything |
| `assets/icons/diskclean32.png`, `diskclean16.png` | Disk Cleanup's icons: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`clean_drive-0` and `-2`, the 32px and 16px pictures). No Citrouille artwork exists for it |
| `assets/icons/defrag32.png`, `defrag16.png` | Disk Defragmenter's icons: copied unchanged from the Windows 98 icon pack (`defragment-0` and `-1`) |
| `assets/icons/backup32.png`, `backup16.png` | Backup's icons, also the `.bkf` file type's: copied unchanged from the Windows 98 icon pack (`backup_devices_2-0` and `-1`) |

| `assets/icons/charmap32.png`, `charmap16.png`, `hypertrm32.png`, `hypertrm16.png`, `wab32.png`, `wab16.png` | Character Map's, HyperTerminal's and Address Book's icons, copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`charmap_w2k-0` and `-1`, `modem-2` and `-0`, `address_book-0` and `-1`) by `tools/build-comms-icons.py`; the pack has no HyperTerminal icon, so the telephone on its modem stands in for it, and a saved connection shows the same |
| `assets/icons/dialer32.png`, `dialer16.png` | Phone Dialer's icons: the 32 and 16 pixel pictures of `phone_desk.ico` in the same pack, read out of the .ico by the same script (the pack has no png of it) |
| `assets/ui/glyphs/ht-send.png`, `ht-receive.png`, `ht-props.png`, `ht-hang.png` | HyperTerminal's toolbar pictures for Send, Receive, Properties and Disconnect, 16 by 16, drawn pixel by pixel by `tools/build-hypertrm-art.py` in the pack's style (a page with an arrow or a tick; `ht-hang.png` is `dialer16.png` with a red bar across it). New, Open and Call use `file16.png`, `folder-open16.png` and `dialer16.png` |
| `assets/ui/glyphs/wab-group.png`, `wab-delete.png` | Address Book's group mark (two people) and Delete cross, 16 by 16, drawn pixel by pixel by `tools/build-wab-art.py` in the pack's style, as the pack has no 16 pixel picture of either |

Two glyphs are drawn by hand, pixel by pixel, because no reference shows them: the restore
button, since no maximised window appears in any of the art, and the enabled maximise
button, because the one on the Finder window is the greyed-out version (Finder cannot be
maximised). The disabled one is kept as `btn-max-disabled.png`.

The Windows 2000 screenshot shows Forward only greyed and Up only enabled, so the enabled
Forward is the enabled Back mirrored, and the greyed Up is made from the enabled one the
way the system greys an icon. The two drop-down arrows are drawn by hand. The real buttons
change to colour icons when pointed at, but no reference shows the colour versions, so here
they stay grey and only raise their edge.

The inactive tab caps are the active ones recoloured, so an inactive tab still flares on
an edge that does not meet another tab.

### The Windows 98 icon sheet

`assets/ui/generic assets.png` is a contact sheet of real Windows 98 icons. It is not one
scale: it holds separate blocks at **48, 32 and 16 px native**, all hand-drawn at those
sizes. Take what you need from the block that already matches; do not downscale a 48px
icon to 16, because the 16px version in the sheet was drawn by hand and a resample of the
big one is strictly worse.

Pull any icon out with:

```
powershell -File "tools\cut-icon.ps1" -X 700 -Y 1090 -Name find -Preview
```

X,Y is any point inside the icon. The script finds the tight bounding box itself and
writes `assets/icons/<name>.png` at native size, plus a magnified `<name>.preview.png` for
checking if you pass `-Preview`.

The window chrome is not sprited. It is CSS, using the exact palette sampled from the
artwork: face `#D4D0C8`, highlight `#FFFFFF`, shadow `#808080`, dark `#404040`, active
caption `#0B256B` to `#A6CAF0`, inactive caption a flat `#6080B4`. Finder is `#CCCCCC`
because it is an older application. Pressed taskbar buttons get the classic 50% dither.
The scroll bars are CSS too, the same dither for the track and arrows built from 1px rows
of inline SVG; see **Scroll bars**.

The browser chrome is measured, not guessed: a 20px tab strip running `#000000` to
`#616161` over a 1px `#1E1E1E` line, then a 30px toolbar running `#F3F2F0` to `#D8D4CD`
with 16px controls sitting 9px down.

## Languages

Regional Options' General tab has a **Menus and dialogs** list, as Windows 2000 had with
the Multilingual User Interface. The choice is kept with the other settings
(`localStorage` `c2k.cpl.language`) and, like the real one, takes effect at the next
startup: the machine says so when it is applied. Shut down and click the screen to start
again in the new language.

| In the list | Translated as | Dictionary |
| --- | --- | --- |
| Kanish (Kanland) | British English, the text in the scripts | none |
| Kanish (Athanasia) | American English | `js/lang/kn-AT.js`, made by `tools/build-lang-kn-AT.py` |
| Kagan | German | `js/lang/kg.js` |
| Fellnorian | Norwegian Bokmål | `js/lang/fl.js` |
| Avansch | Danish | `js/lang/av.js` |
| Cunarian | Italian | `js/lang/cu.js` |
| Voseni (Vosennac) | French | `js/lang/vn.js` |
| Voseni (New Cona) | Quebec French | `js/lang/vn-NC.js`, only where Quebec differs |
| Akasoran | Japanese | `js/lang/ak.js` |
| Krenish | Swedish, shown in the Krenish-Gwerinish runes | `js/lang/kr.js` |
| Gweraeg | Welsh, shown in the runes | `js/lang/gw.js` |

How it works, in `js/lang.js`:

- Every piece of text the system shows is listed in `js/lang/catalogue.js`, keyed by its
  Kanish wording. Text built from parts is a template: `Cannot find "{0}".`. A menu label
  keeps its access key, `E&xit`. `help:<id>` is a whole Help topic.
- A dictionary maps those keys to the translation. A translated label carries its own
  access key, which must be unique in its menu. `start|&Help` is a key for one menu only,
  here the Start menu, for a label worded differently there.
- With any language but Kanish (Kanland), whatever the scripts write into the page goes
  through the dictionary as it is written, so no call site needs changing and the code
  still works on the Kanish text. What is missing stays in Kanish. A variety names its
  parent in `js/lang.js` and holds only its differences: New Cona falls back to Vosennac,
  Athanasia to Kanland.
- What is never translated: the names and contents of what is on the disk (Explorer,
  the desktop and the Start menu show them as they are), documents, what the user types,
  and `js/lang/keep.txt`: countries, places, time zones, the calendar's months and days,
  the Chron names already French, and the language names in the list.
- `js/lang/names.txt` holds the rules for the Chron names and terms and the forms decided
  for each language. Akasoran writes the Chron names in katakana and Krenish and Gweraeg
  show everything in runes; `js/lang.js` does both as the text is shown.

To add or finish a language:

1. After changing any wording in the scripts, rebuild the catalogue and the Athanasian
   spelling: `python tools/build-lang-catalogue.py`, then `python tools/build-lang-kn-AT.py`.
   Text the scripts build out of other text goes in `js/lang/extra.txt`; strings the
   builder takes for text but the system never shows go in `js/lang/skip.txt`.
2. Fill the language's file in `js/lang/`, `LANG.add('<id>', { strings }, { help })`, in
   the form `js/lang/kg.js` has: every key and string in double quotes. A new language
   also needs a row in `LIST` in `js/lang.js` and a `<script>` line in `index.html`.
3. List what is still missing: `python tools/lang-coverage.py <id>`, or with `--count`
   for the numbers only. It exits 1 while anything is missing.
4. For Akasoran, run `powershell -File "tools\build-script-fonts.ps1"` afterwards: it
   takes every Japanese character `js/lang/ak.js` uses from MS UI Gothic. The pixel fonts
   already cover the Latin letters the other languages need, and the runes.

## Known gaps

- Paint's tools show the arrow instead of their own pointers, and Taperlettre's page shows
  the arrow instead of the I-beam, because the I-beam is set only on text boxes.
- Which file each event used in Windows 2000 is from Windows 98's and NT 4.0's schemes and
  memory, not a Windows 2000 source. New Mail Notification has a sound but nothing
  plays it, there being no mail program.
- Minesweeper and Solitaire are two of Windows 2000's four games: FreeCell and Pinball are not
  made (Pinball is a licensed game). Solitaire has one level of Undo and no sound; the cards are not Windows' own
  `cards.dll` pictures but this machine's, drawn by `tools/build-cards.py`, and the card backs are
  its own designs, not the twelve classic ones. Minesweeper's Sound is a plain tick and tunes,
  not Windows' recordings. The Solitaire icon is the Windows 98 one, not Citrouille art.
- The System Tools are smaller than Windows 2000's. Disk Cleanup lacks the handlers for hardware or
  services the machine has not got, its list has no icons of its own for each handler and the
  description wording is from memory. Disk Defragmenter has no toolbar, no console tree, no Export List,
  no View customisation, and it lists hard disks only; its figures are made from the machine's files, and
  the formulas for the totals (the share of file data in pieces, the average of that and the free space
  fragmentation) are this machine's. Backup has no tape, Removable Storage, Media Tools or Exclude Files
  tab, no network places, no hardware compression, and its System State is the registry hives in
  `C:\Citrouille\Config` and `boot.ini`; the sets are not compressed, security is not saved, and a restore
  replaces older files by comparing the files' dates only when both have one. The Tools tab of a drive's
  Properties sheet (Check Now, Backup Now, Defragment Now) does not exist yet: a drive's Properties is
  still a plain box, and `SYSTOOLS.openFor` is what its buttons will call. The Backup Logs folder, the
  temporary files and cached pages Disk Cleanup finds, and `Downloaded Program Files` being empty are this
  machine's own.
- Character Map has no private characters (the Private Character Editor is not made), no DOS
  character sets, no dragging a character into a document, and offers only what the machine's
  pixel fonts hold, so no Greek, Cyrillic or other scripts; its grid is sixteen across, as the brief
  asked, not Windows 2000's own count. The status bar's `Character Code: 0x41` for the symbol faces
  is a guess. Phone Dialer is the small dialer of Windows 98 and NT 4, so it has none of
  Windows 2000's directories, conferences, video or hold; its messages (`There are no phone lines
  available.`, `The call was not answered.`) and Log format are written here, not copied, and a
  call can only be tried with a modem put in `c2k.cpl.modems`. HyperTerminal has no TCP/IP
  (Winsock) or Telnet connection, no file transfer (Send File and Receive File choose a protocol
  and then wait), no Minitel, Viewdata or VT52 screens (every emulation but TTY is read as ANSI),
  no Print echo or Capture to Printer, no Input Translation tables, a Terminal Setup of only the
  cursor, no calling cards and no sounds; the real `.ht` format is not used. Address Book has no
  Internet directory services, accounts or options, no digital ID handling, no switching of
  identity, no vCard 3.0 or photographs, no drag and drop of contacts into groups, and no Windows
  `.wab` file (its own is JSON). The wording of its Delete, Find People failure and mail client
  messages is written here.
- The Start menu's "Citrouille 2000" banner is 14px bold, which has no pixel font yet, so
  it is smoothed.
- In Taperlettre, a size above 36 points other than 48 and 72 is cut to whole pixels by an
  SVG filter, and where two such runs of text meet inside a selection a faint 1-pixel seam
  shows between them.
- Inactive browser tabs are a guess. No reference art shows one.
- Control Panel: the wizards' welcome pages have a plain blue strip where Windows had its
  picture, there being no art of Chron's for it. The Network and Dial-up folder has Explorer's own columns, so "Connected" is in the connection's pop-up description, not a Status column. A connection
  with no cable gives no Status window, as in Windows 2000, so its default is Properties.
- With the buttons swapped, the caret the right button places in an input or a textarea
  is measured on a hidden copy of the box, so a font the copy cannot match would put it a
  character off. Windows+Pause, like the Windows key, usually never arrives.
- Display: the type is the machine's pixel fonts. Appearance draws a font of the Fonts
  folder in its own pixel font at the size set, the family Taperlettre uses, except the
  three the system's own schemes name, Times New Curan, Small Fonts and Citrouille Sans
  Serif other than bold at 11 pixels, which keep the Loxbury look every scheme has always had
  (`SCHEME_FACES` in `js/cplfx.js`). A size over 48 pixels, 64, 80 and 96 excepted, is the installed outline cut to
  whole pixels, and italic is the browser's slant. A row's height follows the size and not
  the face (a menu is `lineOf(size) + 4` high at least), so a tall face such as Impact
  overflows its row a little. The caption buttons' and scroll arrows' Marlett glyphs are
  approximated: a caption button keeps its 2-pixel bevel and has the default glyph
  stretched to the room, pixel for pixel, and a scroll arrow is a triangle of an odd
  width near half the bar. The scroll bars that js/scrollbars.js draws keep 16 pixels; the
  taskbar and the Start menu keep their own sizes; and Palette Title is kept but drawn
  nowhere, the machine having no palette windows. A scheme maps the pictures Windows mapped (Paint's tools,
  Taperlettre's bars and Help's buttons) but leaves the colour pictures Windows did not,
  such as Explorer's Back, Forward and Up. At the default scheme those mapped pictures keep
  the #C0C0C0 they are drawn with, where Windows would have drawn the face colour. 256 Colours dithers the wallpaper with an
  8 by 8 ordered pattern of its own, not Windows' halftone, and leaves out the 20 colours
  Windows kept for itself; Show icons using all possible colours and the Web tab change
  nothing.
- The sound devices, hard disk and hibernation settings, game controllers, scanners, modems and Internet Options
  change nothing, the machine having nothing they could change.
- Accessibility Options: a key StickyKeys or FilterKeys holds back is handed to the page
  again in script, and a browser does nothing itself with such a key, so the machine types
  it: characters, Backspace, Delete, Enter, the caret keys and the Ctrl letters of the edit
  commands work in its text boxes. Keys an input method is composing with are left to it,
  so composition works with the features on. The SerialKeys settings are kept, there
  being no serial device to use them. ShowSounds, Show extra keyboard help and SerialKey devices stay
  settings that programs could read.
- Keyboard: the machine's repeats are keys made in script, typed by the machine the way
  Accessibility Options' are, and a browser cannot tell how long its own delay before the
  first repeat is, so the setting replaces the browser's repeats rather than adjusting
  them.
- The logon boxes have no Options button, there being no domain or dial-up connection to log
  on through, and no Help, Help not having started yet.
- Mouse: a page can neither move the computer's pointer nor change its speed, so with a
  pointer speed or acceleration other than the default, Snap To or MouseKeys, the first
  click on the screen takes the pointer with the browser's Pointer Lock and the machine
  draws its own, moved by the mouse's movements at Windows' speeds. The catch: the browser
  shows its own notice that the pointer has been taken, Escape (or switching to another
  window) gives the pointer back to the computer until the next click, and while the
  machine has it, the events the screen gets are made in script, so a press focuses a
  control but does not place the caret or select text, and hovering does not light
  anything that only CSS lights. The pointer's own Speed and Acceleration are Windows'
  steps, with its acceleration thresholds approximated.
- A new language of menus and dialogs takes effect only at the next startup, the language
  being read as the machine starts. The Help viewer's Alt+C, Alt+N and Alt+S keep their Kanish letters
  in every language, its tabs drawing no access keys. Taperlettre's B, C and U buttons
  are pictures and stay as drawn. The German wording follows
  German Windows 2000 where it was known; see the dictionary for the rest.
