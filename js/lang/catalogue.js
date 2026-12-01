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
  "Calculator", // accessories.js:157 accessories.js:2759
  "&Edit", // accessories.js:160 accessories.js:1667 accessories.js:2453
  "&Copy", // accessories.js:161 accessories.js:2457 accessories.js:2602
  "Ctrl+C", // accessories.js:161 accessories.js:2457 apps.js:424
  "&Paste", // accessories.js:162 accessories.js:2458 accessories.js:2603
  "Ctrl+V", // accessories.js:162 accessories.js:2458 apps.js:426
  "&View", // accessories.js:164 accessories.js:1671 accessories.js:2465
  "S&tandard", // accessories.js:165
  "&Digit grouping", // accessories.js:167
  "&Help", // accessories.js:169 accessories.js:1692 accessories.js:2481
  "&Help Topics", // accessories.js:170 accessories.js:1693 accessories.js:2482
  "&About Calculator", // accessories.js:172
  "About Calculator", // accessories.js:173
  "Citrouille Calculator", // accessories.js:173
  "Citrouille Tarte 2000", // accessories.js:173 accessories.js:289 accessories.js:563
  "Enter", // accessories.js:219 accessories.js:678 accessories.js:700
  "Delete", // accessories.js:221 apps.js:504 apps.js:638
  "Access is denied.", // accessories.js:247 accessories.js:388 accessories.js:390
  "The process cannot access the file because it is being used by another process.", // accessories.js:248 accessories.js:251
  "The device is not ready.", // accessories.js:249 accessories.js:347 fs.js:217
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
  "(C) Copyright 1979-2000 Citrouille Corporation.", // accessories.js:289 accessories.js:588 cpanel.js:23
  "The system cannot find the path specified.", // accessories.js:373 accessories.js:386 accessories.js:488
  "The syntax of the command is incorrect.", // accessories.js:378 accessories.js:411 accessories.js:485
  "The system cannot find the file specified.", // accessories.js:380 accessories.js:495 accessories.js:526
  "The file cannot be copied onto itself.", // accessories.js:385
  "{0} file(s) copied.", // accessories.js:405
  "The current date is: {0}", // accessories.js:408
  "Could Not Find {0}", // accessories.js:413
  "File Not Found", // accessories.js:432 accessories.js:435
  "Volume in drive {0} has no label.", // accessories.js:440 accessories.js:567
  "Volume Serial Number is {0}", // accessories.js:441 accessories.js:568
  "Directory of {0}", // accessories.js:443
  "{0} File(s) {1} bytes", // accessories.js:472
  "{0} Dir(s) {1} bytes free", // accessories.js:473
  "ECHO is on.", // accessories.js:477
  "ECHO is off.", // accessories.js:477
  "A subdirectory or file {0} already exists.", // accessories.js:487
  "The directory is not empty.", // accessories.js:527
  "A duplicate file name exists, or the file cannot be found.", // accessories.js:536
  "Environment variable {0} not defined", // accessories.js:542
  "The current time is: {0}", // accessories.js:550
  "Command Prompt", // accessories.js:551 accessories.js:671 accessories.js:2765
  "The system cannot find the drive specified.", // accessories.js:626
  "'{0}' is not recognised as an internal or external command,", // accessories.js:639
  "operable program or batch file.", // accessories.js:640
  "Tab", // accessories.js:678 accessories.js:705 accessories.js:2578
  "Eraser/Colour Eraser", // accessories.js:747
  "Fill With Colour", // accessories.js:747
  "Pick Colour", // accessories.js:748
  "Magnifier", // accessories.js:748
  "Pencil", // accessories.js:749
  "Brush", // accessories.js:749
  "Airbrush", // accessories.js:750
  "Line", // accessories.js:750
  "Rectangle", // accessories.js:751
  "Ellipse", // accessories.js:751
  "&Basic colours:", // accessories.js:895
  "&Custom colours:", // accessories.js:899
  "&Define Custom Colours >>", // accessories.js:904
  "Cancel", // accessories.js:907 accessories.js:1254 accessories.js:1497
  "Colour|S&olid", // accessories.js:913
  "Hu&e:", // accessories.js:931
  "&Sat:", // accessories.js:931
  "&Lum:", // accessories.js:931
  "&Red:", // accessories.js:932
  "&Green:", // accessories.js:932
  "Bl&ue:", // accessories.js:932
  "&Add to Custom Colours", // accessories.js:934
  "Bitmap Image in {0}", // accessories.js:1146
  "{0} - Citrouille Paint", // accessories.js:1146
  "Custom Zoom", // accessories.js:1241
  "Current zoom:", // accessories.js:1243
  "Zoom to", // accessories.js:1245
  "Thumbnail", // accessories.js:1263
  "Citrouille Paint", // accessories.js:1447 accessories.js:1457 accessories.js:1467
  "Citrouille Paint cannot read this file.", // accessories.js:1447 accessories.js:1457
  "This is not a valid bitmap file, or its format is not currently supported.", // accessories.js:1447
  "Citrouille Paint cannot save this picture.", // accessories.js:1467 accessories.js:1608
  "24-bit Bitmap", // accessories.js:1481 accessories.js:1605
  "Save As", // accessories.js:1486 accessories.js:2058 apps.js:1607
  "Cannot write to {0}.", // accessories.js:1486 accessories.js:1612 accessories.js:2058
  "Save changes to {0}?", // accessories.js:1496 accessories.js:2068
  "Yes", // accessories.js:1497 accessories.js:2069 apps.js:515
  "No", // accessories.js:1497 accessories.js:1499 accessories.js:2069
  "Citrouille Paint cannot set this picture as the wallpaper.", // accessories.js:1505
  "Flip and Rotate", // accessories.js:1535
  "Flip or rotate", // accessories.js:1536
  "Flip horizontal", // accessories.js:1538
  "Flip vertical", // accessories.js:1538
  "Rotate by angle 90°", // accessories.js:1538
  "Rotate by angle 180°", // accessories.js:1539
  "Rotate by angle 270°", // accessories.js:1539
  "Attributes", // accessories.js:1551
  "Width:", // accessories.js:1554 cpanel.js:526
  "Height:", // accessories.js:1554
  "Units: Pixels", // accessories.js:1555
  "Please enter a whole number between 1 and 2000.", // accessories.js:1559
  "Pictures", // accessories.js:1571 apps.js:2371 apps.js:2390
  "Citrouille Paint cannot update {0}.", // accessories.js:1598
  "Save Copy As", // accessories.js:1612
  "Edit Colours", // accessories.js:1632
  "untitled - Citrouille Paint", // accessories.js:1641
  "&File", // accessories.js:1644 accessories.js:2442 apps.js:170
  "&Update Document", // accessories.js:1645
  "Ctrl+S", // accessories.js:1645 accessories.js:1657 accessories.js:2445
  "Save Copy &As...", // accessories.js:1646
  "&Print...", // accessories.js:1648 accessories.js:1660 accessories.js:2448
  "Ctrl+P", // accessories.js:1648 accessories.js:1660 accessories.js:2448
  "Set As &Wallpaper (Tiled)", // accessories.js:1650 accessories.js:1662
  "Set As Wa&llpaper (Centred)", // accessories.js:1651 accessories.js:1663
  "E&xit && Return to {0}", // accessories.js:1653
  "&New", // accessories.js:1655 accessories.js:2443 apps.js:1674
  "Ctrl+N", // accessories.js:1655 accessories.js:2443 apps.js:1674
  "&Open...", // accessories.js:1656 accessories.js:2444 apps.js:1675
  "Ctrl+O", // accessories.js:1656 accessories.js:2444 apps.js:1675
  "&Save", // accessories.js:1657 accessories.js:2445 apps.js:1676
  "Save &As...", // accessories.js:1658 accessories.js:2446 apps.js:1677
  "E&xit", // accessories.js:1665 accessories.js:2451 apps.js:1682
  "Alt+F4", // accessories.js:1665 wm.js:329 wm.js:347
  "&Undo", // accessories.js:1668 accessories.js:2454 apps.js:1950
  "Ctrl+Z", // accessories.js:1668 accessories.js:2454 apps.js:382
  "&Repeat", // accessories.js:1669
  "&Tool Box", // accessories.js:1672
  "Ctrl+T", // accessories.js:1672
  "&Colour Box", // accessories.js:1673
  "Ctrl+L", // accessories.js:1673
  "&Status Bar", // accessories.js:1674 accessories.js:2469 cpanel2.js:816
  "&Zoom", // accessories.js:1676
  "&Normal Size", // accessories.js:1677
  "Ctrl+PgUp", // accessories.js:1677
  "&Large Size", // accessories.js:1678
  "Ctrl+PgDn", // accessories.js:1678
  "C&ustom...", // accessories.js:1679
  "Show &Grid", // accessories.js:1681
  "Ctrl+G", // accessories.js:1681
  "Show T&humbnail", // accessories.js:1682
  "&Image", // accessories.js:1685
  "&Flip/Rotate...", // accessories.js:1686
  "Ctrl+R", // accessories.js:1686
  "&Invert Colours", // accessories.js:1687
  "Ctrl+I", // accessories.js:1687
  "&Attributes...", // accessories.js:1688
  "Ctrl+E", // accessories.js:1688
  "&Clear Image", // accessories.js:1689
  "Ctrl+Shft+N", // accessories.js:1689
  "&Colours", // accessories.js:1691
  "&Edit Colours...", // accessories.js:1691
  "&About Citrouille Paint", // accessories.js:1695
  "About Citrouille Paint", // accessories.js:1696
  "For Help, click Help Topics on the Help Menu.", // accessories.js:1755
  "Tahoma", // accessories.js:1782 accessories.js:2532 apps.js:1791
  "Citrouille UI", // accessories.js:1782 cplfx.js:230
  "Citrouille Mono", // accessories.js:1783 accessories.js:1783 apps.js:1793
  "Document", // accessories.js:1827 apps.js:1420
  "{0} - Taperlettre", // accessories.js:1828
  "Bitmap Image", // accessories.js:1862 accessories.js:1912 apps.js:370
  "Taperlettre", // accessories.js:1926 accessories.js:2068 accessories.js:2100
  "Cannot find {0}.", // accessories.js:1926 accessories.js:2020
  "Insert Object", // accessories.js:1932 accessories.js:2020
  "Create New", // accessories.js:1942
  "Create from File", // accessories.js:1943
  "Object Type:", // accessories.js:1947
  "File:", // accessories.js:1953
  "Browse...", // accessories.js:1957 cpanel.js:1078 cpanel.js:1487
  "Link", // accessories.js:1965
  "Display As Icon", // accessories.js:1974
  "Result", // accessories.js:1978
  "It will be displayed as an icon.", // accessories.js:1988
  "Inserts a new {0} object into your document.{1}", // accessories.js:1989
  "Inserts the contents of the file as an object into your document so that you may activate it using the program which created it.{0}", // accessories.js:1990
  "Inserts a picture of the file contents into your document. The picture will be linked to the file so that changes to the file will be reflected in your document.", // accessories.js:1992
  "Inserts an icon into your document which represents the file. The icon will be linked to the file so that changes to the file will be reflected in your document.", // accessories.js:1994
  "Package", // accessories.js:2002
  "Cannot find the file.", // accessories.js:2020
  "Check the file name, or use Browse to find the file.", // accessories.js:2020
  "Document.doc", // accessories.js:2053
  "Taperlettre Documents", // accessories.js:2053 accessories.js:2080
  "Taperlettre has finished searching the document.", // accessories.js:2100
  "Find", // accessories.js:2116 accessories.js:2515 apps.js:1741
  "Find Next", // accessories.js:2119 apps.js:1748 wm.js:469
  "Find what:", // accessories.js:2120 apps.js:1748
  "Date and Time", // accessories.js:2132
  "Available formats:", // accessories.js:2134
  "This is not a valid number.", // accessories.js:2335
  "The number must be between 1 and 1638.", // accessories.js:2335
  "Font", // accessories.js:2350 accessories.js:2395 apps.js:1823
  "Regular", // accessories.js:2352 apps.js:1792 apps.js:1794
  "Cunaric", // accessories.js:2352 accessories.js:2542 cplfx.js:401
  "Bold", // accessories.js:2352 accessories.js:2541 apps.js:1792
  "Bold Cunaric", // accessories.js:2352
  "Font:", // accessories.js:2382 apps.js:1830 cplfx.js:403
  "Font style:", // accessories.js:2385 apps.js:1830
  "Size:", // accessories.js:2386 apps.js:1830 cpanel2.js:956
  "Underline", // accessories.js:2391 accessories.js:2543
  "Size must be a number.", // accessories.js:2395
  "Size must be between 1 and 1638 points.", // accessories.js:2395
  "Paragraph", // accessories.js:2413
  "Left", // accessories.js:2414 cpanel.js:1003
  "Right", // accessories.js:2414 cpanel.js:1002
  "Centre", // accessories.js:2415 accessories.js:2546 shell.js:1741
  "Alignment:", // accessories.js:2417
  "Document - Taperlettre", // accessories.js:2439
  "Page Set&up...", // accessories.js:2449
  "Cu&t", // accessories.js:2456 accessories.js:2601 apps.js:422
  "Ctrl+X", // accessories.js:2456 apps.js:422 apps.js:1952
  "Cle&ar", // accessories.js:2459
  "Del", // accessories.js:2459 apps.js:1955
  "Select A&ll", // accessories.js:2460
  "Ctrl+A", // accessories.js:2460 apps.js:429 apps.js:1957
  "&Find...", // accessories.js:2462 apps.js:1706
  "Ctrl+F", // accessories.js:2462 apps.js:1706
  "Find &Next", // accessories.js:2463 apps.js:1707
  "&Toolbar", // accessories.js:2469
  "&Format Bar", // accessories.js:2469
  "&Ruler", // accessories.js:2469
  "&Insert", // accessories.js:2471
  "&Date and Time...", // accessories.js:2472
  "&Object...", // accessories.js:2473
  "F&ormat", // accessories.js:2475
  "&Font...", // accessories.js:2476 accessories.js:2605
  "&Bullet Style", // accessories.js:2477 accessories.js:2606
  "&Paragraph...", // accessories.js:2479 accessories.js:2608
  "&About Taperlettre", // accessories.js:2484
  "About Taperlettre", // accessories.js:2485
  "Citrouille Corporation", // accessories.js:2485 cpanel.js:22
  "New", // accessories.js:2510
  "Open", // accessories.js:2511 apps.js:2566 apps.js:2591
  "Save", // accessories.js:2512 apps.js:2591 wm.js:469
  "Print", // accessories.js:2514 cpanel2.js:909 cpanel2.js:942
  "Cut", // accessories.js:2517
  "Copy", // accessories.js:2518 cpanel.js:1632 fs.js:417
  "Paste", // accessories.js:2519
  "Undo", // accessories.js:2520
  "Date/Time", // accessories.js:2522 shell.js:1977
  "Align Left", // accessories.js:2545
  "Align Right", // accessories.js:2547
  "Bullets", // accessories.js:2548
  "For Help, press F1", // accessories.js:2612
  "Accessories", // accessories.js:2760 accessories.js:2766 accessories.js:2772
  "Performs basic arithmetic tasks with an on-screen calculator", // accessories.js:2761
  "Performs text-based (command-line) functions", // accessories.js:2767
  "Creates and edits drawings", // accessories.js:2773
  "Creates and edits text documents with complex formatting", // accessories.js:2780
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
  "&Close", // apps.js:413 shell.js:1038 wm.js:329
  "Select &All", // apps.js:429 apps.js:1957 shell.js:837
  "&Invert Selection", // apps.js:430
  "&About Citrouille Explorer", // apps.js:438
  "About Citrouille Explorer", // apps.js:439
  "Citrouille Explorer", // apps.js:440 shell.js:1456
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
  "My Documents", // apps.js:762 cplfx.js:773 cplfx.js:787
  "Control Panel", // apps.js:769 apps.js:911 fs.js:95
  "Desktop", // apps.js:816 cpanel.js:1809 cpanel.js:1904
  "System Folder", // apps.js:912 fs.js:837
  "{0} object(s){1}", // apps.js:1047
  "Name", // apps.js:1056 cpanel.js:879 cpanel.js:1440
  "Size", // apps.js:1056 cpanel.js:1440 cpanel2.js:175
  "Type", // apps.js:1056 cpanel.js:879 cpanel.js:1440
  "R&efresh", // apps.js:1181 apps.js:1204 main.js:700
  "Paste &Shortcut", // apps.js:1197 apps.js:1220 main.js:705
  "&Customise This Folder...", // apps.js:1214
  "Rename", // apps.js:1256 cpanel.js:1634 cpanel2.js:997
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
  "Sounds", // apps.js:2127 apps.js:2147 shell.js:1465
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
  "Add", // apps.js:2269 cpanel.js:1336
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
  "File name:", // apps.js:2575 cplfx.js:798
  "Files of type:", // apps.js:2575
  "Save in:", // apps.js:2590
  "Look in:", // apps.js:2590 cpanel.js:1524 shell.js:1058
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
  "Task Manager", // apps.js:2887 cplfx.js:1690 shell.js:1178
  "Cannot find the file '{0}' (or one of its components). Make sure the path and file name are correct and that all required libraries are available.", // apps.js:2903
  "Tarlen Ashbrow", // cpanel.js:25
  "Apply", // cpanel.js:203 cpanel.js:1798 cpanel2.js:900
  "Save Scheme", // cpanel.js:229
  "< Back", // cpanel.js:255 shell.js:872 shell.js:892
  "Next >", // cpanel.js:256 cpanel.js:284 shell.js:873
  "Finish", // cpanel.js:284 shell.js:893 shell.js:977
  "High Contrast Black (large)", // cpanel.js:487 cplfx.js:164 cplfx.js:632
  "Settings", // cpanel.js:494 cpanel.js:543 cpanel.js:746
  "Accessibility Options", // cpanel.js:501 cpanel.js:2076
  "Keyboard", // cpanel.js:502 cpanel.js:2079
  "StickyKeys", // cpanel.js:503 cplfx.js:1093
  "Use StickyKeys if you want to use Shift, Ctrl, or Alt key by pressing one key at a time.", // cpanel.js:503
  "Use StickyKeys", // cpanel.js:504
  "FilterKeys", // cpanel.js:505 cplfx.js:1093
  "Use FilterKeys if you want Citrouille to ignore brief or repeated keystrokes, or slow the repeat rate.", // cpanel.js:505
  "Use FilterKeys", // cpanel.js:506
  "ToggleKeys", // cpanel.js:507 cplfx.js:1093
  "Use ToggleKeys if you want to hear tones when pressing Caps Lock, Num Lock, and Scroll Lock.", // cpanel.js:507
  "Use ToggleKeys", // cpanel.js:508
  "Show extra keyboard help in programs", // cpanel.js:510
  "SoundSentry", // cpanel.js:513
  "Use SoundSentry if you want Citrouille to generate visual warnings when your system makes a sound.", // cpanel.js:513
  "Use SoundSentry", // cpanel.js:514
  "ShowSounds", // cpanel.js:515
  "Use ShowSounds to tell your programs to display captions for the speech and sounds they make.", // cpanel.js:516
  "Use ShowSounds", // cpanel.js:517
  "Display", // cpanel.js:519 help.js:443 help.js:481
  "High Contrast", // cpanel.js:520 cplfx.js:1093
  "Use this option if you want Citrouille to use colours and fonts designed for easy reading.", // cpanel.js:520
  "Use High Contrast", // cpanel.js:521
  "Cursor Options", // cpanel.js:522
  "Move the sliders to change the speed that the cursor blinks (blink rate) and the width of the cursor.", // cpanel.js:523
  "Blink Rate:", // cpanel.js:524
  "None", // cpanel.js:525 cpanel.js:852 cpanel.js:1090
  "Fast", // cpanel.js:525 cpanel.js:846 cpanel.js:852
  "Narrow", // cpanel.js:527
  "Wide", // cpanel.js:527
  "Mouse", // cpanel.js:529 cpanel.js:2081
  "MouseKeys", // cpanel.js:530 cplfx.js:1093
  "Use MouseKeys if you want to control the pointer with the numeric keypad on your keyboard.", // cpanel.js:530
  "Use MouseKeys", // cpanel.js:531
  "General", // cpanel.js:533 cpanel.js:562 cpanel.js:662
  "Automatic reset", // cpanel.js:534
  "Turn off accessibility features after idle for:", // cpanel.js:535
  "Notification", // cpanel.js:538 cplfx.js:1171 cplfx.js:1186
  "Give warning message when turning a feature on", // cpanel.js:539
  "Make a sound when turning a feature on or off", // cpanel.js:540
  "SerialKey devices", // cpanel.js:541
  "SerialKey devices allow alternative access to keyboard and mouse features.", // cpanel.js:542
  "Support SerialKey devices", // cpanel.js:543
  "Administrative options", // cpanel.js:546
  "Apply all settings to logon desktop", // cpanel.js:547
  "Apply all settings to defaults for new users", // cpanel.js:548
  "2-axis, 2-button joystick", // cpanel.js:556
  "2-axis, 4-button joystick", // cpanel.js:556
  "2-button flight yoke w/throttle", // cpanel.js:556
  "3-axis, 2-button joystick", // cpanel.js:557
  "3-axis, 4-button joystick", // cpanel.js:557
  "4-button flight yoke w/throttle", // cpanel.js:558
  "Game Controllers", // cpanel.js:561 cpanel.js:564 cpanel.js:577
  "These settings help you configure the game controllers installed on your computer.", // cpanel.js:563
  "Status", // cpanel.js:566 cpanel.js:1300 cpanel2.js:477
  "Not connected", // cpanel.js:570
  "Add...", // cpanel.js:574 cpanel.js:744 cpanel.js:1156
  "Remove", // cpanel.js:575 cpanel.js:745 cpanel.js:1155
  "Are you sure you want to delete {0}?", // cpanel.js:577
  "Properties", // cpanel.js:580 cpanel.js:735 cpanel.js:894
  "The game controller is not connected. Make sure it is plugged in to the game port, and then try again.", // cpanel.js:581
  "Troubleshoot...", // cpanel.js:585 cpanel.js:894 cpanel.js:1340
  "Advanced", // cpanel.js:587 cpanel.js:769 cpanel.js:1160
  "Controller IDs", // cpanel.js:588
  "Controller ID", // cpanel.js:592
  "Game Controller", // cpanel.js:592
  "Change...", // cpanel.js:595 cpanel.js:1490 cpanel.js:1674
  "Port Driver", // cpanel.js:597
  "Port Driver:", // cpanel.js:598
  "(none)", // cpanel.js:598 cpanel.js:1739 shell.js:1938
  "Poll with interrupts enabled", // cpanel.js:599
  "Add Game Controller", // cpanel.js:605
  "Select a game controller from the list below, and then click OK. If your controller does not appear in the list, click Add Other.", // cpanel.js:606
  "Game controllers:", // cpanel.js:607
  "Rudder/Pedals", // cpanel.js:612
  "Port:", // cpanel.js:613 cpanel.js:829
  "Gameport", // cpanel.js:613
  "Accessibility", // cpanel.js:625 cpanel.js:687
  "Always expand ALT text for images", // cpanel.js:625 cpanel.js:643
  "Move system caret with focus/selection changes", // cpanel.js:625 cpanel.js:643
  "Browsing", // cpanel.js:626
  "Disable script debugging", // cpanel.js:626 cpanel.js:640
  "Display a notification about every script error", // cpanel.js:626 cpanel.js:639
  "Enable folder view for FTP sites", // cpanel.js:626 cpanel.js:639
  "Enable page transitions", // cpanel.js:627
  "Notify when downloads complete", // cpanel.js:627
  "Reuse windows for launching shortcuts", // cpanel.js:627
  "Show friendly HTTP error messages", // cpanel.js:628
  "Show friendly URLs", // cpanel.js:628
  "Underline links", // cpanel.js:628
  "Use inline AutoComplete", // cpanel.js:628
  "Use smooth scrolling", // cpanel.js:629 cpanel.js:642
  "HTTP 1.1 settings", // cpanel.js:630
  "Use HTTP 1.1", // cpanel.js:630
  "Use HTTP 1.1 through proxy connections", // cpanel.js:630 cpanel.js:640
  "Multimedia", // cpanel.js:631
  "Play animations", // cpanel.js:631
  "Play sounds in web pages", // cpanel.js:631
  "Play videos in web pages", // cpanel.js:631
  "Show pictures", // cpanel.js:631
  "Smart image dithering", // cpanel.js:631
  "Printing", // cpanel.js:632
  "Print background colours and images", // cpanel.js:632 cpanel.js:641
  "Search from the Address bar", // cpanel.js:633 cpanel.js:777
  "Display results, and go to the most likely site", // cpanel.js:633 cpanel.js:644
  "Do not search from the Address bar", // cpanel.js:633 cpanel.js:644
  "Just display the results in the main window", // cpanel.js:634 cpanel.js:645 cpanel.js:648
  "Just go to the most likely site", // cpanel.js:634 cpanel.js:645
  "Security", // cpanel.js:635 cpanel.js:690
  "Check for publisher's certificate revocation", // cpanel.js:635
  "Do not save encrypted pages to disk", // cpanel.js:635 cpanel.js:641
  "Empty Temporary Internet Files folder when browser is closed", // cpanel.js:636 cpanel.js:642
  "Use SSL 2.0", // cpanel.js:636
  "Use SSL 3.0", // cpanel.js:636
  "Warn about invalid site certificates", // cpanel.js:637
  "Warn if changing between secure and not secure mode", // cpanel.js:637
  "Internet", // cpanel.js:651
  "This zone contains all Web sites you haven't placed in other zones", // cpanel.js:651
  "Local intranet", // cpanel.js:652
  "This zone contains all Web sites that are on your organisation's intranet.", // cpanel.js:652
  "Trusted sites", // cpanel.js:653
  "This zone contains Web sites that you trust not to damage your computer or data.", // cpanel.js:653
  "Restricted sites", // cpanel.js:654
  "This zone contains Web sites that could potentially damage your computer or data.", // cpanel.js:654
  "Low", // cpanel.js:655 cpanel.js:1090 cplfx.js:1234
  "- Minimal safeguards and warning prompts are provided", // cpanel.js:655
  "- Most content is downloaded and run without prompts", // cpanel.js:655
  "- All active content can run", // cpanel.js:655
  "Medium-low", // cpanel.js:656
  "- Same as Medium without prompts", // cpanel.js:656
  "- Most content will be run without prompts", // cpanel.js:656
  "- Unsigned ActiveX controls will not be downloaded", // cpanel.js:656 cpanel.js:657
  "Medium", // cpanel.js:657 cpanel.js:1090
  "- Safe browsing and still functional", // cpanel.js:657
  "- Prompts before downloading potentially unsafe content", // cpanel.js:657
  "High", // cpanel.js:658 cpanel.js:1090 cplfx.js:1234
  "- The safest way to browse but also the least functional", // cpanel.js:658
  "- Less secure features are disabled", // cpanel.js:658
  "Internet Properties", // cpanel.js:661
  "Home page", // cpanel.js:663
  "You can change which page to use for your home page.", // cpanel.js:668
  "Address:", // cpanel.js:669 cpanel.js:829
  "Use Current", // cpanel.js:671
  "Use Default", // cpanel.js:672 cpanel.js:1077
  "Use Blank", // cpanel.js:673
  "Temporary Internet files", // cpanel.js:674
  "Pages you view on the Internet are stored in a special folder for quick viewing later.", // cpanel.js:675
  "Delete Files...", // cpanel.js:676 cpanel.js:2058
  "Delete Files", // cpanel.js:677
  "Delete all files in the Temporary Internet Files folder?", // cpanel.js:677
  "Settings...", // cpanel.js:678 cpanel.js:727
  "History", // cpanel.js:679
  "The History folder contains links to pages you've visited, for quick access to recently viewed pages.", // cpanel.js:680
  "Days to keep pages in history:", // cpanel.js:681
  "Clear History", // cpanel.js:682
  "Internet Options", // cpanel.js:683 cpanel.js:2078
  "Are you sure you want to delete all items in your History folder?", // cpanel.js:683
  "Colours...", // cpanel.js:686
  "Colours", // cpanel.js:686 cpanel.js:1980
  "Fonts...", // cpanel.js:686
  "Fonts", // cpanel.js:686 shell.js:1984
  "Languages...", // cpanel.js:687
  "Language Preference", // cpanel.js:687
  "Accessibility...", // cpanel.js:687
  "Select a Web content zone to specify its security settings.", // cpanel.js:691
  "Security level for this zone", // cpanel.js:703
  "Custom Level...", // cpanel.js:713
  "Security Settings", // cpanel.js:713 cpanel2.js:534
  "Default Level", // cpanel.js:714
  "Content", // cpanel.js:722
  "Content Advisor", // cpanel.js:723 cpanel.js:726
  "Ratings help you control the Internet content that can be viewed on this computer.", // cpanel.js:724
  "Enable...", // cpanel.js:725
  "Content Advisor could not access the ratings file. The file may be missing or corrupted.", // cpanel.js:726
  "Certificates", // cpanel.js:728 cpanel.js:1774 cpanel.js:1774
  "Use certificates to positively identify yourself, certification authorities, and publishers.", // cpanel.js:729
  "Certificates...", // cpanel.js:730
  "Certificate Manager", // cpanel.js:730
  "Publishers...", // cpanel.js:730
  "Authenticode(tm) Security Technology", // cpanel.js:730
  "Personal information", // cpanel.js:731
  "AutoComplete stores previous entries and suggests matches for you.", // cpanel.js:732
  "AutoComplete...", // cpanel.js:733
  "AutoComplete Settings", // cpanel.js:733
  "CT Profile Assistant stores your personal information.", // cpanel.js:734
  "My Profile...", // cpanel.js:735
  "Connections", // cpanel.js:737
  "Use the Internet Connection Wizard to connect your computer to the Internet.", // cpanel.js:738
  "Setup...", // cpanel.js:739
  "Dial-up settings", // cpanel.js:740
  "Never dial a connection", // cpanel.js:747
  "Dial whenever a network connection is not present", // cpanel.js:747
  "Always dial my default connection", // cpanel.js:748
  "Set Default", // cpanel.js:749
  "Current:  None", // cpanel.js:750
  "Local Area Network (LAN) settings", // cpanel.js:751
  "LAN Settings...", // cpanel.js:752
  "Programs", // cpanel.js:754 cpanel2.js:141 cpanel2.js:243
  "Internet programs", // cpanel.js:755
  "You can specify which program Citrouille automatically uses for each Internet service.", // cpanel.js:756
  "HTML editor:", // cpanel.js:757
  "E-mail:", // cpanel.js:757
  "Newsgroups:", // cpanel.js:757
  "Internet call:", // cpanel.js:757
  "Calendar:", // cpanel.js:758
  "Contact list:", // cpanel.js:758
  "You can reset Citrouille Search defaults for home and search pages.", // cpanel.js:763
  "Reset Web Settings...", // cpanel.js:764
  "Reset Web Settings", // cpanel.js:765
  "You can reset your home and search pages to their defaults.", // cpanel.js:765
  "Citrouille Search should check to see whether it is the default browser", // cpanel.js:767
  "Settings:", // cpanel.js:770
  "Restore Defaults", // cpanel.js:793 shell.js:1887
  "These settings take effect the next time the browser starts.", // cpanel.js:798
  "Check for newer versions of stored pages:", // cpanel.js:803
  "Every visit to the page", // cpanel.js:805
  "Every time you start the browser", // cpanel.js:805
  "Automatically", // cpanel.js:806
  "Never", // cpanel.js:806 cpanel.js:1228 cpanel2.js:1176
  "Temporary Internet files folder", // cpanel.js:807
  "Current location:", // cpanel.js:808
  "Amount of disk space to use:", // cpanel.js:809
  "16 MB", // cpanel.js:810
  "Move Folder...", // cpanel.js:811
  "View Files...", // cpanel.js:811 cpanel.js:2058
  "View Objects...", // cpanel.js:812
  "Local Area Network (LAN) Settings", // cpanel.js:817
  "Automatic configuration", // cpanel.js:819
  "Automatic configuration may override manual settings. To ensure the use of manual settings, disable automatic configuration.", // cpanel.js:820
  "Automatically detect settings", // cpanel.js:821
  "Use automatic configuration script", // cpanel.js:822
  "Address", // cpanel.js:824 main.js:907
  "Proxy server", // cpanel.js:825
  "Use a proxy server", // cpanel.js:826
  "Advanced...", // cpanel.js:828 cpanel.js:1993 cpanel.js:2008
  "Keyboard Properties", // cpanel.js:838
  "Speed", // cpanel.js:839 cpanel.js:1083
  "Character repeat", // cpanel.js:840
  "Repeat delay:", // cpanel.js:842 cplfx.js:1209
  "Long", // cpanel.js:843
  "Short", // cpanel.js:843
  "Repeat rate:", // cpanel.js:845 cplfx.js:1210
  "Slow", // cpanel.js:846 cpanel.js:1014 cpanel.js:1086
  "Click here and hold down a key to test repeat rate:", // cpanel.js:847
  "Cursor blink rate", // cpanel.js:850
  "Input Locales", // cpanel.js:866 regional.js:202 regional.js:323
  "Hardware", // cpanel.js:867 cpanel.js:1096 cpanel.js:1424
  "Standard 101/102-Key PS/2 Keyboard", // cpanel.js:868 cpanel2.js:59
  "Keyboards", // cpanel.js:868 cpanel.js:930 cpanel2.js:59
  "plugged into keyboard port", // cpanel.js:868
  "Devices:", // cpanel.js:878
  "Device Properties", // cpanel.js:883
  "Device status: This device is working properly.", // cpanel.js:885
  "Manufacturer: (Standard {0} types)", // cpanel.js:889
  "Device type:\t{0}", // cpanel.js:900
  "Manufacturer:\t(Standard {0} types)", // cpanel.js:900
  "Location:\t{0}", // cpanel.js:900 cpanel2.js:924
  "Device status", // cpanel.js:901
  "This device is working properly.", // cpanel.js:903 cpanel2.js:363
  "If you are having problems with this device, click Troubleshooter to start the troubleshooter.", // cpanel.js:903
  "Troubleshooter...", // cpanel.js:904
  "Device usage:", // cpanel.js:905
  "Use this device (enable)", // cpanel.js:906
  "Driver", // cpanel.js:907 cpanel2.js:565
  "Driver Provider:\t{0}", // cpanel.js:909
  "Driver Date:\tNot available", // cpanel.js:909
  "Driver Version:\t5.0", // cpanel.js:909
  "Digital Signer:\t{0}", // cpanel.js:909 cpanel.js:939
  "Driver Details...", // cpanel.js:911
  "Uninstall", // cpanel.js:911 cpanel2.js:1029
  "Confirm Device Removal", // cpanel.js:912
  "Warning: You are about to uninstall this device from your system.", // cpanel.js:914
  "Update Driver...", // cpanel.js:916
  "Mice and other pointing devices", // cpanel.js:930 cpanel.js:1097 cpanel2.js:60
  "Display adapters", // cpanel.js:931 cpanel.js:1994 cpanel2.js:54
  "Sound, video and game controllers", // cpanel.js:931 cpanel.js:2013 cpanel.js:2014
  "Driver File Details", // cpanel.js:934
  "Driver files:", // cpanel.js:936
  "No driver files are required or have been loaded for this device.", // cpanel.js:937
  "Provider:\t{0}", // cpanel.js:939
  "File version:\t{0}", // cpanel.js:939
  "Copyright:\t{0}", // cpanel.js:939
  "Not available", // cpanel.js:939 cpanel.js:939 cpanel.js:940
  "Not digitally signed", // cpanel.js:940
  "Upgrade Device Driver Wizard", // cpanel.js:949
  "Welcome to the Upgrade Device Driver Wizard", // cpanel.js:951
  "This wizard helps you upgrade a device driver for a hardware device.", // cpanel.js:952
  "To continue, click Next.", // cpanel.js:952 cpanel.js:1353 cpanel.js:1580
  "Install Hardware Device Drivers", // cpanel.js:954
  "A device driver is a software program that enables a hardware device to work with an operating system.", // cpanel.js:954
  "This wizard upgrades drivers for the following hardware device:", // cpanel.js:955
  "Upgrading to a newer version of a device driver may add functionality to or improve the performance of this device.", // cpanel.js:957
  "What do you want the wizard to do?", // cpanel.js:958
  "Search for a suitable driver for my device (recommended)", // cpanel.js:959
  "Display a list of the known drivers for this device so that I can choose a specific driver", // cpanel.js:960
  "Locate Driver Files", // cpanel.js:962
  "Where do you want Citrouille to search for driver files?", // cpanel.js:962
  "Search for driver files for the following hardware device:", // cpanel.js:963
  "The wizard searches for suitable drivers in its driver database on your computer and in any of the following optional search locations that you specify.", // cpanel.js:965
  "Optional search locations:", // cpanel.js:966
  "Floppy disk drives", // cpanel.js:968 cpanel2.js:57
  "CD-ROM drives", // cpanel.js:968
  "Specify a location", // cpanel.js:968
  "Tarte Actualisation", // cpanel.js:968 cpanel2.js:215 cpanel2.js:741
  "Completing the Upgrade Device Driver Wizard", // cpanel.js:972
  "The wizard could not find a better match for your hardware than the driver you currently have installed.", // cpanel.js:974
  "To close this wizard, click Finish.", // cpanel.js:974 cpanel.js:1376 cpanel.js:1589
  "Normal Select", // cpanel.js:982 cpanel.js:1003
  "Help Select", // cpanel.js:982
  "Working In Background", // cpanel.js:982
  "Busy", // cpanel.js:982
  "Precision Select", // cpanel.js:983
  "Text Select", // cpanel.js:983
  "Handwriting", // cpanel.js:983
  "Unavailable", // cpanel.js:983 cpanel.js:1655 cpanel.js:1656
  "Vertical Resize", // cpanel.js:984
  "Horizontal Resize", // cpanel.js:984
  "Diagonal Resize 1", // cpanel.js:984
  "Diagonal Resize 2", // cpanel.js:985
  "Move", // cpanel.js:985 fs.js:350 fs.js:417
  "Alternate Select", // cpanel.js:985
  "Link Select", // cpanel.js:985
  "Mouse Properties", // cpanel.js:991
  "Buttons", // cpanel.js:992
  "Button configuration", // cpanel.js:993
  "Right-handed", // cpanel.js:994
  "Left-handed", // cpanel.js:994
  "Left Button:", // cpanel.js:1001
  "- Normal Select", // cpanel.js:1001
  "- Normal Drag", // cpanel.js:1001 cpanel.js:1003
  "Right Button:", // cpanel.js:1001
  "- Context Menu", // cpanel.js:1001
  "- Special Drag", // cpanel.js:1001 cpanel.js:1002
  "Context Menu", // cpanel.js:1002
  "Files and Folders", // cpanel.js:1006
  "Single-click to open an item (point to select)", // cpanel.js:1009 shell.js:1875
  "Double-click to open an item (single-click to select)", // cpanel.js:1010 shell.js:1881
  "Double-click speed", // cpanel.js:1011
  "Test area:", // cpanel.js:1016 cplfx.js:1198 cplfx.js:1213
  "Pointers", // cpanel.js:1026
  "Scheme", // cpanel.js:1027
  "(None)", // cpanel.js:1029 shell.js:955 shell.js:1662
  "Tarte Black (system scheme)", // cpanel.js:1029
  "Tarte Inverted (system scheme)", // cpanel.js:1029
  "Tarte Standard (extra large) (system scheme)", // cpanel.js:1030
  "Tarte Standard (large) (system scheme)", // cpanel.js:1030
  "Tarte Standard (system scheme)", // cpanel.js:1031
  "Confirm Cursor Scheme Removal", // cpanel.js:1046
  "Are you sure you want to remove the cursor scheme '{0}'?", // cpanel.js:1046
  "Save As...", // cpanel.js:1050 cpanel.js:1264 cpanel.js:1937
  "Save this cursor scheme as:", // cpanel.js:1051
  "Customise:", // cpanel.js:1057
  "Enable pointer shadow", // cpanel.js:1078
  "Cursors", // cpanel.js:1079
  "Motion", // cpanel.js:1082
  "Adjust how fast your pointer moves", // cpanel.js:1085
  "Acceleration", // cpanel.js:1087
  "Adjust how much your pointer accelerates as you move it faster", // cpanel.js:1089
  "Snap to default", // cpanel.js:1092
  "Move pointer to the default button in dialog boxes", // cpanel.js:1094
  "PS/2 Compatible Mouse", // cpanel.js:1097 cpanel2.js:60
  "plugged into PS/2 mouse port", // cpanel.js:1097
  "Kanland", // cpanel.js:1109 cpanel.js:1110 cpanel.js:1113
  "My Location", // cpanel.js:1116 cpanel.js:1192
  "Phone And Modem Options", // cpanel.js:1120
  "Dialling Rules", // cpanel.js:1121
  "The list below shows the locations you have specified. Select the location from which you are dialling.", // cpanel.js:1122
  "Locations:", // cpanel.js:1123
  "Location", // cpanel.js:1124
  "Area Code", // cpanel.js:1124 cpanel.js:1207
  "Location from which you are dialling: {0}", // cpanel.js:1135
  "Phone and Modem Options", // cpanel.js:1138 cpanel.js:1215 cpanel.js:2082
  "Are you sure you want to delete the location \"{0}\"?", // cpanel.js:1138
  "New...", // cpanel.js:1141 cpanel.js:1208 cpanel.js:1701
  "Edit...", // cpanel.js:1143 cpanel.js:1208 cpanel.js:1702
  "Modems", // cpanel.js:1150
  "The following modems are installed:", // cpanel.js:1151
  "Modem", // cpanel.js:1152
  "Attached To", // cpanel.js:1152
  "Install New Modem", // cpanel.js:1157
  "Citrouille did not find a modem attached to this computer.", // cpanel.js:1157
  "The following telephony providers are installed on this computer:", // cpanel.js:1161
  "Providers:", // cpanel.js:1162
  "CT H.323 Telephony Service Provider", // cpanel.js:1163
  "NDIS Proxy TAPI Service Provider", // cpanel.js:1163
  "NDISWAN TAPI Service Provider", // cpanel.js:1163
  "TAPI Kernel-Mode Service Provider", // cpanel.js:1164
  "Unimodem 5 Service Provider", // cpanel.js:1164
  "Configure...", // cpanel.js:1168 cpanel.js:1305 cpanel2.js:570
  "What country/region are you in now?", // cpanel.js:1173
  "What area code (or city code) are you in now?", // cpanel.js:1175
  "If you need to specify a carrier code, what is it?", // cpanel.js:1177
  "If you dial a number to access an outside line, what is it?", // cpanel.js:1179
  "The phone system at this location uses:", // cpanel.js:1181
  "Tone dialling", // cpanel.js:1182
  "Pulse dialling", // cpanel.js:1182
  "Location Information", // cpanel.js:1187
  "Before you can make any phone or modem connections, Citrouille needs the following information about your current location.", // cpanel.js:1188
  "New Location", // cpanel.js:1198 cpanel.js:1199
  "Edit Location", // cpanel.js:1199
  "Location name:", // cpanel.js:1203
  "Area Code Rules", // cpanel.js:1205
  "This location has the area code rules shown below.", // cpanel.js:1206
  "Prefixes", // cpanel.js:1207
  "Calling Card", // cpanel.js:1209
  "Select the calling card you will use, or click New to add a different card.", // cpanel.js:1210
  "None (Direct Dial)", // cpanel.js:1211
  "You must type a name for this location.", // cpanel.js:1215
  "Home/Office Desk", // cpanel.js:1223
  "Portable/Laptop", // cpanel.js:1223
  "Presentation", // cpanel.js:1223
  "Always On", // cpanel.js:1224
  "Minimal Power Management", // cpanel.js:1224
  "Max Battery", // cpanel.js:1224
  "After 1 min", // cpanel.js:1225
  "After 2 mins", // cpanel.js:1225
  "After 3 mins", // cpanel.js:1225
  "After 5 mins", // cpanel.js:1225
  "After 10 mins", // cpanel.js:1225
  "After 15 mins", // cpanel.js:1226
  "After 20 mins", // cpanel.js:1226
  "After 25 mins", // cpanel.js:1226
  "After 30 mins", // cpanel.js:1226
  "After 45 mins", // cpanel.js:1226
  "After 1 hour", // cpanel.js:1227
  "After 2 hours", // cpanel.js:1227
  "After 3 hours", // cpanel.js:1227
  "After 4 hours", // cpanel.js:1227
  "After 5 hours", // cpanel.js:1227
  "Power Options Properties", // cpanel.js:1235
  "Power Schemes", // cpanel.js:1236
  "Select the power scheme with the most appropriate settings for this computer. Note that changing the settings below will modify the selected scheme.", // cpanel.js:1238
  "Power schemes", // cpanel.js:1239
  "Delete Scheme", // cpanel.js:1255
  "Are you sure you want to delete the power scheme: \"{0}\"?", // cpanel.js:1255
  "Save this power scheme as:", // cpanel.js:1266
  "Settings for {0} power scheme", // cpanel.js:1275
  "Turn off monitor:", // cpanel.js:1278
  "Turn off hard disks:", // cpanel.js:1278
  "System standby:", // cpanel.js:1279
  "Select the power-saving settings you want to use.", // cpanel.js:1282
  "Options", // cpanel.js:1283 cplfx.js:1168 help.js:366
  "Always show icon on the taskbar", // cpanel.js:1284
  "Prompt for password when computer goes off standby", // cpanel.js:1285
  "Hibernate", // cpanel.js:1287 cpanel.js:1289
  "When your computer hibernates, it stores whatever it has in memory on your hard disk and then shuts down. When your computer comes out of hibernation, it returns to its previous state.", // cpanel.js:1288
  "Enable hibernate support", // cpanel.js:1290
  "Disk space for hibernation", // cpanel.js:1291
  "Free disk space:\t\t{0} MB", // cpanel.js:1292
  "Disk space required to hibernate:\t{0} MB", // cpanel.js:1292
  "Advanced Power Management (APM) support is available on your computer. APM reduces the power consumption of your computer.", // cpanel.js:1295
  "Advanced Power Management", // cpanel.js:1296
  "Enable Advanced Power Management support", // cpanel.js:1297
  "Current power source:", // cpanel.js:1302
  "Estimated UPS runtime:", // cpanel.js:1302
  "Estimated UPS capacity:", // cpanel.js:1302
  "Battery condition:", // cpanel.js:1302
  "Details", // cpanel.js:1303
  "Manufacturer:\t(None)", // cpanel.js:1304
  "Model:\t\t(None)", // cpanel.js:1304
  "About...", // cpanel.js:1306 cpanel.js:2008
  "About UPS", // cpanel.js:1306
  "Uninterruptible Power Supply", // cpanel.js:1306 cpanel2.js:474
  "Select...", // cpanel.js:1307
  "UPS Selection", // cpanel.js:1308
  "There is no uninterruptible power supply connected to a serial port of this computer.", // cpanel.js:1308
  "Service status", // cpanel.js:1310
  "The UPS service is not running.", // cpanel.js:1311
  "Scanners and Cameras Properties", // cpanel.js:1321
  "Devices", // cpanel.js:1322 cpanel2.js:343
  "The following scanners or cameras are installed:", // cpanel.js:1323
  "Scanners and Cameras", // cpanel.js:1342 cpanel.js:2084
  "The device is not connected. Make sure it is plugged in and turned on, and then try again.", // cpanel.js:1342
  "Scanner and Camera Installation Wizard", // cpanel.js:1350 cpanel.js:1355 cpanel.js:1364
  "Welcome to the Scanner and Camera Installation Wizard", // cpanel.js:1352
  "This wizard helps you install a scanner, digital camera, or other image device.", // cpanel.js:1353
  "Select the manufacturer and model of your device.", // cpanel.js:1355
  "Manufacturer:", // cpanel.js:1358
  "Generic", // cpanel.js:1358 cpanel2.js:739
  "Model:", // cpanel.js:1359
  "Generic Scanner", // cpanel.js:1360 cpanel.js:1371 cpanel.js:1378
  "Generic Digital Camera", // cpanel.js:1360 cpanel.js:1371
  "Have Disk...", // cpanel.js:1362 cpanel2.js:741
  "Select the port your device is attached to.", // cpanel.js:1364
  "Available ports:", // cpanel.js:1365
  "Automatic port select", // cpanel.js:1366
  "Communications Port (COM1)", // cpanel.js:1366 cpanel2.js:63
  "Communications Port (COM2)", // cpanel.js:1367 cpanel2.js:63
  "Printer Port (LPT1)", // cpanel.js:1367 cpanel2.js:63
  "Type a name for this device.", // cpanel.js:1370
  "Name:", // cpanel.js:1373 shell.js:1484
  "Completing the Scanner and Camera Installation Wizard", // cpanel.js:1375
  "You have successfully completed the Scanner and Camera Installation Wizard.", // cpanel.js:1376
  "ASHBROW-7Q4K2M", // cpanel.js:1383
  "Profile 1", // cpanel.js:1390
  "System Properties", // cpanel.js:1404
  "System:", // cpanel.js:1410
  "Registered to:", // cpanel.js:1410
  "Computer:", // cpanel.js:1410
  "x86 Family 6 Model 8 Stepping 3", // cpanel.js:1410 cpanel2.js:500
  "AT/AT COMPATIBLE", // cpanel.js:1410
  "{0} KB RAM", // cpanel.js:1410
  "Network Identification", // cpanel.js:1414 cpanel.js:1558 cpanel.js:1559
  "Citrouille uses the following information to identify your computer on the network.", // cpanel.js:1415
  "Full computer name:\t{0}.", // cpanel.js:1418
  "Workgroup:\t\t{0}", // cpanel.js:1418
  "To use the Network Identification Wizard to join a domain and create a local user, click Network ID.", // cpanel.js:1421
  "Network ID", // cpanel.js:1421
  "To rename this computer or join a domain, click Properties.", // cpanel.js:1422
  "Hardware Wizard", // cpanel.js:1425
  "The Hardware wizard helps you install hardware.", // cpanel.js:1426
  "Hardware Wizard...", // cpanel.js:1427
  "Device Manager", // cpanel.js:1428 cpanel2.js:449 cpanel2.js:528
  "The Device Manager lists all the hardware devices installed on your computer. Use the Device Manager to change the properties of any device.", // cpanel.js:1429
  "Driver Signing...", // cpanel.js:1430
  "Device Manager...", // cpanel.js:1430
  "Hardware Profiles", // cpanel.js:1431 cpanel.js:1610
  "Hardware profiles provide a way for you to set up and store different hardware configurations.", // cpanel.js:1432
  "Hardware Profiles...", // cpanel.js:1433
  "User Profiles", // cpanel.js:1435
  "User profiles contain desktop settings and other information related to your logon. A different profile can be created on each computer you use, or you can select a roaming profile that is the same on every computer you use.", // cpanel.js:1436
  "Profiles stored on this computer:", // cpanel.js:1437
  "Modified", // cpanel.js:1440
  "Local", // cpanel.js:1441
  "Change Type...", // cpanel.js:1448
  "Copy To...", // cpanel.js:1448
  "Performance", // cpanel.js:1451 cpanel2.js:645 cpanel2.js:646
  "Performance options control how applications use memory, which affects the speed of your computer.", // cpanel.js:1452
  "Performance Options...", // cpanel.js:1453
  "Environment Variables", // cpanel.js:1454 cpanel.js:1683
  "Environment variables tell your computer where to find certain types of information.", // cpanel.js:1455
  "Environment Variables...", // cpanel.js:1456
  "Startup and Recovery", // cpanel.js:1457 cpanel.js:1728
  "Startup and recovery options tell your computer how to start and what to do if an error causes your computer to stop.", // cpanel.js:1458
  "Startup and Recovery...", // cpanel.js:1459
  "Change Profile Type", // cpanel.js:1468
  "When {0} logs onto this computer, should the operating system use the roaming profile or just the locally cached copy of the roaming profile.", // cpanel.js:1469
  "Roaming profile", // cpanel.js:1471
  "Local profile", // cpanel.js:1471
  "Copy To", // cpanel.js:1484 cpanel.js:1494
  "Copy profile to", // cpanel.js:1485
  "Permitted to use", // cpanel.js:1488
  "The specified path is invalid.", // cpanel.js:1494
  "Error Copying File or Folder", // cpanel.js:1495 fs.js:200
  "Cannot copy NTUSER: The process cannot access the file because it is being used by another process.", // cpanel.js:1495
  "Browse for Folder", // cpanel.js:1511
  "Choose a folder:", // cpanel.js:1512
  "Administrators", // cpanel.js:1522 cpanel.js:1759 cpanel2.js:486
  "Backup Operators", // cpanel.js:1522 cpanel2.js:487
  "Guests", // cpanel.js:1522 cpanel2.js:488
  "Power Users", // cpanel.js:1522 cpanel2.js:489
  "Replicator", // cpanel.js:1522 cpanel2.js:490
  "Users", // cpanel.js:1522 cpanel.js:1754 cpanel2.js:483
  "Select User or Group", // cpanel.js:1523
  "In Folder", // cpanel.js:1525 shell.js:1066
  "Identification Changes", // cpanel.js:1533 cpanel.js:1550
  "You can change the name and the membership of this computer. Changes may affect access to network resources.", // cpanel.js:1535
  "Computer name:", // cpanel.js:1536
  "Full computer name:", // cpanel.js:1541
  "More...", // cpanel.js:1543
  "Member of", // cpanel.js:1544
  "Domain:", // cpanel.js:1545
  "Workgroup:", // cpanel.js:1545
  "The new computer name \"{0}\" contains characters that are not allowed, or is longer than 15 characters.", // cpanel.js:1550
  "Welcome to the {0} workgroup.", // cpanel.js:1558
  "You must restart this computer for the changes to take effect.", // cpanel.js:1559
  "DNS Suffix and NetBIOS Computer Name", // cpanel.js:1566
  "Primary DNS suffix of this computer:", // cpanel.js:1568
  "Change primary DNS suffix when domain membership changes", // cpanel.js:1570
  "NetBIOS computer name:", // cpanel.js:1571
  "This name is used for interoperability with older computers and services.", // cpanel.js:1573
  "Network Identification Wizard", // cpanel.js:1577 cpanel.js:1587
  "Welcome to the Network Identification Wizard", // cpanel.js:1579
  "This wizard helps you connect your computer to a network.", // cpanel.js:1580
  "Connecting to the Network", // cpanel.js:1582
  "How do you use this computer?", // cpanel.js:1582
  "Select the option that best describes your network:", // cpanel.js:1583
  "This computer is part of a business network, and I use it to connect to other computers at work", // cpanel.js:1585
  "This computer is for home use and is not part of a business network", // cpanel.js:1586
  "The computer is not connected to a network. Check that the network cable is plugged in, and then try again.", // cpanel.js:1587 cpanel2.js:716 cpanel2.js:1085
  "Completing the Network Identification Wizard", // cpanel.js:1588
  "You have successfully completed the Network Identification Wizard.", // cpanel.js:1589
  "Driver Signing Options", // cpanel.js:1595
  "During hardware installation, Citrouille might detect software that has not passed testing to verify its compatibility with Citrouille Tarte 2000.", // cpanel.js:1597
  "File signature verification", // cpanel.js:1598
  "Ignore - Install all files, regardless of file signature", // cpanel.js:1599
  "Warn - Display a message before installing an unsigned file", // cpanel.js:1600
  "Block - Prevent installation of unsigned files", // cpanel.js:1601
  "Administrator option", // cpanel.js:1602
  "Apply setting as system default", // cpanel.js:1603
  "You can set up hardware profiles for different hardware configurations. At startup, you can choose the profile you want to use.", // cpanel.js:1611
  "Available hardware profiles:", // cpanel.js:1612
  "(Current)", // cpanel.js:1614
  "From:", // cpanel.js:1620
  "To:", // cpanel.js:1621
  "Warning", // cpanel.js:1626 cpanel2.js:455
  "The profile name is already in use.", // cpanel.js:1626
  "Copy Profile", // cpanel.js:1632
  "Copy of {0}", // cpanel.js:1632
  "Rename Profile", // cpanel.js:1634
  "Confirm Profile Delete", // cpanel.js:1637
  "Are you sure you want to delete the hardware profile \"{0}\"?", // cpanel.js:1637
  "Hardware profiles selection", // cpanel.js:1641 cpanel.js:1662
  "When Citrouille starts:", // cpanel.js:1642
  "Wait until I select a hardware profile", // cpanel.js:1644
  "Select the first profile listed if I don't select a profile in", // cpanel.js:1644
  "Dock ID:", // cpanel.js:1655
  "Serial Number:", // cpanel.js:1656
  "This is a portable computer", // cpanel.js:1658
  "The docking state is unknown", // cpanel.js:1659
  "The computer is docked", // cpanel.js:1659
  "The computer is undocked", // cpanel.js:1659
  "Always include this profile as an option when Citrouille starts", // cpanel.js:1663
  "Performance Options", // cpanel.js:1668
  "Application response", // cpanel.js:1669
  "Optimise performance for:", // cpanel.js:1670
  "Applications", // cpanel.js:1671 shell.js:1209
  "Background services", // cpanel.js:1671
  "Virtual memory", // cpanel.js:1673
  "Total paging file size for all drive volumes:", // cpanel.js:1674
  "Virtual Memory", // cpanel.js:1675
  "Drive [Volume Label]\tPaging File Size (MB)", // cpanel.js:1675
  "User variables for {0}", // cpanel.js:1684
  "New User Variable", // cpanel.js:1684
  "Edit User Variable", // cpanel.js:1684
  "System variables", // cpanel.js:1685
  "New System Variable", // cpanel.js:1685
  "Edit System Variable", // cpanel.js:1685
  "Variable", // cpanel.js:1687
  "Value", // cpanel.js:1687 cpanel2.js:498
  "Variable Name:", // cpanel.js:1717
  "Variable Value:", // cpanel.js:1717
  "System startup", // cpanel.js:1730
  "Default operating system:", // cpanel.js:1731
  "\"{0}\" /fastdetect", // cpanel.js:1732
  "Display list of operating systems for", // cpanel.js:1733
  "System Failure", // cpanel.js:1734
  "Write an event to the system log", // cpanel.js:1735
  "Send an administrative alert", // cpanel.js:1736
  "Automatically reboot", // cpanel.js:1737
  "Write Debugging Information", // cpanel.js:1738
  "Small Memory Dump (64 KB)", // cpanel.js:1739
  "Kernel Memory Dump", // cpanel.js:1739
  "Complete Memory Dump", // cpanel.js:1740
  "Small Dump Directory:", // cpanel.js:1741
  "%TARTE%\\Minidump", // cpanel.js:1742
  "Overwrite any existing file", // cpanel.js:1743
  "Users and Passwords", // cpanel.js:1753 cpanel.js:1763 cpanel.js:1765
  "Use the list below to grant or deny users access to your computer, and to change passwords and other settings.", // cpanel.js:1756
  "Users must enter a user name and password to use this computer.", // cpanel.js:1757
  "Users for this computer:", // cpanel.js:1758
  "User Name", // cpanel.js:1759 cpanel2.js:502
  "Group", // cpanel.js:1759
  "This computer is set up for one user only.", // cpanel.js:1763
  "You cannot remove the user account you are currently logged on with.", // cpanel.js:1765
  "Password for {0}", // cpanel.js:1767
  "To change your password, press Ctrl-Alt-Del and select Change Password.", // cpanel.js:1769
  "Certificate Management", // cpanel.js:1772
  "Manage your passwords, certificates, and other identifiers.", // cpanel.js:1773
  "There are no certificates on this computer.", // cpanel.js:1774
  "Advanced user management", // cpanel.js:1775
  "Local Users and Groups can be used to perform advanced user management tasks.", // cpanel.js:1776
  "Secure Boot Settings", // cpanel.js:1778
  "Secure boot ensures that the Citrouille logon prompt appears only when you press Ctrl-Alt-Delete.", // cpanel.js:1779
  "Require users to press Ctrl-Alt-Delete before logging on", // cpanel.js:1780
  "User name:", // cpanel.js:1787 cplfx.js:1703 cplfx.js:1777
  "Full name:", // cpanel.js:1787
  "Description:", // cpanel.js:1787 cpanel2.js:277
  "Group Membership", // cpanel.js:1791
  "What level of access do you want to grant this user?", // cpanel.js:1792
  "Standard user (Power Users Group)", // cpanel.js:1794
  "Restricted user (Users Group)", // cpanel.js:1794
  "Other: Administrators", // cpanel.js:1794
  "Tarte Standard", // cpanel.js:1809 cpanel.js:1933 cplfx.js:48
  "(CUT-13:00) Ainahanau Time : Ainahanau", // cpanel.js:1821
  "(CUT-12:00) Ainahanau Outpost Time : Ainahanau", // cpanel.js:1822
  "(CUT-11:00) Abaland Standard Time : Abaland", // cpanel.js:1823
  "(CUT-10:00) West Ditokian Time : Hokan Islands, Powles' Island, Tefania, Tetaari, Vosennac", // cpanel.js:1824
  "(CUT-09:00) Arany Islands Time : Nuteamryn", // cpanel.js:1825
  "(CUT-09:00) West Central Ditokian Time : Isesifoa, Marzon Islands, Nodavanua", // cpanel.js:1826
  "(CUT-08:00) East Central Ditokian Time : Fellnoro-Avantan Chiliadnesia, Karatan", // cpanel.js:1827
  "(CUT-08:00) Far Western Sakanese Time : Hunmea, Nuteamryn, Sirsenritkuni", // cpanel.js:1828
  "(CUT-07:00) Central Amryn Time : Nuteamryn", // cpanel.js:1829
  "(CUT-07:00) East Ditokian Time : Karatan, Tanahosi", // cpanel.js:1830
  "(CUT-07:00) West Mosiran Time : Mosira", // cpanel.js:1831
  "(CUT-06:00) Dagisland Mean Time : Dagisland", // cpanel.js:1832
  "(CUT-06:00) East Mosiran Time : Mosira", // cpanel.js:1833
  "(CUT-06:00) Endrovic Standard Time : Amargigurun, Nuteamryn", // cpanel.js:1834
  "(CUT-06:00) Soalangi Standard Time : Soalang", // cpanel.js:1835
  "(CUT-05:30) Akasoran Mean Time : Akasora, Nanpowan", // cpanel.js:1836
  "(CUT-05:00) Andakland Mean Time : Andakland, Continental Confederation", // cpanel.js:1837
  "(CUT-05:00) Angese Civil Time : Great Quan, Weilian", // cpanel.js:1838
  "(CUT-05:00) Chaidenlek Economic Time : Prathesmiksu", // cpanel.js:1839
  "(CUT-05:00) East Endrovic Standard Time : Amargigurun, Nuteamryn", // cpanel.js:1840
  "(CUT-05:00) Newkingsland Mean Time : Newkingsland", // cpanel.js:1841
  "(CUT-04:00) Manganian Standard Time : Mangania", // cpanel.js:1842
  "(CUT-04:00) Southwestern Sakanese Time : Fuinam, Henuland, Kaltaina, Prathesmiksu, Ukhiava", // cpanel.js:1843
  "(CUT-04:00) Vortopagan Standard Time : Asaria, Brunland, Cooldanning, Lanyde, Latoma, Looluen, Nova Lopan, Odelago, Steensen, Terrimine, Trallwng", // cpanel.js:1844
  "(CUT-03:45) Trans-Tsenkher Time : Fuinam, Zuungazar", // cpanel.js:1845
  "(CUT-03:00) Attraverso Standard Time : Attraverso Islands", // cpanel.js:1846
  "(CUT-03:00) Central Sakanese Standard Time : Bakatt, Marimaa, Salwav, Sava, Tangmon, Tanmoia, Thidanook, Ukhiava, Zuungazar", // cpanel.js:1847
  "(CUT-03:00) East Atinpan Time : Atinpania, Bachdan Islands, Quoccao, Trenia", // cpanel.js:1848
  "(CUT-03:00) West Kenyon Time : Kenyon Islands, South Kenyon Islands", // cpanel.js:1849
  "(CUT-02:30) Afanese Mean Time : Afanagi", // cpanel.js:1850
  "(CUT-02:00) Eastern Sakanese Standard Time : Apastara, Buravetia, Gotzmenistan, Gozetkara, Kansilnatu, Karanfold, Karudesa, Lanizemin, Majamina, Marimaa, Mattidesh, Nadhina, Nekotistan, Qorgastan, Saamarria, Vokanda, Zania", // cpanel.js:1851
  "(CUT-02:00) Wrightsland Mean Time : Wrightsland", // cpanel.js:1852
  "(CUT-01:00) Alittar Central Time : Gozetkara, Ilitaria, Jashastan, Mijinzeh, Six Sisters, Timakana", // cpanel.js:1853
  "(CUT-01:00) West Keronsari Mean Time : Cribuchel, Gioimoi, Owerchisia, Six Sisters, Visiwa", // cpanel.js:1854
  "(CUT-01:00) West Kontarian Standard Time : Fellnor-Avanta, Urumangan Kontaria", // cpanel.js:1855
  "(CUT-01:00) West Therundian Standard Time : Azaluria, Curonia, Jenensavez, Krenland, Krevocoll, Omarbat, Rystokia", // cpanel.js:1856
  "(CUT) Central West Mean Time : Bumen, Emasen, Jashastan, Kewelat, Six Sisters, Timakana", // cpanel.js:1857
  "(CUT) East Keronsari Mean Time : Cribuchel, Holmlund, Nottelapo, Owerchisia, Ropagungwa", // cpanel.js:1858
  "(CUT) East Kontarian Standard Time : Urumangan Kontaria", // cpanel.js:1859
  "(CUT) Therundian Standard Time : Ajaxgul, Avanta, Cunaria, El Puerto, Espatana, Fellnor, Kaganland, Kanland, Loxunterra, Pelerclore, Sanata, Santa Rossa, Subeny, Swanders, Vosennac", // cpanel.js:1860
  "(CUT+01:00) East Therundian Standard Time : Gwerinlur, Penia", // cpanel.js:1861
  "(CUT+01:00) West Panathran Standard Time : Anjab, Bwanai, Inunya, Jenisia, Kumabvazuva, Kwanza, Moradzar, Muburnyika, New Lendisi, Noyinha, Ragcul, Rio de Zafiro, Saga, Shinnan, Six Sisters, South Kupenya, Spinekia, Thaphakwe, Uratia, Xanda", // cpanel.js:1862
  "(CUT+01:30) Kupenyan Central Time : Kupenya", // cpanel.js:1863
  "(CUT+02:00) Central Panathran Standard Time : Abahodia, Abantokuomu, Agalur, Akhan, Azansiland, Blaland, Bonderland, Cidiama, Costa Acero, East Mubbanga, Ekuti Union, Eniya, Hather, Kantu, Lacaludo, Lavosuma, Moradzar, Mubbanga, Nahabatho, New Duncreig, Nuova Campania, Senga Island, Thaphakwe, Werikia", // cpanel.js:1864
  "(CUT+02:00) West Lusatean Time : Gwerinlur", // cpanel.js:1865
  "(CUT+03:00) East Lusatean Time : Gwerinlur", // cpanel.js:1866
  "(CUT+03:00) East Panathran Standard Time : Aldiocha, Gwerinlur, Hangoia, Voseni Hangoa", // cpanel.js:1867
  "(CUT+03:00) Saint Richard Island Time : Nunattiavak", // cpanel.js:1868
  "(CUT+03:00) Torre de Coina Time : Torre de Coina", // cpanel.js:1869
  "(CUT+04:00) Central Anatanic Time : Nunattiavak, Vaughan Islands", // cpanel.js:1870
  "(CUT+05:00) Narhammer Time : Nunattiavak", // cpanel.js:1871
  "(CUT+05:00) Vasetan Standard Time : Casalina, Dobranada, Hullet, Mellumren, New Levamart, Palatia", // cpanel.js:1872
  "(CUT+06:00) God Vind Mean Time : God Vind", // cpanel.js:1873
  "(CUT+06:00) Nye-Nord Fellnor Time : Nye Nord-Fellnor", // cpanel.js:1874
  "(CUT+07:00) Chevaho Time : Chevaho", // cpanel.js:1875
  "(CUT+07:00) Skogen Mean Time : Skogen Island", // cpanel.js:1876
  "(CUT+07:00) Skramstad Time : Nunattiavak", // cpanel.js:1877
  "(CUT+08:00) Hetland Island Time : Hetland Island", // cpanel.js:1878
  "(CUT+08:00) Los Pican Time : Los Picos", // cpanel.js:1879
  "(CUT+08:00) West Nunattiavaki Time : Nunattiavak", // cpanel.js:1880
  "(CUT+08:30) Arveland Standard Time : Arveland", // cpanel.js:1881
  "(CUT+09:00) Central Nunattiavaki Time : Nunattiavak", // cpanel.js:1882
  "(CUT+09:00) Mytosi Central Time : Mantrear, Rosombe, Saint Anne, Vackero", // cpanel.js:1883
  "(CUT+10:00) East Nunattiavaki Time : Nunattiavak", // cpanel.js:1884
  "(CUT+10:00) West Meridon Time : Agnarland, Dimuro, Nova Aheria, Tavociel, Yunkallpa", // cpanel.js:1885
  "(CUT+11:00) Central Meridon Time : Aoiwa, Athanasia, New Cona, Sukuishima", // cpanel.js:1886
  "(CUT+11:00) West Meridon Time : Giorgia, Shinchi", // cpanel.js:1887
  "(CUT+12:00) East Meridon Time : Tirgoyan", // cpanel.js:1888
  "(CUT+13:00) Ringanese Standard Time : Ringa", // cpanel.js:1889
  "3D Objects", // cpanel.js:1904 cplfx.js:85
  "Active Title Bar", // cpanel.js:1904 cplfx.js:85 cplfx.js:335
  "Active Window Border", // cpanel.js:1904 cplfx.js:85 cplfx.js:335
  "Application Background", // cpanel.js:1904 cplfx.js:86
  "Caption Buttons", // cpanel.js:1904 cplfx.js:336
  "Icon", // cpanel.js:1905 cplfx.js:336
  "Icon Spacing (Horizontal)", // cpanel.js:1905 cplfx.js:337
  "Icon Spacing (Vertical)", // cpanel.js:1905 cplfx.js:337
  "Inactive Title Bar", // cpanel.js:1905 cplfx.js:86 cplfx.js:338
  "Inactive Window Border", // cpanel.js:1905 cplfx.js:87 cplfx.js:338
  "Menu", // cpanel.js:1906 cplfx.js:87 cplfx.js:339
  "Message Box", // cpanel.js:1906 cpanel.js:1916 cplfx.js:87
  "Palette Title", // cpanel.js:1906 cplfx.js:339
  "Scrollbar", // cpanel.js:1906 cplfx.js:88 cplfx.js:340
  "Selected Items", // cpanel.js:1906 cplfx.js:88 cplfx.js:340
  "ToolTip", // cpanel.js:1906 cplfx.js:88 cplfx.js:340
  "Window", // cpanel.js:1906 cplfx.js:89
  "Appearance", // cpanel.js:1914
  "Inactive Window", // cpanel.js:1916
  "Active Window", // cpanel.js:1916
  "Normal", // cpanel.js:1916
  "Disabled", // cpanel.js:1916 cpanel2.js:539 cpanel2.js:539
  "Selected", // cpanel.js:1916
  "Window Text", // cpanel.js:1916
  "Message Text", // cpanel.js:1916
  "Scheme:", // cpanel.js:1937
  "Save this colour scheme as:", // cpanel.js:1938
  "Web", // cpanel.js:1953
  "Show Web content on my Active Desktop", // cpanel.js:1954
  "My Current Home Page", // cpanel.js:1955
  "Synchronise", // cpanel.js:1958
  "New Active Desktop Item", // cpanel.js:1959 main.js:683
  "There is no way onto the Internet from this machine yet.", // cpanel.js:1959
  "To make changes to desktop items, click Show Web content on my Active Desktop.", // cpanel.js:1960
  "Effects", // cpanel.js:1962
  "Desktop icons", // cpanel.js:1963
  "Visual effects", // cpanel.js:1966
  "Use transition effects for menus and tooltips", // cpanel.js:1967
  "Fade effect", // cpanel.js:1968
  "Scroll effect", // cpanel.js:1968
  "Smooth edges of screen fonts", // cpanel.js:1969
  "Use large icons", // cpanel.js:1970
  "Show icons using all possible colours", // cpanel.js:1971
  "Show window contents while dragging", // cpanel.js:1972
  "Hide keyboard navigation indicators until I use the Alt key", // cpanel.js:1973
  "Display:", // cpanel.js:1978
  "Default Monitor on Citrouille Video Adapter", // cpanel.js:1978
  "256 Colours", // cpanel.js:1981
  "High Colour (16 bit)", // cpanel.js:1981
  "True Colour (24 bit)", // cpanel.js:1981
  "Screen area", // cpanel.js:1983
  "Less", // cpanel.js:1989
  "More", // cpanel.js:1989
  "{0} by {1} pixels", // cpanel.js:1991
  "Citrouille Video Adapter", // cpanel.js:1994 cpanel2.js:54
  "PCI bus 1, device 0, function 0", // cpanel.js:1994
  "Audio", // cpanel.js:1999
  "Sound Playback", // cpanel.js:2000
  "Sound Recording", // cpanel.js:2000
  "MIDI Music Playback", // cpanel.js:2000
  "Preferred device:", // cpanel.js:2005
  "CT GS Wavetable SW Synth", // cpanel.js:2006 cpanel.js:2008
  "Citrouille Sound Device", // cpanel.js:2006 cpanel.js:2014 cpanel2.js:64
  "Volume...", // cpanel.js:2007
  "About", // cpanel.js:2008 cpanel2.js:593
  "Use only preferred devices", // cpanel.js:2010
  "Audio Codecs", // cpanel.js:2013 cpanel2.js:64
  "on Media Control Devices", // cpanel.js:2013 cpanel.js:2015 cpanel.js:2016
  "PCI bus 0, device 11, function 0", // cpanel.js:2014
  "Legacy Audio Drivers", // cpanel.js:2015 cpanel2.js:64
  "Legacy Video Capture Devices", // cpanel.js:2016 cpanel2.js:65
  "Media Control Devices", // cpanel.js:2017 cpanel2.js:65
  "Video Codecs", // cpanel.js:2018 cpanel2.js:65
  "Time Zone", // cpanel.js:2022
  "Automatically adjust clock for daylight saving changes", // cpanel.js:2041
  "Offline Files", // cpanel.js:2047 cpanel.js:2058
  "Offline files let you work with network files when you are not connected to the network.", // cpanel.js:2048
  "Enable Offline Files", // cpanel.js:2049
  "Synchronise all offline files before logging off", // cpanel.js:2051
  "Enable reminders", // cpanel.js:2052
  "Display reminder balloons every", // cpanel.js:2053
  "Place shortcut to Offline Files folder on the desktop", // cpanel.js:2054
  "Amount of disk space to use for temporary offline files:", // cpanel.js:2055
  "{0}% of drive", // cpanel.js:2056
  "There are no offline files.", // cpanel.js:2058
  "Customises accessibility features for your computer.", // cpanel.js:2076
  "Adds, removes, and configures game controllers, such as joysticks and gamepads.", // cpanel.js:2077
  "Configures your Internet display and connection settings.", // cpanel.js:2078
  "Customises your keyboard settings, such as the cursor blink rate and the character repeat rate.", // cpanel.js:2079
  "Customises your mouse settings, such as the button configuration, double-click speed, mouse pointers, and motion speed.", // cpanel.js:2081
  "Configures your telephone dialling rules and modems.", // cpanel.js:2082
  "Power Options", // cpanel.js:2083
  "Configures energy-saving settings for your computer.", // cpanel.js:2083
  "Configures installed scanners and cameras.", // cpanel.js:2084
  "System", // cpanel.js:2085 cpanel2.js:576 shell.js:1156
  "Provides system information and changes environment settings.", // cpanel.js:2085
  "Manages users and passwords on this computer.", // cpanel.js:2086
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
  "Time", // cpanel2.js:452 regional.js:321 shell.js:1537
  "Source", // cpanel2.js:452
  "Category", // cpanel2.js:452
  "Event", // cpanel2.js:452
  "User", // cpanel2.js:452 cpanel2.js:513 cpanel2.js:575
  "Information", // cpanel2.js:454
  "N/A", // cpanel2.js:454 cpanel2.js:455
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
  "Task", // cpanel2.js:1278 shell.js:1210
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
  "Brick", // cplfx.js:26 cplfx.js:154
  "Desert", // cplfx.js:27 cplfx.js:155
  "Eggplant", // cplfx.js:28 cplfx.js:156
  "High Contrast #1", // cplfx.js:29 cplfx.js:159
  "High Contrast #2", // cplfx.js:30 cplfx.js:162
  "High Contrast Black", // cplfx.js:31 cplfx.js:165
  "High Contrast White", // cplfx.js:32 cplfx.js:168
  "Lilac", // cplfx.js:33 cplfx.js:170
  "Maple", // cplfx.js:34 cplfx.js:171
  "Marine (high colour)", // cplfx.js:35 cplfx.js:172
  "Plum (high colour)", // cplfx.js:36 cplfx.js:173
  "Pumpkin (large)", // cplfx.js:37 cplfx.js:174
  "Rainy Day", // cplfx.js:38 cplfx.js:175
  "Red, White, and Blue (VGA)", // cplfx.js:39 cplfx.js:176
  "Rose", // cplfx.js:40 cplfx.js:178
  "Rose (large)", // cplfx.js:41 cplfx.js:177
  "Slate", // cplfx.js:42 cplfx.js:179
  "Spruce", // cplfx.js:43 cplfx.js:180
  "Storm (VGA)", // cplfx.js:44 cplfx.js:181
  "Tarte Classic", // cplfx.js:45 cplfx.js:186
  "Teal (VGA)", // cplfx.js:49 cplfx.js:182
  "Wheat", // cplfx.js:50 cplfx.js:183
  "High Contrast #1 (extra large)", // cplfx.js:157
  "High Contrast #1 (large)", // cplfx.js:158
  "High Contrast #2 (extra large)", // cplfx.js:160
  "High Contrast #2 (large)", // cplfx.js:161
  "High Contrast Black (extra large)", // cplfx.js:163
  "High Contrast White (extra large)", // cplfx.js:166
  "High Contrast White (large)", // cplfx.js:167
  "Lilac (large)", // cplfx.js:169
  "Tarte Classic (extra large)", // cplfx.js:184
  "Tarte Classic (large)", // cplfx.js:185
  "Tarte Standard (extra large)", // cplfx.js:187
  "Tarte Standard (large)", // cplfx.js:188
  "Microsoft Sans Serif", // cplfx.js:191 cplfx.js:229
  "Times New Roman", // cplfx.js:191
  "Small Fonts", // cplfx.js:191
  "Item:", // cplfx.js:374
  "Colour 1:", // cplfx.js:375
  "Colour 2:", // cplfx.js:375
  "Colour:", // cplfx.js:403
  "Other...", // cplfx.js:714
  "Colour", // cplfx.js:727
  "Recycle Bin (full)", // cplfx.js:774
  "Recycle Bin (empty)", // cplfx.js:774
  "Change Icon", // cplfx.js:797
  "%SystemRoot%\\System\\shell32.dll", // cplfx.js:799
  "Current icon:", // cplfx.js:802
  "Change Icon...", // cplfx.js:830
  "Default Icon", // cplfx.js:837
  "Monitor Settings", // cplfx.js:942
  "Your desktop has been reconfigured. Do you want to keep these settings?", // cplfx.js:943
  "Reverting in {0} seconds.", // cplfx.js:947
  "The keyboard shortcut to turn on StickyKeys is to press the SHIFT key 5 times.", // cplfx.js:1095
  "The keyboard shortcut to turn on FilterKeys is to hold down the right SHIFT key for 8 seconds.", // cplfx.js:1096
  "The keyboard shortcut to turn on ToggleKeys is to hold down the NUM LOCK key for 5 seconds.", // cplfx.js:1097
  "The keyboard shortcut to turn on High Contrast is to press left ALT, left SHIFT, and PRINT SCREEN at the same time.", // cplfx.js:1098
  "The keyboard shortcut to turn on MouseKeys is to press left ALT, left SHIFT, and NUM LOCK at the same time.", // cplfx.js:1099
  "You are about to turn on StickyKeys. StickyKeys lets you press the SHIFT, CTRL, or ALT key by pressing one key at a time.", // cplfx.js:1102
  "You are about to turn on FilterKeys. FilterKeys makes your keyboard ignore brief or repeated keystrokes and slows down the repeat rate.", // cplfx.js:1103
  "You are about to turn on ToggleKeys. ToggleKeys plays a tone when you press CAPS LOCK, NUM LOCK, or SCROLL LOCK.", // cplfx.js:1104
  "You are about to turn on High Contrast. High Contrast changes the colours and fonts on your screen to make them easier to read.", // cplfx.js:1105
  "You are about to turn on MouseKeys. MouseKeys lets you move the pointer with the numeric keypad.", // cplfx.js:1106
  "To keep StickyKeys on, click OK. To cancel StickyKeys, click Cancel. To change the settings for StickyKeys, click Settings.", // cplfx.js:1109
  "To keep FilterKeys on, click OK. To cancel FilterKeys, click Cancel. To change the settings for FilterKeys, click Settings.", // cplfx.js:1110
  "To keep ToggleKeys on, click OK. To cancel ToggleKeys, click Cancel. To change the settings for ToggleKeys, click Settings.", // cplfx.js:1111
  "To keep High Contrast on, click OK. To cancel High Contrast, click Cancel. To change the settings for High Contrast, click Settings.", // cplfx.js:1112
  "To keep MouseKeys on, click OK. To cancel MouseKeys, click Cancel. To change the settings for MouseKeys, click Settings.", // cplfx.js:1113
  "Keyboard shortcut", // cplfx.js:1159
  "Use shortcut", // cplfx.js:1161
  "Settings for StickyKeys", // cplfx.js:1166
  "The shortcut for StickyKeys is: Press the SHIFT key five times.", // cplfx.js:1167
  "Press modifier key twice to lock", // cplfx.js:1169
  "Turn StickyKeys off if two keys are pressed at once", // cplfx.js:1170
  "Make sounds when modifier key is pressed", // cplfx.js:1172
  "Show StickyKeys status on screen", // cplfx.js:1173
  "Settings for FilterKeys", // cplfx.js:1177
  "The shortcut for FilterKeys is: Hold down right SHIFT for eight seconds.", // cplfx.js:1179
  "Filter options", // cplfx.js:1180
  "Ignore repeated keystrokes", // cplfx.js:1181
  "Ignore quick keystrokes and slow down the repeat rate", // cplfx.js:1181
  "Click and type here to test FilterKeys settings:", // cplfx.js:1184
  "Beep when keys pressed or accepted", // cplfx.js:1187
  "Show FilterKey status on screen", // cplfx.js:1188
  "Advanced Settings for FilterKeys", // cplfx.js:1194 cplfx.js:1204
  "BounceKeys", // cplfx.js:1196
  "Ignore keystrokes repeated faster than:", // cplfx.js:1197
  "RepeatKeys", // cplfx.js:1206
  "No keyboard repeat", // cplfx.js:1207
  "Slow down keyboard repeat rates", // cplfx.js:1207
  "SlowKeys", // cplfx.js:1211
  "Keys must be held down for:", // cplfx.js:1212
  "Settings for ToggleKeys", // cplfx.js:1218
  "The shortcut for ToggleKeys is: Hold down NUM LOCK for five seconds.", // cplfx.js:1219
  "Settings for High Contrast", // cplfx.js:1223
  "The shortcut for High Contrast is: Press left ALT+left SHIFT+PRINT SCREEN.", // cplfx.js:1224
  "High Contrast appearance scheme", // cplfx.js:1225
  "Your current appearance scheme is:", // cplfx.js:1226
  "Settings for MouseKeys", // cplfx.js:1231
  "The shortcut for MouseKeys is: Press left ALT+left SHIFT+NUM LOCK.", // cplfx.js:1232
  "Pointer speed", // cplfx.js:1233
  "Top speed:", // cplfx.js:1234
  "Acceleration:", // cplfx.js:1235
  "Hold down Ctrl to speed up and Shift to slow down", // cplfx.js:1236
  "On", // cplfx.js:1237
  "Off", // cplfx.js:1237
  "Use MouseKeys when NUM LOCK is:", // cplfx.js:1238
  "Show MouseKey status on screen", // cplfx.js:1239
  "Settings for SerialKeys", // cplfx.js:1243
  "Serial port:", // cplfx.js:1244
  "Baud rate:", // cplfx.js:1245
  "Settings for SoundSentry", // cplfx.js:1449
  "Choose the visual warning:", // cplfx.js:1450
  "Flash active caption bar", // cplfx.js:1452
  "Flash active window", // cplfx.js:1452
  "Flash desktop", // cplfx.js:1453
  "AC power", // cplfx.js:1562
  "&Adjust Power Properties", // cplfx.js:1582
  "Citrouille Security", // cplfx.js:1678
  "Logon Information", // cplfx.js:1679
  "You are logged on as {0}.", // cplfx.js:1680
  "Logon Date: {0}", // cplfx.js:1681
  "Use the Task Manager to close an application that is not responding.", // cplfx.js:1682
  "Lock Computer", // cplfx.js:1684
  "Log Off...", // cplfx.js:1687
  "Shut Down...", // cplfx.js:1688
  "Change Password...", // cplfx.js:1689
  "Change Password", // cplfx.js:1699 cplfx.js:1710 cplfx.js:1714
  "{0} (this computer)", // cplfx.js:1702
  "Log on to:", // cplfx.js:1703
  "Old Password:", // cplfx.js:1703
  "New Password:", // cplfx.js:1703
  "Confirm New Password:", // cplfx.js:1703
  "The user name or old password is incorrect. Letters in passwords must be typed using the correct case.", // cplfx.js:1710
  "The passwords you typed do not match. Type the same password in both text boxes.", // cplfx.js:1714
  "Your password has been changed.", // cplfx.js:1720
  "Computer Locked", // cplfx.js:1758
  "This computer is in use and has been locked.", // cplfx.js:1762
  "Only {0} or an administrator can unlock this computer.", // cplfx.js:1763
  "Press Ctrl-Alt-Delete to unlock this computer.", // cplfx.js:1764
  "Unlock Computer", // cplfx.js:1771 cplfx.js:1784
  "This computer is in use and has been locked. Only {0} or an administrator can unlock this computer.", // cplfx.js:1774
  "Password:", // cplfx.js:1777 cplfx.js:1863
  "The password is incorrect. Please retype your password. Letters in passwords must be typed using the correct case.", // cplfx.js:1785
  "The computer is locked. Only {0} or an administrator can unlock this computer.", // cplfx.js:1786
  "Please wait...", // cplfx.js:1828
  "Saving your settings...", // cplfx.js:1829
  "Welcome to Citrouille", // cplfx.js:1848
  "Press Ctrl-Alt-Delete to begin.", // cplfx.js:1851
  "Requiring users to press Ctrl-Alt-Delete before logging on helps keep your password secure.", // cplfx.js:1853
  "Log On to Citrouille", // cplfx.js:1860
  "Shutdown...", // cplfx.js:1869
  "Logon Message", // cplfx.js:1882
  "The system could not log you on. Make sure your User name and domain are correct, then type your password again. Letters in passwords must be typed using the correct case.", // cplfx.js:1886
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
  "Open With", // shell.js:742 shell.js:1958
  "Click the program you want to use to open the file '{0}'.", // shell.js:743
  "Choose the program you want to use:", // shell.js:747
  "Always use this program to open these files", // shell.js:752
  "Find Target", // shell.js:774
  "This shortcut does not point to a file.", // shell.js:774
  "New name:", // shell.js:796
  "Create Shortcut", // shell.js:847 shell.js:876
  "This wizard helps you to create shortcuts to local or network programs, files, folders, computers, or Internet addresses.", // shell.js:862
  "Type the location of the item:", // shell.js:864
  "The file {0} cannot be found.", // shell.js:876
  "Check the spelling and try again.", // shell.js:876
  "Type a name for this shortcut:", // shell.js:888
  "Customise This Folder", // shell.js:925
  "Welcome to the Customise This Folder Wizard", // shell.js:935
  "This wizard helps you change how the folder \"{0}\" looks when you open it.", // shell.js:936
  "Choose what you want to change:", // shell.js:941
  "Modify background picture", // shell.js:945
  "Add folder comment", // shell.js:947
  "Select a background picture for this folder:", // shell.js:954
  "Type the comment you want to appear when the pointer rests on this folder:", // shell.js:965
  "You have successfully completed the Customise This Folder Wizard.", // shell.js:975
  "Local Hard Drives (C:)", // shell.js:1025
  "Search Results", // shell.js:1035
  "Search for Files and Folders", // shell.js:1050
  "Search for files or folders named:", // shell.js:1054
  "Containing text:", // shell.js:1056
  "Search Now", // shell.js:1060 wm.js:470
  "Open Containing &Folder", // shell.js:1078
  "Enter your search criteria to begin.", // shell.js:1100
  "Search Results{0}", // shell.js:1113
  "{0} file(s) found", // shell.js:1122
  "System Idle Process", // shell.js:1155
  "&New Task (Run...)", // shell.js:1182
  "E&xit Task Manager", // shell.js:1184
  "&Refresh Now", // shell.js:1186
  "Task Manager &Help Topics", // shell.js:1189
  "&About Task Manager", // shell.js:1191
  "About Task Manager", // shell.js:1192
  "Citrouille Task Manager", // shell.js:1192
  "End Task", // shell.js:1214
  "Switch To", // shell.js:1214
  "New Task...", // shell.js:1215
  "Processes", // shell.js:1218 shell.js:1342
  "Image Name", // shell.js:1219
  "Mem Usage", // shell.js:1219
  "End Process", // shell.js:1223
  "CPU Usage", // shell.js:1250
  "CPU Usage History", // shell.js:1250
  "MEM Usage", // shell.js:1251
  "Memory Usage History", // shell.js:1251
  "Totals", // shell.js:1255
  "Physical Memory (K)", // shell.js:1255
  "Commit Charge (K)", // shell.js:1255
  "Running", // shell.js:1269
  "Handles", // shell.js:1341
  "Threads", // shell.js:1341
  "Total", // shell.js:1343 shell.js:1345
  "Available", // shell.js:1343
  "System Cache", // shell.js:1344
  "Limit", // shell.js:1345
  "Peak", // shell.js:1345
  "Processes: {0}", // shell.js:1355
  "CPU Usage: {0}%", // shell.js:1356
  "Mem Usage: {0}K / {1}K", // shell.js:1357
  "Unable to Terminate Process", // shell.js:1380
  "This is a critical system process. Task Manager cannot end this process.", // shell.js:1380
  "Task Manager Warning", // shell.js:1384
  "WARNING: Terminating a process can cause undesired results including loss of data and system instability. The process will not be given the chance to save its state or data before it is terminated. Are you sure you want to terminate the process?", // shell.js:1384
  "Volume Control", // shell.js:1406 shell.js:1426
  "&Options", // shell.js:1409
  "&Advanced Controls", // shell.js:1410
  "&About Volume Control", // shell.js:1417
  "About Volume Control", // shell.js:1418
  "Citrouille Volume Control", // shell.js:1418
  "Volume:", // shell.js:1427
  "Mute all", // shell.js:1436
  "Asterisk", // shell.js:1449
  "Critical Stop", // shell.js:1450
  "Default sound", // shell.js:1451
  "Exclamation", // shell.js:1452
  "Exit Citrouille", // shell.js:1453
  "New Mail Notification", // shell.js:1454
  "Start Citrouille", // shell.js:1455
  "Empty Recycle Bin", // shell.js:1457
  "Start Navigation", // shell.js:1458
  "Sounds and Multimedia Properties", // shell.js:1463
  "Sound Events", // shell.js:1469
  "Sound Volume", // shell.js:1485
  "Show volume control on the taskbar", // shell.js:1491
  "Date/Time Properties", // shell.js:1514
  "Date & Time", // shell.js:1517
  "Blank", // shell.js:1662
  "Display Properties", // shell.js:1695 shell.js:1735
  "Background", // shell.js:1697
  "Select a background picture as Wallpaper:", // shell.js:1699
  "This picture cannot be used as wallpaper.", // shell.js:1735
  "Tile", // shell.js:1741
  "Stretch", // shell.js:1741
  "Picture Display:", // shell.js:1745
  "Screen Saver", // shell.js:1750 shell.js:1753
  "Preview", // shell.js:1756
  "Wait:", // shell.js:1767
  "Energy saving features of monitor", // shell.js:1769
  "Power...", // shell.js:1770
  "To adjust the power settings for your monitor, click Power.", // shell.js:1771
  "Folder Options", // shell.js:1836 shell.js:1981
  "Active Desktop", // shell.js:1859
  "Enable Web content on my desktop", // shell.js:1861
  "Use Tarte classic desktop", // shell.js:1861
  "Web View", // shell.js:1865
  "Enable Web content in folders", // shell.js:1866
  "Use Tarte classic folders", // shell.js:1866
  "Browse Folders", // shell.js:1869
  "Open each folder in the same window", // shell.js:1870
  "Open each folder in its own window", // shell.js:1870
  "Click items as follows", // shell.js:1873
  "Underline icon titles consistent with my browser", // shell.js:1877
  "Underline icon titles only when I point at them", // shell.js:1878
  "View", // shell.js:1894
  "Folder views", // shell.js:1895
  "You can set all of your folders to the same view.", // shell.js:1896
  "Like Current Folder", // shell.js:1898
  "Reset All Folders", // shell.js:1900
  "Advanced settings:", // shell.js:1902
  "Display the full path in the address bar", // shell.js:1906
  "Display the full path in title bar", // shell.js:1907
  "Hidden files and folders", // shell.js:1908
  "Do not show hidden files and folders", // shell.js:1911
  "Show hidden files and folders", // shell.js:1911
  "Hide file extensions for known file types", // shell.js:1913
  "Hide protected operating system files (Recommended)", // shell.js:1914
  "Show pop-up description for folder and desktop items", // shell.js:1915
  "File Types", // shell.js:1916 shell.js:1919
  "Registered file types:", // shell.js:1917
  "Extensions", // shell.js:1919
  "Details for '{0}' extension", // shell.js:1925 shell.js:1937
  "Opens with:  {0}", // shell.js:1938
  "Choose the program you want to use to open this file type:", // shell.js:1959
  "Sets the date and time on your computer.", // shell.js:1978
  "Changes the desktop background and the screen saver.", // shell.js:1980
  "Changes how folders open and what they show, and which program opens each type of file.", // shell.js:1982
  "Displays and manages the fonts on your computer.", // shell.js:1985
  "Sounds and Multimedia", // shell.js:1987
  "Assigns sounds to events and sets the sound volume.", // shell.js:1988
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
