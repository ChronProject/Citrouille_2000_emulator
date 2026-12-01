/* Citrouille Tarte 2000 - the catalogue of the system's text
   Written by tools/build-lang-catalogue.py; do not edit by hand. Every key is a
   piece of text in its Kanish wording, as the dictionaries in js/lang/<id>.js
   write their keys; {0}, {1} stand for the parts that are filled in when the text
   is shown. "help:<id>" is a whole Help topic. Beside each key is where it is used.
   Not loaded by the machine: the coverage tool reads it. */

var LANG_CATALOGUE = [
  "Cannot divide by zero.", // accessories.js:38 accessories.js:90 accessories.js:105
  "Invalid input for function.", // accessories.js:111
  "Backspace", // accessories.js:142 accessories.js:185 accessories.js:185
  "Calculator", // accessories.js:157 accessories.js:2757
  "&Edit", // accessories.js:160 accessories.js:1665 accessories.js:2451
  "&Copy", // accessories.js:161 accessories.js:2455 accessories.js:2600
  "Ctrl+C", // accessories.js:161 accessories.js:2455 apps.js:424
  "&Paste", // accessories.js:162 accessories.js:2456 accessories.js:2601
  "Ctrl+V", // accessories.js:162 accessories.js:2456 apps.js:426
  "&View", // accessories.js:164 accessories.js:1669 accessories.js:2463
  "S&tandard", // accessories.js:165
  "&Digit grouping", // accessories.js:167
  "&Help", // accessories.js:169 accessories.js:1690 accessories.js:2479
  "&Help Topics", // accessories.js:170 accessories.js:1691 accessories.js:2480
  "&About Calculator", // accessories.js:172
  "About Calculator", // accessories.js:173
  "Citrouille Calculator", // accessories.js:173
  "Citrouille Tarte 2000", // accessories.js:173 accessories.js:289 accessories.js:561
  "Enter", // accessories.js:219 accessories.js:676 accessories.js:698
  "Delete", // accessories.js:221 apps.js:504 apps.js:638
  "Access is denied.", // accessories.js:247 accessories.js:386 accessories.js:388
  "The process cannot access the file because it is being used by another process.", // accessories.js:248 accessories.js:251
  "The device is not ready.", // accessories.js:249 accessories.js:345 fs.js:217
  "There is not enough space on the disk.", // accessories.js:250
  "For more information on a specific command, type HELP command-name", // accessories.js:262
  "CD       Displays the name of or changes the current directory.", // accessories.js:263
  "CLS      Clears the screen.", // accessories.js:264
  "COPY     Copies one or more files to another location.", // accessories.js:265
  "DATE     Displays the date.", // accessories.js:266
  "DEL      Deletes one or more files.", // accessories.js:267
  "DIR      Displays a list of files and subdirectories in a directory.", // accessories.js:268
  "ECHO     Displays messages, or turns command echoing on or off.", // accessories.js:269
  "EXIT     Quits the command interpreter.", // accessories.js:270
  "HELP     Provides help information for commands.", // accessories.js:271
  "MD       Creates a directory.", // accessories.js:272
  "MOVE     Moves files from one directory to another directory.", // accessories.js:273
  "PATH     Displays or sets a search path for executable files.", // accessories.js:274
  "RD       Removes a directory.", // accessories.js:275
  "REN      Renames a file or files.", // accessories.js:276
  "SET      Displays or sets environment variables.", // accessories.js:277
  "START    Starts a program or opens a file in a separate window.", // accessories.js:278
  "TIME     Displays the time.", // accessories.js:279
  "TITLE    Sets the window title for this window.", // accessories.js:280
  "TYPE     Displays the contents of a text file.", // accessories.js:281
  "VER      Displays the version.", // accessories.js:282
  "VOL      Displays a disk volume label and serial number.", // accessories.js:283
  "(C) Copyright 1979-2000 Citrouille Corporation.", // accessories.js:289 accessories.js:586 cpanel.js:23
  "The system cannot find the path specified.", // accessories.js:371 accessories.js:384 accessories.js:486
  "The syntax of the command is incorrect.", // accessories.js:376 accessories.js:409 accessories.js:483
  "The system cannot find the file specified.", // accessories.js:378 accessories.js:493 accessories.js:524
  "The file cannot be copied onto itself.", // accessories.js:383
  "{0} file(s) copied.", // accessories.js:403
  "The current date is: {0}", // accessories.js:406
  "Could Not Find {0}", // accessories.js:411
  "File Not Found", // accessories.js:430 accessories.js:433
  "Volume in drive {0} has no label.", // accessories.js:438 accessories.js:565
  "Volume Serial Number is {0}", // accessories.js:439 accessories.js:566
  "Directory of {0}", // accessories.js:441
  "{0} File(s) {1} bytes", // accessories.js:470
  "{0} Dir(s) {1} bytes free", // accessories.js:471
  "ECHO is on.", // accessories.js:475
  "ECHO is off.", // accessories.js:475
  "A subdirectory or file {0} already exists.", // accessories.js:485
  "The directory is not empty.", // accessories.js:525
  "A duplicate file name exists, or the file cannot be found.", // accessories.js:534
  "Environment variable {0} not defined", // accessories.js:540
  "The current time is: {0}", // accessories.js:548
  "Command Prompt", // accessories.js:549 accessories.js:669 accessories.js:2763
  "The system cannot find the drive specified.", // accessories.js:624
  "'{0}' is not recognised as an internal or external command,", // accessories.js:637
  "operable program or batch file.", // accessories.js:638
  "Tab", // accessories.js:676 accessories.js:703 accessories.js:2576
  "Eraser/Colour Eraser", // accessories.js:745
  "Fill With Colour", // accessories.js:745
  "Pick Colour", // accessories.js:746
  "Magnifier", // accessories.js:746
  "Pencil", // accessories.js:747
  "Brush", // accessories.js:747
  "Airbrush", // accessories.js:748
  "Line", // accessories.js:748
  "Rectangle", // accessories.js:749
  "Ellipse", // accessories.js:749
  "&Basic colours:", // accessories.js:893
  "&Custom colours:", // accessories.js:897
  "&Define Custom Colours >>", // accessories.js:902
  "Cancel", // accessories.js:905 accessories.js:1252 accessories.js:1495
  "Colour|S&olid", // accessories.js:911
  "Hu&e:", // accessories.js:929
  "&Sat:", // accessories.js:929
  "&Lum:", // accessories.js:929
  "&Red:", // accessories.js:930
  "&Green:", // accessories.js:930
  "Bl&ue:", // accessories.js:930
  "&Add to Custom Colours", // accessories.js:932
  "Bitmap Image in {0}", // accessories.js:1144
  "{0} - Citrouille Paint", // accessories.js:1144
  "Custom Zoom", // accessories.js:1239
  "Current zoom:", // accessories.js:1241
  "Zoom to", // accessories.js:1243
  "Thumbnail", // accessories.js:1261
  "Citrouille Paint", // accessories.js:1445 accessories.js:1455 accessories.js:1465
  "Citrouille Paint cannot read this file.", // accessories.js:1445 accessories.js:1455
  "This is not a valid bitmap file, or its format is not currently supported.", // accessories.js:1445
  "Citrouille Paint cannot save this picture.", // accessories.js:1465 accessories.js:1606
  "24-bit Bitmap", // accessories.js:1479 accessories.js:1603
  "Save As", // accessories.js:1484 accessories.js:2056 apps.js:1607
  "Cannot write to {0}.", // accessories.js:1484 accessories.js:1610 accessories.js:2056
  "Save changes to {0}?", // accessories.js:1494 accessories.js:2066
  "Yes", // accessories.js:1495 accessories.js:2067 apps.js:515
  "No", // accessories.js:1495 accessories.js:1497 accessories.js:2067
  "Citrouille Paint cannot set this picture as the wallpaper.", // accessories.js:1503
  "Flip and Rotate", // accessories.js:1533
  "Flip or rotate", // accessories.js:1534
  "Flip horizontal", // accessories.js:1536
  "Flip vertical", // accessories.js:1536
  "Rotate by angle 90°", // accessories.js:1536
  "Rotate by angle 180°", // accessories.js:1537
  "Rotate by angle 270°", // accessories.js:1537
  "Attributes", // accessories.js:1549
  "Width:", // accessories.js:1552 cpanel.js:511
  "Height:", // accessories.js:1552
  "Units: Pixels", // accessories.js:1553
  "Please enter a whole number between 1 and 2000.", // accessories.js:1557
  "Pictures", // accessories.js:1569 apps.js:2371 apps.js:2390
  "Citrouille Paint cannot update {0}.", // accessories.js:1596
  "Save Copy As", // accessories.js:1610
  "Edit Colours", // accessories.js:1630
  "untitled - Citrouille Paint", // accessories.js:1639
  "&File", // accessories.js:1642 accessories.js:2440 apps.js:170
  "&Update Document", // accessories.js:1643
  "Ctrl+S", // accessories.js:1643 accessories.js:1655 accessories.js:2443
  "Save Copy &As...", // accessories.js:1644
  "&Print...", // accessories.js:1646 accessories.js:1658 accessories.js:2446
  "Ctrl+P", // accessories.js:1646 accessories.js:1658 accessories.js:2446
  "Set As &Wallpaper (Tiled)", // accessories.js:1648 accessories.js:1660
  "Set As Wa&llpaper (Centred)", // accessories.js:1649 accessories.js:1661
  "E&xit && Return to {0}", // accessories.js:1651
  "&New", // accessories.js:1653 accessories.js:2441 apps.js:1674
  "Ctrl+N", // accessories.js:1653 accessories.js:2441 apps.js:1674
  "&Open...", // accessories.js:1654 accessories.js:2442 apps.js:1675
  "Ctrl+O", // accessories.js:1654 accessories.js:2442 apps.js:1675
  "&Save", // accessories.js:1655 accessories.js:2443 apps.js:1676
  "Save &As...", // accessories.js:1656 accessories.js:2444 apps.js:1677
  "E&xit", // accessories.js:1663 accessories.js:2449 apps.js:1682
  "Alt+F4", // accessories.js:1663 wm.js:329 wm.js:347
  "&Undo", // accessories.js:1666 accessories.js:2452 apps.js:1950
  "Ctrl+Z", // accessories.js:1666 accessories.js:2452 apps.js:382
  "&Repeat", // accessories.js:1667
  "&Tool Box", // accessories.js:1670
  "Ctrl+T", // accessories.js:1670
  "&Colour Box", // accessories.js:1671
  "Ctrl+L", // accessories.js:1671
  "&Status Bar", // accessories.js:1672 accessories.js:2467 cpanel2.js:816
  "&Zoom", // accessories.js:1674
  "&Normal Size", // accessories.js:1675
  "Ctrl+PgUp", // accessories.js:1675
  "&Large Size", // accessories.js:1676
  "Ctrl+PgDn", // accessories.js:1676
  "C&ustom...", // accessories.js:1677
  "Show &Grid", // accessories.js:1679
  "Ctrl+G", // accessories.js:1679
  "Show T&humbnail", // accessories.js:1680
  "&Image", // accessories.js:1683
  "&Flip/Rotate...", // accessories.js:1684
  "Ctrl+R", // accessories.js:1684
  "&Invert Colours", // accessories.js:1685
  "Ctrl+I", // accessories.js:1685
  "&Attributes...", // accessories.js:1686
  "Ctrl+E", // accessories.js:1686
  "&Clear Image", // accessories.js:1687
  "Ctrl+Shft+N", // accessories.js:1687
  "&Colours", // accessories.js:1689
  "&Edit Colours...", // accessories.js:1689
  "&About Citrouille Paint", // accessories.js:1693
  "About Citrouille Paint", // accessories.js:1694
  "For Help, click Help Topics on the Help Menu.", // accessories.js:1753
  "Tahoma", // accessories.js:1780 accessories.js:2530 apps.js:1791
  "Citrouille UI", // accessories.js:1780 cplfx.js:222
  "Citrouille Mono", // accessories.js:1781 accessories.js:1781 apps.js:1793
  "Document", // accessories.js:1825 apps.js:1420
  "{0} - Taperlettre", // accessories.js:1826
  "Bitmap Image", // accessories.js:1860 accessories.js:1910 apps.js:370
  "Taperlettre", // accessories.js:1924 accessories.js:2066 accessories.js:2098
  "Cannot find {0}.", // accessories.js:1924 accessories.js:2018
  "Insert Object", // accessories.js:1930 accessories.js:2018
  "Create New", // accessories.js:1940
  "Create from File", // accessories.js:1941
  "Object Type:", // accessories.js:1945
  "File:", // accessories.js:1951
  "Browse...", // accessories.js:1955 cpanel.js:975 cpanel.js:1335
  "Link", // accessories.js:1963
  "Display As Icon", // accessories.js:1972
  "Result", // accessories.js:1976
  "It will be displayed as an icon.", // accessories.js:1986
  "Inserts a new {0} object into your document.{1}", // accessories.js:1987
  "Inserts the contents of the file as an object into your document so that you may activate it using the program which created it.{0}", // accessories.js:1988
  "Inserts a picture of the file contents into your document. The picture will be linked to the file so that changes to the file will be reflected in your document.", // accessories.js:1990
  "Inserts an icon into your document which represents the file. The icon will be linked to the file so that changes to the file will be reflected in your document.", // accessories.js:1992
  "Package", // accessories.js:2000
  "Cannot find the file.", // accessories.js:2018
  "Check the file name, or use Browse to find the file.", // accessories.js:2018
  "Document.doc", // accessories.js:2051
  "Taperlettre Documents", // accessories.js:2051 accessories.js:2078
  "Taperlettre has finished searching the document.", // accessories.js:2098
  "Find", // accessories.js:2114 accessories.js:2513 apps.js:1741
  "Find Next", // accessories.js:2117 apps.js:1748 wm.js:469
  "Find what:", // accessories.js:2118 apps.js:1748
  "Date and Time", // accessories.js:2130
  "Available formats:", // accessories.js:2132
  "This is not a valid number.", // accessories.js:2333
  "The number must be between 1 and 1638.", // accessories.js:2333
  "Font", // accessories.js:2348 accessories.js:2393 apps.js:1823
  "Regular", // accessories.js:2350 apps.js:1792 apps.js:1794
  "Cunaric", // accessories.js:2350 accessories.js:2540 cplfx.js:393
  "Bold", // accessories.js:2350 accessories.js:2539 apps.js:1792
  "Bold Cunaric", // accessories.js:2350
  "Font:", // accessories.js:2380 apps.js:1830 cplfx.js:395
  "Font style:", // accessories.js:2383 apps.js:1830
  "Size:", // accessories.js:2384 apps.js:1830 cpanel2.js:956
  "Underline", // accessories.js:2389 accessories.js:2541
  "Size must be a number.", // accessories.js:2393
  "Size must be between 1 and 1638 points.", // accessories.js:2393
  "Paragraph", // accessories.js:2411
  "Left", // accessories.js:2412 cpanel.js:923
  "Right", // accessories.js:2412 cpanel.js:922
  "Centre", // accessories.js:2413 accessories.js:2544 shell.js:1740
  "Alignment:", // accessories.js:2415
  "Document - Taperlettre", // accessories.js:2437
  "Page Set&up...", // accessories.js:2447
  "Cu&t", // accessories.js:2454 accessories.js:2599 apps.js:422
  "Ctrl+X", // accessories.js:2454 apps.js:422 apps.js:1952
  "Cle&ar", // accessories.js:2457
  "Del", // accessories.js:2457 apps.js:1955
  "Select A&ll", // accessories.js:2458
  "Ctrl+A", // accessories.js:2458 apps.js:429 apps.js:1957
  "&Find...", // accessories.js:2460 apps.js:1706
  "Ctrl+F", // accessories.js:2460 apps.js:1706
  "Find &Next", // accessories.js:2461 apps.js:1707
  "&Toolbar", // accessories.js:2467
  "&Format Bar", // accessories.js:2467
  "&Ruler", // accessories.js:2467
  "&Insert", // accessories.js:2469
  "&Date and Time...", // accessories.js:2470
  "&Object...", // accessories.js:2471
  "F&ormat", // accessories.js:2473
  "&Font...", // accessories.js:2474 accessories.js:2603
  "&Bullet Style", // accessories.js:2475 accessories.js:2604
  "&Paragraph...", // accessories.js:2477 accessories.js:2606
  "&About Taperlettre", // accessories.js:2482
  "About Taperlettre", // accessories.js:2483
  "Citrouille Corporation", // accessories.js:2483 cpanel.js:22
  "New", // accessories.js:2508
  "Open", // accessories.js:2509 apps.js:2566 apps.js:2591
  "Save", // accessories.js:2510 apps.js:2591 wm.js:469
  "Print", // accessories.js:2512 cpanel2.js:909 cpanel2.js:942
  "Cut", // accessories.js:2515
  "Copy", // accessories.js:2516 cpanel.js:1444 fs.js:417
  "Paste", // accessories.js:2517
  "Undo", // accessories.js:2518
  "Date/Time", // accessories.js:2520 shell.js:1976
  "Align Left", // accessories.js:2543
  "Align Right", // accessories.js:2545
  "Bullets", // accessories.js:2546
  "For Help, press F1", // accessories.js:2610
  "Accessories", // accessories.js:2758 accessories.js:2764 accessories.js:2770
  "Performs basic arithmetic tasks with an on-screen calculator", // accessories.js:2759
  "Performs text-based (command-line) functions", // accessories.js:2765
  "Creates and edits drawings", // accessories.js:2771
  "Creates and edits text documents with complex formatting", // accessories.js:2778
  "Before you can set up a page or print a document, you need to install a printer.", // apps.js:39
  "Problem with Shortcut", // apps.js:63 apps.js:85 shell.js:781
  "The item \"{0}\" that this shortcut refers to has been changed or moved, so this shortcut will no longer work properly.", // apps.js:64 apps.js:86 shell.js:781
  "Citrouille", // apps.js:94 apps.js:115 apps.js:190
  "No program is associated with \"{0}\".", // apps.js:94
  "Description: {0}", // apps.js:109
  "Company: Citrouille Corporation", // apps.js:109
  "Size: {0} KB", // apps.js:109 apps.js:121 apps.js:683
  "Location: {0}", // apps.js:115 apps.js:119 apps.js:683
  "My Computer", // apps.js:119 apps.js:159 apps.js:235
  "Type: {0}", // apps.js:121 shell.js:637
  "3½-Inch Floppy Disk", // apps.js:126 cpanel2.js:494
  "Compact Disc", // apps.js:127
  "Local Disk", // apps.js:128 cpanel2.js:494
  "&Tools", // apps.js:173
  "&Map Network Drive...", // apps.js:174
  "&Disconnect Network Drive...", // apps.js:175
  "&Synchronise...", // apps.js:176
  "Folder &Options...", // apps.js:178
  "Back", // apps.js:190 help.js:364
  "Folders", // apps.js:190
  "Recycle Bin", // apps.js:236 apps.js:764 apps.js:917
  "Citrouille cannot find \"{0}\". Check the spelling and try again.", // apps.js:300
  "&Explorer Bar", // apps.js:312
  "&Search", // apps.js:313 apps.js:1467
  "&Folders", // apps.js:314
  "Lar&ge Icons", // apps.js:318
  "S&mall Icons", // apps.js:320
  "&List", // apps.js:322
  "&Details", // apps.js:324
  "Arrange &Icons", // apps.js:327 apps.js:1177 main.js:687
  "Line &Up Icons", // apps.js:330 apps.js:1178 main.js:698
  "&Refresh", // apps.js:332 cpanel2.js:396 cpanel2.js:816
  "by &Name", // apps.js:340 main.js:688
  "by &Type", // apps.js:341 main.js:689
  "by Si&ze", // apps.js:342 main.js:690
  "&Auto Arrange", // apps.js:344 main.js:692
  "Ne&w", // apps.js:364 main.js:712
  "&Folder", // apps.js:365 main.js:713
  "&Shortcut", // apps.js:367 main.js:714
  "Taperlettre Document", // apps.js:372 fs.js:776 main.js:718
  "Text Document", // apps.js:374 fs.js:775 fs.js:781
  "Wave Sound", // apps.js:376 fs.js:789 main.js:720
  "R&estore", // apps.js:392 apps.js:724 shell.js:196
  "Empty Recycle &Bin", // apps.js:394 apps.js:1186 shell.js:142
  "&Delete", // apps.js:397 apps.js:406 apps.js:726
  "&Open", // apps.js:400 cpanel2.js:675 main.js:1037
  "Create &Shortcut", // apps.js:403 cpanel2.js:683 cpanel2.js:989
  "Rena&me", // apps.js:407 cpanel2.js:991 shell.js:118
  "P&roperties", // apps.js:411 apps.js:727 apps.js:1190
  "&Close", // apps.js:413 shell.js:1037 wm.js:329
  "Select &All", // apps.js:429 apps.js:1957 shell.js:837
  "&Invert Selection", // apps.js:430
  "&About Citrouille Explorer", // apps.js:438
  "About Citrouille Explorer", // apps.js:439
  "Citrouille Explorer", // apps.js:440 shell.js:1455
  "This product is licensed to:", // apps.js:440
  "Confirm File Delete", // apps.js:512 apps.js:571 cpanel2.js:1117
  "Are you sure you want to delete '{0}'?", // apps.js:513 apps.js:572 main.js:606
  "Are you sure you want to delete these {0} items?", // apps.js:514 apps.js:573 main.js:607
  "Shortcut", // apps.js:540 cpanel2.js:684 cpanel2.js:1307
  "Citrouille cannot create a shortcut here.", // apps.js:540 cpanel2.js:684
  "Do you want the shortcut to be placed on the desktop instead?", // apps.js:540 cpanel2.js:684
  "Home", // apps.js:599 apps.js:658 apps.js:2695
  "End", // apps.js:600 apps.js:658 apps.js:2695
  "{0} items Properties", // apps.js:682
  "Type: Multiple", // apps.js:683
  "Origin: {0}", // apps.js:692
  "{0} Properties", // apps.js:694 apps.js:703 apps.js:2192
  "Type: {0}{1}{2}{3}", // apps.js:695
  "Target: {0}", // apps.js:697 shell.js:640
  "Type: File Folder", // apps.js:705
  "Contains: {0} item(s)", // apps.js:705 main.js:355
  "My Documents", // apps.js:762 cplfx.js:765 cplfx.js:779
  "Control Panel", // apps.js:769 apps.js:911 fs.js:95
  "Desktop", // apps.js:816 cpanel.js:1561 cpanel.js:1656
  "System Folder", // apps.js:912 fs.js:837
  "{0} object(s){1}", // apps.js:1047
  "Name", // apps.js:1056 cpanel.js:861 cpanel.js:1288
  "Size", // apps.js:1056 cpanel.js:1288 cpanel2.js:175
  "Type", // apps.js:1056 cpanel.js:861 cpanel.js:1288
  "R&efresh", // apps.js:1181 apps.js:1204 main.js:700
  "Paste &Shortcut", // apps.js:1197 apps.js:1220 main.js:705
  "&Customise This Folder...", // apps.js:1214
  "Rename", // apps.js:1256 cpanel.js:1444 cpanel2.js:997
  "Cannot rename {0}: Access is denied.", // apps.js:1256 main.js:528 shell.js:802
  "Untitled", // apps.js:1460 apps.js:1568 apps.js:1598
  "{0} - Notepad", // apps.js:1460 apps.js:1571
  "&About Notepad", // apps.js:1471
  "About Notepad", // apps.js:1472
  "Citrouille Notepad", // apps.js:1472
  "Notepad", // apps.js:1548 apps.js:1642 apps.js:1679
  "Untitled.txt", // apps.js:1598
  "The text in the {0} file has changed.", // apps.js:1643
  "Do you want to save the changes?", // apps.js:1643
  "Page Se&tup...", // apps.js:1679
  "&Print", // apps.js:1680 shell.js:184
  "Cannot find \"{0}\"", // apps.js:1721
  "Match case", // apps.js:1748
  "Direction", // apps.js:1748
  "Up", // apps.js:1748 apps.js:2575
  "Down", // apps.js:1748
  "Sample", // apps.js:1830
  "AaBbYyZz", // apps.js:1830
  "De&lete", // apps.js:1955
  "Time/&Date", // apps.js:1958
  "&Word Wrap", // apps.js:1960
  "Set &Font...", // apps.js:1965
  "{0} - Sound", // apps.js:1991 apps.js:2063 apps.js:2167
  "&About Sound", // apps.js:2000
  "Sound", // apps.js:2000 apps.js:2130 apps.js:2855
  "Citrouille Sound", // apps.js:2000
  "Position:", // apps.js:2009
  "Length:", // apps.js:2009
  "Play", // apps.js:2009
  "Stop", // apps.js:2009
  "Position:  {0}", // apps.js:2090
  "Length:  {0}", // apps.js:2091
  "&Revert...", // apps.js:2104
  "Sounds", // apps.js:2127 apps.js:2147 shell.js:1464
  "Cannot open {0}.", // apps.js:2130 apps.js:2374
  "It is not a sound file.", // apps.js:2130
  "Untitled.{0}", // apps.js:2146
  "IEEE Float", // apps.js:2177
  "A-Law", // apps.js:2177
  "u-Law", // apps.js:2177
  "IMA ADPCM", // apps.js:2178
  "MPEG Layer-3", // apps.js:2178
  "{0} kBit/s", // apps.js:2180
  "{0} Hz", // apps.js:2181
  "{0} Bit", // apps.js:2182
  "Mono", // apps.js:2183
  "Stereo", // apps.js:2183
  "{0} Channels", // apps.js:2183
  "Unknown", // apps.js:2184
  "Copyright: No copyright information", // apps.js:2193
  "Length: {0}", // apps.js:2193
  "Data size: {0} bytes{1}", // apps.js:2193
  "Audio format: {0}", // apps.js:2196
  "{0} - Image Viewer", // apps.js:2242 apps.js:2288 apps.js:2407
  "&About Image Viewer", // apps.js:2251
  "Image Viewer", // apps.js:2252 apps.js:2342 apps.js:2374
  "Citrouille Image Viewer", // apps.js:2252
  "Add", // apps.js:2269 cpanel.js:1202
  "No preview available.", // apps.js:2291
  "Drawing failed.", // apps.js:2298
  "Zoom &In", // apps.js:2355
  "Zoom &Out", // apps.js:2357
  "&Best Fit", // apps.js:2360
  "Ctrl+B", // apps.js:2360
  "&Actual Size", // apps.js:2362
  "It is not a picture.", // apps.js:2374
  "Type: {0}{1}", // apps.js:2416
  "Size: {0} KB{1}", // apps.js:2416
  "Dimensions: {0} x {1} pixels", // apps.js:2419
  "Text Documents", // apps.js:2553
  "All Files", // apps.js:2554
  "File name:", // apps.js:2575 cplfx.js:790
  "Files of type:", // apps.js:2575
  "Save in:", // apps.js:2590
  "Look in:", // apps.js:2590 cpanel.js:1372 shell.js:1057
  "Cannot find the file \"{0}\".", // apps.js:2726
  "Check the file name and try again.", // apps.js:2726
  "{0} already exists.", // apps.js:2736
  "Do you want to replace it?", // apps.js:2736
  "File Explorer", // apps.js:2821
  "Local Disk (C:)", // apps.js:2826 fs.js:25
  "Displays the files and folders on your computer", // apps.js:2832
  "Contains the files and folders that you have deleted", // apps.js:2846
  "Plays sound files", // apps.js:2858
  "Displays pictures", // apps.js:2867
  "Creates and edits text files using basic text formatting", // apps.js:2881
  "Task Manager", // apps.js:2887 cplfx.js:1682 shell.js:1177
  "Cannot find the file '{0}' (or one of its components). Make sure the path and file name are correct and that all required libraries are available.", // apps.js:2903
  "Tarlen Ashbrow", // cpanel.js:25
  "Apply", // cpanel.js:203 cpanel.js:1550 cpanel2.js:900
  "< Back", // cpanel.js:240 shell.js:872 shell.js:891
  "Next >", // cpanel.js:241 cpanel.js:269 shell.js:872
  "Finish", // cpanel.js:269 shell.js:892 shell.js:976
  "High Contrast Black (large)", // cpanel.js:472 cplfx.js:157 cplfx.js:624
  "Settings", // cpanel.js:479 cpanel.js:528 cpanel.js:731
  "Accessibility Options", // cpanel.js:486 cpanel.js:1807
  "Keyboard", // cpanel.js:487 cpanel.js:1810
  "StickyKeys", // cpanel.js:488 cplfx.js:1085
  "Use StickyKeys if you want to use Shift, Ctrl, or Alt key by pressing one key at a time.", // cpanel.js:488
  "Use StickyKeys", // cpanel.js:489
  "FilterKeys", // cpanel.js:490 cplfx.js:1085
  "Use FilterKeys if you want Citrouille to ignore brief or repeated keystrokes, or slow the repeat rate.", // cpanel.js:490
  "Use FilterKeys", // cpanel.js:491
  "ToggleKeys", // cpanel.js:492 cplfx.js:1085
  "Use ToggleKeys if you want to hear tones when pressing Caps Lock, Num Lock, and Scroll Lock.", // cpanel.js:492
  "Use ToggleKeys", // cpanel.js:493
  "Show extra keyboard help in programs", // cpanel.js:495
  "SoundSentry", // cpanel.js:498
  "Use SoundSentry if you want Citrouille to generate visual warnings when your system makes a sound.", // cpanel.js:498
  "Use SoundSentry", // cpanel.js:499
  "ShowSounds", // cpanel.js:500
  "Use ShowSounds to tell your programs to display captions for the speech and sounds they make.", // cpanel.js:501
  "Use ShowSounds", // cpanel.js:502
  "Display", // cpanel.js:504 help.js:443 help.js:481
  "High Contrast", // cpanel.js:505 cplfx.js:1085
  "Use this option if you want Citrouille to use colours and fonts designed for easy reading.", // cpanel.js:505
  "Use High Contrast", // cpanel.js:506
  "Cursor Options", // cpanel.js:507
  "Move the sliders to change the speed that the cursor blinks (blink rate) and the width of the cursor.", // cpanel.js:508
  "Blink Rate:", // cpanel.js:509
  "None", // cpanel.js:510 cpanel.js:837 cpanel.js:987
  "Fast", // cpanel.js:510 cpanel.js:831 cpanel.js:837
  "Narrow", // cpanel.js:512
  "Wide", // cpanel.js:512
  "Mouse", // cpanel.js:514 cpanel.js:1812
  "MouseKeys", // cpanel.js:515 cplfx.js:1085
  "Use MouseKeys if you want to control the pointer with the numeric keypad on your keyboard.", // cpanel.js:515
  "Use MouseKeys", // cpanel.js:516
  "General", // cpanel.js:518 cpanel.js:547 cpanel.js:647
  "Automatic reset", // cpanel.js:519
  "Turn off accessibility features after idle for:", // cpanel.js:520
  "Notification", // cpanel.js:523 cplfx.js:1163 cplfx.js:1178
  "Give warning message when turning a feature on", // cpanel.js:524
  "Make a sound when turning a feature on or off", // cpanel.js:525
  "SerialKey devices", // cpanel.js:526
  "SerialKey devices allow alternative access to keyboard and mouse features.", // cpanel.js:527
  "Support SerialKey devices", // cpanel.js:528
  "Administrative options", // cpanel.js:531
  "Apply all settings to logon desktop", // cpanel.js:532
  "Apply all settings to defaults for new users", // cpanel.js:533
  "2-axis, 2-button joystick", // cpanel.js:541
  "2-axis, 4-button joystick", // cpanel.js:541
  "2-button flight yoke w/throttle", // cpanel.js:541
  "3-axis, 2-button joystick", // cpanel.js:542
  "3-axis, 4-button joystick", // cpanel.js:542
  "4-button flight yoke w/throttle", // cpanel.js:543
  "Game Controllers", // cpanel.js:546 cpanel.js:549 cpanel.js:562
  "These settings help you configure the game controllers installed on your computer.", // cpanel.js:548
  "Status", // cpanel.js:551 cpanel.js:1166 cpanel2.js:477
  "Not connected", // cpanel.js:555
  "Add...", // cpanel.js:559 cpanel.js:729 cpanel.js:1053
  "Remove", // cpanel.js:560 cpanel.js:730 cpanel.js:1052
  "Are you sure you want to delete {0}?", // cpanel.js:562
  "Properties", // cpanel.js:565 cpanel.js:720 cpanel.js:875
  "The game controller is not connected. Make sure it is plugged in to the game port, and then try again.", // cpanel.js:566
  "Troubleshoot...", // cpanel.js:570 cpanel.js:875 cpanel.js:1206
  "Advanced", // cpanel.js:572 cpanel.js:754 cpanel.js:1057
  "Controller IDs", // cpanel.js:573
  "Controller ID", // cpanel.js:577
  "Game Controller", // cpanel.js:577
  "Change...", // cpanel.js:580 cpanel.js:1338 cpanel.js:1460
  "Port Driver", // cpanel.js:582
  "Port Driver:", // cpanel.js:583
  "(none)", // cpanel.js:583 cpanel.js:1491 shell.js:1937
  "Poll with interrupts enabled", // cpanel.js:584
  "Add Game Controller", // cpanel.js:590
  "Select a game controller from the list below, and then click OK. If your controller does not appear in the list, click Add Other.", // cpanel.js:591
  "Game controllers:", // cpanel.js:592
  "Rudder/Pedals", // cpanel.js:597
  "Port:", // cpanel.js:598 cpanel.js:814
  "Gameport", // cpanel.js:598
  "Accessibility", // cpanel.js:610 cpanel.js:672
  "Always expand ALT text for images", // cpanel.js:610 cpanel.js:628
  "Move system caret with focus/selection changes", // cpanel.js:610 cpanel.js:628
  "Browsing", // cpanel.js:611
  "Disable script debugging", // cpanel.js:611 cpanel.js:625
  "Display a notification about every script error", // cpanel.js:611 cpanel.js:624
  "Enable folder view for FTP sites", // cpanel.js:611 cpanel.js:624
  "Enable page transitions", // cpanel.js:612
  "Notify when downloads complete", // cpanel.js:612
  "Reuse windows for launching shortcuts", // cpanel.js:612
  "Show friendly HTTP error messages", // cpanel.js:613
  "Show friendly URLs", // cpanel.js:613
  "Underline links", // cpanel.js:613
  "Use inline AutoComplete", // cpanel.js:613
  "Use smooth scrolling", // cpanel.js:614 cpanel.js:627
  "HTTP 1.1 settings", // cpanel.js:615
  "Use HTTP 1.1", // cpanel.js:615
  "Use HTTP 1.1 through proxy connections", // cpanel.js:615 cpanel.js:625
  "Multimedia", // cpanel.js:616
  "Play animations", // cpanel.js:616
  "Play sounds in web pages", // cpanel.js:616
  "Play videos in web pages", // cpanel.js:616
  "Show pictures", // cpanel.js:616
  "Smart image dithering", // cpanel.js:616
  "Printing", // cpanel.js:617
  "Print background colours and images", // cpanel.js:617 cpanel.js:626
  "Search from the Address bar", // cpanel.js:618 cpanel.js:762
  "Display results, and go to the most likely site", // cpanel.js:618 cpanel.js:629
  "Do not search from the Address bar", // cpanel.js:618 cpanel.js:629
  "Just display the results in the main window", // cpanel.js:619 cpanel.js:630 cpanel.js:633
  "Just go to the most likely site", // cpanel.js:619 cpanel.js:630
  "Security", // cpanel.js:620 cpanel.js:675
  "Check for publisher's certificate revocation", // cpanel.js:620
  "Do not save encrypted pages to disk", // cpanel.js:620 cpanel.js:626
  "Empty Temporary Internet Files folder when browser is closed", // cpanel.js:621 cpanel.js:627
  "Use SSL 2.0", // cpanel.js:621
  "Use SSL 3.0", // cpanel.js:621
  "Warn about invalid site certificates", // cpanel.js:622
  "Warn if changing between secure and not secure mode", // cpanel.js:622
  "Internet", // cpanel.js:636
  "This zone contains all Web sites you haven't placed in other zones", // cpanel.js:636
  "Local intranet", // cpanel.js:637
  "This zone contains all Web sites that are on your organisation's intranet.", // cpanel.js:637
  "Trusted sites", // cpanel.js:638
  "This zone contains Web sites that you trust not to damage your computer or data.", // cpanel.js:638
  "Restricted sites", // cpanel.js:639
  "This zone contains Web sites that could potentially damage your computer or data.", // cpanel.js:639
  "Low", // cpanel.js:640 cpanel.js:987 cplfx.js:1226
  "- Minimal safeguards and warning prompts are provided", // cpanel.js:640
  "- Most content is downloaded and run without prompts", // cpanel.js:640
  "- All active content can run", // cpanel.js:640
  "Medium-low", // cpanel.js:641
  "- Same as Medium without prompts", // cpanel.js:641
  "- Most content will be run without prompts", // cpanel.js:641
  "- Unsigned ActiveX controls will not be downloaded", // cpanel.js:641 cpanel.js:642
  "Medium", // cpanel.js:642 cpanel.js:987
  "- Safe browsing and still functional", // cpanel.js:642
  "- Prompts before downloading potentially unsafe content", // cpanel.js:642
  "High", // cpanel.js:643 cpanel.js:987 cplfx.js:1226
  "- The safest way to browse but also the least functional", // cpanel.js:643
  "- Less secure features are disabled", // cpanel.js:643
  "Internet Properties", // cpanel.js:646
  "Home page", // cpanel.js:648
  "You can change which page to use for your home page.", // cpanel.js:653
  "Address:", // cpanel.js:654 cpanel.js:814
  "Use Current", // cpanel.js:656
  "Use Default", // cpanel.js:657 cpanel.js:975
  "Use Blank", // cpanel.js:658
  "Temporary Internet files", // cpanel.js:659
  "Pages you view on the Internet are stored in a special folder for quick viewing later.", // cpanel.js:660
  "Delete Files...", // cpanel.js:661 cpanel.js:1789
  "Delete Files", // cpanel.js:662
  "Delete all files in the Temporary Internet Files folder?", // cpanel.js:662
  "Settings...", // cpanel.js:663 cpanel.js:712
  "History", // cpanel.js:664
  "The History folder contains links to pages you've visited, for quick access to recently viewed pages.", // cpanel.js:665
  "Days to keep pages in history:", // cpanel.js:666
  "Clear History", // cpanel.js:667
  "Internet Options", // cpanel.js:668 cpanel.js:1809
  "Are you sure you want to delete all items in your History folder?", // cpanel.js:668
  "Colours...", // cpanel.js:671
  "Colours", // cpanel.js:671 cpanel.js:1711
  "Fonts...", // cpanel.js:671
  "Fonts", // cpanel.js:671 shell.js:1983
  "Languages...", // cpanel.js:672
  "Language Preference", // cpanel.js:672
  "Accessibility...", // cpanel.js:672
  "Select a Web content zone to specify its security settings.", // cpanel.js:676
  "Security level for this zone", // cpanel.js:688
  "Custom Level...", // cpanel.js:698
  "Security Settings", // cpanel.js:698 cpanel2.js:534
  "Default Level", // cpanel.js:699
  "Content", // cpanel.js:707
  "Content Advisor", // cpanel.js:708 cpanel.js:711
  "Ratings help you control the Internet content that can be viewed on this computer.", // cpanel.js:709
  "Enable...", // cpanel.js:710
  "Content Advisor could not access the ratings file. The file may be missing or corrupted.", // cpanel.js:711
  "Certificates", // cpanel.js:713 cpanel.js:1526 cpanel.js:1526
  "Use certificates to positively identify yourself, certification authorities, and publishers.", // cpanel.js:714
  "Certificates...", // cpanel.js:715
  "Certificate Manager", // cpanel.js:715
  "Publishers...", // cpanel.js:715
  "Authenticode(tm) Security Technology", // cpanel.js:715
  "Personal information", // cpanel.js:716
  "AutoComplete stores previous entries and suggests matches for you.", // cpanel.js:717
  "AutoComplete...", // cpanel.js:718
  "AutoComplete Settings", // cpanel.js:718
  "CT Profile Assistant stores your personal information.", // cpanel.js:719
  "My Profile...", // cpanel.js:720
  "Connections", // cpanel.js:722
  "Use the Internet Connection Wizard to connect your computer to the Internet.", // cpanel.js:723
  "Setup...", // cpanel.js:724
  "Dial-up settings", // cpanel.js:725
  "Never dial a connection", // cpanel.js:732
  "Dial whenever a network connection is not present", // cpanel.js:732
  "Always dial my default connection", // cpanel.js:733
  "Set Default", // cpanel.js:734
  "Current:  None", // cpanel.js:735
  "Local Area Network (LAN) settings", // cpanel.js:736
  "LAN Settings...", // cpanel.js:737
  "Programs", // cpanel.js:739 cpanel2.js:141 cpanel2.js:243
  "Internet programs", // cpanel.js:740
  "You can specify which program Citrouille automatically uses for each Internet service.", // cpanel.js:741
  "HTML editor:", // cpanel.js:742
  "E-mail:", // cpanel.js:742
  "Newsgroups:", // cpanel.js:742
  "Internet call:", // cpanel.js:742
  "Calendar:", // cpanel.js:743
  "Contact list:", // cpanel.js:743
  "You can reset Citrouille Search defaults for home and search pages.", // cpanel.js:748
  "Reset Web Settings...", // cpanel.js:749
  "Reset Web Settings", // cpanel.js:750
  "You can reset your home and search pages to their defaults.", // cpanel.js:750
  "Citrouille Search should check to see whether it is the default browser", // cpanel.js:752
  "Settings:", // cpanel.js:755
  "Restore Defaults", // cpanel.js:778 shell.js:1886
  "These settings take effect the next time the browser starts.", // cpanel.js:783
  "Check for newer versions of stored pages:", // cpanel.js:788
  "Every visit to the page", // cpanel.js:790
  "Every time you start the browser", // cpanel.js:790
  "Automatically", // cpanel.js:791
  "Never", // cpanel.js:791 cpanel.js:1125 cpanel2.js:1176
  "Temporary Internet files folder", // cpanel.js:792
  "Current location:", // cpanel.js:793
  "Amount of disk space to use:", // cpanel.js:794
  "16 MB", // cpanel.js:795
  "Move Folder...", // cpanel.js:796
  "View Files...", // cpanel.js:796 cpanel.js:1789
  "View Objects...", // cpanel.js:797
  "Local Area Network (LAN) Settings", // cpanel.js:802
  "Automatic configuration", // cpanel.js:804
  "Automatic configuration may override manual settings. To ensure the use of manual settings, disable automatic configuration.", // cpanel.js:805
  "Automatically detect settings", // cpanel.js:806
  "Use automatic configuration script", // cpanel.js:807
  "Address", // cpanel.js:809 main.js:907
  "Proxy server", // cpanel.js:810
  "Use a proxy server", // cpanel.js:811
  "Advanced...", // cpanel.js:813 cpanel.js:1724 cpanel.js:1739
  "Keyboard Properties", // cpanel.js:823
  "Speed", // cpanel.js:824 cpanel.js:980
  "Character repeat", // cpanel.js:825
  "Repeat delay:", // cpanel.js:827 cplfx.js:1201
  "Long", // cpanel.js:828
  "Short", // cpanel.js:828
  "Repeat rate:", // cpanel.js:830 cplfx.js:1202
  "Slow", // cpanel.js:831 cpanel.js:934 cpanel.js:983
  "Click here and hold down a key to test repeat rate:", // cpanel.js:832
  "Cursor blink rate", // cpanel.js:835
  "Input Locales", // cpanel.js:851 regional.js:202 regional.js:323
  "Hardware", // cpanel.js:852 cpanel.js:993 cpanel.js:1272
  "Standard 101/102-Key PS/2 Keyboard", // cpanel.js:853 cpanel2.js:59
  "Keyboards", // cpanel.js:853 cpanel2.js:59
  "plugged into keyboard port", // cpanel.js:853
  "Devices:", // cpanel.js:860
  "Device Properties", // cpanel.js:865
  "Device status: This device is working properly.", // cpanel.js:867
  "Manufacturer: (Standard {0} types)", // cpanel.js:870
  "Device type:\t{0}", // cpanel.js:881
  "Manufacturer:\t(Standard {0} types)", // cpanel.js:881
  "Location:\t{0}", // cpanel.js:881 cpanel2.js:924
  "Device status", // cpanel.js:882
  "This device is working properly.", // cpanel.js:884 cpanel2.js:363
  "If you are having problems with this device, click Troubleshooter to start the troubleshooter.", // cpanel.js:884
  "Troubleshooter...", // cpanel.js:885
  "Device usage:", // cpanel.js:886
  "Use this device (enable)", // cpanel.js:887
  "Driver", // cpanel.js:888 cpanel2.js:565
  "Driver Provider:\t{0}", // cpanel.js:890
  "Driver Date:\tNot available", // cpanel.js:890
  "Driver Version:\t5.0", // cpanel.js:890
  "Digital Signer:\t{0}", // cpanel.js:890
  "Driver Details...", // cpanel.js:892
  "Uninstall", // cpanel.js:892 cpanel2.js:1029
  "Update Driver...", // cpanel.js:892
  "Normal Select", // cpanel.js:902 cpanel.js:923
  "Help Select", // cpanel.js:902
  "Working In Background", // cpanel.js:902
  "Busy", // cpanel.js:902
  "Precision Select", // cpanel.js:903
  "Text Select", // cpanel.js:903
  "Handwriting", // cpanel.js:903
  "Unavailable", // cpanel.js:903
  "Vertical Resize", // cpanel.js:904
  "Horizontal Resize", // cpanel.js:904
  "Diagonal Resize 1", // cpanel.js:904
  "Diagonal Resize 2", // cpanel.js:905
  "Move", // cpanel.js:905 fs.js:350 fs.js:417
  "Alternate Select", // cpanel.js:905
  "Link Select", // cpanel.js:905
  "Mouse Properties", // cpanel.js:911
  "Buttons", // cpanel.js:912
  "Button configuration", // cpanel.js:913
  "Right-handed", // cpanel.js:914
  "Left-handed", // cpanel.js:914
  "Left Button:", // cpanel.js:921
  "- Normal Select", // cpanel.js:921
  "- Normal Drag", // cpanel.js:921 cpanel.js:923
  "Right Button:", // cpanel.js:921
  "- Context Menu", // cpanel.js:921
  "- Special Drag", // cpanel.js:921 cpanel.js:922
  "Context Menu", // cpanel.js:922
  "Files and Folders", // cpanel.js:926
  "Single-click to open an item (point to select)", // cpanel.js:929 shell.js:1874
  "Double-click to open an item (single-click to select)", // cpanel.js:930 shell.js:1880
  "Double-click speed", // cpanel.js:931
  "Test area:", // cpanel.js:936 cplfx.js:1190 cplfx.js:1205
  "Pointers", // cpanel.js:946
  "Scheme", // cpanel.js:947
  "(None)", // cpanel.js:949 shell.js:954 shell.js:1661
  "Tarte Black (system scheme)", // cpanel.js:949
  "Tarte Inverted (system scheme)", // cpanel.js:949
  "Tarte Standard (extra large) (system scheme)", // cpanel.js:950
  "Tarte Standard (large) (system scheme)", // cpanel.js:950
  "Tarte Standard (system scheme)", // cpanel.js:951
  "Save As...", // cpanel.js:956 cpanel.js:1138 cpanel.js:1677
  "Customise:", // cpanel.js:957
  "Enable pointer shadow", // cpanel.js:975
  "Cursors", // cpanel.js:976
  "Motion", // cpanel.js:979
  "Adjust how fast your pointer moves", // cpanel.js:982
  "Acceleration", // cpanel.js:984
  "Adjust how much your pointer accelerates as you move it faster", // cpanel.js:986
  "Snap to default", // cpanel.js:989
  "Move pointer to the default button in dialog boxes", // cpanel.js:991
  "PS/2 Compatible Mouse", // cpanel.js:994 cpanel2.js:60
  "Mice and other pointing devices", // cpanel.js:994 cpanel2.js:60
  "plugged into PS/2 mouse port", // cpanel.js:994
  "Kanland", // cpanel.js:1006 cpanel.js:1007 cpanel.js:1010
  "My Location", // cpanel.js:1013 cpanel.js:1089
  "Phone And Modem Options", // cpanel.js:1017
  "Dialling Rules", // cpanel.js:1018
  "The list below shows the locations you have specified. Select the location from which you are dialling.", // cpanel.js:1019
  "Locations:", // cpanel.js:1020
  "Location", // cpanel.js:1021
  "Area Code", // cpanel.js:1021 cpanel.js:1104
  "Location from which you are dialling: {0}", // cpanel.js:1032
  "Phone and Modem Options", // cpanel.js:1035 cpanel.js:1112 cpanel.js:1813
  "Are you sure you want to delete the location \"{0}\"?", // cpanel.js:1035
  "New...", // cpanel.js:1038 cpanel.js:1105 cpanel.js:1470
  "Edit...", // cpanel.js:1040 cpanel.js:1105 cpanel.js:1470
  "Modems", // cpanel.js:1047
  "The following modems are installed:", // cpanel.js:1048
  "Modem", // cpanel.js:1049
  "Attached To", // cpanel.js:1049
  "Install New Modem", // cpanel.js:1054
  "Citrouille did not find a modem attached to this computer.", // cpanel.js:1054
  "The following telephony providers are installed on this computer:", // cpanel.js:1058
  "Providers:", // cpanel.js:1059
  "CT H.323 Telephony Service Provider", // cpanel.js:1060
  "NDIS Proxy TAPI Service Provider", // cpanel.js:1060
  "NDISWAN TAPI Service Provider", // cpanel.js:1060
  "TAPI Kernel-Mode Service Provider", // cpanel.js:1061
  "Unimodem 5 Service Provider", // cpanel.js:1061
  "Configure...", // cpanel.js:1065 cpanel.js:1171 cpanel2.js:570
  "What country/region are you in now?", // cpanel.js:1070
  "What area code (or city code) are you in now?", // cpanel.js:1072
  "If you need to specify a carrier code, what is it?", // cpanel.js:1074
  "If you dial a number to access an outside line, what is it?", // cpanel.js:1076
  "The phone system at this location uses:", // cpanel.js:1078
  "Tone dialling", // cpanel.js:1079
  "Pulse dialling", // cpanel.js:1079
  "Location Information", // cpanel.js:1084
  "Before you can make any phone or modem connections, Citrouille needs the following information about your current location.", // cpanel.js:1085
  "New Location", // cpanel.js:1095 cpanel.js:1096
  "Edit Location", // cpanel.js:1096
  "Location name:", // cpanel.js:1100
  "Area Code Rules", // cpanel.js:1102
  "This location has the area code rules shown below.", // cpanel.js:1103
  "Prefixes", // cpanel.js:1104
  "Calling Card", // cpanel.js:1106
  "Select the calling card you will use, or click New to add a different card.", // cpanel.js:1107
  "None (Direct Dial)", // cpanel.js:1108
  "You must type a name for this location.", // cpanel.js:1112
  "Home/Office Desk", // cpanel.js:1120
  "Portable/Laptop", // cpanel.js:1120
  "Presentation", // cpanel.js:1120
  "Always On", // cpanel.js:1121
  "Minimal Power Management", // cpanel.js:1121
  "Max Battery", // cpanel.js:1121
  "After 1 min", // cpanel.js:1122
  "After 2 mins", // cpanel.js:1122
  "After 3 mins", // cpanel.js:1122
  "After 5 mins", // cpanel.js:1122
  "After 10 mins", // cpanel.js:1122
  "After 15 mins", // cpanel.js:1123
  "After 20 mins", // cpanel.js:1123
  "After 25 mins", // cpanel.js:1123
  "After 30 mins", // cpanel.js:1123
  "After 45 mins", // cpanel.js:1123
  "After 1 hour", // cpanel.js:1124
  "After 2 hours", // cpanel.js:1124
  "After 3 hours", // cpanel.js:1124
  "After 4 hours", // cpanel.js:1124
  "After 5 hours", // cpanel.js:1124
  "Power Options Properties", // cpanel.js:1129
  "Power Schemes", // cpanel.js:1130
  "Select the power scheme with the most appropriate settings for this computer. Note that changing the settings below will modify the selected scheme.", // cpanel.js:1131
  "Power schemes", // cpanel.js:1132
  "Settings for {0} power scheme", // cpanel.js:1141
  "Turn off monitor:", // cpanel.js:1144
  "Turn off hard disks:", // cpanel.js:1144
  "System standby:", // cpanel.js:1145
  "Select the power-saving settings you want to use.", // cpanel.js:1148
  "Options", // cpanel.js:1149 cplfx.js:1160 help.js:366
  "Always show icon on the taskbar", // cpanel.js:1150
  "Prompt for password when computer goes off standby", // cpanel.js:1151
  "Hibernate", // cpanel.js:1153 cpanel.js:1155
  "When your computer hibernates, it stores whatever it has in memory on your hard disk and then shuts down. When your computer comes out of hibernation, it returns to its previous state.", // cpanel.js:1154
  "Enable hibernate support", // cpanel.js:1156
  "Disk space for hibernation", // cpanel.js:1157
  "Free disk space:\t\t{0} MB", // cpanel.js:1158
  "Disk space required to hibernate:\t{0} MB", // cpanel.js:1158
  "Advanced Power Management (APM) support is available on your computer. APM reduces the power consumption of your computer.", // cpanel.js:1161
  "Advanced Power Management", // cpanel.js:1162
  "Enable Advanced Power Management support", // cpanel.js:1163
  "Current power source:", // cpanel.js:1168
  "Estimated UPS runtime:", // cpanel.js:1168
  "Estimated UPS capacity:", // cpanel.js:1168
  "Battery condition:", // cpanel.js:1168
  "Details", // cpanel.js:1169
  "Manufacturer:\t(None)", // cpanel.js:1170
  "Model:\t\t(None)", // cpanel.js:1170
  "About...", // cpanel.js:1172 cpanel.js:1739
  "About UPS", // cpanel.js:1172
  "Uninterruptible Power Supply", // cpanel.js:1172 cpanel2.js:474
  "Select...", // cpanel.js:1173
  "UPS Selection", // cpanel.js:1174
  "There is no uninterruptible power supply connected to a serial port of this computer.", // cpanel.js:1174
  "Service status", // cpanel.js:1176
  "The UPS service is not running.", // cpanel.js:1177
  "Scanners and Cameras Properties", // cpanel.js:1187
  "Devices", // cpanel.js:1188 cpanel2.js:343
  "The following scanners or cameras are installed:", // cpanel.js:1189
  "Scanners and Cameras", // cpanel.js:1208 cpanel.js:1815
  "The device is not connected. Make sure it is plugged in and turned on, and then try again.", // cpanel.js:1208
  "Scanner and Camera Installation Wizard", // cpanel.js:1216 cpanel.js:1221 cpanel.js:1230
  "Welcome to the Scanner and Camera Installation Wizard", // cpanel.js:1218
  "This wizard helps you install a scanner, digital camera, or other image device.", // cpanel.js:1219
  "To continue, click Next.", // cpanel.js:1219 cpanel.js:1412 cpanel2.js:330
  "Select the manufacturer and model of your device.", // cpanel.js:1221
  "Manufacturer:", // cpanel.js:1224
  "Generic", // cpanel.js:1224 cpanel2.js:739
  "Model:", // cpanel.js:1225
  "Generic Scanner", // cpanel.js:1226 cpanel.js:1237 cpanel.js:1244
  "Generic Digital Camera", // cpanel.js:1226 cpanel.js:1237
  "Have Disk...", // cpanel.js:1228 cpanel2.js:741
  "Select the port your device is attached to.", // cpanel.js:1230
  "Available ports:", // cpanel.js:1231
  "Automatic port select", // cpanel.js:1232
  "Communications Port (COM1)", // cpanel.js:1232 cpanel2.js:63
  "Communications Port (COM2)", // cpanel.js:1233 cpanel2.js:63
  "Printer Port (LPT1)", // cpanel.js:1233 cpanel2.js:63
  "Type a name for this device.", // cpanel.js:1236
  "Name:", // cpanel.js:1239 shell.js:1483
  "Completing the Scanner and Camera Installation Wizard", // cpanel.js:1241
  "You have successfully completed the Scanner and Camera Installation Wizard.", // cpanel.js:1242
  "To close this wizard, click Finish.", // cpanel.js:1242 cpanel.js:1421 cpanel2.js:299
  "ASHBROW-7Q4K2M", // cpanel.js:1249
  "System Properties", // cpanel.js:1252
  "System:", // cpanel.js:1258
  "Registered to:", // cpanel.js:1258
  "Computer:", // cpanel.js:1258
  "x86 Family 6 Model 8 Stepping 3", // cpanel.js:1258 cpanel2.js:500
  "AT/AT COMPATIBLE", // cpanel.js:1258
  "{0} KB RAM", // cpanel.js:1258
  "Network Identification", // cpanel.js:1262 cpanel.js:1403 cpanel.js:1404
  "Citrouille uses the following information to identify your computer on the network.", // cpanel.js:1263
  "Full computer name:\t{0}.", // cpanel.js:1266
  "Workgroup:\t\t{0}", // cpanel.js:1266
  "To use the Network Identification Wizard to join a domain and create a local user, click Network ID.", // cpanel.js:1269
  "Network ID", // cpanel.js:1269
  "To rename this computer or join a domain, click Properties.", // cpanel.js:1270
  "Hardware Wizard", // cpanel.js:1273
  "The Hardware wizard helps you install hardware.", // cpanel.js:1274
  "Hardware Wizard...", // cpanel.js:1275
  "Device Manager", // cpanel.js:1276 cpanel2.js:449 cpanel2.js:528
  "The Device Manager lists all the hardware devices installed on your computer. Use the Device Manager to change the properties of any device.", // cpanel.js:1277
  "Driver Signing...", // cpanel.js:1278
  "Device Manager...", // cpanel.js:1278
  "Hardware Profiles", // cpanel.js:1279 cpanel.js:1439
  "Hardware profiles provide a way for you to set up and store different hardware configurations.", // cpanel.js:1280
  "Hardware Profiles...", // cpanel.js:1281
  "User Profiles", // cpanel.js:1283
  "User profiles contain desktop settings and other information related to your logon. A different profile can be created on each computer you use, or you can select a roaming profile that is the same on every computer you use.", // cpanel.js:1284
  "Profiles stored on this computer:", // cpanel.js:1285
  "Modified", // cpanel.js:1288
  "Local", // cpanel.js:1289
  "Change Type...", // cpanel.js:1296
  "Copy To...", // cpanel.js:1296
  "Performance", // cpanel.js:1299 cpanel2.js:645 cpanel2.js:646
  "Performance options control how applications use memory, which affects the speed of your computer.", // cpanel.js:1300
  "Performance Options...", // cpanel.js:1301
  "Environment Variables", // cpanel.js:1302 cpanel.js:1466
  "Environment variables tell your computer where to find certain types of information.", // cpanel.js:1303
  "Environment Variables...", // cpanel.js:1304
  "Startup and Recovery", // cpanel.js:1305 cpanel.js:1480
  "Startup and recovery options tell your computer how to start and what to do if an error causes your computer to stop.", // cpanel.js:1306
  "Startup and Recovery...", // cpanel.js:1307
  "Change Profile Type", // cpanel.js:1316
  "When {0} logs onto this computer, should the operating system use the roaming profile or just the locally cached copy of the roaming profile.", // cpanel.js:1317
  "Roaming profile", // cpanel.js:1319
  "Local profile", // cpanel.js:1319
  "Copy To", // cpanel.js:1332 cpanel.js:1342
  "Copy profile to", // cpanel.js:1333
  "Permitted to use", // cpanel.js:1336
  "The specified path is invalid.", // cpanel.js:1342
  "Error Copying File or Folder", // cpanel.js:1343 fs.js:200
  "Cannot copy NTUSER: The process cannot access the file because it is being used by another process.", // cpanel.js:1343
  "Browse for Folder", // cpanel.js:1359
  "Choose a folder:", // cpanel.js:1360
  "Administrators", // cpanel.js:1370 cpanel.js:1511 cpanel2.js:486
  "Backup Operators", // cpanel.js:1370 cpanel2.js:487
  "Guests", // cpanel.js:1370 cpanel2.js:488
  "Power Users", // cpanel.js:1370 cpanel2.js:489
  "Replicator", // cpanel.js:1370 cpanel2.js:490
  "Users", // cpanel.js:1370 cpanel.js:1506 cpanel2.js:483
  "Select User or Group", // cpanel.js:1371
  "In Folder", // cpanel.js:1373 shell.js:1065
  "Identification Changes", // cpanel.js:1381 cpanel.js:1396
  "You can change the name and the membership of this computer. Changes may affect access to network resources.", // cpanel.js:1383
  "Computer name:", // cpanel.js:1384
  "Full computer name:", // cpanel.js:1387
  "More...", // cpanel.js:1389
  "Member of", // cpanel.js:1390
  "Domain:", // cpanel.js:1391
  "Workgroup:", // cpanel.js:1391
  "The new computer name \"{0}\" contains characters that are not allowed, or is longer than 15 characters.", // cpanel.js:1396
  "Welcome to the {0} workgroup.", // cpanel.js:1403
  "You must restart this computer for the changes to take effect.", // cpanel.js:1404
  "Network Identification Wizard", // cpanel.js:1409 cpanel.js:1419
  "Welcome to the Network Identification Wizard", // cpanel.js:1411
  "This wizard helps you connect your computer to a network.", // cpanel.js:1412
  "Connecting to the Network", // cpanel.js:1414
  "How do you use this computer?", // cpanel.js:1414
  "Select the option that best describes your network:", // cpanel.js:1415
  "This computer is part of a business network, and I use it to connect to other computers at work", // cpanel.js:1417
  "This computer is for home use and is not part of a business network", // cpanel.js:1418
  "The computer is not connected to a network. Check that the network cable is plugged in, and then try again.", // cpanel.js:1419 cpanel2.js:716 cpanel2.js:1085
  "Completing the Network Identification Wizard", // cpanel.js:1420
  "You have successfully completed the Network Identification Wizard.", // cpanel.js:1421
  "Driver Signing Options", // cpanel.js:1427
  "During hardware installation, Citrouille might detect software that has not passed testing to verify its compatibility with Citrouille Tarte 2000.", // cpanel.js:1429
  "File signature verification", // cpanel.js:1430
  "Ignore - Install all files, regardless of file signature", // cpanel.js:1431
  "Warn - Display a message before installing an unsigned file", // cpanel.js:1432
  "Block - Prevent installation of unsigned files", // cpanel.js:1433
  "Administrator option", // cpanel.js:1434
  "Apply setting as system default", // cpanel.js:1435
  "You can set up hardware profiles for different hardware configurations. At startup, you can choose the profile you want to use.", // cpanel.js:1440
  "Available hardware profiles:", // cpanel.js:1441
  "Profile 1 (Current)", // cpanel.js:1442
  "Hardware profiles selection", // cpanel.js:1445
  "When Citrouille starts:", // cpanel.js:1446
  "Wait until I select a hardware profile", // cpanel.js:1448
  "Select the first profile listed if I don't select a profile in", // cpanel.js:1448
  "Performance Options", // cpanel.js:1454
  "Application response", // cpanel.js:1455
  "Optimise performance for:", // cpanel.js:1456
  "Applications", // cpanel.js:1457 shell.js:1208
  "Background services", // cpanel.js:1457
  "Virtual memory", // cpanel.js:1459
  "Total paging file size for all drive volumes:", // cpanel.js:1460
  "Virtual Memory", // cpanel.js:1461
  "Drive [Volume Label]\tPaging File Size (MB)", // cpanel.js:1461
  "User variables for {0}", // cpanel.js:1467
  "Variable", // cpanel.js:1468 cpanel.js:1472
  "Value", // cpanel.js:1468 cpanel.js:1472 cpanel2.js:498
  "System variables", // cpanel.js:1471
  "System startup", // cpanel.js:1482
  "Default operating system:", // cpanel.js:1483
  "\"{0}\" /fastdetect", // cpanel.js:1484
  "Display list of operating systems for", // cpanel.js:1485
  "System Failure", // cpanel.js:1486
  "Write an event to the system log", // cpanel.js:1487
  "Send an administrative alert", // cpanel.js:1488
  "Automatically reboot", // cpanel.js:1489
  "Write Debugging Information", // cpanel.js:1490
  "Small Memory Dump (64 KB)", // cpanel.js:1491
  "Kernel Memory Dump", // cpanel.js:1491
  "Complete Memory Dump", // cpanel.js:1492
  "Small Dump Directory:", // cpanel.js:1493
  "%TARTE%\\Minidump", // cpanel.js:1494
  "Overwrite any existing file", // cpanel.js:1495
  "Users and Passwords", // cpanel.js:1505 cpanel.js:1515 cpanel.js:1517
  "Use the list below to grant or deny users access to your computer, and to change passwords and other settings.", // cpanel.js:1508
  "Users must enter a user name and password to use this computer.", // cpanel.js:1509
  "Users for this computer:", // cpanel.js:1510
  "User Name", // cpanel.js:1511 cpanel2.js:502
  "Group", // cpanel.js:1511
  "This computer is set up for one user only.", // cpanel.js:1515
  "You cannot remove the user account you are currently logged on with.", // cpanel.js:1517
  "Password for {0}", // cpanel.js:1519
  "To change your password, press Ctrl-Alt-Del and select Change Password.", // cpanel.js:1521
  "Certificate Management", // cpanel.js:1524
  "Manage your passwords, certificates, and other identifiers.", // cpanel.js:1525
  "There are no certificates on this computer.", // cpanel.js:1526
  "Advanced user management", // cpanel.js:1527
  "Local Users and Groups can be used to perform advanced user management tasks.", // cpanel.js:1528
  "Secure Boot Settings", // cpanel.js:1530
  "Secure boot ensures that the Citrouille logon prompt appears only when you press Ctrl-Alt-Delete.", // cpanel.js:1531
  "Require users to press Ctrl-Alt-Delete before logging on", // cpanel.js:1532
  "User name:", // cpanel.js:1539 cplfx.js:1695 cplfx.js:1769
  "Full name:", // cpanel.js:1539
  "Description:", // cpanel.js:1539 cpanel2.js:277
  "Group Membership", // cpanel.js:1543
  "What level of access do you want to grant this user?", // cpanel.js:1544
  "Standard user (Power Users Group)", // cpanel.js:1546
  "Restricted user (Users Group)", // cpanel.js:1546
  "Other: Administrators", // cpanel.js:1546
  "Tarte Standard", // cpanel.js:1561 cplfx.js:48 cplfx.js:52
  "(CUT-13:00) Ainahanau Time : Ainahanau", // cpanel.js:1573
  "(CUT-12:00) Ainahanau Outpost Time : Ainahanau", // cpanel.js:1574
  "(CUT-11:00) Abaland Standard Time : Abaland", // cpanel.js:1575
  "(CUT-10:00) West Ditokian Time : Hokan Islands, Powles' Island, Tefania, Tetaari, Vosennac", // cpanel.js:1576
  "(CUT-09:00) Arany Islands Time : Nuteamryn", // cpanel.js:1577
  "(CUT-09:00) West Central Ditokian Time : Isesifoa, Marzon Islands, Nodavanua", // cpanel.js:1578
  "(CUT-08:00) East Central Ditokian Time : Fellnoro-Avantan Chiliadnesia, Karatan", // cpanel.js:1579
  "(CUT-08:00) Far Western Sakanese Time : Hunmea, Nuteamryn, Sirsenritkuni", // cpanel.js:1580
  "(CUT-07:00) Central Amryn Time : Nuteamryn", // cpanel.js:1581
  "(CUT-07:00) East Ditokian Time : Karatan, Tanahosi", // cpanel.js:1582
  "(CUT-07:00) West Mosiran Time : Mosira", // cpanel.js:1583
  "(CUT-06:00) Dagisland Mean Time : Dagisland", // cpanel.js:1584
  "(CUT-06:00) East Mosiran Time : Mosira", // cpanel.js:1585
  "(CUT-06:00) Endrovic Standard Time : Amargigurun, Nuteamryn", // cpanel.js:1586
  "(CUT-06:00) Soalangi Standard Time : Soalang", // cpanel.js:1587
  "(CUT-05:30) Akasoran Mean Time : Akasora, Nanpowan", // cpanel.js:1588
  "(CUT-05:00) Andakland Mean Time : Andakland, Continental Confederation", // cpanel.js:1589
  "(CUT-05:00) Angese Civil Time : Great Quan, Weilian", // cpanel.js:1590
  "(CUT-05:00) Chaidenlek Economic Time : Prathesmiksu", // cpanel.js:1591
  "(CUT-05:00) East Endrovic Standard Time : Amargigurun, Nuteamryn", // cpanel.js:1592
  "(CUT-05:00) Newkingsland Mean Time : Newkingsland", // cpanel.js:1593
  "(CUT-04:00) Manganian Standard Time : Mangania", // cpanel.js:1594
  "(CUT-04:00) Southwestern Sakanese Time : Fuinam, Henuland, Kaltaina, Prathesmiksu, Ukhiava", // cpanel.js:1595
  "(CUT-04:00) Vortopagan Standard Time : Asaria, Brunland, Cooldanning, Lanyde, Latoma, Looluen, Nova Lopan, Odelago, Steensen, Terrimine, Trallwng", // cpanel.js:1596
  "(CUT-03:45) Trans-Tsenkher Time : Fuinam, Zuungazar", // cpanel.js:1597
  "(CUT-03:00) Attraverso Standard Time : Attraverso Islands", // cpanel.js:1598
  "(CUT-03:00) Central Sakanese Standard Time : Bakatt, Marimaa, Salwav, Sava, Tangmon, Tanmoia, Thidanook, Ukhiava, Zuungazar", // cpanel.js:1599
  "(CUT-03:00) East Atinpan Time : Atinpania, Bachdan Islands, Quoccao, Trenia", // cpanel.js:1600
  "(CUT-03:00) West Kenyon Time : Kenyon Islands, South Kenyon Islands", // cpanel.js:1601
  "(CUT-02:30) Afanese Mean Time : Afanagi", // cpanel.js:1602
  "(CUT-02:00) Eastern Sakanese Standard Time : Apastara, Buravetia, Gotzmenistan, Gozetkara, Kansilnatu, Karanfold, Karudesa, Lanizemin, Majamina, Marimaa, Mattidesh, Nadhina, Nekotistan, Qorgastan, Saamarria, Vokanda, Zania", // cpanel.js:1603
  "(CUT-02:00) Wrightsland Mean Time : Wrightsland", // cpanel.js:1604
  "(CUT-01:00) Alittar Central Time : Gozetkara, Ilitaria, Jashastan, Mijinzeh, Six Sisters, Timakana", // cpanel.js:1605
  "(CUT-01:00) West Keronsari Mean Time : Cribuchel, Gioimoi, Owerchisia, Six Sisters, Visiwa", // cpanel.js:1606
  "(CUT-01:00) West Kontarian Standard Time : Fellnor-Avanta, Urumangan Kontaria", // cpanel.js:1607
  "(CUT-01:00) West Therundian Standard Time : Azaluria, Curonia, Jenensavez, Krenland, Krevocoll, Omarbat, Rystokia", // cpanel.js:1608
  "(CUT) Central West Mean Time : Bumen, Emasen, Jashastan, Kewelat, Six Sisters, Timakana", // cpanel.js:1609
  "(CUT) East Keronsari Mean Time : Cribuchel, Holmlund, Nottelapo, Owerchisia, Ropagungwa", // cpanel.js:1610
  "(CUT) East Kontarian Standard Time : Urumangan Kontaria", // cpanel.js:1611
  "(CUT) Therundian Standard Time : Ajaxgul, Avanta, Cunaria, El Puerto, Espatana, Fellnor, Kaganland, Kanland, Loxunterra, Pelerclore, Sanata, Santa Rossa, Subeny, Swanders, Vosennac", // cpanel.js:1612
  "(CUT+01:00) East Therundian Standard Time : Gwerinlur, Penia", // cpanel.js:1613
  "(CUT+01:00) West Panathran Standard Time : Anjab, Bwanai, Inunya, Jenisia, Kumabvazuva, Kwanza, Moradzar, Muburnyika, New Lendisi, Noyinha, Ragcul, Rio de Zafiro, Saga, Shinnan, Six Sisters, South Kupenya, Spinekia, Thaphakwe, Uratia, Xanda", // cpanel.js:1614
  "(CUT+01:30) Kupenyan Central Time : Kupenya", // cpanel.js:1615
  "(CUT+02:00) Central Panathran Standard Time : Abahodia, Abantokuomu, Agalur, Akhan, Azansiland, Blaland, Bonderland, Cidiama, Costa Acero, East Mubbanga, Ekuti Union, Eniya, Hather, Kantu, Lacaludo, Lavosuma, Moradzar, Mubbanga, Nahabatho, New Duncreig, Nuova Campania, Senga Island, Thaphakwe, Werikia", // cpanel.js:1616
  "(CUT+02:00) West Lusatean Time : Gwerinlur", // cpanel.js:1617
  "(CUT+03:00) East Lusatean Time : Gwerinlur", // cpanel.js:1618
  "(CUT+03:00) East Panathran Standard Time : Aldiocha, Gwerinlur, Hangoia, Voseni Hangoa", // cpanel.js:1619
  "(CUT+03:00) Saint Richard Island Time : Nunattiavak", // cpanel.js:1620
  "(CUT+03:00) Torre de Coina Time : Torre de Coina", // cpanel.js:1621
  "(CUT+04:00) Central Anatanic Time : Nunattiavak, Vaughan Islands", // cpanel.js:1622
  "(CUT+05:00) Narhammer Time : Nunattiavak", // cpanel.js:1623
  "(CUT+05:00) Vasetan Standard Time : Casalina, Dobranada, Hullet, Mellumren, New Levamart, Palatia", // cpanel.js:1624
  "(CUT+06:00) God Vind Mean Time : God Vind", // cpanel.js:1625
  "(CUT+06:00) Nye-Nord Fellnor Time : Nye Nord-Fellnor", // cpanel.js:1626
  "(CUT+07:00) Chevaho Time : Chevaho", // cpanel.js:1627
  "(CUT+07:00) Skogen Mean Time : Skogen Island", // cpanel.js:1628
  "(CUT+07:00) Skramstad Time : Nunattiavak", // cpanel.js:1629
  "(CUT+08:00) Hetland Island Time : Hetland Island", // cpanel.js:1630
  "(CUT+08:00) Los Pican Time : Los Picos", // cpanel.js:1631
  "(CUT+08:00) West Nunattiavaki Time : Nunattiavak", // cpanel.js:1632
  "(CUT+08:30) Arveland Standard Time : Arveland", // cpanel.js:1633
  "(CUT+09:00) Central Nunattiavaki Time : Nunattiavak", // cpanel.js:1634
  "(CUT+09:00) Mytosi Central Time : Mantrear, Rosombe, Saint Anne, Vackero", // cpanel.js:1635
  "(CUT+10:00) East Nunattiavaki Time : Nunattiavak", // cpanel.js:1636
  "(CUT+10:00) West Meridon Time : Agnarland, Dimuro, Nova Aheria, Tavociel, Yunkallpa", // cpanel.js:1637
  "(CUT+11:00) Central Meridon Time : Aoiwa, Athanasia, New Cona, Sukuishima", // cpanel.js:1638
  "(CUT+11:00) West Meridon Time : Giorgia, Shinchi", // cpanel.js:1639
  "(CUT+12:00) East Meridon Time : Tirgoyan", // cpanel.js:1640
  "(CUT+13:00) Ringanese Standard Time : Ringa", // cpanel.js:1641
  "3D Objects", // cpanel.js:1656 cplfx.js:78
  "Active Title Bar", // cpanel.js:1656 cplfx.js:78 cplfx.js:327
  "Active Window Border", // cpanel.js:1656 cplfx.js:78 cplfx.js:327
  "Application Background", // cpanel.js:1656 cplfx.js:79
  "Caption Buttons", // cpanel.js:1656 cplfx.js:328
  "Icon", // cpanel.js:1657 cplfx.js:328
  "Icon Spacing (Horizontal)", // cpanel.js:1657 cplfx.js:329
  "Icon Spacing (Vertical)", // cpanel.js:1657 cplfx.js:329
  "Inactive Title Bar", // cpanel.js:1657 cplfx.js:79 cplfx.js:330
  "Inactive Window Border", // cpanel.js:1657 cplfx.js:80 cplfx.js:330
  "Menu", // cpanel.js:1658 cplfx.js:80 cplfx.js:331
  "Message Box", // cpanel.js:1658 cpanel.js:1668 cplfx.js:80
  "Palette Title", // cpanel.js:1658 cplfx.js:331
  "Scrollbar", // cpanel.js:1658 cplfx.js:81 cplfx.js:332
  "Selected Items", // cpanel.js:1658 cplfx.js:81 cplfx.js:332
  "ToolTip", // cpanel.js:1658 cplfx.js:81 cplfx.js:332
  "Window", // cpanel.js:1658 cplfx.js:82
  "Appearance", // cpanel.js:1666
  "Inactive Window", // cpanel.js:1668
  "Active Window", // cpanel.js:1668
  "Normal", // cpanel.js:1668
  "Disabled", // cpanel.js:1668 cpanel2.js:539 cpanel2.js:539
  "Selected", // cpanel.js:1668
  "Window Text", // cpanel.js:1668
  "Message Text", // cpanel.js:1668
  "Scheme:", // cpanel.js:1676
  "Web", // cpanel.js:1684
  "Show Web content on my Active Desktop", // cpanel.js:1685
  "My Current Home Page", // cpanel.js:1686
  "Synchronise", // cpanel.js:1689
  "New Active Desktop Item", // cpanel.js:1690 main.js:683
  "There is no way onto the Internet from this machine yet.", // cpanel.js:1690
  "To make changes to desktop items, click Show Web content on my Active Desktop.", // cpanel.js:1691
  "Effects", // cpanel.js:1693
  "Desktop icons", // cpanel.js:1694
  "Visual effects", // cpanel.js:1697
  "Use transition effects for menus and tooltips", // cpanel.js:1698
  "Fade effect", // cpanel.js:1699
  "Scroll effect", // cpanel.js:1699
  "Smooth edges of screen fonts", // cpanel.js:1700
  "Use large icons", // cpanel.js:1701
  "Show icons using all possible colours", // cpanel.js:1702
  "Show window contents while dragging", // cpanel.js:1703
  "Hide keyboard navigation indicators until I use the Alt key", // cpanel.js:1704
  "Display:", // cpanel.js:1709
  "Default Monitor on Citrouille Video Adapter", // cpanel.js:1709
  "256 Colours", // cpanel.js:1712
  "High Colour (16 bit)", // cpanel.js:1712
  "True Colour (24 bit)", // cpanel.js:1712
  "Screen area", // cpanel.js:1714
  "Less", // cpanel.js:1720
  "More", // cpanel.js:1720
  "{0} by {1} pixels", // cpanel.js:1722
  "Citrouille Video Adapter", // cpanel.js:1725 cpanel2.js:54
  "Display adapters", // cpanel.js:1725 cpanel2.js:54
  "PCI bus 1, device 0, function 0", // cpanel.js:1725
  "Audio", // cpanel.js:1730
  "Sound Playback", // cpanel.js:1731
  "Sound Recording", // cpanel.js:1731
  "MIDI Music Playback", // cpanel.js:1731
  "Preferred device:", // cpanel.js:1736
  "CT GS Wavetable SW Synth", // cpanel.js:1737 cpanel.js:1739
  "Citrouille Sound Device", // cpanel.js:1737 cpanel.js:1745 cpanel2.js:64
  "Volume...", // cpanel.js:1738
  "About", // cpanel.js:1739 cpanel2.js:593
  "Use only preferred devices", // cpanel.js:1741
  "Audio Codecs", // cpanel.js:1744 cpanel2.js:64
  "Sound, video and game controllers", // cpanel.js:1744 cpanel.js:1745 cpanel.js:1746
  "on Media Control Devices", // cpanel.js:1744 cpanel.js:1746 cpanel.js:1747
  "PCI bus 0, device 11, function 0", // cpanel.js:1745
  "Legacy Audio Drivers", // cpanel.js:1746 cpanel2.js:64
  "Legacy Video Capture Devices", // cpanel.js:1747 cpanel2.js:65
  "Media Control Devices", // cpanel.js:1748 cpanel2.js:65
  "Video Codecs", // cpanel.js:1749 cpanel2.js:65
  "Time Zone", // cpanel.js:1753
  "Automatically adjust clock for daylight saving changes", // cpanel.js:1772
  "Offline Files", // cpanel.js:1778 cpanel.js:1789
  "Offline files let you work with network files when you are not connected to the network.", // cpanel.js:1779
  "Enable Offline Files", // cpanel.js:1780
  "Synchronise all offline files before logging off", // cpanel.js:1782
  "Enable reminders", // cpanel.js:1783
  "Display reminder balloons every", // cpanel.js:1784
  "Place shortcut to Offline Files folder on the desktop", // cpanel.js:1785
  "Amount of disk space to use for temporary offline files:", // cpanel.js:1786
  "{0}% of drive", // cpanel.js:1787
  "There are no offline files.", // cpanel.js:1789
  "Customises accessibility features for your computer.", // cpanel.js:1807
  "Adds, removes, and configures game controllers, such as joysticks and gamepads.", // cpanel.js:1808
  "Configures your Internet display and connection settings.", // cpanel.js:1809
  "Customises your keyboard settings, such as the cursor blink rate and the character repeat rate.", // cpanel.js:1810
  "Customises your mouse settings, such as the button configuration, double-click speed, mouse pointers, and motion speed.", // cpanel.js:1812
  "Configures your telephone dialling rules and modems.", // cpanel.js:1813
  "Power Options", // cpanel.js:1814
  "Configures energy-saving settings for your computer.", // cpanel.js:1814
  "Configures installed scanners and cameras.", // cpanel.js:1815
  "System", // cpanel.js:1816 cpanel2.js:576 shell.js:1155
  "Provides system information and changes environment settings.", // cpanel.js:1816
  "Manages users and passwords on this computer.", // cpanel.js:1817
  "The page cannot be displayed", // cpanel2.js:24
  "The page you are looking for is currently unavailable. The Web site might be experiencing technical difficulties, or you may need to adjust your browser settings.", // cpanel2.js:25
  "Please try the following:", // cpanel2.js:26
  "Click the Refresh button, or try again later.", // cpanel2.js:27
  "If you typed the page address in the Address bar, make sure that it is spelled correctly.", // cpanel2.js:28
  "To check your connection settings, click the Tools menu, and then click Internet Options. On the Connections tab, click Settings. The settings should match those provided by your local area network (LAN) administrator or Internet service provider (ISP).", // cpanel2.js:29
  "Some sites require 128-bit connection security. Click the Help menu and then click About Citrouille Search to determine what strength security you have installed.", // cpanel2.js:30
  "Click the Back button to try another link.", // cpanel2.js:31
  "Cannot find server or DNS Error", // cpanel2.js:32
  "Citrouille Search", // cpanel2.js:32
  "Cannot find server - Citrouille Search", // cpanel2.js:35
  "Computer", // cpanel2.js:52 cpanel2.js:452 cpanel2.js:513
  "Standard PC", // cpanel2.js:52
  "Disk drives", // cpanel2.js:53
  "Generic IDE Disk", // cpanel2.js:53
  "DVD/CD-ROM drives", // cpanel2.js:55
  "Generic CD-ROM Drive", // cpanel2.js:55
  "Floppy disk controllers", // cpanel2.js:56
  "Standard floppy disk controller", // cpanel2.js:56
  "Floppy disk drives", // cpanel2.js:57
  "Floppy disk drive", // cpanel2.js:57
  "IDE ATA/ATAPI controllers", // cpanel2.js:58
  "Primary IDE Channel", // cpanel2.js:58
  "Secondary IDE Channel", // cpanel2.js:58
  "Standard Dual Channel PCI IDE Controller", // cpanel2.js:58
  "Monitors", // cpanel2.js:61
  "Default Monitor", // cpanel2.js:61
  "Network adapters", // cpanel2.js:62 cpanel2.js:1012
  "PCI Fast Ethernet Adapter", // cpanel2.js:62 cpanel2.js:70
  "Ports (COM & LPT)", // cpanel2.js:63
  "System devices", // cpanel2.js:66
  "Direct memory access controller", // cpanel2.js:66
  "Numeric data processor", // cpanel2.js:66
  "PCI bus", // cpanel2.js:66
  "PCI standard host CPU bridge", // cpanel2.js:66
  "PCI standard ISA bridge", // cpanel2.js:67
  "Programmable interrupt controller", // cpanel2.js:67
  "System CMOS/real time clock", // cpanel2.js:67
  "System speaker", // cpanel2.js:68
  "System timer", // cpanel2.js:68
  "Add/Remove Programs", // cpanel2.js:104 cpanel2.js:156 cpanel2.js:1316
  "Citrouille cannot remove {0} while it is running. Close {1}, and then try again.", // cpanel2.js:104
  "Change or\nRemove\nPrograms", // cpanel2.js:162
  "Add New\nPrograms", // cpanel2.js:162
  "Add/Remove\nTarte\nComponents", // cpanel2.js:163
  "Currently installed programs:", // cpanel2.js:174
  "Sort by:", // cpanel2.js:174
  "Click here for support information.", // cpanel2.js:188
  "Used", // cpanel2.js:189
  "Last Used On", // cpanel2.js:190
  "To change this program or remove it from your computer, click Change/Remove.", // cpanel2.js:192
  "Change/Remove", // cpanel2.js:193
  "Confirm File Deletion", // cpanel2.js:200
  "Are you sure you want to remove {0} and all of its components?", // cpanel2.js:200
  "Remove Programs From Your Computer", // cpanel2.js:203
  "{0} was removed from your computer.", // cpanel2.js:203
  "Add a program from CD-ROM or floppy disk", // cpanel2.js:209
  "CD or Floppy", // cpanel2.js:210
  "To add a program from a CD-ROM or floppy disk, click CD or Floppy.", // cpanel2.js:211
  "Add programs from Citrouille", // cpanel2.js:214
  "Tarte Actualisation", // cpanel2.js:215 cpanel2.js:741
  "To add new Tarte features, device drivers, and system updates over the Internet, click Tarte Actualisation.", // cpanel2.js:216
  "Install Program From Floppy Disk or CD-ROM", // cpanel2.js:226 cpanel2.js:228
  "Insert the product's first installation floppy disk or CD-ROM, and then click Next.", // cpanel2.js:229
  "Run Installation Program", // cpanel2.js:237
  "If this is the correct installation program, click Finish. To start the automatic search again, click Back. To manually search for the installation program, click Browse.", // cpanel2.js:238
  "Citrouille was unable to locate the installation program. Click Back to try again, or Browse to search for the installation program manually.", // cpanel2.js:239
  "Open:", // cpanel2.js:240
  "Install Program", // cpanel2.js:248
  "Cannot find the file '{0}'. Make sure the path and file name are correct.", // cpanel2.js:248
  "Accessories and Utilities", // cpanel2.js:255 cpanel2.js:306
  "Includes Citrouille accessories and utilities for your computer.", // cpanel2.js:255
  "Indexing Service", // cpanel2.js:256 cpanel2.js:525
  "Enables indexing and fast searching of the contents of the files on your computer.", // cpanel2.js:256
  "Management and Monitoring Tools", // cpanel2.js:257
  "Includes tools for monitoring and improving network performance.", // cpanel2.js:257
  "Networking Services", // cpanel2.js:258
  "Contains a variety of specialised, network-related services and protocols.", // cpanel2.js:258
  "Other Network File and Print Services", // cpanel2.js:259
  "Shares files and printers on this computer with others on the network.", // cpanel2.js:259
  "Script Debugger", // cpanel2.js:260
  "Debugs scripts that run on web pages.", // cpanel2.js:260
  "Tarte Components Wizard", // cpanel2.js:261
  "Tarte Components", // cpanel2.js:263
  "You can add or remove components of Citrouille Tarte 2000.", // cpanel2.js:263
  "To add or remove a component, click the checkbox. A shaded box means that only part of the component will be installed. To see what's included in a component, click Details.", // cpanel2.js:264
  "Components:", // cpanel2.js:265
  "1.2 MB", // cpanel2.js:274
  "0.0 MB", // cpanel2.js:274
  "Total disk space required:", // cpanel2.js:278
  "Space available on disk:", // cpanel2.js:278
  "Details...", // cpanel2.js:278
  "This component has no parts that can be installed on this computer.", // cpanel2.js:279
  "Configuring Components", // cpanel2.js:283
  "Setup is making the configuration changes you requested.", // cpanel2.js:283
  "Please wait while Setup configures the components.", // cpanel2.js:284
  "Completed.", // cpanel2.js:295
  "Completing the Tarte Components Wizard", // cpanel2.js:298
  "You have successfully completed the Tarte Components Wizard.", // cpanel2.js:299
  "To add or remove a component, click the check box. A shaded box means that only part of the component will be installed. To see what's included in a component, click Details.", // cpanel2.js:307
  "Subcomponents of Accessories and Utilities:", // cpanel2.js:308
  "Add/Remove Hardware Wizard", // cpanel2.js:327 cpanel2.js:376
  "Welcome to the Add/Remove Hardware Wizard", // cpanel2.js:329
  "This wizard helps you add, remove, unplug, and troubleshoot your hardware.", // cpanel2.js:330
  "Choose a Hardware Task", // cpanel2.js:332
  "Which hardware task do you want to perform?", // cpanel2.js:332
  "Select the hardware task you want to perform, and then click Next.", // cpanel2.js:333
  "Add/Troubleshoot a device", // cpanel2.js:335
  "Uninstall/Unplug a device", // cpanel2.js:335
  "Choose this option if you are adding a new device to your computer or are having problems getting a device working.", // cpanel2.js:337
  "Choose this option to uninstall a device or to prepare the computer to unplug a device.", // cpanel2.js:339
  "Choose a Hardware Device", // cpanel2.js:341
  "Which hardware device are you having problems with?", // cpanel2.js:341
  "The following hardware is already installed on your computer. If you are having problems with one of these devices, select the device, and then click Next.", // cpanel2.js:342
  "If you are attempting to add a device and it is not shown below, select Add a new device, and then click Next.", // cpanel2.js:342
  "Add a new device", // cpanel2.js:344
  "Find New Hardware", // cpanel2.js:348
  "Citrouille can also detect hardware that is not Plug and Play compatible.", // cpanel2.js:348
  "When Citrouille detects new hardware, it checks the current settings for the device and installs the correct driver.", // cpanel2.js:349
  "Do you want Citrouille to search for your new hardware?", // cpanel2.js:349
  "Yes, search for new hardware", // cpanel2.js:350
  "No, I want to select the hardware from a list", // cpanel2.js:350
  "Hardware Type", // cpanel2.js:353
  "What type of hardware do you want to install?", // cpanel2.js:353
  "Select the type of hardware you want to install.", // cpanel2.js:354
  "Hardware types:", // cpanel2.js:355
  "Found New Hardware", // cpanel2.js:359
  "The wizard did not find any new hardware on your computer.", // cpanel2.js:360
  "Completing the Add/Remove Hardware Wizard", // cpanel2.js:362
  "You have selected the following hardware device:", // cpanel2.js:363
  "Choose a Removal Task", // cpanel2.js:365
  "You can either permanently uninstall a device or temporarily unplug a device.", // cpanel2.js:365
  "Select the removal task you want to perform, and then click Next.", // cpanel2.js:366
  "Uninstall a device", // cpanel2.js:367
  "Unplug/Eject a device", // cpanel2.js:367
  "Installed Devices on Your Computer", // cpanel2.js:370
  "You can select the device you want to uninstall.", // cpanel2.js:370
  "Select the device you want to uninstall, and then click Next.", // cpanel2.js:371
  "Citrouille cannot uninstall {0} because the computer needs it to run.", // cpanel2.js:376
  "Unplug/Eject Devices", // cpanel2.js:379
  "There are no devices on this computer that can be unplugged or ejected.", // cpanel2.js:380
  "&Action", // cpanel2.js:396
  "&Choose Columns...", // cpanel2.js:398
  "C&ustomise...", // cpanel2.js:399
  "There are no items to show in this view.", // cpanel2.js:431 cpanel2.js:434
  "Date", // cpanel2.js:452 regional.js:322 rundean.js:128
  "Time", // cpanel2.js:452 regional.js:321 shell.js:1536
  "Source", // cpanel2.js:452
  "Category", // cpanel2.js:452
  "Event", // cpanel2.js:452
  "User", // cpanel2.js:452 cpanel2.js:513 cpanel2.js:575
  "Information", // cpanel2.js:454
  "N/A", // cpanel2.js:454 cpanel2.js:455
  "Warning", // cpanel2.js:455
  "Tcpip", // cpanel2.js:455
  "Event Viewer", // cpanel2.js:457 cpanel2.js:643 cpanel2.js:643
  "Application Log", // cpanel2.js:458
  "Security Log", // cpanel2.js:459
  "System Log", // cpanel2.js:460
  "Alerter", // cpanel2.js:465
  "Notifies selected users and computers of administrative alerts.", // cpanel2.js:465
  "Manual", // cpanel2.js:465 cpanel2.js:473 cpanel2.js:474
  "Computer Browser", // cpanel2.js:466
  "Maintains an up-to-date list of computers on your network.", // cpanel2.js:466
  "Started", // cpanel2.js:466 cpanel2.js:467 cpanel2.js:468
  "Automatic", // cpanel2.js:466 cpanel2.js:467 cpanel2.js:468
  "DHCP Client", // cpanel2.js:467
  "Manages network configuration by registering and updating IP addresses.", // cpanel2.js:467
  "Event Log", // cpanel2.js:468
  "Logs event messages issued by programs and Citrouille.", // cpanel2.js:468
  "Plug and Play", // cpanel2.js:469
  "Manages device installation and configuration.", // cpanel2.js:469
  "Print Spooler", // cpanel2.js:470
  "Loads files to memory for later printing.", // cpanel2.js:470
  "Remote Procedure Call (RPC)", // cpanel2.js:471
  "Provides the endpoint mapper and other miscellaneous RPC services.", // cpanel2.js:471
  "Task Scheduler", // cpanel2.js:472
  "Enables a program to run at a designated time.", // cpanel2.js:472
  "Telnet", // cpanel2.js:473
  "Allows a remote user to log on to the system and run console programs.", // cpanel2.js:473
  "Manages an uninterruptible power supply connected to the computer.", // cpanel2.js:474
  "Workstation", // cpanel2.js:475
  "Provides network connections and communications.", // cpanel2.js:475
  "Services", // cpanel2.js:477 cpanel2.js:651 cpanel2.js:651
  "Description", // cpanel2.js:477 cpanel2.js:483 cpanel2.js:485
  "Startup Type", // cpanel2.js:477
  "Log On As", // cpanel2.js:477
  "LocalSystem", // cpanel2.js:478
  "Local Users and Groups", // cpanel2.js:482 cpanel2.js:529
  "Full Name", // cpanel2.js:483
  "Groups", // cpanel2.js:485
  "Administrators have complete and unrestricted access to the computer/domain", // cpanel2.js:486
  "Backup Operators can override security restrictions for the sole purpose of backing up or restoring files", // cpanel2.js:487
  "Guests have the same access as members of the Users group by default", // cpanel2.js:488
  "Power Users possess most administrative powers with some restrictions", // cpanel2.js:489
  "Supports file replication in a domain", // cpanel2.js:490
  "Users are prevented from making accidental or intentional system-wide changes", // cpanel2.js:491
  "CD-ROM Disc", // cpanel2.js:494
  "Computer Management", // cpanel2.js:495 cpanel2.js:641
  "Computer Management (Local)", // cpanel2.js:495
  "System Tools", // cpanel2.js:496 extra.txt
  "System Information", // cpanel2.js:498
  "Item", // cpanel2.js:498 regional.js:217
  "OS Name", // cpanel2.js:499
  "OS Manufacturer", // cpanel2.js:499
  "System Name", // cpanel2.js:499
  "Processor", // cpanel2.js:500
  "Citrouille Directory", // cpanel2.js:500
  "System Directory", // cpanel2.js:501
  "Locale", // cpanel2.js:501
  "Total Physical Memory", // cpanel2.js:502
  "Performance Logs and Alerts", // cpanel2.js:504 cpanel2.js:648
  "Counter Logs", // cpanel2.js:505 cpanel2.js:648
  "Comment", // cpanel2.js:505 cpanel2.js:507 cpanel2.js:508
  "Log File Type", // cpanel2.js:505 cpanel2.js:507
  "Log File Name", // cpanel2.js:505 cpanel2.js:507
  "System Overview", // cpanel2.js:506
  "This sample log provides an overview of system performance.", // cpanel2.js:506
  "Binary File", // cpanel2.js:506
  "Trace Logs", // cpanel2.js:507 cpanel2.js:649
  "Alerts", // cpanel2.js:508 cpanel2.js:649
  "Shared Folders", // cpanel2.js:509
  "Shares", // cpanel2.js:510
  "Shared Folder", // cpanel2.js:510
  "Shared Path", // cpanel2.js:510
  "# Client Redirections", // cpanel2.js:510
  "ADMIN$", // cpanel2.js:511
  "Tarte", // cpanel2.js:511 cpanel2.js:511 cpanel2.js:512
  "Remote Admin", // cpanel2.js:511
  "Default share", // cpanel2.js:511
  "IPC$", // cpanel2.js:512
  "Remote IPC", // cpanel2.js:512
  "Sessions", // cpanel2.js:513
  "Open Files", // cpanel2.js:513 cpanel2.js:514
  "Open File", // cpanel2.js:514
  "Accessed By", // cpanel2.js:514
  "# Locks", // cpanel2.js:514
  "Storage", // cpanel2.js:517
  "Disk Management", // cpanel2.js:518
  "Volume", // cpanel2.js:518 cpanel2.js:520 main.js:1149
  "Layout", // cpanel2.js:518 cpanel2.js:835
  "File System", // cpanel2.js:518 cpanel2.js:520
  "Partition", // cpanel2.js:519
  "Basic", // cpanel2.js:519
  "Healthy (System)", // cpanel2.js:519
  "Disk Defragmenter", // cpanel2.js:520
  "Session Status", // cpanel2.js:520
  "Logical Drives", // cpanel2.js:522
  "Removable Storage", // cpanel2.js:523
  "Services and Applications", // cpanel2.js:524
  "WMI Control", // cpanel2.js:525
  "Policy", // cpanel2.js:533
  "Local Setting", // cpanel2.js:533
  "Effective Setting", // cpanel2.js:533
  "Local Security Settings", // cpanel2.js:534
  "Account Policies", // cpanel2.js:535
  "Password Policy", // cpanel2.js:536
  "Enforce password history", // cpanel2.js:537
  "Maximum password age", // cpanel2.js:537
  "Minimum password age", // cpanel2.js:538
  "Minimum password length", // cpanel2.js:538
  "Passwords must meet complexity requirements", // cpanel2.js:539
  "Store password using reversible encryption for all users in the domain", // cpanel2.js:540
  "Account Lockout Policy", // cpanel2.js:541
  "Account lockout duration", // cpanel2.js:542
  "Not defined", // cpanel2.js:542 cpanel2.js:542 cpanel2.js:543
  "Account lockout threshold", // cpanel2.js:542
  "Reset account lockout counter after", // cpanel2.js:543
  "Local Policies", // cpanel2.js:544
  "Audit Policy", // cpanel2.js:545
  "Audit account logon events", // cpanel2.js:545
  "Audit account management", // cpanel2.js:545
  "Audit directory service access", // cpanel2.js:546
  "Audit logon events", // cpanel2.js:546
  "Audit object access", // cpanel2.js:546
  "Audit policy change", // cpanel2.js:546
  "Audit privilege use", // cpanel2.js:546
  "Audit process tracking", // cpanel2.js:547
  "Audit system events", // cpanel2.js:547
  "No auditing", // cpanel2.js:547 cpanel2.js:547
  "User Rights Assignment", // cpanel2.js:548
  "Access this computer from the network", // cpanel2.js:549
  "Everyone,Administrators", // cpanel2.js:549 cpanel2.js:549
  "Change the system time", // cpanel2.js:550
  "Log on locally", // cpanel2.js:550
  "{0},Administrators", // cpanel2.js:550 cpanel2.js:550
  "Shut down the system", // cpanel2.js:551
  "Security Options", // cpanel2.js:552
  "Do not display last user name in logon screen", // cpanel2.js:553
  "Message title for users attempting to log on", // cpanel2.js:554
  "Message text for users attempting to log on", // cpanel2.js:554
  "Public Key Policies", // cpanel2.js:555
  "Encrypted Data Recovery Agents", // cpanel2.js:555
  "IP Security Policies on Local Machine", // cpanel2.js:556
  "Policy Assigned", // cpanel2.js:556
  "Client (Respond Only)", // cpanel2.js:557
  "Communicate normally (unsecured).", // cpanel2.js:557
  "Secure Server (Require Security)", // cpanel2.js:557
  "For all IP traffic, always require security.", // cpanel2.js:557
  "Server (Request Security)", // cpanel2.js:558
  "For all IP traffic, always request security.", // cpanel2.js:558
  "{0} data sources:", // cpanel2.js:564
  "ODBC Data Source Administrator", // cpanel2.js:569 cpanel2.js:574
  "No ODBC drivers that can make a data source are installed.", // cpanel2.js:569
  "An ODBC {0} data source stores information about how to connect to the indicated data provider.", // cpanel2.js:572
  "User DSN", // cpanel2.js:575
  "System DSN", // cpanel2.js:576
  "File DSN", // cpanel2.js:577
  "File", // cpanel2.js:577 cpanel2.js:580 cpanel2.js:595
  "Drivers", // cpanel2.js:578
  "ODBC Drivers that are installed on your system:", // cpanel2.js:579
  "Version", // cpanel2.js:580 cpanel2.js:595 cpanel2.js:1232
  "Company", // cpanel2.js:580
  "CT Text Driver (*.txt; *.csv)", // cpanel2.js:580 cpanel2.js:591
  "ODBCJT32.DLL", // cpanel2.js:580
  "Tracing", // cpanel2.js:583
  "When to trace", // cpanel2.js:584
  "Don't trace", // cpanel2.js:586
  "All the time", // cpanel2.js:586
  "One-time only", // cpanel2.js:586
  "Log file Path:", // cpanel2.js:587
  "Connection Pooling", // cpanel2.js:589
  "Connection Pooling Timeout:", // cpanel2.js:590
  "Pool Timeout", // cpanel2.js:591
  "ODBC Core Components:", // cpanel2.js:594
  "ODBC Driver Manager", // cpanel2.js:595
  "ODBC32.DLL", // cpanel2.js:595
  "ODBC Administrator", // cpanel2.js:596
  "ODBCAD32.EXE", // cpanel2.js:596
  "ODBC Control Panel", // cpanel2.js:596
  "ODBCCP32.CPL", // cpanel2.js:596
  "Select one of the following options:", // cpanel2.js:604
  "0) Quit this application", // cpanel2.js:604
  "1) List the current users", // cpanel2.js:604
  "2) Terminate a user session ...", // cpanel2.js:604
  "3) Display / change registry settings ...", // cpanel2.js:604
  "4) Start Service", // cpanel2.js:604
  "5) Stop Service", // cpanel2.js:604
  "Type an option number [0 - 5] to select that option:", // cpanel2.js:604
  "Telnet Server Administration", // cpanel2.js:606 cpanel2.js:652
  "Telnet Server Admin", // cpanel2.js:610
  "There are no users connected.", // cpanel2.js:620 cpanel2.js:623
  "The Telnet service is already running.", // cpanel2.js:621
  "The Telnet service was started successfully.", // cpanel2.js:621
  "The Telnet service was stopped successfully.", // cpanel2.js:622
  "The Telnet service is not started.", // cpanel2.js:622
  "Invalid option.", // cpanel2.js:624
  "Component Services", // cpanel2.js:633 cpanel2.js:634 cpanel2.js:635
  "Console Root", // cpanel2.js:634 cpanel2.js:646
  "Computers", // cpanel2.js:635
  "COM+ Applications", // cpanel2.js:636
  "COM+ Utilities", // cpanel2.js:637
  "IIS Utilities", // cpanel2.js:637
  "System Application", // cpanel2.js:637
  "Distributed Transaction Coordinator", // cpanel2.js:638
  "Data Sources (ODBC)", // cpanel2.js:642
  "Event Viewer (Local)", // cpanel2.js:643
  "Local Security Policy", // cpanel2.js:644
  "System Monitor", // cpanel2.js:647
  "No counters are being displayed. To add counters, click the Add button on the System Monitor toolbar.", // cpanel2.js:647
  "Services (Local)", // cpanel2.js:651
  "Add Printer", // cpanel2.js:662 cpanel2.js:916
  "Starts the Add Printer Wizard, which helps you install a printer.", // cpanel2.js:663
  "Documents: {0}", // cpanel2.js:666
  "Status: {0}", // cpanel2.js:666 cpanel2.js:986 cpanel2.js:1112
  "Model: {0}", // cpanel2.js:666
  "Error", // cpanel2.js:666 cpanel2.js:924
  "Ready", // cpanel2.js:666 cpanel2.js:924
  "Set as De&fault Printer", // cpanel2.js:676
  "Printing Pr&eferences...", // cpanel2.js:677
  "Pa&use Printing", // cpanel2.js:678
  "Cancel All Documents", // cpanel2.js:679
  "S&haring...", // cpanel2.js:680
  "Use Printer Offline", // cpanel2.js:681
  "Printers", // cpanel2.js:690 cpanel2.js:894 cpanel2.js:1322
  "Are you sure you want to delete the printer {0}?", // cpanel2.js:690
  "LPT1:", // cpanel2.js:702 cpanel2.js:727 cpanel2.js:875
  "Generic / Text Only", // cpanel2.js:702 cpanel2.js:740
  "Add Printer Wizard", // cpanel2.js:704 cpanel2.js:716 cpanel2.js:735
  "Welcome to the Add Printer Wizard", // cpanel2.js:705
  "This wizard helps you install a printer or make printer connections.", // cpanel2.js:706
  "Local or Network Printer", // cpanel2.js:708
  "Is the printer attached to your computer?", // cpanel2.js:708
  "If the printer is directly attached to your computer, click Local printer. If it is attached to another computer, or directly to the network, click Network printer.", // cpanel2.js:709
  "Local printer", // cpanel2.js:711
  "Network printer", // cpanel2.js:711
  "Automatically detect and install my Plug and Play printer", // cpanel2.js:713
  "New Printer Detection", // cpanel2.js:719
  "Citrouille is detecting and installing new Plug and Play printers.", // cpanel2.js:719
  "The wizard was unable to detect any Plug and Play printers.", // cpanel2.js:720
  "To install a printer manually, click Next.", // cpanel2.js:720
  "Select the Printer Port", // cpanel2.js:722
  "Computers communicate with printers through ports.", // cpanel2.js:722
  "Select the port you want your printer to use. If the port is not listed, you can create a new port.", // cpanel2.js:723
  "Use the following port:", // cpanel2.js:725
  "Create a new port:", // cpanel2.js:725
  "Printer Port", // cpanel2.js:727 cpanel2.js:727 cpanel2.js:727
  "LPT2:", // cpanel2.js:727 cpanel2.js:875
  "LPT3:", // cpanel2.js:727 cpanel2.js:875
  "COM1:", // cpanel2.js:727 cpanel2.js:875
  "Serial Port", // cpanel2.js:727 cpanel2.js:728 cpanel2.js:728
  "COM2:", // cpanel2.js:728 cpanel2.js:875
  "COM3:", // cpanel2.js:728 cpanel2.js:875
  "COM4:", // cpanel2.js:728 cpanel2.js:875
  "FILE:", // cpanel2.js:728 cpanel2.js:875 cpanel2.js:878
  "Print to File", // cpanel2.js:728 cpanel2.js:878
  "Port", // cpanel2.js:729 cpanel2.js:820
  "Printer", // cpanel2.js:729
  "Local Port", // cpanel2.js:732
  "Type:", // cpanel2.js:733
  "The manufacturer and model determine which printer to use.", // cpanel2.js:735
  "Select the manufacturer and model of your printer. If your printer came with an installation disk, click Have Disk. If your printer is not listed, consult your printer documentation for a compatible printer.", // cpanel2.js:736
  "Manufacturers:", // cpanel2.js:739
  "Printers:", // cpanel2.js:740
  "Name Your Printer", // cpanel2.js:743
  "You must assign a name for this printer.", // cpanel2.js:743
  "Supply a name for this printer. Some programs do not support server and printer name combinations of more than 31 characters.", // cpanel2.js:744
  "{0} (Copy {1})", // cpanel2.js:745
  "Printer name:", // cpanel2.js:746
  "Do you want your Tarte-based programs to use this printer as the default printer?", // cpanel2.js:749
  "The printer name is invalid.", // cpanel2.js:755
  "A printer named {0} already exists. Type a different name.", // cpanel2.js:756
  "Printer Sharing", // cpanel2.js:758
  "You can share this printer with other network users.", // cpanel2.js:758
  "Indicate whether you want this printer to be available to other users. If you share this printer, you must provide a share name.", // cpanel2.js:759
  "Do not share this printer", // cpanel2.js:761
  "Share as:", // cpanel2.js:761
  "Print Test Page", // cpanel2.js:766 cpanel2.js:863
  "To confirm that the printer is installed properly, you can print a test page.", // cpanel2.js:766
  "Do you want to print a test page?", // cpanel2.js:767
  "Completing the Add Printer Wizard", // cpanel2.js:770
  "You have successfully completed the Add Printer Wizard.", // cpanel2.js:771
  "You specified the following printer settings:", // cpanel2.js:771
  "Name:\t\t{0}", // cpanel2.js:772
  "Share name:\t{0}", // cpanel2.js:772
  "Port:\t\t{0}", // cpanel2.js:772
  "Model:\t\t{0}", // cpanel2.js:772
  "Default:\t\t{0}", // cpanel2.js:772
  "Test page:\t{0}", // cpanel2.js:772
  "<Not Shared>", // cpanel2.js:772
  "Test Page", // cpanel2.js:782 cpanel2.js:863
  "A test page is now being sent to the printer. Depending on the speed of your printer, it may take a minute or two before the page is printed.", // cpanel2.js:783
  "The test page briefly demonstrates the printer's ability to print graphics and text, and it provides technical information about the printer driver.", // cpanel2.js:783
  "Troubleshoot", // cpanel2.js:784 cpanel2.js:784
  "Printers Folder", // cpanel2.js:799
  "There was an error writing to {0} for the document {1}: The device is not connected.", // cpanel2.js:799
  "Do you want to retry or cancel the job?", // cpanel2.js:799
  "Retry", // cpanel2.js:800 shell.js:650 shell.js:651
  "&Printer", // cpanel2.js:811
  "&Document", // cpanel2.js:812
  "&Pause", // cpanel2.js:812
  "&Resume", // cpanel2.js:812
  "Res&tart", // cpanel2.js:813
  "&Cancel", // cpanel2.js:813
  "Document Name", // cpanel2.js:820
  "Owner", // cpanel2.js:820
  "Submitted", // cpanel2.js:820
  "Error - Printing", // cpanel2.js:825
  "1 KB", // cpanel2.js:825
  "{0} document(s) in queue", // cpanel2.js:826
  "{0} Printing Preferences", // cpanel2.js:834
  "Orientation", // cpanel2.js:837 cpanel2.js:959
  "Portrait", // cpanel2.js:837 cpanel2.js:959
  "Landscape", // cpanel2.js:837 cpanel2.js:959
  "Page Order", // cpanel2.js:838
  "Front to Back", // cpanel2.js:838
  "Back to Front", // cpanel2.js:838
  "Pages Per Sheet:", // cpanel2.js:839
  "Paper/Quality", // cpanel2.js:841
  "Tray Selection", // cpanel2.js:842
  "Paper Source:", // cpanel2.js:843
  "Automatically Select", // cpanel2.js:843 cpanel2.js:957
  "Location:", // cpanel2.js:857
  "Comment:", // cpanel2.js:858
  "Model:\t{0}", // cpanel2.js:860
  "Features", // cpanel2.js:861
  "Colour: No", // cpanel2.js:862
  "Double-sided: No", // cpanel2.js:862
  "Staple: No", // cpanel2.js:862
  "Speed: Unknown", // cpanel2.js:862
  "Maximum resolution: Unknown", // cpanel2.js:862
  "Printing Preferences...", // cpanel2.js:863
  "Sharing", // cpanel2.js:865
  "You can share this printer with other users on your network. To enable sharing for this printer, click Shared as.", // cpanel2.js:867
  "Not shared", // cpanel2.js:868
  "Shared as:", // cpanel2.js:868
  "Ports", // cpanel2.js:871
  "Print to the following port(s). Documents will print to the first free checked port.", // cpanel2.js:873
  "Add Port...", // cpanel2.js:880
  "Delete Port", // cpanel2.js:880
  "Configure Port...", // cpanel2.js:880
  "Always available", // cpanel2.js:883
  "Available from", // cpanel2.js:883
  "Priority:", // cpanel2.js:885
  "Driver:", // cpanel2.js:886
  "New Driver...", // cpanel2.js:886
  "Spool print documents so program finishes printing faster", // cpanel2.js:888
  "Print directly to the printer", // cpanel2.js:889
  "A printer named {0} already exists.", // cpanel2.js:894
  "Select Printer", // cpanel2.js:911
  "Status:\t{0}", // cpanel2.js:924
  "Comment:\t{0}", // cpanel2.js:924
  "Print to file", // cpanel2.js:929
  "Preferences", // cpanel2.js:930
  "Find Printer...", // cpanel2.js:931
  "Find Printers", // cpanel2.js:931
  "The computer is not connected to a network.", // cpanel2.js:931
  "Page Range", // cpanel2.js:934
  "All", // cpanel2.js:935
  "Selection", // cpanel2.js:935
  "Current Page", // cpanel2.js:935
  "Pages:", // cpanel2.js:935
  "Enter either a single page number or a single page range. For example, 5-12", // cpanel2.js:937
  "Number of copies:", // cpanel2.js:939
  "Collate", // cpanel2.js:940
  "Page Setup", // cpanel2.js:952
  "Paper", // cpanel2.js:955
  "Letter", // cpanel2.js:956
  "Legal", // cpanel2.js:956
  "Source:", // cpanel2.js:957
  "Margins (millimeters)", // cpanel2.js:960
  "Left:", // cpanel2.js:961
  "Right:", // cpanel2.js:961
  "Top:", // cpanel2.js:962
  "Bottom:", // cpanel2.js:962
  "Header:", // cpanel2.js:964
  "Footer:", // cpanel2.js:964
  "Page &p", // cpanel2.js:964
  "Printer...", // cpanel2.js:966
  "Local Area Connection", // cpanel2.js:978
  "Network cable unplugged", // cpanel2.js:980
  "Make New Connection", // cpanel2.js:983
  "Connects to another computer, to the Internet, or to a private network.", // cpanel2.js:984
  "LAN Connection", // cpanel2.js:986
  "Type: LAN Connection", // cpanel2.js:986
  "Stat&us", // cpanel2.js:988
  "En&able", // cpanel2.js:988
  "Disa&ble", // cpanel2.js:988
  "Connection name:", // cpanel2.js:998
  "A connection name cannot contain any of the following characters:", // cpanel2.js:1002
  "Connect using:", // cpanel2.js:1010
  "PCI bus 0, device 9, function 0", // cpanel2.js:1012
  "Components checked are used by this connection:", // cpanel2.js:1013
  "Client for Citrouille Networks", // cpanel2.js:1015
  "Allows your computer to access resources on a Citrouille network.", // cpanel2.js:1015
  "File and Printer Sharing for Citrouille Networks", // cpanel2.js:1016
  "Allows other computers to access resources on your computer using a Citrouille network.", // cpanel2.js:1016
  "Internet Protocol (TCP/IP)", // cpanel2.js:1017
  "Transmission Control Protocol/Internet Protocol. The default wide area network protocol that provides communication across diverse interconnected networks.", // cpanel2.js:1017
  "Install...", // cpanel2.js:1028
  "Select Network Component Type", // cpanel2.js:1028
  "All the network components on this machine are installed.", // cpanel2.js:1028
  "Show icon in taskbar when connected", // cpanel2.js:1031
  "Internet Protocol (TCP/IP) Properties", // cpanel2.js:1037
  "You can get IP settings assigned automatically if your network supports this capability. Otherwise, you need to ask your network administrator for the appropriate IP settings.", // cpanel2.js:1040
  "Obtain an IP address automatically", // cpanel2.js:1041
  "Use the following IP address:", // cpanel2.js:1041
  "IP address:", // cpanel2.js:1044
  "Subnet mask:", // cpanel2.js:1044
  "Default gateway:", // cpanel2.js:1044
  "Obtain DNS server address automatically", // cpanel2.js:1046
  "Use the following DNS server addresses:", // cpanel2.js:1046
  "Preferred DNS server:", // cpanel2.js:1049
  "Alternate DNS server:", // cpanel2.js:1049
  "TCP/IP Error", // cpanel2.js:1062
  "You must enter an IP address.", // cpanel2.js:1062
  "Network Connection Wizard", // cpanel2.js:1068 cpanel2.js:1085
  "Welcome to the Network Connection Wizard", // cpanel2.js:1069
  "Using this wizard you can create a connection to other computers and networks, enabling applications such as e-mail, Web browsing, file sharing, and printing.", // cpanel2.js:1070
  "Network Connection Type", // cpanel2.js:1072
  "You can choose the type of network connection you want to create, based on your network configuration and your networking needs.", // cpanel2.js:1072
  "Dial-up to private network", // cpanel2.js:1074
  "Connect using my phone line (modem or ISDN).", // cpanel2.js:1074
  "Dial-up to the Internet", // cpanel2.js:1075
  "Connect to the Internet through a phone line (modem or ISDN).", // cpanel2.js:1075
  "Connect to a private network through the Internet", // cpanel2.js:1076
  "Create a Virtual Private Network (VPN) connection or 'tunnel' through the Internet.", // cpanel2.js:1076
  "Accept incoming connections", // cpanel2.js:1077
  "Let other computers connect to mine by phone line, the Internet, or direct cable.", // cpanel2.js:1077
  "Connect directly to another computer", // cpanel2.js:1078
  "Connect using my serial, parallel, or infrared port.", // cpanel2.js:1078
  "There is no modem installed on this computer. To install a modem, open Phone and Modem Options in Control Panel.", // cpanel2.js:1086
  "Select a Device", // cpanel2.js:1089
  "This is the device that will be used to make the connection.", // cpanel2.js:1089
  "Select a device:", // cpanel2.js:1090
  "Direct Parallel (LPT1)", // cpanel2.js:1091
  "Communications cable between two computers (COM1)", // cpanel2.js:1091
  "Completing the Network Connection Wizard", // cpanel2.js:1093
  "The connection needs a cable between this computer and the other one before it can be used.", // cpanel2.js:1094
  "Daily", // cpanel2.js:1105
  "Weekly", // cpanel2.js:1105
  "Monthly", // cpanel2.js:1105
  "One time only", // cpanel2.js:1105
  "When my computer starts", // cpanel2.js:1105
  "When I log on", // cpanel2.js:1106
  "Add Scheduled Task", // cpanel2.js:1108
  "Starts the Scheduled Task Wizard.", // cpanel2.js:1109
  "Schedule: {0}", // cpanel2.js:1112
  "Next Run Time: {0}", // cpanel2.js:1112
  "Last Run Time: {0}", // cpanel2.js:1112
  "&Run", // cpanel2.js:1115
  "&End Task", // cpanel2.js:1115
  "Are you sure you want to send \"{0}\" to the Recycle Bin?", // cpanel2.js:1117
  "Run at system startup", // cpanel2.js:1125
  "Run at user logon", // cpanel2.js:1126
  "At {0} {1}, starting {2}", // cpanel2.js:1127
  "every day", // cpanel2.js:1127
  "every week", // cpanel2.js:1127
  "every month", // cpanel2.js:1127
  "At system startup", // cpanel2.js:1182
  "At logon", // cpanel2.js:1183
  "Could not start", // cpanel2.js:1190
  "Scheduled Task Wizard", // cpanel2.js:1226 cpanel2.js:1230 cpanel2.js:1239
  "Welcome to the Scheduled Task Wizard", // cpanel2.js:1227
  "This wizard helps you schedule a task for Citrouille to perform, such as running a program at a time that is convenient for you.", // cpanel2.js:1228
  "Click Next to continue.", // cpanel2.js:1228
  "Click the program you want Citrouille to run.", // cpanel2.js:1230
  "To see more programs, click Browse.", // cpanel2.js:1231
  "Application", // cpanel2.js:1232 fs.js:783
  "Type a name for this task.", // cpanel2.js:1239
  "Perform this task:", // cpanel2.js:1241
  "You must type a name for the task.", // cpanel2.js:1244
  "Select the time and day you want this task to start.", // cpanel2.js:1247
  "Start time:", // cpanel2.js:1249 cpanel2.js:1289
  "Start date:", // cpanel2.js:1250 cpanel2.js:1290
  "Enter the name and password of a user. The task will run as if it were started by that user.", // cpanel2.js:1252
  "Enter the user name:", // cpanel2.js:1254
  "Enter the password:", // cpanel2.js:1257
  "Confirm password:", // cpanel2.js:1258
  "If a password is not entered, scheduled tasks might not run.", // cpanel2.js:1259
  "The passwords you typed do not match.", // cpanel2.js:1260
  "You have successfully scheduled the following task:", // cpanel2.js:1261
  "Open advanced properties for this task when I click Finish.", // cpanel2.js:1264
  "Click Finish to add this task to your Tarte schedule.", // cpanel2.js:1265
  "Task", // cpanel2.js:1278 shell.js:1209
  "Run:", // cpanel2.js:1280
  "Start in:", // cpanel2.js:1282
  "Comments:", // cpanel2.js:1283
  "Run as:", // cpanel2.js:1285
  "Set password...", // cpanel2.js:1285
  "Enabled (scheduled task runs at specified time)", // cpanel2.js:1286
  "Schedule", // cpanel2.js:1287
  "Schedule Task:", // cpanel2.js:1289
  "Scheduled Task Completed", // cpanel2.js:1292
  "Delete the task if it is not scheduled to run again.", // cpanel2.js:1293
  "Stop the task if it runs for:", // cpanel2.js:1294
  "hour(s)", // cpanel2.js:1294
  "Power Management", // cpanel2.js:1295
  "Don't start the task if the computer is running on batteries.", // cpanel2.js:1296
  "Installs and removes programs and Tarte components.", // cpanel2.js:1316
  "Add/Remove Hardware", // cpanel2.js:1317
  "Installs, removes, and troubleshoots hardware.", // cpanel2.js:1317
  "Administrative Tools", // cpanel2.js:1318
  "Configures administrative settings for your computer.", // cpanel2.js:1318
  "Network and Dial-up Connections", // cpanel2.js:1320
  "Connects to other computers, networks, and the Internet.", // cpanel2.js:1320
  "Adds, removes, and changes settings for printers.", // cpanel2.js:1322
  "Scheduled Tasks", // cpanel2.js:1324
  "Schedules computer tasks to run automatically.", // cpanel2.js:1324
  "Brick", // cplfx.js:26 cplfx.js:147
  "Desert", // cplfx.js:27 cplfx.js:148
  "Eggplant", // cplfx.js:28 cplfx.js:149
  "High Contrast #1", // cplfx.js:29 cplfx.js:152
  "High Contrast #2", // cplfx.js:30 cplfx.js:155
  "High Contrast Black", // cplfx.js:31 cplfx.js:158
  "High Contrast White", // cplfx.js:32 cplfx.js:161
  "Lilac", // cplfx.js:33 cplfx.js:163
  "Maple", // cplfx.js:34 cplfx.js:164
  "Marine (high colour)", // cplfx.js:35 cplfx.js:165
  "Plum (high colour)", // cplfx.js:36 cplfx.js:166
  "Pumpkin (large)", // cplfx.js:37 cplfx.js:167
  "Rainy Day", // cplfx.js:38 cplfx.js:168
  "Red, White, and Blue (VGA)", // cplfx.js:39 cplfx.js:169
  "Rose", // cplfx.js:40 cplfx.js:171
  "Rose (large)", // cplfx.js:41 cplfx.js:170
  "Slate", // cplfx.js:42 cplfx.js:172
  "Spruce", // cplfx.js:43 cplfx.js:173
  "Storm (VGA)", // cplfx.js:44 cplfx.js:174
  "Tarte Classic", // cplfx.js:45 cplfx.js:179
  "Teal (VGA)", // cplfx.js:49 cplfx.js:175
  "Wheat", // cplfx.js:50 cplfx.js:176
  "High Contrast #1 (extra large)", // cplfx.js:150
  "High Contrast #1 (large)", // cplfx.js:151
  "High Contrast #2 (extra large)", // cplfx.js:153
  "High Contrast #2 (large)", // cplfx.js:154
  "High Contrast Black (extra large)", // cplfx.js:156
  "High Contrast White (extra large)", // cplfx.js:159
  "High Contrast White (large)", // cplfx.js:160
  "Lilac (large)", // cplfx.js:162
  "Tarte Classic (extra large)", // cplfx.js:177
  "Tarte Classic (large)", // cplfx.js:178
  "Tarte Standard (extra large)", // cplfx.js:180
  "Tarte Standard (large)", // cplfx.js:181
  "Microsoft Sans Serif", // cplfx.js:184 cplfx.js:221
  "Times New Roman", // cplfx.js:184
  "Small Fonts", // cplfx.js:184
  "Item:", // cplfx.js:366
  "Colour 1:", // cplfx.js:367
  "Colour 2:", // cplfx.js:367
  "Colour:", // cplfx.js:395
  "Other...", // cplfx.js:706
  "Colour", // cplfx.js:719
  "Recycle Bin (full)", // cplfx.js:766
  "Recycle Bin (empty)", // cplfx.js:766
  "Change Icon", // cplfx.js:789
  "%SystemRoot%\\System\\shell32.dll", // cplfx.js:791
  "Current icon:", // cplfx.js:794
  "Change Icon...", // cplfx.js:822
  "Default Icon", // cplfx.js:829
  "Monitor Settings", // cplfx.js:934
  "Your desktop has been reconfigured. Do you want to keep these settings?", // cplfx.js:935
  "Reverting in {0} seconds.", // cplfx.js:939
  "The keyboard shortcut to turn on StickyKeys is to press the SHIFT key 5 times.", // cplfx.js:1087
  "The keyboard shortcut to turn on FilterKeys is to hold down the right SHIFT key for 8 seconds.", // cplfx.js:1088
  "The keyboard shortcut to turn on ToggleKeys is to hold down the NUM LOCK key for 5 seconds.", // cplfx.js:1089
  "The keyboard shortcut to turn on High Contrast is to press left ALT, left SHIFT, and PRINT SCREEN at the same time.", // cplfx.js:1090
  "The keyboard shortcut to turn on MouseKeys is to press left ALT, left SHIFT, and NUM LOCK at the same time.", // cplfx.js:1091
  "You are about to turn on StickyKeys. StickyKeys lets you press the SHIFT, CTRL, or ALT key by pressing one key at a time.", // cplfx.js:1094
  "You are about to turn on FilterKeys. FilterKeys makes your keyboard ignore brief or repeated keystrokes and slows down the repeat rate.", // cplfx.js:1095
  "You are about to turn on ToggleKeys. ToggleKeys plays a tone when you press CAPS LOCK, NUM LOCK, or SCROLL LOCK.", // cplfx.js:1096
  "You are about to turn on High Contrast. High Contrast changes the colours and fonts on your screen to make them easier to read.", // cplfx.js:1097
  "You are about to turn on MouseKeys. MouseKeys lets you move the pointer with the numeric keypad.", // cplfx.js:1098
  "To keep StickyKeys on, click OK. To cancel StickyKeys, click Cancel. To change the settings for StickyKeys, click Settings.", // cplfx.js:1101
  "To keep FilterKeys on, click OK. To cancel FilterKeys, click Cancel. To change the settings for FilterKeys, click Settings.", // cplfx.js:1102
  "To keep ToggleKeys on, click OK. To cancel ToggleKeys, click Cancel. To change the settings for ToggleKeys, click Settings.", // cplfx.js:1103
  "To keep High Contrast on, click OK. To cancel High Contrast, click Cancel. To change the settings for High Contrast, click Settings.", // cplfx.js:1104
  "To keep MouseKeys on, click OK. To cancel MouseKeys, click Cancel. To change the settings for MouseKeys, click Settings.", // cplfx.js:1105
  "Keyboard shortcut", // cplfx.js:1151
  "Use shortcut", // cplfx.js:1153
  "Settings for StickyKeys", // cplfx.js:1158
  "The shortcut for StickyKeys is: Press the SHIFT key five times.", // cplfx.js:1159
  "Press modifier key twice to lock", // cplfx.js:1161
  "Turn StickyKeys off if two keys are pressed at once", // cplfx.js:1162
  "Make sounds when modifier key is pressed", // cplfx.js:1164
  "Show StickyKeys status on screen", // cplfx.js:1165
  "Settings for FilterKeys", // cplfx.js:1169
  "The shortcut for FilterKeys is: Hold down right SHIFT for eight seconds.", // cplfx.js:1171
  "Filter options", // cplfx.js:1172
  "Ignore repeated keystrokes", // cplfx.js:1173
  "Ignore quick keystrokes and slow down the repeat rate", // cplfx.js:1173
  "Click and type here to test FilterKeys settings:", // cplfx.js:1176
  "Beep when keys pressed or accepted", // cplfx.js:1179
  "Show FilterKey status on screen", // cplfx.js:1180
  "Advanced Settings for FilterKeys", // cplfx.js:1186 cplfx.js:1196
  "BounceKeys", // cplfx.js:1188
  "Ignore keystrokes repeated faster than:", // cplfx.js:1189
  "RepeatKeys", // cplfx.js:1198
  "No keyboard repeat", // cplfx.js:1199
  "Slow down keyboard repeat rates", // cplfx.js:1199
  "SlowKeys", // cplfx.js:1203
  "Keys must be held down for:", // cplfx.js:1204
  "Settings for ToggleKeys", // cplfx.js:1210
  "The shortcut for ToggleKeys is: Hold down NUM LOCK for five seconds.", // cplfx.js:1211
  "Settings for High Contrast", // cplfx.js:1215
  "The shortcut for High Contrast is: Press left ALT+left SHIFT+PRINT SCREEN.", // cplfx.js:1216
  "High Contrast appearance scheme", // cplfx.js:1217
  "Your current appearance scheme is:", // cplfx.js:1218
  "Settings for MouseKeys", // cplfx.js:1223
  "The shortcut for MouseKeys is: Press left ALT+left SHIFT+NUM LOCK.", // cplfx.js:1224
  "Pointer speed", // cplfx.js:1225
  "Top speed:", // cplfx.js:1226
  "Acceleration:", // cplfx.js:1227
  "Hold down Ctrl to speed up and Shift to slow down", // cplfx.js:1228
  "On", // cplfx.js:1229
  "Off", // cplfx.js:1229
  "Use MouseKeys when NUM LOCK is:", // cplfx.js:1230
  "Show MouseKey status on screen", // cplfx.js:1231
  "Settings for SerialKeys", // cplfx.js:1235
  "Serial port:", // cplfx.js:1236
  "Baud rate:", // cplfx.js:1237
  "Settings for SoundSentry", // cplfx.js:1441
  "Choose the visual warning:", // cplfx.js:1442
  "Flash active caption bar", // cplfx.js:1444
  "Flash active window", // cplfx.js:1444
  "Flash desktop", // cplfx.js:1445
  "AC power", // cplfx.js:1554
  "&Adjust Power Properties", // cplfx.js:1574
  "Citrouille Security", // cplfx.js:1670
  "Logon Information", // cplfx.js:1671
  "You are logged on as {0}.", // cplfx.js:1672
  "Logon Date: {0}", // cplfx.js:1673
  "Use the Task Manager to close an application that is not responding.", // cplfx.js:1674
  "Lock Computer", // cplfx.js:1676
  "Log Off...", // cplfx.js:1679
  "Shut Down...", // cplfx.js:1680
  "Change Password...", // cplfx.js:1681
  "Change Password", // cplfx.js:1691 cplfx.js:1702 cplfx.js:1706
  "{0} (this computer)", // cplfx.js:1694
  "Log on to:", // cplfx.js:1695
  "Old Password:", // cplfx.js:1695
  "New Password:", // cplfx.js:1695
  "Confirm New Password:", // cplfx.js:1695
  "The user name or old password is incorrect. Letters in passwords must be typed using the correct case.", // cplfx.js:1702
  "The passwords you typed do not match. Type the same password in both text boxes.", // cplfx.js:1706
  "Your password has been changed.", // cplfx.js:1712
  "Computer Locked", // cplfx.js:1750
  "This computer is in use and has been locked.", // cplfx.js:1754
  "Only {0} or an administrator can unlock this computer.", // cplfx.js:1755
  "Press Ctrl-Alt-Delete to unlock this computer.", // cplfx.js:1756
  "Unlock Computer", // cplfx.js:1763 cplfx.js:1776
  "This computer is in use and has been locked. Only {0} or an administrator can unlock this computer.", // cplfx.js:1766
  "Password:", // cplfx.js:1769 cplfx.js:1855
  "The password is incorrect. Please retype your password. Letters in passwords must be typed using the correct case.", // cplfx.js:1777
  "The computer is locked. Only {0} or an administrator can unlock this computer.", // cplfx.js:1778
  "Please wait...", // cplfx.js:1820
  "Saving your settings...", // cplfx.js:1821
  "Welcome to Citrouille", // cplfx.js:1840
  "Press Ctrl-Alt-Delete to begin.", // cplfx.js:1843
  "Requiring users to press Ctrl-Alt-Delete before logging on helps keep your password secure.", // cplfx.js:1845
  "Log On to Citrouille", // cplfx.js:1852
  "Shutdown...", // cplfx.js:1861
  "Logon Message", // cplfx.js:1874
  "The system could not log you on. Make sure your User name and domain are correct, then type your password again. Letters in passwords must be typed using the correct case.", // cplfx.js:1878
  "3½ Floppy (A:)", // fs.js:25 shell.js:234 shell.js:711
  "Compact Disc (D:)", // fs.js:25
  "Local Disk ({0})", // fs.js:53
  "Error Deleting File or Folder", // fs.js:199
  "Error Renaming File or Folder", // fs.js:199
  "Error Moving File or Folder", // fs.js:200
  "Error Creating File or Folder", // fs.js:201
  "Error Restoring File or Folder", // fs.js:201
  "You must type a filename.", // fs.js:204
  "A filename cannot contain any of the following characters:", // fs.js:205
  "Cannot delete {0}: {1}", // fs.js:210
  "Cannot rename {0}: {1}", // fs.js:210
  "Cannot move {0}: {1}", // fs.js:210
  "Cannot copy {0}: {1}", // fs.js:211
  "Cannot create {0}: {1}", // fs.js:211
  "Cannot restore {0}: {1}", // fs.js:211
  "Make sure the disk is not full or write-protected and that the file is not currently in use.", // fs.js:215
  "It is being used by another person or program.", // fs.js:216
  "Close any programs that might be using the file and try again.", // fs.js:216
  "There is not enough free disk space.", // fs.js:218
  "Delete one or more files to free disk space, and then try again.", // fs.js:218
  "The destination folder is a subfolder of the source folder.", // fs.js:219
  "A file with the name you specified already exists. Specify a different file name.", // fs.js:220
  "&Undo {0}", // fs.js:317
  "New Folder", // fs.js:464
  "New Text Document.txt", // fs.js:465
  "New Taperlettre Document.doc", // fs.js:466
  "Shortcut to {0}", // fs.js:722
  "Compiled HTML Help file", // fs.js:777
  "CT-DOS Batch File", // fs.js:779
  "Configuration Settings", // fs.js:780
  "Setup Information", // fs.js:782
  "Application Extension", // fs.js:784
  "Device Driver", // fs.js:785
  "System File", // fs.js:786
  "DAT File", // fs.js:787
  "TrueType Font File", // fs.js:788
  "MP3 Audio", // fs.js:790
  "PNG Image", // fs.js:792
  "GIF Image", // fs.js:793
  "JPEG Image", // fs.js:794 fs.js:795
  "File Folder", // fs.js:840
  "{0} File", // fs.js:869
  "Notes", // help.js:15
  "Introducing Citrouille Tarte 2000", // help.js:232
  "Files and folders", // help.js:233
  "Citrouille Help", // help.js:265 help.js:336 help.js:476
  "Cannot find the file {0}.", // help.js:265
  "Show &Tabs", // help.js:331
  "Hide &Tabs", // help.js:331
  "&Back", // help.js:332
  "&Forward", // help.js:333
  "&Home", // help.js:334
  "Hide", // help.js:363 help.js:575
  "Forward", // help.js:365
  "Contents", // help.js:380
  "Index", // help.js:388
  "Type in the keyword to find:", // help.js:389 help.js:447
  "Search", // help.js:446
  "List Topics", // help.js:449
  "Select topic to display:", // help.js:452
  "No topics found.", // help.js:476
  "Related Topics", // help.js:556
  "Show", // help.js:575
  "Help", // help.js:622 main.js:1584
  "Active Des&ktop", // main.js:672
  "&Show Web Content", // main.js:673
  "Show Desktop &Icons", // main.js:674
  "&Lock Desktop Items", // main.js:678
  "S&ynchronise", // main.js:679
  "&Customise My Desktop...", // main.js:681
  "&New Desktop Item...", // main.js:682
  "The computer is not connected to the Internet.", // main.js:683
  "Links", // main.js:917
  "Cannot find '{0}'. Make sure the path or Internet address is correct.", // main.js:937
  "&Address", // main.js:942
  "&Links", // main.js:943
  "&Desktop", // main.js:944
  "&Quick Launch", // main.js:945
  "&New Toolbar...", // main.js:951
  "New Toolbar", // main.js:958 main.js:965
  "Choose a folder, or type an Internet address:", // main.js:959
  "Cannot find '{0}'.", // main.js:965
  "&Open Volume Controls", // main.js:1000
  "&Adjust Audio Properties", // main.js:1001
  "&Adjust Date/Time", // main.js:1025
  "E&xplore", // main.js:1038 shell.js:96 shell.js:111
  "S&earch...", // main.js:1039 shell.js:97 shell.js:112
  "&Toolbars", // main.js:1051
  "&Cascade Windows", // main.js:1053
  "Tile Windows &Horizontally", // main.js:1054
  "Tile Windows &Vertically", // main.js:1055
  "&Minimise All Windows", // main.js:1056
  "Tas&k Manager...", // main.js:1060
  "Taskbar and Start Menu Properties", // main.js:1072
  "Always on top", // main.js:1077
  "Show clock", // main.js:1077
  "Mute", // main.js:1198
  "Volume: muted", // main.js:1217
  "Volume: {0}%", // main.js:1218
  "Today: {0}", // main.js:1329
  "(Empty)", // main.js:1392 main.js:1394
  "&My Documents", // main.js:1421
  "&Programs", // main.js:1464
  "F&avourites", // main.js:1466
  "&Documents", // main.js:1468
  "&Settings", // main.js:1469
  "&Control Panel", // main.js:1470
  "&Network and Dial-up Connections", // main.js:1471
  "&Printers", // main.js:1472
  "&Folder Options...", // main.js:1473
  "&Taskbar && Start Menu...", // main.js:1474
  "&Find", // main.js:1476
  "&Files or Folders...", // main.js:1477
  "&Computer...", // main.js:1479
  "&Run...", // main.js:1482
  "&Log Off Citrouille...", // main.js:1484
  "Sh&ut Down...", // main.js:1485
  "Run", // main.js:1520 main.js:1540
  "Type the name of a program:", // main.js:1525
  "Cannot find \"{0}\".", // main.js:1540
  "Log off {0}", // main.js:1553
  "Ends your session, leaving the computer running on full power.", // main.js:1553
  "Shut down", // main.js:1554
  "Ends your session and shuts down Citrouille so that you can safely turn off power.", // main.js:1554
  "Restart", // main.js:1555
  "Ends your session, shuts down Citrouille, and starts Citrouille again.", // main.js:1555
  "Stand by", // main.js:1556
  "Maintains your session, keeping the computer running on low power with data still in memory.", // main.js:1556
  "Shut Down Citrouille", // main.js:1560
  "What do you want the computer to do?", // main.js:1567
  "Log Off Citrouille", // main.js:1596
  "Are you sure you want to log off?", // main.js:1596
  "It is now safe to turn off your computer.", // main.js:1619
  "Mithalvan", // regional.js:18 rundean.js:16
  "Sithvan", // regional.js:18 rundean.js:17
  "Ungertre", // regional.js:18 rundean.js:18
  "Mithaltre", // regional.js:18 rundean.js:19
  "Sithtre", // regional.js:18 rundean.js:20
  "Ungerbruni", // regional.js:18 rundean.js:21
  "Mithalbruni", // regional.js:18 rundean.js:22
  "Sithbruni", // regional.js:18 rundean.js:23
  "Ungergull", // regional.js:19 rundean.js:24
  "Mithalgull", // regional.js:19 rundean.js:25
  "Sithgull", // regional.js:19 rundean.js:26
  "Ungervan", // regional.js:19 rundean.js:27
  "Mvan", // regional.js:20
  "Svan", // regional.js:20
  "Utre", // regional.js:20
  "Mtre", // regional.js:20
  "Stre", // regional.js:20
  "Ubru", // regional.js:20
  "Mbru", // regional.js:20
  "Sbru", // regional.js:20
  "Ugul", // regional.js:20
  "Mgul", // regional.js:20
  "Sgul", // regional.js:20
  "Uvan", // regional.js:20
  "Luminary", // regional.js:21
  "Roriary", // regional.js:21
  "Atilary", // regional.js:21
  "Vinace", // regional.js:21
  "Trenace", // regional.js:21
  "Consary", // regional.js:21
  "Juveny", // regional.js:21
  "Rundany", // regional.js:21
  "Dosithese", // regional.js:21
  "Algesceny", // regional.js:21
  "Silenary", // regional.js:22
  "Ductunary", // regional.js:22
  "Akasoran", // regional.js:46 regional.js:282
  "Akasora", // regional.js:46
  "Avansch", // regional.js:47
  "Avanta", // regional.js:47
  "Cunarian", // regional.js:48 regional.js:49
  "Cunaria", // regional.js:48
  "Dimuro", // regional.js:49
  "Fellnorian", // regional.js:50 regional.js:51
  "Fellnor", // regional.js:50
  "Nunattiavak", // regional.js:51 regional.js:53 regional.js:57
  "NÞ", // regional.js:51 regional.js:53 regional.js:57
  "Gweraeg", // regional.js:52 regional.js:53
  "Gwerinlur", // regional.js:52
  "Kagan", // regional.js:54
  "Kaganland", // regional.js:54
  "Kanish", // regional.js:55 regional.js:56 regional.js:57
  "Athanasia", // regional.js:55
  "Krenish", // regional.js:58
  "Krenland", // regional.js:58
  "KÞ", // regional.js:58
  "Swanish", // regional.js:59
  "Swanders", // regional.js:59
  "Voseni", // regional.js:60 regional.js:61
  "New Cona", // regional.js:60
  "Vosennac", // regional.js:61
  "Avansk (Avand)", // regional.js:70
  "Cunariano (Cunaria)", // regional.js:71
  "Cunariano (Dimuro)", // regional.js:72
  "Fellnorsk (Fellnor)", // regional.js:73
  "Fellnorsk (Nunattiavak)", // regional.js:74
  "Kagansch (Kaganland)", // regional.js:77
  "Kanish (Athanasia)", // regional.js:78
  "Kanish (Kanland)", // regional.js:79
  "Kanish (Nunattiavak)", // regional.js:80
  "Sƿanisc (Sƿanders)", // regional.js:82
  "Vosenais (Nouvelle Cona)", // regional.js:83
  "Vosenais (Vosennac)", // regional.js:84
  "Installed input locales", // regional.js:190
  "Input language", // regional.js:192
  "Keyboard layout/IME", // regional.js:192
  "Default input locale:  {0}", // regional.js:197
  "Cannot remove the only installed input locale.", // regional.js:202
  "Properties...", // regional.js:208
  "Input Locale Properties", // regional.js:210
  "Input locale:  {0}", // regional.js:210
  "Keyboard layout/IME:  {0}", // regional.js:210
  "Set as Default", // regional.js:213
  "Hot keys for input locales", // regional.js:216
  "Key sequence", // regional.js:217
  "Switch between input locales", // regional.js:217
  "Left Alt+Shift", // regional.js:217
  "Change Key Sequence...", // regional.js:220
  "Change Key Sequence", // regional.js:221
  "Switch input locales", // regional.js:223
  "Ctrl", // regional.js:224
  "Left Alt", // regional.js:224
  "+ Shift", // regional.js:225
  "Enable indicator on taskbar", // regional.js:228
  "Keyboard layout: {0}", // regional.js:243
  "&Show the Indicator", // regional.js:255
  "Add Input Locale", // regional.js:269 regional.js:275
  "Input locale:", // regional.js:270
  "Keyboard layout/IME:", // regional.js:272
  "Same as the input locale's language", // regional.js:273
  "This input locale is already installed.", // regional.js:275
  "Emasic", // regional.js:282
  "Krenish-Gwerinish Runes", // regional.js:282
  "Eastern (Curan letters)", // regional.js:282
  "Regional Options", // regional.js:286 regional.js:440
  "Settings for the current user", // regional.js:288
  "Many programs support international settings for numbers, currencies, times, and dates. Set the locale in order to use the standard settings.", // regional.js:290
  "Your locale (location):", // regional.js:291
  "Menus and dialogs:", // regional.js:299
  "Change Regional Options", // regional.js:305 regional.js:425
  "You must log off or restart your computer for the new settings to take effect.", // regional.js:305
  "Language settings for the system", // regional.js:307
  "Your system is configured to read and write documents in multiple languages.", // regional.js:308
  "Set default...", // regional.js:317
  "Numbers", // regional.js:319
  "Currency", // regional.js:320
  "Appearance samples", // regional.js:357 regional.js:371 regional.js:383
  "Positive:", // regional.js:358 regional.js:372
  "Negative:", // regional.js:359 regional.js:373
  "Decimal symbol:", // regional.js:360 regional.js:377
  "No. of digits after decimal:", // regional.js:361 regional.js:378
  "Digit grouping symbol:", // regional.js:362 regional.js:379
  "Digit grouping:", // regional.js:363 regional.js:380
  "Negative sign symbol:", // regional.js:364
  "Negative number format:", // regional.js:365 regional.js:376
  "Display leading zeros:", // regional.js:366
  "List separator:", // regional.js:367
  "Measurement system:", // regional.js:368
  "Metric", // regional.js:368
  "Imperial", // regional.js:368
  "Currency symbol:", // regional.js:374
  "Position of currency symbol:", // regional.js:375
  "Time sample:", // regional.js:385
  "Time format:", // regional.js:387
  "Time separator:", // regional.js:388
  "PM symbol (morning):", // regional.js:389
  "MM symbol (afternoon):", // regional.js:390
  "Time format notation", // regional.js:392
  "h = hour   m = minute   s = second   t = PM or MM", // regional.js:392
  "h = 12 hour      H = 24 hour", // regional.js:392
  "hh, mm, ss = leading zero     h, m, s = no leading zero", // regional.js:392
  "Calendar", // regional.js:401
  "Calendar type:", // regional.js:402
  "Rundean calendar", // regional.js:402
  "When a two digit year is entered, interpret as a year between:", // regional.js:404
  "1930    and", // regional.js:405
  "Short date", // regional.js:406
  "Short date sample:", // regional.js:407
  "Short date format:", // regional.js:409
  "Date separator:", // regional.js:410
  "Long date", // regional.js:411
  "Long date sample:", // regional.js:412
  "Long date format:", // regional.js:414
  "Select System Locale", // regional.js:419
  "Select the appropriate locale to enable the corresponding code pages and fonts for programs that do not use Unicode.", // regional.js:420
  "You must restart your computer for the new settings to take effect.", // regional.js:425
  "Advanced Regional Options", // regional.js:430
  "Code page conversion tables", // regional.js:431
  "850 (OEM - Multilingual Curan letters)", // regional.js:433
  "932 (ANSI/OEM - Akasoran Shift-JIS)", // regional.js:433
  "1252 (ANSI - Curan letters)", // regional.js:433
  "Customises settings for the display of languages, numbers, times, and dates.", // regional.js:441
  "Protadag", // rundean.js:34
  "Pr", // rundean.js:34
  "Deftdag", // rundean.js:35
  "De", // rundean.js:35
  "Tritosdag", // rundean.js:36
  "Tr", // rundean.js:36
  "Tetardag", // rundean.js:37
  "Te", // rundean.js:37
  "Pempdag", // rundean.js:38
  "Pe", // rundean.js:38
  "Ektosdag", // rundean.js:39
  "Ek", // rundean.js:39
  "Iliosdag", // rundean.js:40
  "Il", // rundean.js:40
  "Auto&Play", // shell.js:93
  "Cop&y Disk...", // shell.js:99
  "E&ject", // shell.js:100
  "Form&at...", // shell.js:101
  "Mana&ge", // shell.js:113
  "&Find Target...", // shell.js:158
  "&Play", // shell.js:165
  "Open Wit&h...", // shell.js:180
  "Open Wit&h", // shell.js:188
  "&Choose Program...", // shell.js:191
  "Se&nd To", // shell.js:198
  "Sort &by Name", // shell.js:209
  "Desktop (create shortcut)", // shell.js:238
  "Location: {0}{1}{2}", // shell.js:637
  "{0}\\ is not accessible.", // shell.js:649
  "Format {0}", // shell.js:671 shell.js:676 shell.js:694
  "Citrouille cannot format this drive. Quit any disk utilities or other programs that are using this drive, and make sure that no window is displaying the contents of the drive. Then try formatting again.", // shell.js:671
  "3.5\", 1.44MB, 512 bytes/sector", // shell.js:677
  "Default allocation size", // shell.js:679
  "Capacity:", // shell.js:682
  "File system", // shell.js:683
  "Allocation unit size", // shell.js:684
  "Volume label", // shell.js:685
  "Format options", // shell.js:687
  "Quick Format", // shell.js:689
  "Start", // shell.js:693 shell.js:723 wm.js:469
  "WARNING: Formatting will erase ALL data on this disk.", // shell.js:694
  "To format the disk, click OK. To quit, click CANCEL.", // shell.js:694
  "Formatting {0}", // shell.js:700
  "Format Complete.", // shell.js:700
  "Close", // shell.js:703 shell.js:729 wm.js:100
  "Copy Disk", // shell.js:710
  "Copy from:", // shell.js:717
  "Copy to:", // shell.js:718
  "Reading source disk...", // shell.js:724
  "Writing to destination disk...", // shell.js:726
  "Copy completed successfully.", // shell.js:727
  "Open With", // shell.js:742 shell.js:1957
  "Click the program you want to use to open the file '{0}'.", // shell.js:743
  "Choose the program you want to use:", // shell.js:747
  "Always use this program to open these files", // shell.js:752
  "Find Target", // shell.js:774
  "This shortcut does not point to a file.", // shell.js:774
  "New name:", // shell.js:796
  "Create Shortcut", // shell.js:847 shell.js:875
  "This wizard helps you to create shortcuts to local or network programs, files, folders, computers, or Internet addresses.", // shell.js:862
  "Type the location of the item:", // shell.js:864
  "The file {0} cannot be found.", // shell.js:875
  "Check the spelling and try again.", // shell.js:875
  "Type a name for this shortcut:", // shell.js:887
  "Customise This Folder", // shell.js:924
  "Welcome to the Customise This Folder Wizard", // shell.js:934
  "This wizard helps you change how the folder \"{0}\" looks when you open it.", // shell.js:935
  "Choose what you want to change:", // shell.js:940
  "Modify background picture", // shell.js:944
  "Add folder comment", // shell.js:946
  "Select a background picture for this folder:", // shell.js:953
  "Type the comment you want to appear when the pointer rests on this folder:", // shell.js:964
  "You have successfully completed the Customise This Folder Wizard.", // shell.js:974
  "Local Hard Drives (C:)", // shell.js:1024
  "Search Results", // shell.js:1034
  "Search for Files and Folders", // shell.js:1049
  "Search for files or folders named:", // shell.js:1053
  "Containing text:", // shell.js:1055
  "Search Now", // shell.js:1059 wm.js:470
  "Open Containing &Folder", // shell.js:1077
  "Enter your search criteria to begin.", // shell.js:1099
  "Search Results{0}", // shell.js:1112
  "{0} file(s) found", // shell.js:1121
  "System Idle Process", // shell.js:1154
  "&New Task (Run...)", // shell.js:1181
  "E&xit Task Manager", // shell.js:1183
  "&Refresh Now", // shell.js:1185
  "Task Manager &Help Topics", // shell.js:1188
  "&About Task Manager", // shell.js:1190
  "About Task Manager", // shell.js:1191
  "Citrouille Task Manager", // shell.js:1191
  "End Task", // shell.js:1213
  "Switch To", // shell.js:1213
  "New Task...", // shell.js:1214
  "Processes", // shell.js:1217 shell.js:1341
  "Image Name", // shell.js:1218
  "Mem Usage", // shell.js:1218
  "End Process", // shell.js:1222
  "CPU Usage", // shell.js:1249
  "CPU Usage History", // shell.js:1249
  "MEM Usage", // shell.js:1250
  "Memory Usage History", // shell.js:1250
  "Totals", // shell.js:1254
  "Physical Memory (K)", // shell.js:1254
  "Commit Charge (K)", // shell.js:1254
  "Running", // shell.js:1268
  "Handles", // shell.js:1340
  "Threads", // shell.js:1340
  "Total", // shell.js:1342 shell.js:1344
  "Available", // shell.js:1342
  "System Cache", // shell.js:1343
  "Limit", // shell.js:1344
  "Peak", // shell.js:1344
  "Processes: {0}", // shell.js:1354
  "CPU Usage: {0}%", // shell.js:1355
  "Mem Usage: {0}K / {1}K", // shell.js:1356
  "Unable to Terminate Process", // shell.js:1379
  "This is a critical system process. Task Manager cannot end this process.", // shell.js:1379
  "Task Manager Warning", // shell.js:1383
  "WARNING: Terminating a process can cause undesired results including loss of data and system instability. The process will not be given the chance to save its state or data before it is terminated. Are you sure you want to terminate the process?", // shell.js:1383
  "Volume Control", // shell.js:1405 shell.js:1425
  "&Options", // shell.js:1408
  "&Advanced Controls", // shell.js:1409
  "&About Volume Control", // shell.js:1416
  "About Volume Control", // shell.js:1417
  "Citrouille Volume Control", // shell.js:1417
  "Volume:", // shell.js:1426
  "Mute all", // shell.js:1435
  "Asterisk", // shell.js:1448
  "Critical Stop", // shell.js:1449
  "Default sound", // shell.js:1450
  "Exclamation", // shell.js:1451
  "Exit Citrouille", // shell.js:1452
  "New Mail Notification", // shell.js:1453
  "Start Citrouille", // shell.js:1454
  "Empty Recycle Bin", // shell.js:1456
  "Start Navigation", // shell.js:1457
  "Sounds and Multimedia Properties", // shell.js:1462
  "Sound Events", // shell.js:1468
  "Sound Volume", // shell.js:1484
  "Show volume control on the taskbar", // shell.js:1490
  "Date/Time Properties", // shell.js:1513
  "Date & Time", // shell.js:1516
  "Blank", // shell.js:1661
  "Display Properties", // shell.js:1694 shell.js:1734
  "Background", // shell.js:1696
  "Select a background picture as Wallpaper:", // shell.js:1698
  "This picture cannot be used as wallpaper.", // shell.js:1734
  "Tile", // shell.js:1740
  "Stretch", // shell.js:1740
  "Picture Display:", // shell.js:1744
  "Screen Saver", // shell.js:1749 shell.js:1752
  "Preview", // shell.js:1755
  "Wait:", // shell.js:1766
  "Energy saving features of monitor", // shell.js:1768
  "Power...", // shell.js:1769
  "To adjust the power settings for your monitor, click Power.", // shell.js:1770
  "Folder Options", // shell.js:1835 shell.js:1980
  "Active Desktop", // shell.js:1858
  "Enable Web content on my desktop", // shell.js:1860
  "Use Tarte classic desktop", // shell.js:1860
  "Web View", // shell.js:1864
  "Enable Web content in folders", // shell.js:1865
  "Use Tarte classic folders", // shell.js:1865
  "Browse Folders", // shell.js:1868
  "Open each folder in the same window", // shell.js:1869
  "Open each folder in its own window", // shell.js:1869
  "Click items as follows", // shell.js:1872
  "Underline icon titles consistent with my browser", // shell.js:1876
  "Underline icon titles only when I point at them", // shell.js:1877
  "View", // shell.js:1893
  "Folder views", // shell.js:1894
  "You can set all of your folders to the same view.", // shell.js:1895
  "Like Current Folder", // shell.js:1897
  "Reset All Folders", // shell.js:1899
  "Advanced settings:", // shell.js:1901
  "Display the full path in the address bar", // shell.js:1905
  "Display the full path in title bar", // shell.js:1906
  "Hidden files and folders", // shell.js:1907
  "Do not show hidden files and folders", // shell.js:1910
  "Show hidden files and folders", // shell.js:1910
  "Hide file extensions for known file types", // shell.js:1912
  "Hide protected operating system files (Recommended)", // shell.js:1913
  "Show pop-up description for folder and desktop items", // shell.js:1914
  "File Types", // shell.js:1915 shell.js:1918
  "Registered file types:", // shell.js:1916
  "Extensions", // shell.js:1918
  "Details for '{0}' extension", // shell.js:1924 shell.js:1936
  "Opens with:  {0}", // shell.js:1937
  "Choose the program you want to use to open this file type:", // shell.js:1958
  "Sets the date and time on your computer.", // shell.js:1977
  "Changes the desktop background and the screen saver.", // shell.js:1979
  "Changes how folders open and what they show, and which program opens each type of file.", // shell.js:1981
  "Displays and manages the fonts on your computer.", // shell.js:1984
  "Sounds and Multimedia", // shell.js:1986
  "Assigns sounds to events and sets the sound volume.", // shell.js:1987
  "Register Now", // welcome.js:25
  "Register your copy of Citrouille Tarte 2000 with Citrouille Corporation for product support and news of updates.", // welcome.js:26
  "Discover Tarte", // welcome.js:28
  "Take a tour of Citrouille Tarte 2000, from the desktop and the Start menu to the programs that come with it.", // welcome.js:29
  "Connect to the Internet", // welcome.js:32
  "Set up this computer to connect to the Internet through a network or a modem.", // welcome.js:33
  "Getting Started with Citrouille Tarte", // welcome.js:48
  "Getting Started", // welcome.js:56 welcome.js:93
  "Show this screen at startup", // welcome.js:74
  "Exit", // welcome.js:75
  "Registers your copy of Citrouille Tarte 2000, takes a tour of it and connects it to the Internet", // welcome.js:95
  "Minimise", // wm.js:86
  "Restore", // wm.js:88
  "Maximise", // wm.js:88
  "&Move", // wm.js:327 wm.js:337
  "&Restore", // wm.js:333
  "&Size", // wm.js:339
  "Mi&nimise", // wm.js:341
  "Ma&ximise", // wm.js:342
  "&Remove", // wm.js:802
  "Click here to begin.", // index.html
  "Keyboard layout: KN", // index.html
  "Entertainment", // extra.txt
  "start|&Help", // extra.txt
  "New Bitmap Image.bmp", // extra.txt
  "New Wave Sound.wav", // extra.txt
  "Starting up...", // extra.txt
  "1979-2000   Citrouille Corporation", // extra.txt
  "Copyright ©", // extra.txt
  "minutes", // extra.txt
  "{0} minutes", // extra.txt
  "help:usinghelp",
  "help:desktop",
  "help:startprog",
  "help:taskbar",
  "help:shutdown",
  "help:browse",
  "help:newitem",
  "help:rename",
  "help:copy",
  "help:delete",
  "help:find",
  "help:shortcuts",
  "help:calc",
  "help:cmd",
  "help:paint",
  "help:imageview",
  "help:notepad",
  "help:sound",
  "help:taperlettre",
  "help:taskmgr",
  "help:control",
  "help:display",
  "help:saver",
  "help:datetime",
  "help:sounds",
  "help:fonts",
  null
];
