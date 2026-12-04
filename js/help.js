/* Citrouille Tarte 2000 - Help

   One window, laid out like the period's help viewer: a toolbar, the Contents, Index and
   Search tabs on the left, and the topic on the right. Every topic describes only what
   this machine actually does. Each program's Help Topics opens its own page. */

var HELP = (function () {

  var I = 'assets/icons/', UI = 'assets/ui/', GL = 'assets/ui/glyphs/';

  /* ---------- the topics ---------- */

  function steps(list) { return '<ol>' + list.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>'; }
  function bullets(list) { return '<ul>' + list.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>'; }
  function notes(list) { return '<p class="hp-head">Notes</p>' + bullets(list); }
  function b(s) { return '<b>' + s + '</b>'; }
  /* typed text and key names, which are not the names of controls */
  function t(s) { return '<b class="in">' + s + '</b>'; }
  /* the label over a task in a topic that has several */
  function h(s) { return '<p class="hp-head">' + s + '</p>'; }

  /* id: [title, index words, body, related topics] */
  var T = {
    usinghelp: ['Using Help', ['Help', 'finding topics', 'Index', 'Search'],
      '<p>Help explains how to use Citrouille Tarte 2000 and the programs that come with it. There are three ways to find a topic:</p>' +
      bullets([b('Contents') + ' lists the topics by subject. Click a book to open it, and then click a topic.',
               b('Index') + ' lists words in alphabetical order. Type the first letters of a word, and then click ' + b('Display') + '.',
               b('Search') + ' finds every topic that contains a word. Type the word, click ' + b('List Topics') + ', and then double-click a topic.']) +
      notes(['The ' + b('Help Topics') + ' command on a program\'s Help menu opens Help at the topic for that program.',
             'To go back to a topic you have already read, click ' + b('Back') + '. To give the topic more room, click ' + b('Hide') + '.']),
      ['desktop', 'startprog']],

    desktop: ['The desktop', ['desktop', 'icons', 'My Computer', 'Recycle Bin'],
      '<p>The desktop is the screen you see when the computer has started. Its icons open the places you use most:</p>' +
      bullets([b('My Computer') + ' shows the disk drives and Control Panel.',
               b('File Explorer') + ' shows the folders on drive C.',
               b('Recycle Bin') + ' holds the files and folders you have deleted.']) +
      '<p>To open an icon, double-click it. To see what else you can do with it, right-click it.</p>',
      ['startprog', 'browse', 'display']],

    startprog: ['Starting a program', ['programs, starting', 'Start menu', 'Run', 'Accessories'],
      steps(['Click ' + b('Start') + ', and then point to ' + b('Programs') + '.',
             'Point to ' + b('Accessories') + '.',
             'Click the program you want.']) +
      notes(['Sound is in the ' + b('Entertainment') + ' folder inside Accessories.',
             'You can also start a program by its name. Click ' + b('Start') + ', click ' + b('Run') +
             ', type the name, such as <b>calc</b> or <b>notepad</b>, and then click ' + b('OK') + '.']),
      ['taskbar', 'calc', 'notepad']],

    taskbar: ['Using the taskbar', ['taskbar', 'windows, switching', 'Quick Launch'],
      '<p>' + 'Each open window has a button on the taskbar. Click a button to bring its window to the front, and click it again to minimise the window. Right-click a button for the window\'s own menu.' + '</p>' +
      '<p>' + 'The icons beside the ' + b('Start') + ' button are ' + 'Quick Launch' + '. Click one to start its program.' + '</p>' +
      '<p>' + 'Right-click an empty part of the taskbar to cascade or tile the open windows, to open ' + 'Task Manager' + ', or to choose the toolbars the taskbar shows.' + '</p>' +
      notes([
        'To change what the taskbar shows, right-click an empty part of it, and then click ' + b('Properties') + '.',
        'While you drag a file, hold the pointer over a taskbar button for half a second to bring that window to the front. You can then drop the file into it.']),
      ['startprog', 'startmenu', 'taskmgr']],

    shutdown: ['Shutting down the computer', ['shutting down', 'turning off', 'restarting', 'logging off'],
      h('To shut down the computer') +
      steps([
        'Save any documents you have open.',
        'Click ' + b('Start') + ', and then click ' + b('Shut Down') + '.',
        'In the ' + b('What do you want the computer to do?') + ' list, click ' + b('Shut down') + ', and then click ' + b('OK') + '.',
        'When the screen says ' + t('It is now safe to turn off your computer') + ', you can switch it off.']) +
      h('To restart the computer') +
      steps([
        'Click ' + b('Start') + ', and then click ' + b('Shut Down') + '.',
        'In the ' + b('What do you want the computer to do?') + ' list, click ' + b('Restart') + ', and then click ' + b('OK') + '.']) +
      h('To put the computer on stand by') +
      steps([
        'Click ' + b('Start') + ', and then click ' + b('Shut Down') + '.',
        'In the ' + b('What do you want the computer to do?') + ' list, click ' + b('Stand by') + ', and then click ' + b('OK') + '.']) +
      h('To log off') +
      steps([
        'Click ' + b('Start') + ', click ' + b('Log Off Citrouille') + ', and then click ' + b('Yes') + '.']) +
      h('To lock the computer') +
      steps([
        'Press CTRL+ALT+END.',
        'In the ' + b('Citrouille Security') + ' dialog box, click ' + b('Lock Computer') + '.']) +
      notes([
        'Logging off closes every program. The ' + b('Log off') + ' choice in the ' + b('Shut Down') + ' dialog box does the same without asking first.',
        'Stand by turns the screen dark and keeps the computer on low power. To wake it, press any key or click.',
        'To unlock the computer, press CTRL+ALT+END or click the box, type your password, and then click ' + b('OK') + '.',
        'Pressing CTRL+ALT+END opens the same dialog box as CTRL+ALT+DELETE. From it you can also click ' + b('Log Off') + ', ' + b('Shut Down') + ', ' + b('Change Password') + ' or ' + b('Task Manager') + '.',
        'To make the computer ask for CTRL+ALT+DELETE before anyone logs on, select ' + b('Require users to press Ctrl-Alt-Delete before logging on') + ' in ' + 'Users and Passwords' + '.',
        'On the desktop, ALT+F4 opens the ' + b('Shut Down') + ' dialog box.']),
      ['desktop', 'users', 'power']],

    browse: ['Finding your way around your disks', ['folders, opening', 'drives', 'Address bar', 'File Explorer'],
      steps(['Double-click ' + b('My Computer') + '.',
             'Double-click a drive, and then double-click folders to open them.']) +
      notes([b('Back') + ' and ' + b('Forward') + ' move between the places you have looked at, and ' + b('Up') + ' opens the folder that contains this one.',
             'You can also type a location, such as <b>C:\\My Documents</b>, in the Address bar and press ENTER.',
             'To see all the folders in a list on the left, right-click a folder and then click ' + b('Explore') + '.']),
      ['newitem', 'copy', 'find']],

    newitem: ['Creating a folder or document', ['folders, creating', 'documents, creating', 'New'],
      steps(['Open the folder where you want the new item.',
             'On the ' + b('File') + ' menu, point to ' + b('New') + ', and then click ' + b('Folder') + ' or the kind of document you want.',
             'Type a name for it, and then press ENTER.']) +
      notes(['You can also right-click a blank part of a folder or of the desktop, and then point to ' + b('New') + '.']),
      ['rename', 'browse']],

    rename: ['Renaming a file or folder', ['renaming', 'names'],
      steps(['Right-click the file or folder, and then click ' + b('Rename') + '.',
             'Type the new name, and then press ENTER.']) +
      notes(['A name cannot contain any of these characters: \\ / : * ? " &lt; &gt; |']),
      ['newitem']],

    copy: ['Copying and moving files', ['copying', 'moving', 'floppy disks', 'Send To', 'dragging'],
      '<p>' + 'To move a file or folder, drag it to the folder where you want it. If the folder is on another drive, dragging copies the file instead.' + '</p>' +
      '<p>' + 'To copy a file or folder:' + '</p>' +
      steps([
        'Right-click it, and then click ' + b('Copy') + '.',
        'Open the folder where you want the copy, right-click a blank part of it, and then click ' + b('Paste') + '.']) +
      notes([
        'To move a file with the menu, click ' + b('Cut') + ' instead of ' + b('Copy') + '. The file moves when you paste it.',
        'To copy a file to a floppy disk, right-click it, point to ' + b('Send To') + ', and then click ' + b('3\u00BD Floppy (A:)') + '.',
        b('Send To') + ' also has ' + b('Desktop (create shortcut)') + ' and ' + b('My Documents') + '.',
        'To take back a copy or a move, click ' + b('Undo') + ' on the ' + b('Edit') + ' menu.']),
      ['delete', 'shortcuts', 'draganddrop']],

    delete: ['Deleting files and using the Recycle Bin', ['deleting', 'Recycle Bin', 'restoring files', 'undoing'],
      '<p>' + 'To delete a file or folder, right-click it, and then click ' + b('Delete') + '. Click ' + b('Yes') + ' to confirm. It goes to the ' + 'Recycle Bin' + ' and stays there until the bin is emptied.' + '</p>' +
      '<p>' + 'To get a deleted file back:' + '</p>' +
      steps([
        'Double-click ' + b('Recycle Bin') + '.',
        'Right-click the file, and then click ' + b('Restore') + '.']) +
      '<p>' + 'To take back your last action, such as a delete, a move, a rename or a copy:' + '</p>' +
      steps([
        'In the folder window, click ' + b('Undo') + ' on the ' + b('Edit') + ' menu, or press CTRL+Z.']) +
      notes([
        'To remove everything in the ' + 'Recycle Bin' + ' for good, right-click ' + b('Recycle Bin') + ', and then click ' + b('Empty Recycle Bin') + '.',
        'To delete a file without sending it to the ' + 'Recycle Bin' + ', click it and press SHIFT+DELETE, and then click ' + b('Yes') + '. Deleting from the ' + 'Recycle Bin' + ' or from a floppy disk asks the same.',
        'The ' + b('Undo') + ' command names the action it takes back, such as ' + t('Undo Delete') + '. The last ten actions can be taken back, one after another.',
        'When the ' + 'Recycle Bin' + ' is full, the oldest items are removed from it to make room. A file that is larger than the whole ' + 'Recycle Bin' + ' is not saved: you are asked whether to delete it for good.',
        'To change how much room the ' + 'Recycle Bin' + ' has, or to stop it asking, right-click ' + b('Recycle Bin') + ', and then click ' + b('Properties') + '.']),
      ['copy', 'rename', 'recycle']],

    recycle: ['Changing how the Recycle Bin works', ['Recycle Bin', 'Recycle Bin, size', 'confirmation, delete', 'deleting, permanently'],
      h('To change the size of the Recycle Bin') +
      steps([
        'Right-click ' + b('Recycle Bin') + ', and then click ' + b('Properties') + '.',
        'To use the same settings for every drive, click ' + b('Use one setting for all drives') + '. To use different settings for each drive, click ' + b('Configure drives independently') + ', and then click the tab of the drive.',
        'Move the slider to set the largest size of the ' + 'Recycle Bin' + ', as a percentage of the drive. The tab of a drive also shows the size of the drive and the largest size of the ' + 'Recycle Bin' + ' in megabytes.',
        'Click ' + b('Apply') + '.']) +
      h('To delete files without sending them to the Recycle Bin') +
      steps([
        'Right-click ' + b('Recycle Bin') + ', and then click ' + b('Properties') + '.',
        'Select the ' + b('Do not move files to the Recycle Bin. Remove files immediately when deleted') + '. check box, and then click ' + b('OK') + '.']) +
      h('To stop the delete confirmation from appearing') +
      steps([
        'Right-click ' + b('Recycle Bin') + ', and then click ' + b('Properties') + '.',
        'Clear the ' + b('Display delete confirmation dialog') + ' check box, and then click ' + b('OK') + '.']) +
      notes([
        'If you select ' + b('Do not move files to the Recycle Bin. Remove files immediately when deleted') + '., you cannot get back any file that you delete. The computer still asks before it deletes a file.',
        'The delete confirmation applies only when you send items to the ' + 'Recycle Bin' + '. Deleting from the ' + 'Recycle Bin' + ' or with SHIFT+DELETE always asks.',
        'A deleted item that is larger than the whole ' + 'Recycle Bin' + ' is not saved. You are asked whether to delete it for good.',
        'There is one ' + 'Recycle Bin' + ' for each hard disk. Items deleted from a floppy disk are deleted for good.']),
      ['delete', 'fonts']],

    find: ['Searching for files and folders', ['searching', 'finding files', 'Find', 'hidden files'],
      steps([
        'Click ' + b('Start') + ', point to ' + b('Find') + ', and then click ' + b('Files or Folders') + '.',
        'In ' + b('Search for files or folders named') + ', type all or part of the name.',
        'To find files that contain a word, type the word in ' + b('Containing text') + '.',
        'In ' + b('Look in') + ', click the drive or folder to search, and then click ' + b('Search Now') + '.']) +
      notes([
        'Type ' + t('*') + ' for any number of characters and ' + t('?') + ' for one character. For example, ' + t('*.txt') + ' finds every text file.',
        'To open a file in the list, double-click it. To see the folder it is in, right-click it, and then click ' + b('Open Containing Folder') + '.',
        'Search does not list hidden files, or system files while they are hidden. To search for them as well, click ' + b('Folder Options') + ' on the ' + b('Tools') + ' menu in a folder window, click the ' + b('View') + ' tab, and then click ' + b('Show hidden files and folders') + '. To include system files too, clear ' + b('Hide protected operating system files (Recommended)') + '.']),
      ['browse', 'folderopts']],

    shortcuts: ['Creating a shortcut', ['shortcuts'],
      '<p>A shortcut opens a file, a folder or a program from somewhere else, such as the desktop.</p>' +
      bullets(['To put a shortcut on the desktop, right-click the item, point to ' + b('Send To') + ', and then click ' + b('Desktop (create shortcut)') + '.',
               'To make a shortcut in the same folder, right-click the item, and then click ' + b('Create Shortcut') + '.']),
      ['copy']],

    calc: ['Using Calculator', ['Calculator', 'arithmetic', 'memory'],
      '<p>Calculator works like a pocket calculator. Click its buttons, or type the numbers and signs on the keyboard.</p>' +
      bullets(['Press ENTER or click ' + b('=') + ' for the result. Clicking ' + b('=') + ' again repeats the last operation.',
               b('C') + ' clears the calculation, ' + b('CE') + ' clears the number being typed, and ' + b('Backspace') + ' removes its last digit.',
               b('MS') + ' stores the number on show, ' + b('MR') + ' brings it back, ' + b('M+') + ' adds to it, and ' + b('MC') + ' clears it. An M shows while a number is stored.',
               'To use the result in another program, click ' + b('Copy') + ' on the ' + b('Edit') + ' menu.']),
      ['startprog']],

    minesweeper: ['Playing Minesweeper', ['Minesweeper', 'games', 'mines', 'flags', 'question marks', 'best times'],
      '<p>The object of Minesweeper is to find all the mines as quickly as you can without uncovering any of them. If you uncover a mine, you lose the game.</p>' +
      h('To play Minesweeper') +
      steps(['On the ' + b('Game') + ' menu, click ' + b('New') + '.',
             'To start the timer, click any square on the playing field.']) +
      notes(['To uncover a square, click it. The first square you uncover is never a mine.',
             'A number on a square tells you how many mines are in the eight squares round it.',
             'To mark a square you think holds a mine, right-click it. Right-click it again to mark it with a question mark (?), and once more to clear the mark. To leave out the question marks, clear ' + b('Marks (?)') + ' on the ' + b('Game') + ' menu.',
             'If you have marked as many of the squares round a number as the number says, click the number with both mouse buttons at once to uncover the squares that are left. If you have marked a square wrongly, you uncover a mine and lose.',
             'The mine counter shows the number of mines less the number of flags you have placed, and the timer counts the seconds since your first click.',
             'To see the fastest times, click ' + b('Best Times') + ' on the ' + b('Game') + ' menu. To start a new game at any time, press F2.']),
      ['minefield']],

    minefield: ['Customising the playing field', ['Minesweeper', 'playing field', 'custom field', 'levels'],
      h('To customise the playing field') +
      steps(['On the ' + b('Game') + ' menu, click ' + b('Custom') + '.',
             'In ' + b('Height') + ', ' + b('Width') + ' and ' + b('Mines') + ', type the number of squares down, the number of squares across and the number of mines to place.',
             'Click ' + b('OK') + '.']) +
      notes(['The field can be from 9 to 24 squares high and from 8 to 30 squares wide. It holds at least 10 mines, and at most (height - 1) x (width - 1) of them.',
             b('Beginner') + ', ' + b('Intermediate') + ' and ' + b('Expert') + ' on the ' + b('Game') + ' menu give a field of 9 by 9 squares with 10 mines, 16 by 16 with 40 mines, and 30 by 16 with 99 mines.',
             'The fastest times are kept for those three levels only.']),
      ['minesweeper']],

    solitaire: ['Playing Solitaire', ['Solitaire', 'games', 'cards', 'row stacks', 'suit stacks', 'deck'],
      '<p>The object of Solitaire is to use all the cards in the deck to build up the four suit stacks in ascending order, beginning with the aces.</p>' +
      h('To play Solitaire') +
      steps(['On the ' + b('Game') + ' menu, click ' + b('Deal') + '.',
             'Double-click any aces on the seven row stacks to move them to the spaces at the upper right of the table, and then make any other plays available on the table.',
             'When you have made all the plays available, click the deck to begin turning over cards.']) +
      notes(['The card that is face up beside the deck is always available for play. If you are using Draw Three, click the deck to turn over the cards before you turn over any row stack cards.',
             'You build row stacks downwards, in alternating colours, to free up the cards you need for the suit stacks.',
             'To move a card or a run of cards from one row stack to another, drag it. To move a card from the deck or a row stack to a suit stack, double-click it.',
             'To move every card that can go to a suit stack, right-click the table or press CTRL+A.',
             'When a row stack is empty, you can move a king, together with any cards on it, to the empty space.',
             'When the deck is empty, click the space where it was to turn the cards over again.',
             'To take back your last move, click ' + b('Undo') + ' on the ' + b('Game') + ' menu. To start a new game at any time, press F2.']),
      ['soloptions']],

    soloptions: ['Changing the game options', ['Solitaire', 'scoring', 'Vegas scoring', 'draw one', 'draw three', 'card backs', 'deck design'],
      h('To change the game options') +
      steps(['On the ' + b('Game') + ' menu, click ' + b('Options') + '.',
             'Under ' + b('Draw') + ', click ' + b('Draw One') + ' or ' + b('Draw Three') + '.',
             'Under ' + b('Scoring') + ', click ' + b('Standard') + ', ' + b('Vegas') + ' or ' + b('None') + '.',
             'For a more challenging game, select ' + b('Timed game') + '. To show the score and the time played, select ' + b('Status bar') + '.',
             'To see only the outline of a card while you drag it, select ' + b('Outline dragging') + '.']) +
      h('To choose the design of the deck') +
      steps(['On the ' + b('Game') + ' menu, click ' + b('Deck') + '.',
             'Click the design you want, and then click ' + b('OK') + '.']) +
      notes(['In Standard scoring, a card from the deck to a row stack scores 5, a card to a suit stack scores 10, turning over a row stack card scores 5, and a card taken back from a suit stack to a row stack costs 15. In a timed game you lose 2 points for every 10 seconds, and a game won in more than 30 seconds earns a bonus.',
             'In Vegas scoring you pay $52 for the deck and win $5 for every card you place on a suit stack. Select ' + b('Keep running score') + ' to add each game to the last.',
             'In Draw One, each time you turn the deck over again costs 100 points. In Draw Three, turning it over again costs 20 points from the third time on.']),
      ['solitaire']],

    magnify: ['Using Magnifier', ['Magnifier', 'magnification', 'low vision', 'tracking', 'invert colours', 'docking', 'accessibility'],
      '<p>' + 'Magnifier is a display utility that makes the screen more readable for users who have low vision. Magnifier creates a separate window that shows a magnified part of your screen.' + '</p>' +
      h('To open Magnifier') +
      steps(['Click ' + b('Start') + ', point to ' + b('Programs') + ', point to ' + b('Accessories') + ', point to ' + b('Accessibility') + ', and then click ' + b('Magnifier') + '.',
             'Read the message that appears, and then click ' + b('OK') + '.']) +
      h('To set the magnification level') +
      steps(['In the ' + b('Magnifier Settings') + ' dialog box, click the arrow beside ' + b('Magnification level') + ', and then click a number from 1 to 9.']) +
      h('To set tracking options') +
      steps(['In the ' + b('Magnifier Settings') + ' dialog box, under ' + b('Tracking') + ', select ' + b('Follow mouse cursor') + ', ' + b('Follow keyboard focus') + ' or ' + b('Follow text editing') + '.']) +
      h('To invert the colours of the Magnifier window') +
      steps(['In the ' + b('Magnifier Settings') + ' dialog box, under ' + b('Presentation') + ', select the ' + b('Invert colours') + ' check box.']) +
      h('To change the size or position of the Magnifier window') +
      steps(['To change the size, move the pointer over the edge of the magnification window that faces the rest of the screen. The pointer becomes a double-pointed arrow. Drag the edge.',
             'To change the position, place the pointer inside the magnification window. The pointer becomes a hand. Drag the window to the top, bottom or a side of the screen to dock it, or drop it anywhere else to leave it floating.']) +
      notes(['The default magnification level is 2, and the window is docked at the top of the screen. A docked window takes its place off the desktop, so maximised windows fit in the space that is left.',
             'To start Magnifier minimised, select ' + b('Start Minimised') + '. To hide the magnification window while Magnifier runs, clear ' + b('Show Magnifier') + '.',
             b('Utility Manager') + ' can start Magnifier when the computer starts. To close Magnifier, click ' + b('Exit') + '.']),
      ['osk', 'narrator', 'utilman']],

    osk: ['Using On-Screen Keyboard', ['On-Screen Keyboard', 'keyboard', 'typing', 'hover to select', 'scanning', 'click sound', 'mobility impairments', 'accessibility'],
      '<p>' + 'On-Screen Keyboard is a utility that displays a virtual keyboard on your screen and allows users with mobility impairments to type data using a pointing device or joystick. It is also useful for users who do not know how to type.' + '</p>' +
      h('To open On-Screen Keyboard') +
      steps(['Click ' + b('Start') + ', point to ' + b('Programs') + ', point to ' + b('Accessories') + ', point to ' + b('Accessibility') + ', and then click ' + b('On-Screen Keyboard') + '.',
             'Read the message that appears, and then click ' + b('OK') + '.']) +
      h('To type by clicking') +
      steps(['Click the window or box you want to type in.',
             'Point to a key on On-Screen Keyboard, and then click it. The character appears in the window you clicked.']) +
      h('To use hovering mode') +
      steps(['On the ' + b('Settings') + ' menu, click ' + b('Typing Mode') + '.',
             'Click ' + b('Hover to select') + ', and then click a time in ' + b('Minimum time to hover') + '.',
             'Point to a key and keep the pointer still. When the time is up, the key is typed.']) +
      h('To use scanning mode') +
      steps(['On the ' + b('Settings') + ' menu, click ' + b('Typing Mode') + '.',
             'Click ' + b('Joystick or key to select') + ', and then click a time in ' + b('Scanning interval') + '.',
             'To choose what picks the key, click ' + b('Advanced') + ', and then click ' + b('Serial, parallel, or game port') + ' or ' + b('Keyboard key') + ' and a key.']) +
      h('To select a keyboard layout') +
      steps(['On the ' + b('Keyboard') + ' menu, click ' + b('Enhanced Keyboard') + ' to include the numeric keypad, or ' + b('Standard Keyboard') + ' to leave it out.',
             'Click ' + b('101 keys') + ' for the U.S. standard keyboard, or ' + b('102 keys') + ' for the universal keyboard.']) +
      notes(['In scanning mode, On-Screen Keyboard lights each row of keys from the top down. When the row with the key you want is lit, pick it. It then lights the groups of keys in the row, and then the keys of the group. When the key you want is lit, pick it.',
             'SHIFT, CTRL, ALT and the Citrouille logo key stay down for the next key you type. Click one twice to keep it down until you click it a third time.',
             'To hear a click when a key is typed, click ' + b('Use Click Sound') + ' on the ' + b('Settings') + ' menu. To keep the keyboard in front of other windows, click ' + b('Always on Top') + '.',
             b('Utility Manager') + ' can start On-Screen Keyboard when the computer starts. To close it, click ' + b('Exit') + ' on the ' + b('File') + ' menu.']),
      ['magnify', 'narrator', 'utilman']],

    narrator: ['Using Narrator', ['Narrator', 'text-to-speech', 'speech', 'voice', 'blind', 'screen reader', 'accessibility'],
      '<p>' + 'Narrator is a text-to-speech utility for users who are blind or have low vision. Narrator reads what is displayed on your screen: the contents of the active window, menu options, or the text you have typed. Narrator is designed to work with Notepad, Taperlettre, Control Panel programs and the desktop, and may not read words aloud correctly in other programs.' + '</p>' +
      h('To open Narrator') +
      steps(['Click ' + b('Start') + ', point to ' + b('Programs') + ', point to ' + b('Accessories') + ', point to ' + b('Accessibility') + ', and then click ' + b('Narrator') + '.',
             'Read the message that appears, and then click ' + b('OK') + '.']) +
      h('To set the options of Narrator') +
      steps(['In the ' + b('Narrator') + ' dialog box, select ' + b('Announce events on screen') + ' to have new windows and menus read aloud, ' + b('Read typed characters') + ' to have the keys you type read aloud, or ' + b('Move mouse pointer to the active item') + ' to have the mouse pointer follow the active item.']) +
      h('To set voice options') +
      steps(['Click ' + b('Voice') + '.',
             'In the ' + b('Voice Settings') + ' dialog box, drag the ' + b('Speed') + ', ' + b('Volume') + ' and ' + b('Pitch') + ' dials to raise or lower the speed, volume and pitch of the voice, from 1 to 9.']) +
      h('To use the keyboard with Narrator') +
      bullets(['To read an entire window, select the window and then press CTRL+SHIFT+SPACEBAR.',
             'To get information about the current item, press CTRL+SHIFT+ENTER.',
             'To get a more detailed description of an item, press CTRL+SHIFT+INSERT.',
             'To silence the speech, press CTRL.']) +
      notes(['Narrator speaks in the language of menus and dialogs when the computer has a voice for it. It cannot open on a computer that has no text-to-speech software.',
             'To start Narrator minimised, select ' + b('Start Narrator minimised') + '. ' + b('Utility Manager') + ' starts Narrator when it opens, and can start it when the computer starts.']),
      ['magnify', 'osk', 'utilman']],

    utilman: ['Using Utility Manager', ['Utility Manager', 'accessibility', 'Magnifier', 'Narrator', 'On-Screen Keyboard', 'start automatically'],
      '<p>' + 'Utility Manager lets you check the status of an accessibility program, and start or stop it. The programs it manages are Narrator, Magnifier and On-Screen Keyboard. Narrator starts automatically when Utility Manager opens.' + '</p>' +
      h('To open Utility Manager') +
      steps(['Click ' + b('Start') + ', point to ' + b('Programs') + ', point to ' + b('Accessories') + ', point to ' + b('Accessibility') + ', and then click ' + b('Utility Manager') + '.']) +
      h('To start or stop an accessibility program') +
      steps(['In the ' + b('Name') + ' column, select the program.',
             'Under ' + b('Options') + ', click ' + b('Start') + ' or ' + b('Stop') + '.']) +
      h('To start a program when Utility Manager starts') +
      steps(['In the ' + b('Name') + ' column, select the program.',
             'Under ' + b('Options') + ', select the ' + b('Start automatically when Utility Manager starts') + ' check box. To cancel the automatic start, clear the check box.']) +
      h('To start a program when the computer starts') +
      steps(['In the ' + b('Name') + ' column, select the program.',
             'Under ' + b('Options') + ', select the ' + b('Start automatically when Citrouille starts') + ' check box. To cancel the automatic start, clear the check box.']) +
      notes(['The ' + b('Status') + ' column says whether each program is running.',
             'To open Utility Manager from the keyboard, press the Citrouille logo key + U.']),
      ['magnify', 'osk', 'narrator']],

    cmd: ['Using Command Prompt', ['Command Prompt', 'commands', 'DIR', 'batch files'],
      '<p>' + 'Command Prompt' + ' carries out commands typed at the keyboard. Type a command, and then press ENTER.' + '</p>' +
      bullets([
        t('DIR') + ' lists the files in the current folder. ' + t('DIR /W') + ' lists the names across the screen, and ' + t('DIR /B') + ' lists the names alone.',
        t('DIR /A') + ' lists every file, hidden and system files too. ' + t('DIR /A:H') + ', ' + t('DIR /A:S') + ', ' + t('DIR /A:R') + ' and ' + t('DIR /A:D') + ' list only the hidden files, the system files, the read-only files or the folders. A minus sign before the letter leaves those out: ' + t('DIR /A:-D') + ' lists the files and no folders.',
        t('CD') + ' changes to another folder, and ' + t('CD..') + ' goes up one.',
        t('COPY') + ', ' + t('MOVE') + ', ' + t('REN') + ' and ' + t('DEL') + ' copy, move, rename and delete files.',
        t('MD') + ' and ' + t('RD') + ' make and remove folders.',
        t('TYPE') + ' shows what a text file contains, and ' + t('CLS') + ' clears the screen.',
        t('SET') + ' shows the environment variables, ' + t('DATE') + ' and ' + t('TIME') + ' show the date and time, and ' + t('VER') + ' shows the version.',
        t('EXIT') + ' closes ' + 'Command Prompt' + '.']) +
      '<p>' + 'To see every command, type ' + t('HELP') + '.' + '</p>' +
      notes([
        'Typing the name of a program, such as ' + t('notepad') + ', starts it. Typing the name of a document opens it, and a batch file (.bat) runs its commands one after another.',
        'The UP ARROW key brings back the commands you typed before. TAB finishes a file name.',
        'Without ' + t('/A') + ', ' + t('DIR') + ' leaves out hidden and system files.']),
      ['startprog', 'folderopts']],

    paint: ['Using Citrouille Paint', ['Citrouille Paint', 'drawing', 'pictures, editing', 'Magnifier', 'zoom'],
      steps([
        'Click a tool in the tool box on the left.',
        'Click a colour at the bottom of the window. The left mouse button picks the drawing colour, and the right button the background colour.',
        'Drag on the picture to draw.']) +
      notes([
        b('Undo') + ' on the ' + b('Edit') + ' menu takes back the last three changes.',
        'To see part of the picture larger, click the ' + b('Magnifier') + ', and then click that part. Click it again to go back to normal size. ' + b('Zoom') + ' on the ' + b('View') + ' menu has more sizes, and ' + b('Show Grid') + ' at 400% and over.',
        'To use the picture as the desktop background, click ' + b('Set As Wallpaper (Tiled)') + ' or ' + b('Set As Wallpaper (Centred)') + ' on the ' + b('File') + ' menu.']),
      ['imageview', 'display']],

    imageview: ['Using Image Viewer', ['Image Viewer', 'pictures, viewing'],
      '<p>Image Viewer shows pictures. Double-click a picture file to open it.</p>' +
      bullets(['On the ' + b('View') + ' menu, ' + b('Zoom In') + ' and ' + b('Zoom Out') + ' change the size, ' + b('Best Fit') +
               ' fits the picture to the window, and ' + b('Actual Size') + ' shows it at its own size.',
               'To change a picture, right-click the file, and then click ' + b('Edit') + '. It opens in Citrouille Paint.']),
      ['paint']],

    notepad: ['Using Notepad', ['Notepad', 'text files'],
      '<p>' + 'Notepad' + ' writes and edits plain text.' + '</p>' +
      bullets([
        'To find a word, click ' + b('Find') + ' on the ' + b('Search') + ' menu. ' + b('Find Next') + ' finds the next one.',
        'To put the time and date in the text, click ' + b('Time/Date') + ' on the ' + b('Edit') + ' menu.',
        b('Word Wrap') + ' on the ' + b('Edit') + ' menu fits long lines into the window.',
        'To change the font, click ' + b('Set Font') + ' on the ' + b('Edit') + ' menu, click a font, a font style and a size, and then click ' + b('OK') + '. The whole document is shown in that font.']) +
      '<p>' + 'For documents with different fonts and formatting in them, use ' + 'Taperlettre' + '.' + '</p>',
      ['taperlettre', 'fonts']],

    sound: ['Using Sound Recorder', ['Sound Recorder', 'sounds', 'playing sounds', 'recording sounds', 'microphone', 'volume'],
      '<p>Sound Recorder records, plays and edits sounds. A sound is kept in a waveform (.wav) file.</p>' +
      h('To play a sound') +
      steps(['On the ' + b('File') + ' menu, click ' + b('Open') + ', locate the sound file you want to play, and then double-click it.',
             'Click ' + b('Play') + ' to start playing the sound, and then click ' + b('Stop') + ' to stop it.']) +
      h('To record a sound') +
      steps(['Make sure a microphone is connected to the computer.',
             'On the ' + b('File') + ' menu, click ' + b('New') + '.',
             'To begin recording, click ' + b('Record') + '. To stop recording, click ' + b('Stop') + '.',
             'On the ' + b('File') + ' menu, click ' + b('Save As') + '.']) +
      notes(['Rewind goes to the beginning of the sound and Fast Forward to its end. The slider moves to any place in between.',
             'A recording can last up to 60 seconds. To add more, click ' + b('Record') + ' again.',
             'If you record in the middle of a sound, the new sound replaces the original sound after the place you started.',
             'To set the volume, double-click the speaker next to the clock on the taskbar.']),
      ['soundedit', 'sounds']],

    soundedit: ['Changing a sound', ['Sound Recorder', 'editing sounds', 'effects', 'echo', 'speed', 'mixing sounds', 'format'],
      h('To delete part of a sound') +
      steps(['Move the slider to the place you want to cut.',
             'On the ' + b('Edit') + ' menu, click ' + b('Delete Before Current Position') + ' or ' + b('Delete After Current Position') + '.']) +
      h('To insert or mix another sound file') +
      steps(['Move the slider to the place where you want the other sound.',
             'On the ' + b('Edit') + ' menu, click ' + b('Insert File') + ' or ' + b('Mix with File') + ', and then double-click the file.']) +
      h('To change the volume, the speed or the direction') +
      steps(['On the ' + b('Effects') + ' menu, click ' + b('Increase Volume (by 25%)') + ', ' + b('Decrease Volume') + ', ' +
             b('Increase Speed (by 100%)') + ', ' + b('Decrease Speed') + ', ' + b('Add Echo') + ' or ' + b('Reverse') + '.']) +
      h('To change the quality of a sound') +
      steps(['On the ' + b('File') + ' menu, click ' + b('Properties') + '.',
             'Under ' + b('Format Conversion') + ', click ' + b('Convert Now') + '.',
             'Click CD, radio or telephone quality in the ' + b('Name') + ' list, or choose the ' + b('Attributes') + ' yourself, and then click ' + b('OK') + '.']) +
      notes(['You can edit only an uncompressed sound. If you do not see the green line in the wave display, the sound cannot be changed.',
             'Until you save the sound, you can undo what you have done by clicking ' + b('Revert') + ' on the ' + b('File') + ' menu.']),
      ['sound']],

    cdplayer: ['Using CD Player', ['CD Player', 'audio CDs', 'tracks', 'playing a CD', 'volume', 'Mute'],
      '<p>CD Player plays the tracks of an audio CD while you work on other things.</p>' +
      h('To play a CD') +
      steps(['Make sure an audio CD is in the CD drive, and then click ' + b('Play') + '.',
             'To pause the CD, click ' + b('Pause') + ', and then click it again to carry on. To stop it, click ' + b('Stop') + '.',
             'To take the CD out of the drive, click ' + b('Eject') + '. Click it again to close the tray.']) +
      h('To play the tracks in another order') +
      steps(['On the ' + b('Options') + ' menu, click ' + b('Standard') + ', ' + b('Random') + ', ' + b('Repeat Track') + ', ' + b('Repeat All') + ' or ' + b('Preview') + '.']) +
      h('To change what the time shows') +
      steps(['On the ' + b('View') + ' menu, click ' + b('Track Time Elapsed') + ', ' + b('Track Time Remaining') + ', ' +
             b('CD Time Elapsed') + ' or ' + b('CD Time Remaining') + '.']) +
      notes(['Click ' + b('Next Track') + ' or ' + b('Previous Track') + ' to change track, and ' + b('Skip Forward') + ' or ' + b('Skip Back') + ' to move within one.',
             'Drag the slider to change the volume. To silence the CD, click ' + b('Mute') + '.',
             'If the display says No Disc, there is no audio CD in the drive.',
             'In Preview mode each track plays for a few seconds. To set how long, click ' + b('Preferences') + ' on the ' + b('Options') + ' menu.',
             b('Download Track Names') + ' on the ' + b('Internet') + ' menu needs a connection to the Internet.']),
      ['cdlist', 'sound']],

    cdlist: ['Making a playlist', ['CD Player', 'playlist', 'track names', 'Artist', 'Title'],
      h('To make your own playlist') +
      steps(['On the ' + b('Options') + ' menu, click ' + b('Playlist') + '.',
             'In ' + b('Artist') + ' and ' + b('Title') + ', type the artist and the title of the CD.',
             'Click ' + b('Clear All') + '.',
             'In ' + b('Available Tracks') + ', click a track you want to add, and then click ' + b('Add to Playlist') + '. Repeat this for each track.',
             'Click ' + b('OK') + '.']) +
      h('To name a track') +
      steps(['In ' + b('Available Tracks') + ', click the track.',
             'In ' + b('Track name') + ', type its name, and then click ' + b('Set Name') + '.']) +
      notes(['You can add the same track to the playlist more than once. To take a track off the playlist, click it, and then click ' + b('Remove') + '.',
             'To make the playlist the same as the Available Tracks again, click ' + b('Reset') + '.',
             'The playlist and the names are kept for the CD the next time you play it.']),
      ['cdplayer']],

    mplayer: ['Using Citrouille Media Player', ['Media Player', 'playing sound and video', 'video', 'visualisation', 'Favorites', 'Full Screen'],
      '<p>Citrouille Media Player plays sound and video files.</p>' +
      h('To play a file') +
      steps(['On the ' + b('File') + ' menu, click ' + b('Open') + ', locate the file you want to play, and then double-click it.',
             'To pause the file, click ' + b('Pause') + ', and then click ' + b('Play') + ' to carry on. To stop it, click ' + b('Stop') + '.']) +
      h('To change the view') +
      steps(['On the ' + b('View') + ' menu, click ' + b('Standard') + ', ' + b('Compact') + ' or ' + b('Minimal') + '.',
             'To fill the screen with the picture, click ' + b('Full Screen') + '. Press ESC or click the picture to go back.']) +
      h('To keep a file you play often') +
      steps(['Play the file, and then click ' + b('Add to Favorites') + ' on the ' + b('Favorites') + ' menu.',
             'To play it again, click its name on the ' + b('Favorites') + ' menu.']) +
      notes(['A sound shows bars or waves that move with it. To choose between them, click ' + b('Options') + ' on the ' + b('View') + ' menu.',
             b('Previous') + ' and ' + b('Next') + ' play the other files in the same folder.',
             'To change the volume, drag the slider next to the buttons. To silence the sound, click ' + b('Mute') + '.',
             'To repeat a file, click ' + b('Repeat') + ' on the ' + b('Playback') + ' menu under ' + b('View') + '.',
             b('Open URL') + ' needs a connection to the Internet.']),
      ['sound', 'cdplayer']],

    taperlettre: ['Using Taperlettre', ['Taperlettre', 'documents', 'formatting', 'bold', 'cunaric', 'font size', 'objects'],
      '<p>' + 'Taperlettre' + ' writes documents with fonts and formatting, and saves them as .doc files.' + '</p>' +
      bullets([
        'Select the text to change, and then click ' + b('B') + ' for bold, ' + b('C') + ' for cunaric or ' + b('U') + ' for underline on the format bar, or pick a font in the font box.',
        'To change the size of the text, pick a size in the size box on the format bar. To use a size that is not in the list, click in the box, type a size from 1 to 1638, and then press ENTER.',
        'To set the font, style and size together, click ' + b('Font') + ' on the ' + b('Format') + ' menu, make your choices, and then click ' + b('OK') + '.',
        'To set how a paragraph lines up and how far it is indented, click ' + b('Paragraph') + ' on the ' + b('Format') + ' menu, set ' + b('Alignment') + ' and, under ' + b('Indentation') + ', the ' + b('Left') + ', ' + b('Right') + ' and ' + b('First line') + ' distances, and then click ' + b('OK') + '. The alignment buttons on the format bar line up a paragraph at once.',
        'To show or hide the ruler, click ' + b('Ruler') + ' on the ' + b('View') + ' menu.',
        'To take back your last action, click ' + b('Undo') + ' on the ' + b('Edit') + ' menu, or press CTRL+Z. CTRL+Y does it again.',
        'The bullet button, or ' + b('Bullet Style') + ' on the ' + b('Format') + ' menu, makes a list.',
        'To put a picture in a document, click ' + b('Object') + ' on the ' + b('Insert') + ' menu. ' + b('Create New') + ' draws one in ' + 'Citrouille Paint' + ', and ' + b('Create from File') + ' uses a picture or file you already have.',
        'To put in the date or the time, click ' + b('Date and Time') + ' on the ' + b('Insert') + ' menu.']),
      ['taperruler', 'tapobject', 'notepad', 'paint', 'fonts']],

    taskmgr: ['Using Task Manager', ['Task Manager', 'programs, closing', 'End Task'],
      '<p>Task Manager shows the programs that are running and how busy the computer is. To open it, right-click an empty part of the taskbar, and then click ' + b('Task Manager') + '.</p>' +
      bullets([b('Applications') + ' lists the open programs. To close one that has stopped responding, click it, and then click ' + b('End Task') + '.',
               b('Processes') + ' lists every program file that is running.',
               b('Performance') + ' shows how much of the processor and memory is in use.']),
      ['taskbar']],

    control: ['Using Control Panel', ['Control Panel', 'settings'],
      '<p>' + 'Control Panel' + ' holds the computer\'s settings. To open it, click ' + b('Start') + ', point to ' + b('Settings') + ', and then click ' + b('Control Panel') + '. It is also in ' + 'My Computer' + '.' + '</p>' +
      '<p>' + 'Double-click an icon to change its settings. These are the icons:' + '</p>' +
      bullets([
        b('Accessibility Options') + ', ' + b('Add/Remove Hardware') + ', ' + b('Add/Remove Programs') + ', ' + b('Administrative Tools') + ' and ' + b('Date/Time') + '.',
        b('Display') + ', ' + b('Folder Options') + ', ' + b('Fonts') + ', ' + b('Game Controllers') + ', ' + b('Internet Options') + ', ' + b('Keyboard') + ' and ' + b('Mouse') + '.',
        b('Network and Dial-up Connections') + ', ' + b('Phone and Modem Options') + ', ' + b('Power Options') + ', ' + b('Printers') + ' and ' + b('Regional Options') + '.',
        b('Scanners and Cameras') + ', ' + b('Scheduled Tasks') + ', ' + b('Sounds and Multimedia') + ', ' + b('System') + ' and ' + b('Users and Passwords') + '.']) +
      notes([
        'Each setting you change takes effect when you click ' + b('OK') + ' or ' + b('Apply') + '. ' + b('Apply') + ' is dimmed until something has changed.']),
      ['display', 'mouse', 'keyboard', 'access', 'power', 'regional', 'users', 'system', 'datetime', 'sounds', 'fonts']],

    display: ['Changing the desktop background', ['wallpaper', 'background', 'Display'],
      steps([
        'Right-click a blank part of the desktop, and then click ' + b('Properties') + '.',
        'On the ' + b('Background') + ' tab, click a picture in the list, or click ' + b('Browse') + ' to find one.',
        'In ' + b('Picture Display') + ', click ' + b('Centre') + ', ' + b('Tile') + ' or ' + b('Stretch') + '.',
        'Click ' + b('OK') + '.']) +
      notes([
        'For a plain background, click ' + b('(None)') + '.',
        'Display in ' + 'Control Panel' + ' opens the same window. Its other tabs are ' + b('Screen Saver') + ', ' + b('Appearance') + ', ' + b('Web') + ', ' + b('Effects') + ' and ' + b('Settings') + '.']),
      ['saver', 'appearance', 'effects', 'settings', 'paint']],

    saver: ['Using a screen saver', ['screen saver', 'Starfield', 'Marquee'],
      '<p>' + 'A screen saver blanks the screen when the computer has not been used for a while.' + '</p>' +
      steps([
        'Right-click a blank part of the desktop, click ' + b('Properties') + ', and then click the ' + b('Screen Saver') + ' tab.',
        'In the ' + b('Screen Saver') + ' box, click ' + b('Blank') + ', ' + b('Starfield') + ' or ' + b('Marquee') + '.',
        'In ' + b('Wait') + ', type the number of minutes, and then click ' + b('OK') + '.']) +
      notes([
        'To bring the screen back, move the mouse or press any key.',
        'Click ' + b('Preview') + ' to see the screen saver straight away.',
        'To change a screen saver, click ' + b('Settings') + '. For ' + b('Starfield') + ', drag the ' + b('Starfield density') + ' and ' + b('Warp speed') + ' sliders. For ' + b('Marquee') + ', choose the ' + b('Position') + ' and ' + b('Speed') + ', click ' + b('Choose') + ' to pick the ' + b('Background colour') + ', type the ' + b('Text') + ', and click ' + b('Format Text') + ' to set its font, size and colour.',
        b('Blank') + ' has no settings, so ' + b('Settings') + ' stays dimmed.']),
      ['display', 'power']],

    datetime: ['Setting the date and time', ['date', 'time', 'clock', 'calendar'],
      steps(['Double-click the clock on the taskbar.',
             'Click the month, type the year, and then click the day on the calendar.',
             'Type the time. PM marks the morning, and MM the afternoon and evening.',
             'Click ' + b('OK') + '.']) +
      notes(['Clicking the clock once shows this month\'s calendar.',
             'Date/Time in Control Panel opens the same window.']),
      ['control']],

    sounds: ['Changing sounds and the volume', ['sounds', 'volume', 'Sounds and Multimedia'],
      steps(['In Control Panel, double-click ' + b('Sounds and Multimedia') + '.',
             'Click an event in the list to see the sound it plays, and click the play button to hear it.',
             'Drag the ' + b('Sound Volume') + ' slider to set the volume.',
             'Click ' + b('OK') + '.']) +
      notes(['To take the speaker off the taskbar, clear ' + b('Show volume control on the taskbar') + '.']),
      ['sound', 'control']],

    fonts: ['Looking at your fonts', ['fonts'],
      '<p>' + 'The fonts on the computer are kept in the Fonts folder. To see them, double-click ' + b('Fonts') + ' in ' + 'Control Panel' + '.' + '</p>' +
      notes([
        'To use a font in a document, select the text in ' + 'Taperlettre' + ', and then click the font in the font box on the format bar, or click ' + b('Font') + ' on the ' + b('Format') + ' menu.',
        'To see what a font looks like, double-click it in the Fonts folder.',
        'In ' + 'Notepad' + ', click ' + b('Set Font') + ' on the ' + b('Edit') + ' menu. The font you choose applies to the whole document.']),
      ['control', 'fontview', 'taperlettre', 'notepad', 'appearance']],

    fontview: ['Viewing a font', ['fonts, viewing', 'fonts, printing a sample', 'Font Viewer'],
      h('To view a font on your computer') +
      steps([
        'Double-click ' + b('Fonts') + ' in ' + 'Control Panel' + '.',
        'Double-click the font you want to view.']) +
      '<p>' + 'The window shows the name of the typeface, the size of its file, its version and its copyright, and then the letters, the figures and a line of text at 12, 18, 24, 36, 48, 60 and 72 points. If the window is not tall enough for them all, use the scroll bar.' + '</p>' +
      h('To print a font sample') +
      steps([
        'Double-click the font you want to print.',
        'Click ' + b('Print') + '.']) +
      notes([
        'To close the window, click ' + b('Done') + '.',
        'A file in the Fonts folder that is not a font on this computer cannot be shown.']),
      ['fonts', 'control']],

    appearance: ['Set or change the look of individual desktop items', ['Appearance', 'colour schemes', 'High Contrast'],
      h('To set or change the look of individual desktop items') +
      steps([
        'Open ' + 'Display' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Appearance') + ' tab, in the ' + b('Item') + ' list, click the item you want to change, such as ' + b('Window') + ', ' + b('Menu') + ' or ' + b('Scrollbar') + '.',
        'Change the ' + b('Size') + ', ' + b('Colour 1') + ' and ' + b('Colour 2') + ' of the item. For an item that shows text, also change its ' + b('Font') + ', the ' + b('Size') + ' of the font and its ' + b('Colour') + '.',
        'Click ' + b('OK') + '.']) +
      notes([
        'To use a ready-made set of colours and fonts, click a scheme in the ' + b('Scheme') + ' list.',
        'To keep your own scheme, set the items as you want them, click ' + b('Save As') + ', type a name, and then click ' + b('OK') + '. The new scheme is added to the ' + b('Scheme') + ' list. To remove a scheme you saved, click it in the list, and then click ' + b('Delete') + '.',
        'Click ' + b('B') + ' to make the text of the item bold, and ' + b('C') + ' to make it cunaric.']),
      ['display', 'effects', 'fonts', 'access']],

    effects: ['Set or change visual effects', ['Effects', 'large icons'],
      h('To set or change visual effects') +
      steps([
        'Open ' + 'Display' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Effects') + ' tab, select or clear the check boxes under ' + b('Visual effects') + '.',
        'Click ' + b('OK') + '.']) +
      bullets([
        b('Use transition effects for menus and tooltips') + ' fades or scrolls menus and tooltips into view. Click ' + b('Fade effect') + ' or ' + b('Scroll effect') + ' in the list beside it.',
        b('Smooth edges of screen fonts') + ' makes text easier to read.',
        b('Use large icons') + ' makes the icons on the desktop larger.',
        b('Show icons using all possible colours') + ' shows the icons in every colour the display has.',
        b('Show window contents while dragging') + ' shows the whole window as you move it. When it is cleared, only an outline moves.',
        b('Hide keyboard navigation indicators until I use the Alt key') + ' hides the underlines in menus and controls until you press ALT.']) +
      h('To change a desktop icon') +
      steps([
        'On the ' + b('Effects') + ' tab, click the icon in the ' + b('Desktop icons') + ' list, such as ' + b('My Computer') + ' or ' + b('Recycle Bin (empty)') + '.',
        'Click ' + b('Change Icon') + ', click the icon you want, and then click ' + b('OK') + '.']) +
      notes([
        'To go back to the original icon, click it in the list, and then click ' + b('Default Icon') + '.']),
      ['display', 'appearance', 'settings']],

    settings: ['Change your screen area and colours', ['Settings', 'screen resolution'],
      h('To change your screen area') +
      steps([
        'Open ' + 'Display' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Settings') + ' tab, under ' + b('Screen area') + ', drag the slider toward ' + b('Less') + ' or ' + b('More') + ', and then click ' + b('Apply') + '.',
        'When asked whether to keep the settings, click ' + b('Yes') + '.']) +
      h('To change the number of colours') +
      steps([
        'Open ' + 'Display' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Settings') + ' tab, in the ' + b('Colours') + ' list, click ' + b('256 Colours') + ', ' + b('High Colour (16 bit)') + ' or ' + b('True Colour (24 bit)') + '.',
        'Click ' + b('OK') + '.']) +
      notes([
        'The screen area can be 640 by 480, 800 by 600 or 1024 by 768 pixels. A larger screen area makes items smaller and the desktop bigger.',
        'If you do not answer, the screen goes back to the earlier screen area after 15 seconds. Click ' + b('No') + ' to go back at once.',
        'To see the properties of the display adapter, click ' + b('Advanced') + '.']),
      ['display', 'effects']],

    mouse: ['Change how the mouse works', ['Mouse', 'pointers'],
      h('To switch the mouse buttons') +
      steps([
        'Open ' + 'Mouse' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Buttons') + ' tab, under ' + b('Button configuration') + ', click ' + b('Right-handed') + ' or ' + b('Left-handed') + '.']) +
      h('To open items with a single click') +
      steps([
        'Open ' + 'Mouse' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Buttons') + ' tab, under ' + b('Files and Folders') + ', click ' + b('Single-click to open an item (point to select)') + ' or ' + b('Double-click to open an item (single-click to select)') + '.']) +
      h('To adjust the double-click speed') +
      steps([
        'Open ' + 'Mouse' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Buttons') + ' tab, under ' + b('Double-click speed') + ', drag the slider. To test the speed, double-click in the ' + b('Test area') + '.']) +
      h('To adjust the speed of the pointer') +
      steps([
        'Open ' + 'Mouse' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Motion') + ' tab, under ' + b('Speed') + ', drag the slider.']) +
      h('To change the appearance of the pointer') +
      steps([
        'Open ' + 'Mouse' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Pointers') + ' tab, click a scheme in the ' + b('Scheme') + ' list.',
        'To change one pointer, click it in the ' + b('Customise') + ' list, click ' + b('Browse') + ', and then double-click the pointer you want.']) +
      notes([
        'Under ' + b('Acceleration') + ', click ' + b('None') + ', ' + b('Low') + ', ' + b('Medium') + ' or ' + b('High') + ' to set how quickly the pointer speeds up. Select ' + b('Move pointer to the default button in dialog boxes') + ' to have the pointer jump to the default button when a dialog box opens.',
        'To keep your own set of pointers, click ' + b('Save As') + ' and type a name. To remove a scheme you saved, click it and then click ' + b('Delete') + '.',
        'Select ' + b('Enable pointer shadow') + ' to give the pointer a shadow.']),
      ['folderopts', 'keyboard', 'access', 'control']],

    keyboard: ['Change the way your keyboard responds', ['Keyboard', 'repeat rate'],
      h('To change the way your keyboard responds') +
      steps([
        'Open ' + 'Keyboard' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Speed') + ' tab, under ' + b('Character repeat') + ', drag the ' + b('Repeat delay') + ' slider to change how long a key is held down before it repeats.',
        'Drag the ' + b('Repeat rate') + ' slider to change how quickly characters repeat.',
        'To try the settings, click in the test box, and then hold down a key.',
        'Click ' + b('OK') + '.']) +
      h('To adjust the cursor blink rate') +
      steps([
        'Open ' + 'Keyboard' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Speed') + ' tab, drag the ' + b('Cursor blink rate') + ' slider. The cursor beside the slider blinks at the new rate.']) +
      notes([
        'The ' + b('Input Locales') + ' tab lists the keyboard layouts that are installed. See ' + 'Regional Options' + ' to add one.']),
      ['regional', 'access', 'mouse']],

    access: ['Turn on accessibility features', ['Accessibility Options', 'StickyKeys', 'FilterKeys', 'ToggleKeys', 'SoundSentry', 'MouseKeys'],
      h('To turn on an accessibility feature') +
      steps([
        'Open ' + 'Accessibility Options' + ' in ' + 'Control Panel' + '.',
        'Click the tab for the feature: ' + b('Keyboard') + ' for ' + 'StickyKeys' + ', ' + 'FilterKeys' + ' and ' + 'ToggleKeys' + ', ' + b('Sound') + ' for ' + 'SoundSentry' + ', ' + b('Display') + ' for ' + 'High Contrast' + ' and ' + b('Mouse') + ' for ' + 'MouseKeys' + '.',
        'Select the check box for the feature, such as ' + b('Use StickyKeys') + '.',
        'To change how the feature works, click ' + b('Settings') + ' beside it.',
        'Click ' + b('OK') + '.']) +
      bullets([
        'StickyKeys' + ' lets you press SHIFT, CTRL or ALT one key at a time, instead of together with another key.',
        'FilterKeys' + ' makes the keyboard ignore brief or repeated keystrokes and slows down the repeat rate.',
        'ToggleKeys' + ' plays a high tone when you turn CAPS LOCK, NUM LOCK or SCROLL LOCK on and a low tone when you turn it off.',
        'SoundSentry' + ' flashes the title bar of the window, the window or the screen whenever the computer plays a sound.',
        'High Contrast' + ' puts on colours and fonts that are easier to read.',
        'MouseKeys' + ' moves the pointer with the numeric keypad.']) +
      h('To turn a feature on from the keyboard') +
      bullets([
        'StickyKeys' + ': press SHIFT five times.',
        'FilterKeys' + ': hold down the right SHIFT key for eight seconds.',
        'ToggleKeys' + ': hold down NUM LOCK for five seconds.',
        'High Contrast' + ': press left ALT, left SHIFT and PRINT SCREEN together.',
        'MouseKeys' + ': press left ALT, left SHIFT and NUM LOCK together.']) +
      h('To turn the features off after a time') +
      steps([
        'On the ' + b('General') + ' tab, under ' + b('Automatic reset') + ', select the check box, and then click the time in the list.',
        'Click ' + b('OK') + '.']) +
      notes([
        'The shortcut works only while ' + b('Use shortcut') + ' is selected in the feature\'s ' + b('Settings') + '.',
        'On the ' + b('General') + ' tab, under ' + b('Notification') + ', select ' + b('Give warning message when turning a feature on') + ' or ' + b('Make a sound when turning a feature on or off') + ' to be told when a shortcut turns a feature on or off.',
        'On the ' + b('Display') + ' tab, the sliders under ' + b('Cursor Options') + ' change how fast the cursor blinks and how wide it is.']),
      ['keyboard', 'mouse', 'appearance']],

    power: ['Choose a power scheme', ['Power Options', 'power schemes', 'stand by'],
      h('To choose a power scheme') +
      steps([
        'Open ' + 'Power Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Power Schemes') + ' tab, click a scheme in the ' + b('Power schemes') + ' list.',
        'Click ' + b('OK') + '.']) +
      h('To change when the monitor turns off or the computer goes on stand by') +
      steps([
        'Open ' + 'Power Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Power Schemes') + ' tab, click the time in ' + b('Turn off monitor') + ', ' + b('Turn off hard disks') + ' or ' + b('System standby') + '.',
        'Click ' + b('OK') + '.']) +
      h('To show the power icon on the taskbar') +
      steps([
        'Open ' + 'Power Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Advanced') + ' tab, select the ' + b('Always show icon on the taskbar') + ' check box.']) +
      notes([
        'To keep your own scheme, change the times, click ' + b('Save As') + ', and then type a name. To remove a scheme you saved, click it and then click ' + b('Delete') + '.',
        'The screen goes black when the monitor turns off. Move the mouse or press any key to bring it back.',
        'To put the computer on stand by at once, click ' + b('Start') + ', click ' + b('Shut Down') + ', and then click ' + b('Stand by') + '.',
        'To ask for your password when the computer comes back from stand by, select ' + b('Prompt for password when computer goes off standby') + '.',
        'Click the power icon on the taskbar to switch to another scheme, or double-click it to open ' + 'Power Options' + '.']),
      ['shutdown', 'saver', 'control']],

    regional: ['Change regional settings and the language of menus', ['Regional Options', 'language'],
      h('To change the language used for menus and dialogs') +
      steps([
        'Open ' + 'Regional Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('General') + ' tab, in the ' + b('Menus and dialogs') + ' list, click the language you want.',
        'Click ' + b('OK') + '.']) +
      h('To change the way the computer displays numbers, currency, time and dates') +
      steps([
        'Open ' + 'Regional Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('General') + ' tab, click the locale in the ' + b('Your locale (location)') + ' list.',
        'To change one setting, click the ' + b('Numbers') + ', ' + b('Currency') + ', ' + b('Time') + ' or ' + b('Date') + ' tab, and then change the setting you want.',
        'Click ' + b('OK') + '.']) +
      h('To add an input locale') +
      steps([
        'Open ' + 'Regional Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Input Locales') + ' tab, click ' + b('Add') + ', click the ' + b('Input locale') + ', and then click ' + b('OK') + '.']) +
      notes([
        'The language for menus and dialogs changes the next time you log off or restart the computer.',
        'To go to another input locale, click the indicator on the taskbar, or press left ALT+SHIFT. To change the keys, click ' + b('Change Key Sequence') + '.',
        'To make an input locale the one that is used first, click it, and then click ' + b('Set as Default') + '.']),
      ['keyboard', 'datetime', 'control']],

    users: ['Manage users and passwords', ['Users and Passwords', 'passwords'],
      h('To change your password') +
      steps([
        'Press CTRL+ALT+END.',
        'In the ' + b('Citrouille Security') + ' dialog box, click ' + b('Change Password') + '.',
        'Type your current password in ' + b('Old Password') + ', and then type the new one in ' + b('New Password') + ' and again in ' + b('Confirm New Password') + '.',
        'Click ' + b('OK') + '.']) +
      h('To ask for a user name and password when the computer starts') +
      steps([
        'Open ' + 'Users and Passwords' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Users') + ' tab, select the ' + b('Users must enter a user name and password to use this computer') + ' check box.',
        'Click ' + b('OK') + '.']) +
      h('To ask for CTRL+ALT+DELETE before anyone logs on') +
      steps([
        'Open ' + 'Users and Passwords' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Advanced') + ' tab, under ' + b('Secure Boot Settings') + ', select the ' + b('Require users to press Ctrl-Alt-Delete before logging on') + ' check box.',
        'Click ' + b('OK') + '.']) +
      notes([
        'CTRL+ALT+END does what CTRL+ALT+DELETE does, wherever the computer asks for CTRL+ALT+DELETE.',
        'To change the full name or the description of the user, click the user in ' + b('Users for this computer') + ', and then click ' + b('Properties') + '. The ' + b('Group Membership') + ' tab shows what access the user has.',
        'This computer is set up for one user only, so ' + b('Add') + ' and ' + b('Remove') + ' cannot add or remove a user.']),
      ['shutdown', 'control']],

    system: ['View and change system properties', ['System', 'environment variables'],
      h('To view the system properties') +
      steps([
        'Right-click ' + b('My Computer') + ', and then click ' + b('Properties') + '.']) +
      '<p>' + 'Or open ' + b('System') + ' in ' + 'Control Panel' + '.' + '</p>' +
      h('To rename the computer') +
      steps([
        'In ' + 'System Properties' + ', on the ' + b('Network Identification') + ' tab, click ' + b('Properties') + '.',
        'In ' + b('Computer name') + ', type the new name, and then click ' + b('OK') + '.',
        'Restart the computer when it asks you to.']) +
      h('To add or change an environment variable') +
      steps([
        'In ' + 'System Properties' + ', on the ' + b('Advanced') + ' tab, click ' + b('Environment Variables') + '.',
        'Click ' + b('New') + ' under the user variables or the system variables, or click a variable and then click ' + b('Edit') + '.',
        'Click ' + b('OK') + '.']) +
      notes([
        'The ' + b('General') + ' tab shows the system, who it is registered to, the processor and the memory.',
        'On the ' + b('Hardware') + ' tab, click ' + b('Device Manager') + ' to see the devices, ' + b('Hardware Wizard') + ' to add or remove hardware and ' + b('Hardware Profiles') + ' to keep sets of hardware.',
        'On the ' + b('User Profiles') + ' tab, click ' + b('Change Type') + ' to switch between a local and a roaming profile, or ' + b('Copy To') + ' to copy a profile.',
        'On the ' + b('Advanced') + ' tab, click ' + b('Performance Options') + ' to choose how the computer shares its time and memory, or ' + b('Startup and Recovery') + ' to choose what the computer does when it starts or stops.',
        'A ' + 'Command Prompt' + ' opened after you change an environment variable starts with the new value.']),
      ['hardware', 'control']],

    folderopts: ['Change how folders look and work', ['Folder Options', 'hidden files', 'File Types'],
      h('To show hidden files and folders') +
      steps([
        'Open ' + 'Folder Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('View') + ' tab, under ' + b('Hidden files and folders') + ', click ' + b('Show hidden files and folders') + '.',
        'Click ' + b('OK') + '.']) +
      h('To show system files') +
      steps([
        'On the ' + b('View') + ' tab, clear the ' + b('Hide protected operating system files (Recommended)') + ' check box.',
        'When you are asked whether you are sure, click ' + b('Yes') + ', and then click ' + b('OK') + '.']) +
      h('To show or hide file extensions') +
      steps([
        'On the ' + b('View') + ' tab, select or clear the ' + b('Hide file extensions for known file types') + ' check box.',
        'Click ' + b('OK') + '.']) +
      h('To open each folder in its own window') +
      steps([
        'On the ' + b('General') + ' tab, under ' + b('Browse Folders') + ', click ' + b('Open each folder in its own window') + '.',
        'Click ' + b('OK') + '.']) +
      h('To change the program that opens a file type') +
      steps([
        'On the ' + b('File Types') + ' tab, in ' + b('Registered file types') + ', click the type.',
        'Click ' + b('Change') + ', click the program, and then click ' + b('OK') + '.']) +
      notes([
        'In a folder window you can also click ' + b('Folder Options') + ' on the ' + b('Tools') + ' menu.',
        'On the ' + b('General') + ' tab, the choices under ' + b('Click items as follows') + ' make an item open with a single click or a double click.',
        'On the ' + b('View') + ' tab, ' + b('Display the full path in the address bar') + ' and ' + b('Display the full path in title bar') + ' show where a folder is. ' + b('Show pop-up description for folder and desktop items') + ' shows a description when you point at an item.',
        'Click ' + b('Like Current Folder') + ' to give every folder the view of the one that is open, and ' + b('Reset All Folders') + ' to put them back.']),
      ['views', 'offline', 'find']],

    views: ['Change the way a folder is shown', ['views', 'sorting'],
      h('To change the way a folder is shown') +
      steps([
        'Open the folder.',
        'On the ' + b('View') + ' menu, click ' + b('Large Icons') + ', ' + b('Small Icons') + ', ' + b('List') + ' or ' + b('Details') + '.']) +
      h('To sort the items in a folder') +
      steps([
        'On the ' + b('View') + ' menu, point to ' + b('Arrange Icons') + ', and then click ' + b('by Name') + ', ' + b('by Type') + ' or ' + b('by Size') + '.']) +
      h('To give a folder a background picture or a comment') +
      steps([
        'Right-click a blank part of the folder, and then click ' + b('Customise This Folder') + '.',
        'Follow the steps in the wizard.']) +
      notes([
        'In ' + b('Details') + ', click a column heading to sort by it. Click it again to reverse the order.',
        'To show the folders in a list on the left, click ' + b('Explorer Bar') + ' on the ' + b('View') + ' menu, and then click ' + b('Folders') + '.',
        'To tidy the icons, click ' + b('Line Up Icons') + ' on the ' + b('View') + ' menu.']),
      ['folderopts', 'browse']],

    startmenu: ['Change taskbar and Start menu settings', ['Start menu', 'taskbar'],
      h('To change the taskbar settings') +
      steps([
        'Click ' + b('Start') + ', point to ' + b('Settings') + ', and then click ' + b('Taskbar &amp; Start Menu') + '.',
        'Select or clear the ' + b('Show clock') + ' check box.',
        'Click ' + b('OK') + '.']) +
      h('To add a program to the Start menu') +
      steps([
        'Drag the program, or a shortcut to it, onto the ' + b('Start') + ' button.']) +
      notes([
        'You can also right-click an empty part of the taskbar, and then click ' + b('Properties') + '.',
        b('Always on top') + ' stays selected and dimmed, because the taskbar always stays in front of the windows.',
        'The programs you add are kept in the Start Menu folder, which is in the Citrouille folder on drive C. To take a program off the Start menu, delete it from that folder.']),
      ['taskbar', 'startprog', 'shortcuts']],

    draganddrop: ['Move and copy by dragging', ['dragging', 'moving files'],
      '<p>' + 'To move or copy a file or folder by dragging, point to it, hold down the mouse button, move the pointer to where you want it, and then release the button.' + '</p>' +
      bullets([
        'Drop it on a folder, or on an empty part of a folder window, to put it there. Within a drive the file is moved. Dropped on another drive, such as the floppy disk in A:, it is copied.',
        'Drop it on an empty part of the desktop to put it on the desktop.',
        'Drop it on ' + b('Recycle Bin') + ' to delete it.',
        'Drop a document on a program, or on a shortcut to a program, to open it in that program. ' + 'Notepad' + ', ' + 'Taperlettre' + ', ' + 'Citrouille Paint' + ', ' + 'Image Viewer' + ' and ' + 'Sound' + ' open the document, and ' + 'File Explorer' + ' opens a folder in its own window.',
        'Drop a program on the ' + b('Start') + ' button to add it to the Start menu.',
        'Hold the pointer over a button on the taskbar for half a second to bring that window to the front, and then drop the file into it.']) +
      notes([
        'To take back a move, click ' + b('Undo') + ' on the ' + b('Edit') + ' menu, or press CTRL+Z.',
        'To copy a file within a drive, use ' + b('Copy') + ' and ' + b('Paste') + '.']),
      ['copy', 'delete', 'taskbar']],

    printers: ['Add and manage printers', ['Printers', 'Add Printer', 'default printer'],
      h('To add a printer') +
      steps([
        'Open ' + 'Printers' + ' in ' + 'Control Panel' + ', and then double-click ' + b('Add Printer') + '.',
        'In the ' + 'Add Printer Wizard' + ', click ' + b('Next') + ', and then click ' + b('Local printer') + '.',
        'Clear the ' + b('Automatically detect and install my Plug and Play printer') + ' check box, and then click ' + b('Next') + '.',
        'Click the ' + b('Use the following port') + ' list and a port, and then click ' + b('Next') + '.',
        'Click the manufacturer in ' + b('Manufacturers') + ' and the printer in ' + b('Printers') + ', and then click ' + b('Next') + '.',
        'Type a name in ' + b('Printer name') + ', and then click ' + b('Next') + '.',
        'Click ' + b('Do not share this printer') + ', and then click ' + b('Next') + '.',
        'Click ' + b('Yes') + ' to print a test page, or ' + b('No') + ', click ' + b('Next') + ', and then click ' + b('Finish') + '.']) +
      h('To set the default printer') +
      steps([
        'Right-click the printer, and then click ' + b('Set as Default Printer') + '.']) +
      h('To pause or cancel printing') +
      steps([
        'Double-click the printer, and then click ' + b('Pause Printing') + ' or ' + b('Cancel All Documents') + ' on the ' + b('Printer') + ' menu.']) +
      h('To add a port') +
      steps([
        'Right-click the printer, and then click ' + b('Properties') + '.',
        'On the ' + b('Ports') + ' tab, click ' + b('Add Port') + ', click ' + b('Local Port') + ', and then click ' + b('OK') + '.',
        'Type a name for the port, and then click ' + b('OK') + '.']) +
      notes([
        'No printer is attached to the computer, so every document waits in the printer\'s queue and cannot be printed.',
        'Once a printer is installed, ' + b('Print') + ' and ' + b('Page Setup') + ' in a program show their dialog boxes.',
        'To remove a printer, right-click it, click ' + b('Delete') + ', and then click ' + b('Yes') + '.',
        'To change the paper size or the page orientation, right-click the printer, click ' + b('Printing Preferences') + ', and then use the ' + b('Layout') + ' and ' + b('Paper/Quality') + ' tabs.']),
      ['control', 'hardware']],

    phone: ['Set dialling rules and look at modems', ['Phone and Modem Options', 'modems'],
      h('To create a new location') +
      steps([
        'Open ' + 'Phone and Modem Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Dialling Rules') + ' tab, click ' + b('New') + '.',
        'On the ' + b('General') + ' tab, type a name in ' + b('Location name') + ', and then click the country or region, the area code and the way to dial an outside line.',
        'Click ' + b('OK') + '.']) +
      h('To dial from a location') +
      steps([
        'On the ' + b('Dialling Rules') + ' tab, click the location in the ' + b('Locations') + ' list.',
        'Click ' + b('OK') + '.']) +
      h('To specify area code rules') +
      steps([
        'On the ' + b('Dialling Rules') + ' tab, click the location, and then click ' + b('Edit') + '.',
        'On the ' + b('Area Code Rules') + ' tab, click ' + b('New') + ', and then type the area code and what to dial.']) +
      notes([
        'The ' + b('Modems') + ' tab lists the modems that are installed. This computer has no modem.',
        'The ' + b('Advanced') + ' tab lists the telephony providers. Click one and then click ' + b('Remove') + ' to remove it, or click ' + b('Add') + ' to put one back.',
        'The first time you open ' + 'Phone and Modem Options' + ' it asks where you are, in ' + b('Location Information') + '.']),
      ['network', 'control']],

    tasks: ['Schedule a task', ['Scheduled Tasks'],
      h('To schedule a new task') +
      steps([
        'Open ' + 'Scheduled Tasks' + ' in ' + 'Control Panel' + ', and then double-click ' + b('Add Scheduled Task') + '.',
        'In the ' + 'Scheduled Task Wizard' + ', click ' + b('Next') + ', click the program you want to run, and then click ' + b('Next') + '.',
        'Type a name for the task, click how often to perform it, and then click ' + b('Next') + '.',
        'Set the ' + b('Start time') + ' and the ' + b('Start date') + ', and then click ' + b('Next') + '.',
        'Type your user name and password, and then click ' + b('Next') + ' and ' + b('Finish') + '.']) +
      h('To change a scheduled task') +
      steps([
        'Right-click the task, and then click ' + b('Properties') + '.',
        'Use the ' + b('Task') + ', ' + b('Schedule') + ' and ' + b('Settings') + ' tabs, and then click ' + b('OK') + '.']) +
      h('To run a task now') +
      steps([
        'Right-click the task, and then click ' + b('Run') + '.']) +
      h('To remove a scheduled task') +
      steps([
        'Right-click the task, and then click ' + b('Delete') + '.']) +
      notes([
        'A task runs at its time while the computer is on. A task whose time passes while the computer is off does not run.',
        'To pause a task, clear the ' + b('Enabled (scheduled task runs at specified time)') + ' check box on the ' + b('Task') + ' tab.',
        'A task that runs a program that is no longer there shows ' + t('Could not start') + ' as its status.']),
      ['startprog', 'control']],

    hardware: ['Add or remove hardware and use Device Manager', ['Add/Remove Hardware', 'Device Manager'],
      h('To add or troubleshoot a device') +
      steps([
        'Open ' + 'Add/Remove Hardware' + ' in ' + 'Control Panel' + '.',
        'In the ' + 'Add/Remove Hardware Wizard' + ', click ' + b('Next') + '.',
        'Click ' + b('Add/Troubleshoot a device') + ', and then click ' + b('Next') + '.',
        'Click ' + b('Add a new device') + ', or the device you are having problems with, and then click ' + b('Next') + '.',
        'Follow the steps in the wizard, and then click ' + b('Finish') + '.']) +
      h('To uninstall a device') +
      steps([
        'In the ' + 'Add/Remove Hardware Wizard' + ', click ' + b('Uninstall/Unplug a device') + ', and then click ' + b('Next') + '.',
        'Click ' + b('Uninstall a device') + ', click ' + b('Next') + ', and then click the device you want to remove.']) +
      h('To view the status of a device') +
      steps([
        'In ' + 'System Properties' + ', on the ' + b('Hardware') + ' tab, click ' + b('Device Manager') + '.',
        'Double-click the kind of device, and then double-click the device.',
        'The ' + b('Device status') + ' box on the ' + b('General') + ' tab tells you if the device is working properly.']) +
      h('To update a device driver') +
      steps([
        'In ' + 'Device Manager' + ', double-click the device, and then click the ' + b('Driver') + ' tab.',
        'Click ' + b('Update Driver') + ', and then follow the steps in the ' + 'Upgrade Device Driver Wizard' + '.']) +
      notes([
        'The wizard searches for new hardware, and finds none, as there is nothing to add to this computer.',
        'Clearing ' + b('Use this device (enable)') + ' on the ' + b('General') + ' tab turns a device off.',
        'Click ' + b('Uninstall') + ' on the ' + b('Driver') + ' tab to take a device off the lists. It is found again the next time the computer starts.',
        'Click ' + b('Driver Details') + ' to see the files of a driver.']),
      ['system', 'printers', 'gamectl']],

    inet: ['Change Internet options', ['Internet Options', 'home page'],
      h('To change the home page') +
      steps([
        'Open ' + 'Internet Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('General') + ' tab, under ' + b('Home page') + ', type an address in ' + b('Address') + ', or click ' + b('Use Default') + ' or ' + b('Use Blank') + '.',
        'Click ' + b('OK') + '.']) +
      h('To clear the history or the temporary Internet files') +
      steps([
        'On the ' + b('General') + ' tab, click ' + b('Clear History') + ' or ' + b('Delete Files') + '.',
        'Click ' + b('OK') + '.']) +
      h('To set the security level of a zone') +
      steps([
        'On the ' + b('Security') + ' tab, click the zone: ' + b('Internet') + ', ' + b('Local intranet') + ', ' + b('Trusted sites') + ' or ' + b('Restricted sites') + '.',
        'Click ' + b('Default Level') + ', or click ' + b('Custom Level') + ' to choose each setting.',
        'Click ' + b('OK') + '.']) +
      notes([
        'The ' + b('Connections') + ' tab holds the dial-up and LAN settings, ' + b('Content') + ' has the Content Advisor and certificates, and ' + b('Programs') + ' picks the program for each Internet service.',
        'The ' + b('Advanced') + ' tab lists settings for browsing, multimedia, printing and security. Click ' + b('Restore Defaults') + ' to put them back.',
        'Citrouille Search uses the home page, and keeps its history for the number of days set here.']),
      ['network', 'control']],

    network: ['Look at network connections and TCP/IP settings', ['Network and Dial-up Connections', 'TCP/IP'],
      h('To change the TCP/IP settings') +
      steps([
        'Open ' + 'Network and Dial-up Connections' + ' in ' + 'Control Panel' + '.',
        'Right-click ' + b('Local Area Connection') + ', and then click ' + b('Properties') + '.',
        'On the ' + b('General') + ' tab, click ' + b('Internet Protocol (TCP/IP)') + ', and then click ' + b('Properties') + '.',
        'Click ' + b('Obtain an IP address automatically') + ', or click ' + b('Use the following IP address') + ' and type the ' + b('IP address') + ', the ' + b('Subnet mask') + ' and the ' + b('Default gateway') + '.',
        'Click ' + b('Obtain DNS server address automatically') + ', or click ' + b('Use the following DNS server addresses') + ' and type the ' + b('Preferred DNS server') + ' and the ' + b('Alternate DNS server') + '.',
        'Click ' + b('OK') + '.']) +
      h('To turn a connection off') +
      steps([
        'Right-click ' + b('Local Area Connection') + ', and then click ' + b('Disable') + '. To turn it on again, click ' + b('Enable') + '.']) +
      notes([
        'Double-click the connection to see how long it has been up and what it has carried. While it is disabled, Citrouille Search cannot show Web pages.',
        'Click ' + b('Advanced') + ' to set several IP addresses, gateways, DNS servers and WINS addresses.',
        'Select ' + b('Show icon in taskbar when connected') + ' to show the connection on the taskbar.',
        'To create a connection, double-click ' + b('Make New Connection') + ' and follow the ' + 'Network Connection Wizard' + '.']),
      ['inet', 'phone', 'control']],

    addremove: ['Add or remove programs', ['Add/Remove Programs'],
      h('To change or remove a program') +
      steps([
        'Open ' + 'Add/Remove Programs' + ' in ' + 'Control Panel' + '.',
        'Click ' + b('Change or Remove Programs') + '.',
        'In ' + b('Currently installed programs') + ', click the program, and then click ' + b('Change/Remove') + '.',
        'Click ' + b('Yes') + ' when asked if you are sure.']) +
      h('To add or remove a Tarte component') +
      steps([
        'Click ' + b('Add/Remove Tarte Components') + '.',
        'In the ' + 'Tarte Components Wizard' + ', select the check box of a component to add it, or clear the check box to remove it.',
        'Click ' + b('Next') + ', and then click ' + b('Finish') + '.']) +
      h('To add a program from a floppy disk or CD-ROM') +
      steps([
        'Click ' + b('Add New Programs') + ', and then click ' + b('CD or Floppy') + '.',
        'Insert the first disk, and then follow the steps in the wizard.']) +
      notes([
        'To sort the list, click ' + b('Name') + ', ' + b('Size') + ', ' + b('Used') + ' or ' + b('Last Used On') + ' in the ' + b('Sort by') + ' list.',
        'Removing a program deletes its folder and the shortcuts it made, so it no longer starts.',
        'Calculator' + ', ' + 'Citrouille Paint' + ' and ' + 'Sound' + ' are Tarte components. The desktop, ' + 'Notepad' + ', ' + 'Command Prompt' + ' and ' + 'Task Manager' + ' are not, and cannot be removed.']),
      ['startprog', 'control']],

    gamectl: ['Set up game controllers', ['Game Controllers'],
      h('To add a game controller') +
      steps([
        'Open ' + 'Game Controllers' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('General') + ' tab, click ' + b('Add') + '.',
        'In the list, click the controller you want to add, and then click ' + b('OK') + '.']) +
      h('To remove a game controller') +
      steps([
        'On the ' + b('General') + ' tab, click the controller in the list, and then click ' + b('Remove') + '.',
        'Click ' + b('Yes') + '.']) +
      notes([
        'No controller is plugged in to the game port, so ' + b('Properties') + ' and ' + b('Troubleshoot') + ' tell you that the controller is not connected.',
        'On the ' + b('Advanced') + ' tab, click ' + b('Change') + ' to give a controller another ID, or select ' + b('Poll with interrupts enabled') + ' to set how the game port is read.']),
      ['hardware', 'control']],

    scanners: ['Install a scanner or digital camera', ['Scanners and Cameras'],
      h('To install a scanner or digital camera') +
      steps([
        'Open ' + 'Scanners and Cameras' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Devices') + ' tab, click ' + b('Add') + '.',
        'In the ' + 'Scanner and Camera Installation Wizard' + ', click ' + b('Next') + '.',
        'Click the ' + b('Manufacturer') + ' and the ' + b('Model') + ', and then click ' + b('Next') + '.',
        'Click the port in ' + b('Available ports') + ', and then click ' + b('Next') + '.',
        'Type a ' + b('Name') + ' for the device, click ' + b('Next') + ', and then click ' + b('Finish') + '.']) +
      h('To remove a scanner or digital camera') +
      steps([
        'On the ' + b('Devices') + ' tab, click the device, and then click ' + b('Remove') + '.']) +
      notes([
        'Nothing is connected to the computer, so the device you install reports that it is not connected.']),
      ['hardware', 'control']],

    offline: ['Set up Offline Files', ['Offline Files'],
      h('To set up your computer to use ' + 'Offline Files') +
      steps([
        'Open ' + 'Folder Options' + ' in ' + 'Control Panel' + '.',
        'On the ' + b('Offline Files') + ' tab, select the ' + b('Enable Offline Files') + ' check box.',
        'To synchronise before you log off, select ' + b('Synchronise all offline files before logging off') + '.',
        'Click ' + b('OK') + '.']) +
      h('To change what happens when a network connection is lost') +
      steps([
        'On the ' + b('Offline Files') + ' tab, click ' + b('Advanced') + '.',
        'Under ' + b('When a network connection is lost') + ', click ' + b('Notify me and begin working offline') + ' or ' + b('Never allow my computer to go offline') + ', and then click ' + b('OK') + '.']) +
      notes([
        'Select ' + b('Enable reminders') + ' to see a reminder balloon at the interval you set in ' + b('Display reminder balloons every') + '.',
        'Select ' + b('Place shortcut to Offline Files folder on the desktop') + ' to put a shortcut on the desktop.',
        'Drag the slider under ' + b('Amount of disk space to use for temporary offline files') + ' to set the space for them.',
        'No network files have been made available offline, so there are no offline files to see or delete.']),
      ['folderopts', 'network']],

    taperruler: ['Set indents and tab stops', ['ruler', 'tab stops'],
      h('To change the indents of a paragraph') +
      steps([
        'Click in the paragraph, or select the paragraphs you want to change.',
        'On the ruler, drag the first-line marker, the left indent marker or the right indent marker. The box under the left markers moves the first-line and left indents together.',
        'Release the button. The indents snap to a sixteenth of an inch, and a dotted line shows where the marker will land.']) +
      h('To set indents by distance') +
      steps([
        'Click ' + b('Paragraph') + ' on the ' + b('Format') + ' menu.',
        'Under ' + b('Indentation') + ', type a distance in ' + b('Left') + ', ' + b('Right') + ' or ' + b('First line') + '.',
        'Click ' + b('OK') + '.']) +
      h('To set a tab stop') +
      steps([
        'Click in the paragraph, or select the paragraphs you want to change.',
        'Click the lower half of the ruler where you want the tab stop.']) +
      h('To set a tab stop by distance') +
      steps([
        'Click ' + b('Tabs') + ' on the ' + b('Format') + ' menu.',
        'In ' + b('Tab stop position') + ', type a distance, and then click ' + b('Set') + '.',
        'Click ' + b('OK') + '.']) +
      h('To move or clear a tab stop') +
      steps([
        'To move a tab stop, drag it along the ruler. To clear it, drag it off the ruler.',
        'To clear a tab stop by distance, click ' + b('Tabs') + ' on the ' + b('Format') + ' menu, click the stop, and then click ' + b('Clear') + '. Click ' + b('Clear All') + ' to clear every stop.']) +
      notes([
        'To show the ruler, click ' + b('Ruler') + ' on the ' + b('View') + ' menu. The ruler is marked in inches with a tick every eighth of an inch.',
        'The markers show the indents of the paragraph the caret is in, or of the paragraphs you have selected.',
        'Distances can be typed in inches, centimetres (' + t('cm') + '), millimetres (' + t('mm') + '), points (' + t('pt') + ') or picas (' + t('pi') + ').',
        'Tab stops belong to a paragraph. Press the TAB key to go to the next one. After the last stop you set, there is a stop every half inch.',
        'In a bulleted paragraph, the first-line marker moves the whole paragraph.',
        'To take back a change to the indents or tab stops, click ' + b('Undo') + ' on the ' + b('Edit') + ' menu.']),
      ['taperlettre', 'tapobject']],

    tapobject: ['Resize an object in a document', ['resizing objects'],
      h('To resize an object') +
      steps([
        'Click the picture or icon. A hatched frame with eight handles shows that it is selected.',
        'Drag a handle on a side to change the object in one direction, or a handle on a corner to change both. Hold down SHIFT while you drag a corner to keep the proportions.']) +
      h('To delete an object') +
      steps([
        'Click the object, and then press DELETE.']) +
      notes([
        'To stop selecting an object, press ESC or click somewhere else in the document.',
        'Double-click an object to open it.',
        'The size of an object is kept when you save the document, open it again, or copy and paste it.',
        'To put an object in a document, click ' + b('Object') + ' on the ' + b('Insert') + ' menu.',
        'To take back a resize or an insert, click ' + b('Undo') + ' on the ' + b('Edit') + ' menu. Up to sixty actions can be taken back.']),
      ['taperlettre', 'taperruler']],

    cleanmgr: ['Using Disk Cleanup', ['Disk Cleanup', 'cleaning up a disk', 'temporary files', 'Recycle Bin', 'free disk space'],
      '<p>Disk Cleanup helps free up space on your hard disk. Disk Cleanup searches your disk, and then shows you the temporary files, Internet cache files and downloaded program files that you can safely delete. You can direct Disk Cleanup to delete some or all of those files.</p>' +
      h('To free up disk space') +
      steps(['Click ' + b('Start') + ', point to ' + b('Programs') + ', point to ' + b('Accessories') + ', point to ' + b('System Tools') + ', and then click ' + b('Disk Cleanup') + '.',
             'In ' + b('Drives') + ', click the disk you want to clean up, and then click ' + b('OK') + '.',
             'On the ' + b('Disk Cleanup') + ' tab, select the check box next to each kind of file you want to delete. The total at the bottom shows how much space you will gain.',
             'To see what is in a folder before you delete it, click the kind of file, and then click ' + b('View Files') + '.',
             'Click ' + b('OK') + ', and then click ' + b('Yes') + ' to confirm.']) +
      notes(['Disk Cleanup lists ' + b('Downloaded Program Files') + ', ' + b('Temporary Internet Files') + ', ' + b('Recycle Bin') + ' and ' + b('Temporary files') + '. Only the first, second and fourth are selected to begin with.',
             'Files that are in use are not counted and are not deleted.',
             'To remove Tarte components or programs you no longer use, click the ' + b('More Options') + ' tab, and then click ' + b('Clean up') + ' under the one you want.',
             'Only hard disks are listed. A floppy disk or a compact disc has nothing for Disk Cleanup to clear.',
             'To start Disk Cleanup from the Run box, type ' + t('cleanmgr') + '.']),
      ['recycle']],

    defrag: ['Defragmenting a disk', ['Disk Defragmenter', 'defragmenting', 'fragmentation', 'analysing a disk', 'fragmented files'],
      '<p>Disk Defragmenter finds fragmented files and folders on your hard disk. A fragmented file is split into pieces and scattered over the disk, so the computer takes longer to read it. Disk Defragmenter moves the pieces of each file to one place, so that each file takes a single run on the disk, and gathers the free space together.</p>' +
      h('To analyse a disk') +
      steps(['Click ' + b('Start') + ', point to ' + b('Programs') + ', point to ' + b('Accessories') + ', point to ' + b('System Tools') + ', and then click ' + b('Disk Defragmenter') + '.',
             'Click the disk you want to check, and then click ' + b('Analyse') + '.',
             'When the analysis is complete, a box tells you whether you need to defragment the disk. To see the figures, click ' + b('View Report') + '.']) +
      h('To defragment a disk') +
      steps(['Open Disk Defragmenter.',
             'Click the disk you want to defragment, and then click ' + b('Defragment') + '.',
             'To stop for a while, click ' + b('Pause') + ', and then click ' + b('Resume') + '. To end the defragmentation, click ' + b('Stop') + '.']) +
      notes(['Analyse the disk first. Without it you cannot tell whether defragmenting is worth the time.',
             'Disks become fragmented as you create and delete files and folders, install programs and save new files in whatever free space there is.',
             'Only one Disk Defragmenter can be open at a time. It works on hard disks only.']),
      ['defragwin']],

    defragwin: ['Reading the Disk Defragmenter window', ['Disk Defragmenter', 'analysis report', 'disk usage', 'fragmented files'],
      '<p>The top of the Disk Defragmenter window lists the hard disks, with their file system, capacity and free space. Under it, two bands show the disk as a row of stripes, from the start of the disk on the left to the end on the right.</p>' +
      bullets(['Red stripes hold files in several pieces.',
               'Blue stripes hold files in one piece.',
               'Green stripes hold system files that cannot be moved. They appear only on disks that have such files.',
               'White stripes are free space.']) +
      h('To see the report') +
      steps(['Analyse or defragment the disk.', 'Click ' + b('View Report') + '.']) +
      notes(['The upper band shows the disk as it is. The lower band shows how it is estimated to look after defragmentation, and is filled in as the defragmentation goes on.',
             'The report lists the size of the disk, the share of it that is fragmented, and the files in the most pieces. Click ' + b('Save As') + ' to keep it as a text file.',
             'A disk that has been defragmented stays tidy until new files are saved on it.']),
      ['defrag']],

    backup: ['Backing up files and folders', ['Backup', 'backup wizard', 'backup file', '.bkf', 'System State', 'backup types'],
      '<p>Backup copies the files and folders you choose into a backup file, so that you can restore them if the originals are lost or damaged. This computer has no tape drive, so a backup is always saved in a file, on the hard disk or on a floppy disk.</p>' +
      h('To back up files with the wizard') +
      steps(['Click ' + b('Start') + ', point to ' + b('Programs') + ', point to ' + b('Accessories') + ', point to ' + b('System Tools') + ', and then click ' + b('Backup') + '.',
             'On the ' + b('Welcome') + ' tab, click ' + b('Backup Wizard') + ', and then click ' + b('Next') + '.',
             'Click what you want to back up: everything on the computer, selected files and folders, or only the System State. If you chose selected files, select the check box next to each drive, folder or file, and then click ' + b('Next') + '.',
             'In ' + b('Choose a place to save your backup') + ', type a path and file name for the backup file, or click ' + b('Browse') + ', and then click ' + b('Next') + '.',
             'Click ' + b('Finish') + ' to start the backup. To choose the type of backup, labels, or whether to verify the data first, click ' + b('Advanced') + '.']) +
      h('To back up files without the wizard') +
      steps(['Click the ' + b('Backup') + ' tab.',
             'Select the check boxes for the drives, folders and files you want to back up.',
             'In ' + b('Backup media or file name') + ', type the name of the backup file.',
             'Click ' + b('Start Backup') + ', change anything in the ' + b('Backup Job Information') + ' box, and then click ' + b('Start Backup') + ' again.']) +
      notes(['Backup files usually end in .bkf. A backup file can be on a floppy disk, but a floppy disk holds only 1.44 MB.',
             'A backup file that is already there can be added to (' + b('Append this backup to the media') + ') or overwritten (' + b('Replace the data on the media with this backup') + ').',
             'A Normal backup copies every selected file and marks it as backed up. A Copy backup copies every selected file without marking it. An Incremental backup copies the selected files that have changed since the last backup and marks them. A Differential or Daily backup copies the changed files without marking them.',
             'Files that are in use are skipped. The log of the backup is kept in the Backup Logs folder in C:\\Citrouille. To change the log, click ' + b('Options') + ' on the ' + b('Tools') + ' menu.']),
      ['restore', 'bkschedule']],

    restore: ['Restoring files and folders', ['Backup', 'restore wizard', 'restoring', 'alternate location'],
      h('To restore files with the wizard') +
      steps(['Open Backup, and on the ' + b('Welcome') + ' tab click ' + b('Restore Wizard') + '.',
             'To add a backup file to the list, click ' + b('Import File') + ', and then click the backup file.',
             'Select the check box next to each set, drive, folder or file you want to restore, and then click ' + b('Next') + '.',
             'Click ' + b('Finish') + ' to restore the files to where they were. To restore them to another place, or to change what happens to files that are already there, click ' + b('Advanced') + '.']) +
      h('To restore files without the wizard') +
      steps(['Click the ' + b('Restore') + ' tab, and select what you want to restore.',
             'In ' + b('Restore files to') + ', click ' + b('Original location') + ', ' + b('Alternate location') + ' or ' + b('Single folder') + '.',
             'If you chose an alternate location or a single folder, type its path under ' + b('Alternate location') + ', or click ' + b('Browse') + '.',
             'Click ' + b('Start Restore') + ', and then click ' + b('OK') + '.']) +
      notes(['Original location puts each file back in the folder it was in. Alternate location keeps the folder structure inside the folder you choose. Single folder puts every file in the folder you choose, without its folders.',
             'On the ' + b('Restore') + ' tab of ' + b('Options') + ', choose whether files that are already on the disk are left alone, replaced only if they are older, or always replaced.',
             'Double-click a .bkf file in a folder to open it in Backup on the ' + b('Restore') + ' tab.']),
      ['backup']],

    bkschedule: ['Scheduling a backup', ['Backup', 'schedule jobs', 'scheduled backup', 'Scheduled Tasks'],
      h('To schedule a backup') +
      steps(['Open Backup, and click the ' + b('Schedule Jobs') + ' tab.',
             'Click ' + b('Add Job') + ' to start the Backup Wizard.',
             'Choose what to back up and where to save it. On the ' + b('When to Back Up') + ' page, click ' + b('Later') + ', and type a name for the job.',
             'Click ' + b('Finish') + ', and then set the time in the Scheduled Task Wizard that follows.']) +
      notes(['A scheduled backup is a task in ' + b('Scheduled Tasks') + ' in Control Panel that opens Backup with the job and runs it.',
             'The calendar shows a Backup icon on each day a job is to run. Click the icon to see the job, to change its schedule, or to delete it.',
             'To change the job later, open ' + b('Scheduled Tasks') + ' in Control Panel.']),
      ['backup', 'tasks']],

    erd: ['Creating an Emergency Repair Disk', ['Emergency Repair Disk', 'repair disk', 'setup.log', 'Backup'],
      h('To create an Emergency Repair Disk') +
      steps(['Put a blank, formatted floppy disk in drive A.',
             'Open Backup. On the ' + b('Tools') + ' menu, click ' + b('Create an Emergency Repair Disk') + '.',
             'To save a copy of the registry as well, select ' + b('Also back up the registry to the repair directory') + '.',
             'Click ' + b('OK') + '. When it is done, label the disk and keep it in a safe place.']) +
      notes(['The disk holds setup.log, autoexec.nt and config.nt. They help repair system files that are damaged or erased.',
             'The registry copy is saved in the Repair folder in C:\\Citrouille. Do not change or delete that folder.']),
      ['backup']],
    charmap: ['Using Character Map', ['Character Map', 'special characters', 'symbols', 'Unicode', 'copying characters'],
      '<p>Character Map shows the characters in a font, so that you can copy characters that are not on your keyboard into a document.</p>' +
      h('To insert a special character into a document') +
      steps([
        'In the ' + b('Font') + ' list, click the font you want to use.',
        'Click the character you want. It appears enlarged while you hold the mouse button down.',
        'Click ' + b('Select') + ', and then click ' + b('Copy') + '.',
        'Open your document and put the insertion point where the character is to go.',
        'On the ' + b('Edit') + ' menu, click ' + b('Paste') + '.']) +
      h('To find a character') +
      steps([
        'Select the ' + b('Advanced view') + ' check box.',
        'To go to a character by its code, type the four-digit code in ' + b('Go to Unicode') + '.',
        'To find a character by its name, type all or part of the name in ' + b('Search for') + ', and then click ' + b('Search') + '. Click ' + b('Reset') + ' to show all the characters again.',
        'To show only one group of characters, click ' + b('Unicode Subrange') + ' or ' + b('Unicode Category') + ' in ' + b('Group by') + ', and then click a group in the list that appears.']) +
      notes([
        'To see the name of a character and the key that types it, point to the character. The status bar shows both.',
        'Double-click a character to put it in ' + b('Characters to copy') + ' at once. Characters already in the box stay there, so you can copy several together.',
        'Move through the characters with the arrow keys, PAGE UP, PAGE DOWN, HOME and END. CTRL+HOME and CTRL+END go to the first and last character, and the SPACEBAR switches the enlarged character on and off.',
        'A font holds only the characters it was made with. Symbol, Webdings, Marlett and Citdings hold pictures in place of letters.']),
      ['notepad', 'taperlettre']],

    dialer: ['Using Phone Dialer', ['Phone Dialer', 'dialling', 'speed dial', 'calls', 'call log', 'modems'],
      '<p>Phone Dialer places a telephone call from your computer through a modem.</p>' +
      h('To place a call') +
      steps([
        'Type the number in ' + b('Number to dial') + ', or click the keys of the dial pad.',
        'Click ' + b('Dial') + '.',
        'To end the call, click ' + b('Hang Up') + '.']) +
      h('To dial a number you have called before') +
      steps([
        'Click the arrow beside ' + b('Number to dial') + ', and then click the number.',
        'Click ' + b('Dial') + '.']) +
      h('To set up the speed dial buttons') +
      steps([
        'On the ' + b('Edit') + ' menu, click ' + b('Speed Dial') + '.',
        'Type a name and a number for each button, and then click ' + b('Save') + '.']) +
      h('To keep a log of your calls') +
      steps([
        'On the ' + b('Tools') + ' menu, click ' + b('Log Calls') + '.',
        'To read the log, click ' + b('Show Log') + ' on the ' + b('Tools') + ' menu.']) +
      notes([
        'Each key sounds the two tones a telephone sends for it.',
        'A speed dial button that has no number opens a box where you type a name and a number for it, and then click ' + b('Save') + ' or ' + b('Save and Dial') + '.',
        'A call needs a modem. To see the phone lines the computer has, click ' + b('Connect Using') + ' on the ' + b('Tools') + ' menu. To install a modem, open ' + b('Phone and Modem Options') + ' in Control Panel.',
        'To change the area code and the other rules a number is dialled by, click ' + b('Dialing Properties') + ' on the ' + b('Tools') + ' menu.']),
      ['phone']],

    hypertrm: ['Using HyperTerminal', ['HyperTerminal', 'connections', 'serial ports', 'capturing text', 'ASCII Setup', 'modems, testing'],
      '<p>HyperTerminal connects your computer to another computer through a modem or a serial port, and shows what the other computer sends.</p>' +
      h('To set up a new connection') +
      steps([
        'On the ' + b('File') + ' menu, click ' + b('New Connection') + '.',
        'In the ' + b('Name') + ' box, type a name that describes the connection. In the ' + b('Icon') + ' box, click an icon, and then click ' + b('OK') + '.',
        'In the ' + b('Connect To') + ' dialog box, enter the phone number you want to dial, or click the port to use in ' + b('Connect using') + ', and then click ' + b('OK') + '.',
        'If the connection uses a modem, click ' + b('Dial') + '.']) +
      h('To use a saved connection') +
      steps([
        'On the ' + b('File') + ' menu, click ' + b('Open') + '.',
        'Click the connection you want, and then click ' + b('Open') + '.']) +
      h('To show the characters you type') +
      steps([
        'On the ' + b('File') + ' menu, click ' + b('Properties') + ', and then click the ' + b('Settings') + ' tab.',
        'Click ' + b('ASCII Setup') + ', select the ' + b('Echo typed characters locally') + ' check box, and then click ' + b('OK') + '.']) +
      h('To save what arrives in a file') +
      steps([
        'On the ' + b('Transfer') + ' menu, point to ' + b('Capture Text') + ', and then click ' + b('Start') + '.',
        'Type the name of the file, and then click ' + b('Start') + '. To finish, click ' + b('Stop') + ' on the same menu.']) +
      notes([
        'A saved connection is a file with the extension .ht, kept in the HyperTerminal folder inside Communications on the Start menu.',
        'A connection made direct to a port is open as soon as you call it. What you type goes out of the port, and nothing is shown unless the characters are echoed locally.',
        'To test a modem, click ' + b('Cancel') + ' in the Connection Description box, type ' + t('at') + ', and press ENTER. A modem that works answers ' + t('OK') + '.',
        'A connection by modem needs a modem. The computer has none.']),
      ['phone']],

    browser: ['Browsing with Citrouille Search', ['Citrouille Search', 'Web browser', 'tabs', 'Favourites', 'home page', 'history'],
      h('To open a page') +
      steps([
        'Double-click ' + b('Citrouille Search') + ' on the desktop.',
        'In the Address bar, type the address of a page, or words to search for, and then press ENTER.']) +
      h('Tabs') +
      bullets([
        'Click + to open a new tab, and click the X on a tab to close it.',
        'Drag a tab along the strip to move it. Drag it away from the strip to open it in its own window, or onto the strip of another window to move it there.',
        'To open a link in a new tab, right-click the link, and then click ' + b('Open in New Tab') + '.']) +
      h('Favourites and home page') +
      bullets([
        'To keep a page, click the menu button, point to ' + b('Favourites') + ', and then click ' + b('Add to Favourites') + '.',
        'To change the home page, click the menu button, click ' + b('Internet Options') + ', and type the address under ' + b('Home page') + '.']),
      ['inet']],

    wab: ['Using Address Book', ['Address Book', 'contacts', 'groups', 'folders', 'vCard', 'Find People'],
      '<p>Address Book keeps the names, e-mail addresses and phone numbers of the people you know.</p>' +
      h('To add a contact') +
      steps([
        'Click ' + b('New') + ' on the toolbar, and then click ' + b('New Contact') + '.',
        'On the ' + b('Name') + ' tab, type the name and the e-mail address. Fill in the other tabs as you wish.',
        'Click ' + b('OK') + '.']) +
      h('To make a group') +
      steps([
        'Click ' + b('New') + ' on the toolbar, and then click ' + b('New Group') + '.',
        'In ' + b('Group Name') + ', type a name for the group.',
        'Click ' + b('Select Members') + ', click each contact to add, click ' + b('Select') + ', and then click ' + b('OK') + '.']) +
      h('To find a person') +
      steps([
        'Click ' + b('Find People') + ' on the toolbar.',
        'In ' + b('Look in') + ', click ' + b('Address Book') + '. Type part of a name, an e-mail address or a phone number, and then click ' + b('Find Now') + '.']) +
      h('To copy contacts in or out of the Address Book') +
      steps([
        'On the ' + b('File') + ' menu, point to ' + b('Import') + ' or ' + b('Export') + '.',
        'Click ' + b('Business Card (vCard)') + ' for a .vcf file, ' + b('Address Book (WAB)') + ' for a .wab file, or ' + b('Other Address Book') + ' for a text file of comma separated values.']) +
      notes([
        'The Address Book starts with no contacts. It is kept in the file Main Identity.wab, in the Address Book folder inside Application Data.',
        'The Internet directory services in ' + b('Find People') + ' do not answer.',
        'On the ' + b('Action') + ' menu, ' + b('Send Mail') + ' needs a mail program, and ' + b('Dial') + ' opens Phone Dialer with the contact\'s number.']),
      ['dialer']]
  };

  /* A topic the dictionary of the language of menus and dialogs translates is shown in
     it, title, index words and body alike (see js/lang.js); the related topics stay. */
  var HT = LANG.help();
  Object.keys(HT).forEach(function (id) {
    if (T[id]) T[id] = [HT[id][0], HT[id][1], HT[id][2], T[id][3]];
  });

  var BOOKS = [
    ['Introducing Citrouille Tarte 2000', ['usinghelp', 'desktop', 'startprog', 'shutdown']],
    ['Files and folders', ['browse', 'newitem', 'rename', 'copy', 'draganddrop', 'delete', 'recycle', 'find', 'shortcuts', 'views']],
    ['Accessories', ['calc', 'paint', 'cmd', 'imageview', 'notepad', 'sound', 'taperlettre', 'taperruler', 'tapobject', 'taskmgr',
      'charmap', 'dialer', 'hypertrm', 'wab', 'browser']],
    ['Games', [['Minesweeper', ['minesweeper', 'minefield']], ['Solitaire', ['solitaire', 'soloptions']]]],
    ['Entertainment', ['cdplayer', 'cdlist', 'mplayer', 'soundedit']],
    ['System Tools', [['Disk Cleanup', ['cleanmgr']], ['Disk Defragmenter', ['defrag', 'defragwin']], ['Backup', ['backup', 'restore', 'bkschedule', 'erd']]]],
    ['Accessibility', [['Magnifier', ['magnify']], ['Narrator', ['narrator']], ['On-Screen Keyboard', ['osk']], ['Utility Manager', ['utilman']]]],
    ['Personalising your computer', ['taskbar', 'startmenu']],
    ['Control Panel', ['control',
      ['Accessibility Options', ['access']],
      ['Add/Remove Hardware', ['hardware']],
      ['Add/Remove Programs', ['addremove']],
      ['Date/Time', ['datetime']],
      ['Display', ['display', 'appearance', 'effects', 'settings', 'saver']],
      ['Folder Options', ['folderopts', 'offline']],
      ['Fonts', ['fonts', 'fontview']],
      ['Game Controllers', ['gamectl']],
      ['Internet Options', ['inet']],
      ['Keyboard', ['keyboard']],
      ['Mouse', ['mouse']],
      ['Network and Dial-up Connections', ['network']],
      ['Phone and Modem Options', ['phone']],
      ['Power Options', ['power']],
      ['Printers', ['printers']],
      ['Regional Options', ['regional']],
      ['Scanners and Cameras', ['scanners']],
      ['Scheduled Tasks', ['tasks']],
      ['Sounds and Multimedia', ['sounds']],
      ['System', ['system']],
      ['Users and Passwords', ['users']]
    ]]
  ];
  var HOME = 'usinghelp';

  /* the Index: every word, and the topics it leads to */
  var INDEX = {};
  Object.keys(T).forEach(function (id) {
    T[id][1].forEach(function (k) { (INDEX[k] = INDEX[k] || []).push(id); });
  });
  var WORDS = Object.keys(INDEX).sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; });

  function plain(id) {
    var d = document.createElement('div');
    d.innerHTML = T[id][2];
    return (T[id][0] + ' ' + d.textContent).toLowerCase();
  }

  /* ---------- the window ---------- */

  var win = null, st = null;

  /* Each program's help is a file in C:\Citrouille\Help, and the rest is in tarte.chm. A
     help file that has been deleted or renamed cannot be shown; one opened directly, from
     wherever it is, can. */
  var FILE_OF = { calc: 'calc.chm', paint: 'citpaint.chm', cmd: 'cmd.chm', notepad: 'notepad.chm',
                  imageview: 'imgview.chm', sound: 'sndrec.chm', taskmgr: 'taskmgr.chm', taperlettre: 'taperlettre.chm',
                  minesweeper: 'minesweeper.chm', solitaire: 'sol.chm',
                  cleanmgr: 'cleanmgr.chm', defrag: 'dfrg.chm', defragwin: 'dfrg.chm', backup: 'backup.chm', restore: 'backup.chm',
                  bkschedule: 'backup.chm', erd: 'backup.chm' };
  FILE_OF.cdplayer = 'cdplayer.chm'; FILE_OF.mplayer = 'mplayer2.chm';
  FILE_OF.charmap = 'charmap.chm'; FILE_OF.dialer = 'dialer.chm'; FILE_OF.hypertrm = 'hypertrm.chm'; FILE_OF.wab = 'wab.chm';
  function open(topic, fromFile) {
    if (topic && !T[topic]) topic = null;
    var need = 'C:\\Citrouille\\Help\\' + (FILE_OF[topic] || 'tarte.chm');
    if (!fromFile && !FS.resolve(need)) {
      APPS.dialog.error('Citrouille Help', 'Cannot find the file ' + need + '.', { icon: I + 'sm-help16.png' });
      return null;
    }
    if (win && WM.list.indexOf(win) >= 0) {
      WM.restore(win); WM.focus(win);
      if (topic || !st.cur) show(topic || HOME);
      return win;
    }
    st = { cur: null, back: [], fwd: [], hidden: false, openBooks: {}, tabs: null, at: null };
    win = WM.open({
      id: 'help', title: 'Citrouille Tarte 2000', icon: I + 'sm-help16.png',
      width: 600, height: 430, minWidth: 360, minHeight: 240,
      build: build,
      onClose: function () { win = null; }
    });
    win.accel = keys;
    show(topic || HOME);
    return win;
  }

  var page, treeEl, backBtn, fwdBtn, hideBtn, optBtn, left, navTabs, indexTab = {}, searchTab = {};

  /* The viewer's keys, which work wherever its focus is: Alt+C, Alt+N and Alt+S bring up
     Contents, Index and Search, Alt+O drops the Options menu, Alt+Left and Alt+Right are
     Back and Forward, Alt+D displays the topic picked in Index or Search and Alt+L lists
     the topics in Search, and F6 moves between the tabs and the topic. */
  function keys(e) {
    var k = e.key;
    if (e.altKey && !e.ctrlKey) {
      if (k === 'ArrowLeft') { back(); return true; }
      if (k === 'ArrowRight') { forward(); return true; }
      var ch = (k.length === 1 ? k : String(e.code || '').replace(/^Key/, '')).toLowerCase();
      var tab = { c: 0, n: 1, s: 2 }[ch];
      if (tab != null) {
        if (st.hidden) toggleTabs();
        navTabs.show(tab);
        focusNav();
        return true;
      }
      if (ch === 'o') { options(true); return true; }
      if (ch === 'd') {
        if (navTabs.current() === 1 && indexTab.display) indexTab.display();
        if (navTabs.current() === 2 && searchTab.display) searchTab.display();
        return true;
      }
      if (ch === 'l') { if (navTabs.current() === 2 && searchTab.find) searchTab.find(); return true; }
      return false;
    }
    if (k === 'F6' && !e.ctrlKey && !e.shiftKey) {
      if (left.contains(document.activeElement) && !st.hidden) page.focus(); else focusNav();
      return true;
    }
    return false;
  }
  /* the control the keyboard starts in on the tab that is showing */
  function focusNav() {
    if (st.hidden) { page.focus(); return; }
    var i = navTabs.current();
    if (i === 0) treeEl.focus();
    else if (i === 1 && indexTab.field) { indexTab.field.focus(); indexTab.field.select(); }
    else if (i === 2 && searchTab.field) { searchTab.field.focus(); searchTab.field.select(); }
  }
  /* the Options button's menu, dropped by a click or by Alt+O */
  function options(viaKey) {
    var r = optBtn.getBoundingClientRect(), sr = document.getElementById('screen').getBoundingClientRect(), k = sr.width / SCREEN.w;
    Menu.show(Math.round((r.left - sr.left) / k), Math.round((r.bottom - sr.top) / k), [
      { label: st.hidden ? 'Show &Tabs' : 'Hide &Tabs', action: toggleTabs },
      { label: '&Back', disabled: !st.back.length, action: back },
      { label: '&Forward', disabled: !st.fwd.length, action: forward },
      { label: '&Home', action: function () { show(HOME); } },
      '-',
      { label: '&Print...', action: function () { APPS.noPrinter('Citrouille Help'); } }
    ], { first: viaKey, cues: viaKey });
  }

  function tbButton(host, label, glyph, fn) {
    var bt = document.createElement('button');
    bt.className = 'hp-tb';
    /* the picture and the label are centred on whole pixels (see .pxm and .pxc in
       win2k.css), so a button of odd width does not blur them */
    if (glyph) { var im = document.createElement('img'); im.className = 'pxm'; im.src = glyph; im.alt = ''; bt.appendChild(im); }
    var sp = document.createElement('span'); sp.className = 'pxc'; sp.textContent = label; bt.appendChild(sp);
    bt.onmousedown = function (e) { e.preventDefault(); };
    bt.onclick = fn;
    host.appendChild(bt);
    return bt;
  }

  function build(body) {
    injectCss();
    var u = SHELL._ui;
    var wrap = document.createElement('div');
    wrap.className = 'hp-wrap';
    body.appendChild(wrap);

    var bar = document.createElement('div');
    bar.className = 'hp-bar';
    wrap.appendChild(bar);
    hideBtn = tbButton(bar, 'Hide', GL + 'hp-hide.png', toggleTabs);
    backBtn = tbButton(bar, 'Back', UI + 'tb-back.png', back);
    fwdBtn = tbButton(bar, 'Forward', UI + 'tb-fwd.png', forward);
    optBtn = tbButton(bar, 'Options', GL + 'hp-options.png', function () { options(false); });

    var main = document.createElement('div');
    main.className = 'hp-main';
    wrap.appendChild(main);
    left = document.createElement('div');
    left.className = 'hp-left';
    main.appendChild(left);
    page = document.createElement('div');
    page.className = 'hp-page';
    page.tabIndex = 0;                  /* F6 and Tab reach the topic, to scroll it */
    main.appendChild(page);

    navTabs = u.tabs(left, [
      { label: 'Contents', build: function (p) {
        treeEl = document.createElement('div');
        treeEl.className = 'hp-box hp-tree';
        treeEl.tabIndex = 0;
        treeEl.addEventListener('keydown', treeKeys);
        p.appendChild(treeEl);
        drawTree();
      } },
      { label: 'Index', build: function (p) {
        p.appendChild(u.text('Type in the keyword to find:'));
        var f = u.field('');
        p.appendChild(f);
        var list = document.createElement('div');
        list.className = 'hp-box hp-list';
        p.appendChild(list);
        var rows = [];
        WORDS.forEach(function (w) {
          var ids = INDEX[w];
          rows.push({ label: w, id: ids.length === 1 ? ids[0] : null, indent: 0 });
          if (ids.length > 1) ids.forEach(function (id) { rows.push({ label: T[id][0], id: id, indent: 1 }); });
        });
        var picked = -1;
        function draw() {
          list.innerHTML = '';
          rows.forEach(function (r, i) {
            var d = document.createElement('div');
            d.className = 'hp-irow' + (i === picked ? ' sel' : '');
            d.style.paddingLeft = (3 + r.indent * 14) + 'px';
            var s = document.createElement('span'); s.textContent = r.label; d.appendChild(s);
            d.onmousedown = function () { picked = i; draw(); };
            d.ondblclick = display;
            list.appendChild(d);
          });
        }
        function display() {
          var r = rows[picked];
          if (!r) return;
          if (r.id) { show(r.id); return; }
          /* a word with several topics: the first of them under it */
          if (rows[picked + 1] && rows[picked + 1].id) show(rows[picked + 1].id);
        }
        f.addEventListener('input', function () {
          var t = f.value.toLowerCase();
          for (var i = 0; i < rows.length; i++) {
            if (!rows[i].indent && rows[i].label.toLowerCase().indexOf(t) === 0) { picked = i; break; }
          }
          draw();
          var el = list.children[picked];
          if (el) list.scrollTop = el.offsetTop - list.offsetTop;
        });
        /* Enter displays the word that is picked, and the arrows move down and up the list
           while the typing stays in the box */
        f.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') display();
          if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
          e.preventDefault();
          picked = Math.max(0, Math.min(rows.length - 1, picked + (e.key === 'ArrowDown' ? 1 : -1)));
          draw();
          var el = list.children[picked];
          if (el) el.scrollIntoView({ block: 'nearest' });
        });
        indexTab = { field: f, display: display };
        draw();
        var go = u.button('Display', display);
        p.appendChild(u.btnRow(go));
      } },
      { label: 'Search', build: function (p) {
        p.appendChild(u.text('Type in the keyword to find:'));
        var f = u.field('');
        var listBtn = u.button('List Topics', find);
        p.appendChild(u.row(f, listBtn));
        f.classList.add('sh-grow');
        p.appendChild(u.text('Select topic to display:'));
        var list = document.createElement('div');
        list.className = 'hp-box hp-list';
        p.appendChild(list);
        var found = [], picked = -1;
        function draw() {
          list.innerHTML = '';
          found.forEach(function (id, i) {
            var d = document.createElement('div');
            d.className = 'hp-irow' + (i === picked ? ' sel' : '');
            var s = document.createElement('span'); s.textContent = T[id][0]; d.appendChild(s);
            d.onmousedown = function () { picked = i; draw(); };
            d.ondblclick = function () { show(id); };
            list.appendChild(d);
          });
        }
        function find() {
          var words = f.value.toLowerCase().split(/\s+/).filter(Boolean);
          found = !words.length ? [] : Object.keys(T).filter(function (id) {
            var t = plain(id);
            return words.every(function (w) { return t.indexOf(w) >= 0; });
          });
          picked = found.length ? 0 : -1;
          draw();
          if (!found.length && words.length) APPS.dialog('Citrouille Help', 'No topics found.');
        }
        f.addEventListener('keydown', function (e) { if (e.key === 'Enter') find(); });
        function display() { if (found[picked]) show(found[picked]); }
        searchTab = { field: f, find: find, display: display };
        p.appendChild(u.btnRow(u.button('Display', display)));
      } }
    ]);
  }

  /* the Contents tree: books that open and close, books inside books, and the topics in
     them. A book's key is 'b' and its place in BOOKS, such as b2.4 for the fifth item of
     the third book; a topic's is 't' and its id. st.at is the row picked in the tree; it
     follows the topic on show, and the arrow keys move it. treeRows lists the rows as they
     are drawn, each with the key of the book that holds it. */
  var treeRows = [];
  function isBook(x) { return typeof x !== 'string'; }
  function drawTree() {
    if (!treeEl) return;
    treeEl.innerHTML = '';
    treeRows = [];
    walk(BOOKS, 0, '', null);
    var on = treeEl.querySelector('.hp-trow.sel');
    if (on && treeEl === document.activeElement) on.scrollIntoView({ block: 'nearest' });
    function walk(list, depth, base, parent) {
      list.forEach(function (x, i) {
        var path = base + (base ? '.' : '') + i;
        if (!isBook(x)) {
          var t = row(T[x][0], I + 'help-page16.png', depth, st.at === 't' + x);
          treeRows.push({ key: 't' + x, parent: parent });
          t.onmousedown = function () { show(x); };
          return;
        }
        var key = 'b' + path, openBk = !!st.openBooks[key];
        var r = row(x[0], I + 'help-book16.png', depth, st.at === key);
        treeRows.push({ key: key, parent: parent, book: true });
        r.onmousedown = function () { st.at = key; st.openBooks[key] = !openBk; drawTree(); };
        if (openBk) walk(x[1], depth + 1, path, key);
      });
    }
    function row(label, icon, depth, sel) {
      var d = document.createElement('div');
      d.className = 'hp-trow' + (sel ? ' sel' : '');
      d.style.paddingLeft = (2 + depth * 18) + 'px';
      var im = document.createElement('img'); im.src = icon; im.alt = '';
      var s = document.createElement('span'); s.textContent = label;
      d.appendChild(im); d.appendChild(s);
      treeEl.appendChild(d);
      return d;
    }
  }
  /* the keys of the books that hold a topic, outermost first */
  function booksOf(id, list, base) {
    list = list || BOOKS; base = base || '';
    for (var i = 0; i < list.length; i++) {
      var path = base + (base ? '.' : '') + i;
      if (!isBook(list[i])) { if (list[i] === id) return []; continue; }
      var r = booksOf(id, list[i][1], path);
      if (r) return ['b' + path].concat(r);
    }
    return null;
  }
  /* every topic id in the tree, in order */
  function topicsIn(list) {
    var out = [];
    (list || BOOKS).forEach(function (x) { if (isBook(x)) out = out.concat(topicsIn(x[1])); else out.push(x); });
    return out;
  }

  /* The Contents tree from the keyboard: Up and Down pick a row, Right opens a book and
     Left closes it, or goes from a topic or a closed book up to the book that holds it,
     and Enter shows the topic or opens and closes the book. */
  function treeKeys(e) {
    var k = e.key;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'Enter'].indexOf(k) < 0) return;
    if (e.altKey || e.ctrlKey) return;
    e.preventDefault();
    e.stopPropagation();
    var at = st.at || '', cur = -1;
    treeRows.forEach(function (r, j) { if (r.key === at) cur = j; });
    var me = cur >= 0 ? treeRows[cur] : null, isB = !!(me && me.book);
    if (k === 'ArrowDown' || k === 'ArrowUp') {
      st.at = treeRows[Math.max(0, Math.min(treeRows.length - 1, cur < 0 ? 0 : cur + (k === 'ArrowDown' ? 1 : -1)))].key;
    } else if (k === 'Home') st.at = treeRows[0].key;
    else if (k === 'End') st.at = treeRows[treeRows.length - 1].key;
    else if (k === 'ArrowRight') { if (isB) st.openBooks[at] = true; }
    else if (k === 'ArrowLeft') {
      if (isB && st.openBooks[at]) st.openBooks[at] = false;
      else if (me && me.parent) st.at = me.parent;
    } else if (k === 'Enter') {
      if (me && !isB) { show(at.slice(1)); return; }
      if (isB) st.openBooks[at] = !st.openBooks[at];
    }
    drawTree();
  }

  function show(id, fromHistory) {
    if (!T[id] || !page) return;
    /* the topic pane is a web page, so going to a topic clicks as Explorer does */
    SND.play('navigate');
    if (!fromHistory && st.cur && st.cur !== id) { st.back.push(st.cur); st.fwd = []; }
    st.cur = id;
    st.at = 't' + id;
    var t = T[id];
    page.innerHTML = '<h1>' + t[0] + '</h1>' + t[2] +
      (t[3] && t[3].length ? '<p class="hp-head">Related Topics</p><p>' +
        t[3].map(function (r) { return '<a class="hp-link" data-topic="' + r + '">' + T[r][0] + '</a>'; }).join('<br>') + '</p>' : '');
    Array.prototype.forEach.call(page.querySelectorAll('.hp-link'), function (a) {
      a.onclick = function () { show(a.getAttribute('data-topic')); };
    });
    page.scrollTop = 0;
    /* the book holding the topic opens, so Contents shows where it is */
    (booksOf(id) || []).forEach(function (key) { st.openBooks[key] = true; });
    drawTree();
    backBtn.disabled = !st.back.length;
    fwdBtn.disabled = !st.fwd.length;
    backBtn.querySelector('img').src = UI + (st.back.length ? 'tb-back.png' : 'tb-back-dis.png');
    fwdBtn.querySelector('img').src = UI + (st.fwd.length ? 'tb-fwd.png' : 'tb-fwd-dis.png');
  }
  function back() { if (!st.back.length) return; st.fwd.push(st.cur); show(st.back.pop(), true); }
  function forward() { if (!st.fwd.length) return; st.back.push(st.cur); show(st.fwd.pop(), true); }
  function toggleTabs() {
    st.hidden = !st.hidden;
    left.style.display = st.hidden ? 'none' : '';
    hideBtn.querySelector('span').textContent = st.hidden ? 'Show' : 'Hide';
    hideBtn.querySelector('img').src = GL + (st.hidden ? 'hp-show.png' : 'hp-hide.png');
  }

  function injectCss() {
    if (document.getElementById('help-css')) return;
    var s = document.createElement('style');
    s.id = 'help-css';
    s.textContent =
      '.hp-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:#D4D0C8}' +
      /* A button is its 16px picture over a 14px line of the system font, so every width
         and height is whole pixels. Without font:inherit a button takes the browser's own
         font, whose fractional letter widths make the labels and the buttons fractional. */
      '.hp-bar{flex:0 0 40px;display:flex;align-items:stretch;gap:2px;padding:2px 4px;border-bottom:1px solid #808080;box-shadow:0 1px 0 #fff}' +
      '.hp-tb{min-width:50px;border:0;padding:2px 6px 1px;font:inherit;line-height:14px;color:#000;background:transparent;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;gap:2px;cursor:default}' +
      '.hp-tb img{flex:0 0 16px;width:16px;height:16px}' +
      '.hp-tb:hover{box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #808080}' +
      '.hp-tb:active{box-shadow:inset 1px 1px 0 #808080,inset -1px -1px 0 #fff}' +
      '.hp-tb:disabled{color:#808080;box-shadow:none}' +
      '.hp-main{flex:1 1 auto;min-height:0;display:flex;gap:4px;padding:4px}' +
      '.hp-left{flex:0 0 196px;width:196px;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}' +
      '.hp-left .sh-page{flex:1 1 auto;min-height:0;min-width:0}' +
      '.hp-list{overflow-x:hidden}' +
      /* the panes that scroll draw their sunken edge as a border (win2k.css's
         --sunken-edge), so what scrolls is clipped inside it */
      '.hp-box{flex:1 1 auto;min-height:0;overflow:auto;background:#fff;padding:0;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.hp-trow,.hp-irow{display:flex;align-items:center;gap:4px;height:18px;white-space:nowrap;cursor:default}' +
      '.hp-trow img{flex:0 0 16px}' +
      '.hp-trow.sel span,.hp-irow.sel span{background:#0A246A;color:#fff}' +
      '.hp-trow span,.hp-irow span{padding:0 2px}' +
      '.hp-page{flex:1 1 auto;min-width:0;overflow:auto;background:#fff;padding:6px 12px;line-height:16px;outline:0;border:2px solid transparent;border-image:var(--sunken-edge)}' +
      '.hp-tree{outline:0}' +
      '.hp-page h1{font-size:inherit;font-weight:bold;margin:0 0 10px;padding-bottom:6px;border-bottom:1px solid #C0C0C0}' +
      '.hp-page p{margin:0 0 8px}' +
      '.hp-page ol,.hp-page ul{margin:0 0 8px;padding-left:22px}' +
      '.hp-page li{margin-bottom:4px}' +
      '.hp-head{font-weight:bold;margin-top:12px!important}' +
      '.hp-link{color:#0000FF;text-decoration:underline;cursor:pointer}';
    document.head.appendChild(s);
  }

  /* The help files in C:\Citrouille\Help open at their program's page. The viewer is a
     program of its own, so it sits beside explorer.exe like the real one did. */
  var CHM = {};
  CHM['tarte.chm'] = HOME;
  Object.keys(FILE_OF).forEach(function (t) { CHM[FILE_OF[t]] = t; });
  APPS.registry.help = {
    label: 'Help', icon: I + 'sm-help.png', icon16: I + 'sm-help16.png',
    exe: 'help.exe', size: 18, system: true,
    run: function (node) { return open(node && CHM[node.name.toLowerCase()] || null, !!node); }
  };

  /* Help at one of its tabs (0 Contents, 1 Index, 2 Search), with a topic behind it, as a
     program's Search for Help on does */
  function openTab(tab, topic) {
    var w = open(topic || null);
    if (w) {
      if (st.hidden) toggleTabs();
      navTabs.show(tab);
      focusNav();
    }
    return w;
  }

  return { open: open, openTab: openTab, TOPICS: T, BOOKS: BOOKS, INDEX: INDEX };
})();
