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
  "Calculator", // accessories.js:157 accessories.js:2371
  "&Edit", // accessories.js:160 accessories.js:1298 accessories.js:2078
  "&Copy", // accessories.js:161 accessories.js:2082 accessories.js:2227
  "Ctrl+C", // accessories.js:161 accessories.js:2082 apps.js:424
  "&Paste", // accessories.js:162 accessories.js:2083 accessories.js:2228
  "Ctrl+V", // accessories.js:162 accessories.js:2083 apps.js:426
  "&View", // accessories.js:164 accessories.js:1302 accessories.js:2090
  "S&tandard", // accessories.js:165
  "&Digit grouping", // accessories.js:167
  "&Help", // accessories.js:169 accessories.js:1323 accessories.js:2106
  "&Help Topics", // accessories.js:170 accessories.js:1324 accessories.js:2107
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
  "Command Prompt", // accessories.js:549 accessories.js:669 accessories.js:2377
  "The system cannot find the drive specified.", // accessories.js:624
  "'{0}' is not recognised as an internal or external command,", // accessories.js:637
  "operable program or batch file.", // accessories.js:638
  "Tab", // accessories.js:676 accessories.js:703 accessories.js:2203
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
  "Bitmap Image in {0}", // accessories.js:773
  "{0} - Citrouille Paint", // accessories.js:773
  "Custom Zoom", // accessories.js:868
  "Current zoom:", // accessories.js:870
  "Zoom to", // accessories.js:872
  "Cancel", // accessories.js:881 accessories.js:1124 accessories.js:1125
  "Thumbnail", // accessories.js:890
  "Citrouille Paint", // accessories.js:1074 accessories.js:1084 accessories.js:1094
  "Citrouille Paint cannot read this file.", // accessories.js:1074 accessories.js:1084
  "This is not a valid bitmap file, or its format is not currently supported.", // accessories.js:1074
  "Citrouille Paint cannot save this picture.", // accessories.js:1094 accessories.js:1235
  "24-bit Bitmap", // accessories.js:1108 accessories.js:1232
  "Save As", // accessories.js:1113 accessories.js:1683 apps.js:1607
  "Cannot write to {0}.", // accessories.js:1113 accessories.js:1239 accessories.js:1683
  "Save changes to {0}?", // accessories.js:1123 accessories.js:1693
  "Yes", // accessories.js:1124 accessories.js:1694 apps.js:515
  "No", // accessories.js:1124 accessories.js:1126 accessories.js:1694
  "Citrouille Paint cannot set this picture as the wallpaper.", // accessories.js:1132
  "Flip and Rotate", // accessories.js:1162
  "Flip or rotate", // accessories.js:1163
  "Flip horizontal", // accessories.js:1165
  "Flip vertical", // accessories.js:1165
  "Rotate by angle 90°", // accessories.js:1165
  "Rotate by angle 180°", // accessories.js:1166
  "Rotate by angle 270°", // accessories.js:1166
  "Attributes", // accessories.js:1178
  "Width:", // accessories.js:1181 cpanel.js:487
  "Height:", // accessories.js:1181
  "Units: Pixels", // accessories.js:1182
  "Please enter a whole number between 1 and 2000.", // accessories.js:1186
  "Pictures", // accessories.js:1198 apps.js:2371 apps.js:2390
  "Citrouille Paint cannot update {0}.", // accessories.js:1225
  "Save Copy As", // accessories.js:1239
  "Edit Colours", // accessories.js:1259
  "Basic colours:", // accessories.js:1260
  "untitled - Citrouille Paint", // accessories.js:1272
  "&File", // accessories.js:1275 accessories.js:2067 apps.js:170
  "&Update Document", // accessories.js:1276
  "Ctrl+S", // accessories.js:1276 accessories.js:1288 accessories.js:2070
  "Save Copy &As...", // accessories.js:1277
  "&Print...", // accessories.js:1279 accessories.js:1291 accessories.js:2073
  "Ctrl+P", // accessories.js:1279 accessories.js:1291 accessories.js:2073
  "Set As &Wallpaper (Tiled)", // accessories.js:1281 accessories.js:1293
  "Set As Wa&llpaper (Centred)", // accessories.js:1282 accessories.js:1294
  "E&xit && Return to {0}", // accessories.js:1284
  "&New", // accessories.js:1286 accessories.js:2068 apps.js:1674
  "Ctrl+N", // accessories.js:1286 accessories.js:2068 apps.js:1674
  "&Open...", // accessories.js:1287 accessories.js:2069 apps.js:1675
  "Ctrl+O", // accessories.js:1287 accessories.js:2069 apps.js:1675
  "&Save", // accessories.js:1288 accessories.js:2070 apps.js:1676
  "Save &As...", // accessories.js:1289 accessories.js:2071 apps.js:1677
  "E&xit", // accessories.js:1296 accessories.js:2076 apps.js:1682
  "Alt+F4", // accessories.js:1296 wm.js:310 wm.js:328
  "&Undo", // accessories.js:1299 accessories.js:2079 apps.js:1950
  "Ctrl+Z", // accessories.js:1299 accessories.js:2079 apps.js:382
  "&Repeat", // accessories.js:1300
  "&Tool Box", // accessories.js:1303
  "Ctrl+T", // accessories.js:1303
  "&Colour Box", // accessories.js:1304
  "Ctrl+L", // accessories.js:1304
  "&Status Bar", // accessories.js:1305 accessories.js:2094 cpanel2.js:816
  "&Zoom", // accessories.js:1307
  "&Normal Size", // accessories.js:1308
  "Ctrl+PgUp", // accessories.js:1308
  "&Large Size", // accessories.js:1309
  "Ctrl+PgDn", // accessories.js:1309
  "C&ustom...", // accessories.js:1310
  "Show &Grid", // accessories.js:1312
  "Ctrl+G", // accessories.js:1312
  "Show T&humbnail", // accessories.js:1313
  "&Image", // accessories.js:1316
  "&Flip/Rotate...", // accessories.js:1317
  "Ctrl+R", // accessories.js:1317
  "&Invert Colours", // accessories.js:1318
  "Ctrl+I", // accessories.js:1318
  "&Attributes...", // accessories.js:1319
  "Ctrl+E", // accessories.js:1319
  "&Clear Image", // accessories.js:1320
  "Ctrl+Shft+N", // accessories.js:1320
  "&Colours", // accessories.js:1322
  "&Edit Colours...", // accessories.js:1322
  "&About Citrouille Paint", // accessories.js:1326
  "About Citrouille Paint", // accessories.js:1327
  "For Help, click Help Topics on the Help Menu.", // accessories.js:1380
  "Tahoma", // accessories.js:1407 accessories.js:2157 apps.js:1791
  "Citrouille UI", // accessories.js:1407
  "Citrouille Mono", // accessories.js:1408 accessories.js:1408 apps.js:1793
  "Document", // accessories.js:1452 apps.js:1420
  "{0} - Taperlettre", // accessories.js:1453
  "Bitmap Image", // accessories.js:1487 accessories.js:1537 apps.js:370
  "Taperlettre", // accessories.js:1551 accessories.js:1693 accessories.js:1725
  "Cannot find {0}.", // accessories.js:1551 accessories.js:1645
  "Insert Object", // accessories.js:1557 accessories.js:1645
  "Create New", // accessories.js:1567
  "Create from File", // accessories.js:1568
  "Object Type:", // accessories.js:1572
  "File:", // accessories.js:1578
  "Browse...", // accessories.js:1582 cpanel.js:947 cpanel2.js:242
  "Link", // accessories.js:1590
  "Display As Icon", // accessories.js:1599
  "Result", // accessories.js:1603
  "It will be displayed as an icon.", // accessories.js:1613
  "Inserts a new {0} object into your document.{1}", // accessories.js:1614
  "Inserts the contents of the file as an object into your document so that you may activate it using the program which created it.{0}", // accessories.js:1615
  "Inserts a picture of the file contents into your document. The picture will be linked to the file so that changes to the file will be reflected in your document.", // accessories.js:1617
  "Inserts an icon into your document which represents the file. The icon will be linked to the file so that changes to the file will be reflected in your document.", // accessories.js:1619
  "Package", // accessories.js:1627
  "Cannot find the file.", // accessories.js:1645
  "Check the file name, or use Browse to find the file.", // accessories.js:1645
  "Document.doc", // accessories.js:1678
  "Taperlettre Documents", // accessories.js:1678 accessories.js:1705
  "Taperlettre has finished searching the document.", // accessories.js:1725
  "Find", // accessories.js:1741 accessories.js:2140 apps.js:1741
  "Find Next", // accessories.js:1744 apps.js:1748 wm.js:450
  "Find what:", // accessories.js:1745 apps.js:1748
  "Date and Time", // accessories.js:1757
  "Available formats:", // accessories.js:1759
  "This is not a valid number.", // accessories.js:1960
  "The number must be between 1 and 1638.", // accessories.js:1960
  "Font", // accessories.js:1975 accessories.js:2020 apps.js:1823
  "Regular", // accessories.js:1977 apps.js:1792 apps.js:1794
  "Cunaric", // accessories.js:1977 accessories.js:2167
  "Bold", // accessories.js:1977 accessories.js:2166 apps.js:1792
  "Bold Cunaric", // accessories.js:1977
  "Font:", // accessories.js:2007 apps.js:1830 cpanel.js:1576
  "Font style:", // accessories.js:2010 apps.js:1830
  "Size:", // accessories.js:2011 apps.js:1830 cpanel.js:1573
  "Underline", // accessories.js:2016 accessories.js:2168
  "Size must be a number.", // accessories.js:2020
  "Size must be between 1 and 1638 points.", // accessories.js:2020
  "Paragraph", // accessories.js:2038
  "Left", // accessories.js:2039 cpanel.js:899
  "Right", // accessories.js:2039 cpanel.js:898
  "Centre", // accessories.js:2040 accessories.js:2171 shell.js:1693
  "Alignment:", // accessories.js:2042
  "Document - Taperlettre", // accessories.js:2064
  "Page Set&up...", // accessories.js:2074
  "Cu&t", // accessories.js:2081 accessories.js:2226 apps.js:422
  "Ctrl+X", // accessories.js:2081 apps.js:422 apps.js:1952
  "Cle&ar", // accessories.js:2084
  "Del", // accessories.js:2084 apps.js:1955
  "Select A&ll", // accessories.js:2085
  "Ctrl+A", // accessories.js:2085 apps.js:429 apps.js:1957
  "&Find...", // accessories.js:2087 apps.js:1706
  "Ctrl+F", // accessories.js:2087 apps.js:1706
  "Find &Next", // accessories.js:2088 apps.js:1707
  "&Toolbar", // accessories.js:2094
  "&Format Bar", // accessories.js:2094
  "&Ruler", // accessories.js:2094
  "&Insert", // accessories.js:2096
  "&Date and Time...", // accessories.js:2097
  "&Object...", // accessories.js:2098
  "F&ormat", // accessories.js:2100
  "&Font...", // accessories.js:2101 accessories.js:2230
  "&Bullet Style", // accessories.js:2102 accessories.js:2231
  "&Paragraph...", // accessories.js:2104 accessories.js:2233
  "&About Taperlettre", // accessories.js:2109
  "About Taperlettre", // accessories.js:2110
  "Citrouille Corporation", // accessories.js:2110 cpanel.js:22
  "New", // accessories.js:2135
  "Open", // accessories.js:2136 apps.js:2565 apps.js:2590
  "Save", // accessories.js:2137 apps.js:2590 wm.js:450
  "Print", // accessories.js:2139 cpanel2.js:909 cpanel2.js:942
  "Cut", // accessories.js:2142
  "Copy", // accessories.js:2143 cpanel.js:1343 fs.js:417
  "Paste", // accessories.js:2144
  "Undo", // accessories.js:2145
  "Date/Time", // accessories.js:2147 shell.js:1929
  "Align Left", // accessories.js:2170
  "Align Right", // accessories.js:2172
  "Bullets", // accessories.js:2173
  "For Help, press F1", // accessories.js:2237
  "Accessories", // accessories.js:2372 accessories.js:2378 accessories.js:2384
  "Performs basic arithmetic tasks with an on-screen calculator", // accessories.js:2373
  "Performs text-based (command-line) functions", // accessories.js:2379
  "Creates and edits drawings", // accessories.js:2385
  "Creates and edits text documents with complex formatting", // accessories.js:2392
  "Before you can set up a page or print a document, you need to install a printer.", // apps.js:39
  "Problem with Shortcut", // apps.js:63 apps.js:85 shell.js:734
  "The item \"{0}\" that this shortcut refers to has been changed or moved, so this shortcut will no longer work properly.", // apps.js:64 apps.js:86 shell.js:734
  "Citrouille", // apps.js:94 apps.js:115 apps.js:190
  "No program is associated with \"{0}\".", // apps.js:94
  "Description: {0}", // apps.js:109
  "Company: Citrouille Corporation", // apps.js:109
  "Size: {0} KB", // apps.js:109 apps.js:121 apps.js:683
  "Location: {0}", // apps.js:115 apps.js:119 apps.js:683
  "My Computer", // apps.js:119 apps.js:159 apps.js:235
  "Type: {0}", // apps.js:121 shell.js:590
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
  "Arrange &Icons", // apps.js:327 apps.js:1177 main.js:620
  "Line &Up Icons", // apps.js:330 apps.js:1178 main.js:631
  "&Refresh", // apps.js:332 cpanel2.js:396 cpanel2.js:816
  "by &Name", // apps.js:340 main.js:621
  "by &Type", // apps.js:341 main.js:622
  "by Si&ze", // apps.js:342 main.js:623
  "&Auto Arrange", // apps.js:344 main.js:625
  "Ne&w", // apps.js:364 main.js:645
  "&Folder", // apps.js:365 main.js:646
  "&Shortcut", // apps.js:367 main.js:647
  "Taperlettre Document", // apps.js:372 fs.js:776 main.js:651
  "Text Document", // apps.js:374 fs.js:775 fs.js:781
  "Wave Sound", // apps.js:376 fs.js:789 main.js:653
  "R&estore", // apps.js:392 apps.js:724 shell.js:196
  "Empty Recycle &Bin", // apps.js:394 apps.js:1186 shell.js:142
  "&Delete", // apps.js:397 apps.js:406 apps.js:726
  "&Open", // apps.js:400 cpanel2.js:675 main.js:970
  "Create &Shortcut", // apps.js:403 cpanel2.js:683 cpanel2.js:989
  "Rena&me", // apps.js:407 cpanel2.js:991 shell.js:118
  "P&roperties", // apps.js:411 apps.js:727 apps.js:1190
  "&Close", // apps.js:413 shell.js:990 wm.js:310
  "Select &All", // apps.js:429 apps.js:1957 shell.js:790
  "&Invert Selection", // apps.js:430
  "&About Citrouille Explorer", // apps.js:438
  "About Citrouille Explorer", // apps.js:439
  "Citrouille Explorer", // apps.js:440 shell.js:1408
  "This product is licensed to:", // apps.js:440
  "Confirm File Delete", // apps.js:512 apps.js:571 cpanel2.js:1117
  "Are you sure you want to delete '{0}'?", // apps.js:513 apps.js:572 main.js:539
  "Are you sure you want to delete these {0} items?", // apps.js:514 apps.js:573 main.js:540
  "Shortcut", // apps.js:540 cpanel2.js:684 cpanel2.js:1301
  "Citrouille cannot create a shortcut here.", // apps.js:540 cpanel2.js:684
  "Do you want the shortcut to be placed on the desktop instead?", // apps.js:540 cpanel2.js:684
  "Home", // apps.js:599 apps.js:658 apps.js:2694
  "End", // apps.js:600 apps.js:658 apps.js:2694
  "{0} items Properties", // apps.js:682
  "Type: Multiple", // apps.js:683
  "Origin: {0}", // apps.js:692
  "{0} Properties", // apps.js:694 apps.js:703 apps.js:2192
  "Type: {0}{1}{2}{3}", // apps.js:695
  "Target: {0}", // apps.js:697 shell.js:593
  "Type: File Folder", // apps.js:705
  "Contains: {0} item(s)", // apps.js:705 main.js:310
  "My Documents", // apps.js:762 cpanel.js:1591 shell.js:242
  "Control Panel", // apps.js:769 apps.js:911 fs.js:95
  "Desktop", // apps.js:816 cpanel.js:1456 cpanel.js:1552
  "System Folder", // apps.js:912 fs.js:837
  "{0} object(s){1}", // apps.js:1047
  "Name", // apps.js:1056 cpanel.js:836 cpanel.js:1258
  "Size", // apps.js:1056 cpanel.js:1258 cpanel2.js:175
  "Type", // apps.js:1056 cpanel.js:836 cpanel.js:1258
  "R&efresh", // apps.js:1181 apps.js:1204 main.js:633
  "Paste &Shortcut", // apps.js:1197 apps.js:1220 main.js:638
  "&Customise This Folder...", // apps.js:1214
  "Rename", // apps.js:1256 cpanel.js:1343 cpanel2.js:997
  "Cannot rename {0}: Access is denied.", // apps.js:1256 main.js:461 shell.js:755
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
  "Up", // apps.js:1748 apps.js:2574
  "Down", // apps.js:1748
  "Sample", // apps.js:1830
  "AaBbYyZz", // apps.js:1830
  "De&lete", // apps.js:1955
  "Time/&Date", // apps.js:1958
  "&Word Wrap", // apps.js:1960
  "Set &Font...", // apps.js:1965
  "{0} - Sound", // apps.js:1991 apps.js:2063 apps.js:2167
  "&About Sound", // apps.js:2000
  "Sound", // apps.js:2000 apps.js:2130 apps.js:2854
  "Citrouille Sound", // apps.js:2000
  "Position:", // apps.js:2009
  "Length:", // apps.js:2009
  "Play", // apps.js:2009
  "Stop", // apps.js:2009
  "Position:  {0}", // apps.js:2090
  "Length:  {0}", // apps.js:2091
  "&Revert...", // apps.js:2104
  "Sounds", // apps.js:2127 apps.js:2147 shell.js:1417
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
  "Add", // apps.js:2269 cpanel.js:1172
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
  "Text Documents", // apps.js:2552
  "All Files", // apps.js:2553
  "File name:", // apps.js:2574
  "Files of type:", // apps.js:2574
  "Save in:", // apps.js:2589
  "Look in:", // apps.js:2589 shell.js:1010
  "Cannot find the file \"{0}\".", // apps.js:2725
  "Check the file name and try again.", // apps.js:2725
  "{0} already exists.", // apps.js:2735
  "Do you want to replace it?", // apps.js:2735
  "File Explorer", // apps.js:2820
  "Local Disk (C:)", // apps.js:2825 fs.js:25
  "Displays the files and folders on your computer", // apps.js:2831
  "Contains the files and folders that you have deleted", // apps.js:2845
  "Plays sound files", // apps.js:2857
  "Displays pictures", // apps.js:2866
  "Creates and edits text files using basic text formatting", // apps.js:2880
  "Task Manager", // apps.js:2886 shell.js:1130
  "Cannot find the file '{0}' (or one of its components). Make sure the path and file name are correct and that all required libraries are available.", // apps.js:2902
  "Tarlen Ashbrow", // cpanel.js:25
  "Apply", // cpanel.js:187 cpanel.js:1448 cpanel2.js:900
  "< Back", // cpanel.js:224 shell.js:825 shell.js:844
  "Next >", // cpanel.js:225 cpanel.js:253 shell.js:825
  "Finish", // cpanel.js:253 shell.js:845 shell.js:929
  "Settings", // cpanel.js:455 cpanel.js:504 cpanel.js:707
  "Settings for {0}", // cpanel.js:456
  "This feature has no further settings on this machine.", // cpanel.js:456
  "Accessibility Options", // cpanel.js:462 cpanel.js:1697
  "Keyboard", // cpanel.js:463 cpanel.js:1700
  "StickyKeys", // cpanel.js:464
  "Use StickyKeys if you want to use Shift, Ctrl, or Alt key by pressing one key at a time.", // cpanel.js:464
  "Use StickyKeys", // cpanel.js:465
  "FilterKeys", // cpanel.js:466
  "Use FilterKeys if you want Citrouille to ignore brief or repeated keystrokes, or slow the repeat rate.", // cpanel.js:466
  "Use FilterKeys", // cpanel.js:467
  "ToggleKeys", // cpanel.js:468
  "Use ToggleKeys if you want to hear tones when pressing Caps Lock, Num Lock, and Scroll Lock.", // cpanel.js:468
  "Use ToggleKeys", // cpanel.js:469
  "Show extra keyboard help in programs", // cpanel.js:471
  "SoundSentry", // cpanel.js:474
  "Use SoundSentry if you want Citrouille to generate visual warnings when your system makes a sound.", // cpanel.js:474
  "Use SoundSentry", // cpanel.js:475
  "ShowSounds", // cpanel.js:476
  "Use ShowSounds to tell your programs to display captions for the speech and sounds they make.", // cpanel.js:477
  "Use ShowSounds", // cpanel.js:478
  "Display", // cpanel.js:480 help.js:443 help.js:481
  "High Contrast", // cpanel.js:481
  "Use this option if you want Citrouille to use colours and fonts designed for easy reading.", // cpanel.js:481
  "Use High Contrast", // cpanel.js:482
  "Cursor Options", // cpanel.js:483
  "Move the sliders to change the speed that the cursor blinks (blink rate) and the width of the cursor.", // cpanel.js:484
  "Blink Rate:", // cpanel.js:485
  "None", // cpanel.js:486 cpanel.js:812 cpanel.js:959
  "Fast", // cpanel.js:486 cpanel.js:807 cpanel.js:812
  "Narrow", // cpanel.js:488
  "Wide", // cpanel.js:488
  "Mouse", // cpanel.js:490 cpanel.js:1702
  "MouseKeys", // cpanel.js:491
  "Use MouseKeys if you want to control the pointer with the numeric keypad on your keyboard.", // cpanel.js:491
  "Use MouseKeys", // cpanel.js:492
  "General", // cpanel.js:494 cpanel.js:523 cpanel.js:623
  "Automatic reset", // cpanel.js:495
  "Turn off accessibility features after idle for:", // cpanel.js:496
  "Notification", // cpanel.js:499
  "Give warning message when turning a feature on", // cpanel.js:500
  "Make a sound when turning a feature on or off", // cpanel.js:501
  "SerialKey devices", // cpanel.js:502
  "SerialKey devices allow alternative access to keyboard and mouse features.", // cpanel.js:503
  "Support SerialKey devices", // cpanel.js:504
  "Settings for SerialKeys", // cpanel.js:505
  "No serial port on this machine has a SerialKey device attached.", // cpanel.js:505
  "Administrative options", // cpanel.js:507
  "Apply all settings to logon desktop", // cpanel.js:508
  "Apply all settings to defaults for new users", // cpanel.js:509
  "2-axis, 2-button joystick", // cpanel.js:517
  "2-axis, 4-button joystick", // cpanel.js:517
  "2-button flight yoke w/throttle", // cpanel.js:517
  "3-axis, 2-button joystick", // cpanel.js:518
  "3-axis, 4-button joystick", // cpanel.js:518
  "4-button flight yoke w/throttle", // cpanel.js:519
  "Game Controllers", // cpanel.js:522 cpanel.js:525 cpanel.js:538
  "These settings help you configure the game controllers installed on your computer.", // cpanel.js:524
  "Status", // cpanel.js:527 cpanel.js:1136 cpanel2.js:477
  "Not connected", // cpanel.js:531
  "Add...", // cpanel.js:535 cpanel.js:705 cpanel.js:1024
  "Remove", // cpanel.js:536 cpanel.js:706 cpanel.js:1023
  "Are you sure you want to delete {0}?", // cpanel.js:538
  "Properties", // cpanel.js:541 cpanel.js:696 cpanel.js:850
  "The game controller is not connected. Make sure it is plugged in to the game port, and then try again.", // cpanel.js:542
  "Troubleshoot...", // cpanel.js:546 cpanel.js:850 cpanel.js:1176
  "Advanced", // cpanel.js:548 cpanel.js:730 cpanel.js:1028
  "Controller IDs", // cpanel.js:549
  "Controller ID", // cpanel.js:553
  "Game Controller", // cpanel.js:553
  "Change...", // cpanel.js:556 cpanel.js:1359 shell.js:1880
  "Port Driver", // cpanel.js:558
  "Port Driver:", // cpanel.js:559
  "(none)", // cpanel.js:559 cpanel.js:1390 shell.js:1890
  "Poll with interrupts enabled", // cpanel.js:560
  "Add Game Controller", // cpanel.js:566
  "Select a game controller from the list below, and then click OK. If your controller does not appear in the list, click Add Other.", // cpanel.js:567
  "Game controllers:", // cpanel.js:568
  "Rudder/Pedals", // cpanel.js:573
  "Port:", // cpanel.js:574 cpanel.js:790
  "Gameport", // cpanel.js:574
  "Accessibility", // cpanel.js:586 cpanel.js:648
  "Always expand ALT text for images", // cpanel.js:586 cpanel.js:604
  "Move system caret with focus/selection changes", // cpanel.js:586 cpanel.js:604
  "Browsing", // cpanel.js:587
  "Disable script debugging", // cpanel.js:587 cpanel.js:601
  "Display a notification about every script error", // cpanel.js:587 cpanel.js:600
  "Enable folder view for FTP sites", // cpanel.js:587 cpanel.js:600
  "Enable page transitions", // cpanel.js:588
  "Notify when downloads complete", // cpanel.js:588
  "Reuse windows for launching shortcuts", // cpanel.js:588
  "Show friendly HTTP error messages", // cpanel.js:589
  "Show friendly URLs", // cpanel.js:589
  "Underline links", // cpanel.js:589
  "Use inline AutoComplete", // cpanel.js:589
  "Use smooth scrolling", // cpanel.js:590 cpanel.js:603
  "HTTP 1.1 settings", // cpanel.js:591
  "Use HTTP 1.1", // cpanel.js:591
  "Use HTTP 1.1 through proxy connections", // cpanel.js:591 cpanel.js:601
  "Multimedia", // cpanel.js:592
  "Play animations", // cpanel.js:592
  "Play sounds in web pages", // cpanel.js:592
  "Play videos in web pages", // cpanel.js:592
  "Show pictures", // cpanel.js:592
  "Smart image dithering", // cpanel.js:592
  "Printing", // cpanel.js:593
  "Print background colours and images", // cpanel.js:593 cpanel.js:602
  "Search from the Address bar", // cpanel.js:594 cpanel.js:738
  "Display results, and go to the most likely site", // cpanel.js:594 cpanel.js:605
  "Do not search from the Address bar", // cpanel.js:594 cpanel.js:605
  "Just display the results in the main window", // cpanel.js:595 cpanel.js:606 cpanel.js:609
  "Just go to the most likely site", // cpanel.js:595 cpanel.js:606
  "Security", // cpanel.js:596 cpanel.js:651
  "Check for publisher's certificate revocation", // cpanel.js:596
  "Do not save encrypted pages to disk", // cpanel.js:596 cpanel.js:602
  "Empty Temporary Internet Files folder when browser is closed", // cpanel.js:597 cpanel.js:603
  "Use SSL 2.0", // cpanel.js:597
  "Use SSL 3.0", // cpanel.js:597
  "Warn about invalid site certificates", // cpanel.js:598
  "Warn if changing between secure and not secure mode", // cpanel.js:598
  "Internet", // cpanel.js:612
  "This zone contains all Web sites you haven't placed in other zones", // cpanel.js:612
  "Local intranet", // cpanel.js:613
  "This zone contains all Web sites that are on your organisation's intranet.", // cpanel.js:613
  "Trusted sites", // cpanel.js:614
  "This zone contains Web sites that you trust not to damage your computer or data.", // cpanel.js:614
  "Restricted sites", // cpanel.js:615
  "This zone contains Web sites that could potentially damage your computer or data.", // cpanel.js:615
  "Low", // cpanel.js:616 cpanel.js:959 shell.js:1439
  "- Minimal safeguards and warning prompts are provided", // cpanel.js:616
  "- Most content is downloaded and run without prompts", // cpanel.js:616
  "- All active content can run", // cpanel.js:616
  "Medium-low", // cpanel.js:617
  "- Same as Medium without prompts", // cpanel.js:617
  "- Most content will be run without prompts", // cpanel.js:617
  "- Unsigned ActiveX controls will not be downloaded", // cpanel.js:617 cpanel.js:618
  "Medium", // cpanel.js:618 cpanel.js:959
  "- Safe browsing and still functional", // cpanel.js:618
  "- Prompts before downloading potentially unsafe content", // cpanel.js:618
  "High", // cpanel.js:619 cpanel.js:959 shell.js:1439
  "- The safest way to browse but also the least functional", // cpanel.js:619
  "- Less secure features are disabled", // cpanel.js:619
  "Internet Properties", // cpanel.js:622
  "Home page", // cpanel.js:624
  "You can change which page to use for your home page.", // cpanel.js:629
  "Address:", // cpanel.js:630 cpanel.js:790
  "Use Current", // cpanel.js:632
  "Use Default", // cpanel.js:633 cpanel.js:947
  "Use Blank", // cpanel.js:634
  "Temporary Internet files", // cpanel.js:635
  "Pages you view on the Internet are stored in a special folder for quick viewing later.", // cpanel.js:636
  "Delete Files...", // cpanel.js:637 cpanel.js:1683
  "Delete Files", // cpanel.js:638
  "Delete all files in the Temporary Internet Files folder?", // cpanel.js:638
  "Settings...", // cpanel.js:639 cpanel.js:688
  "History", // cpanel.js:640
  "The History folder contains links to pages you've visited, for quick access to recently viewed pages.", // cpanel.js:641
  "Days to keep pages in history:", // cpanel.js:642
  "Clear History", // cpanel.js:643
  "Internet Options", // cpanel.js:644 cpanel.js:1699
  "Are you sure you want to delete all items in your History folder?", // cpanel.js:644
  "Colours...", // cpanel.js:647
  "Colours", // cpanel.js:647 cpanel.js:1611
  "Fonts...", // cpanel.js:647
  "Fonts", // cpanel.js:647 shell.js:1936
  "Languages...", // cpanel.js:648
  "Language Preference", // cpanel.js:648
  "Accessibility...", // cpanel.js:648
  "Select a Web content zone to specify its security settings.", // cpanel.js:652
  "Security level for this zone", // cpanel.js:664
  "Custom Level...", // cpanel.js:674
  "Security Settings", // cpanel.js:674 cpanel2.js:534
  "Default Level", // cpanel.js:675
  "Content", // cpanel.js:683
  "Content Advisor", // cpanel.js:684 cpanel.js:687
  "Ratings help you control the Internet content that can be viewed on this computer.", // cpanel.js:685
  "Enable...", // cpanel.js:686
  "Content Advisor could not access the ratings file. The file may be missing or corrupted.", // cpanel.js:687
  "Certificates", // cpanel.js:689 cpanel.js:1424 cpanel.js:1424
  "Use certificates to positively identify yourself, certification authorities, and publishers.", // cpanel.js:690
  "Certificates...", // cpanel.js:691
  "Certificate Manager", // cpanel.js:691
  "Publishers...", // cpanel.js:691
  "Authenticode(tm) Security Technology", // cpanel.js:691
  "Personal information", // cpanel.js:692
  "AutoComplete stores previous entries and suggests matches for you.", // cpanel.js:693
  "AutoComplete...", // cpanel.js:694
  "AutoComplete Settings", // cpanel.js:694
  "CT Profile Assistant stores your personal information.", // cpanel.js:695
  "My Profile...", // cpanel.js:696
  "Connections", // cpanel.js:698
  "Use the Internet Connection Wizard to connect your computer to the Internet.", // cpanel.js:699
  "Setup...", // cpanel.js:700
  "Dial-up settings", // cpanel.js:701
  "Never dial a connection", // cpanel.js:708
  "Dial whenever a network connection is not present", // cpanel.js:708
  "Always dial my default connection", // cpanel.js:709
  "Set Default", // cpanel.js:710
  "Current:  None", // cpanel.js:711
  "Local Area Network (LAN) settings", // cpanel.js:712
  "LAN Settings...", // cpanel.js:713
  "Programs", // cpanel.js:715 cpanel2.js:141 cpanel2.js:243
  "Internet programs", // cpanel.js:716
  "You can specify which program Citrouille automatically uses for each Internet service.", // cpanel.js:717
  "HTML editor:", // cpanel.js:718
  "E-mail:", // cpanel.js:718
  "Newsgroups:", // cpanel.js:718
  "Internet call:", // cpanel.js:718
  "Calendar:", // cpanel.js:719
  "Contact list:", // cpanel.js:719
  "You can reset Citrouille Search defaults for home and search pages.", // cpanel.js:724
  "Reset Web Settings...", // cpanel.js:725
  "Reset Web Settings", // cpanel.js:726
  "You can reset your home and search pages to their defaults.", // cpanel.js:726
  "Citrouille Search should check to see whether it is the default browser", // cpanel.js:728
  "Settings:", // cpanel.js:731
  "Restore Defaults", // cpanel.js:754 shell.js:1839
  "These settings take effect the next time the browser starts.", // cpanel.js:759
  "Check for newer versions of stored pages:", // cpanel.js:764
  "Every visit to the page", // cpanel.js:766
  "Every time you start the browser", // cpanel.js:766
  "Automatically", // cpanel.js:767
  "Never", // cpanel.js:767 cpanel.js:1095 cpanel2.js:1176
  "Temporary Internet files folder", // cpanel.js:768
  "Current location:", // cpanel.js:769
  "Amount of disk space to use:", // cpanel.js:770
  "16 MB", // cpanel.js:771
  "Move Folder...", // cpanel.js:772
  "View Files...", // cpanel.js:772 cpanel.js:1683
  "View Objects...", // cpanel.js:773
  "Local Area Network (LAN) Settings", // cpanel.js:778
  "Automatic configuration", // cpanel.js:780
  "Automatic configuration may override manual settings. To ensure the use of manual settings, disable automatic configuration.", // cpanel.js:781
  "Automatically detect settings", // cpanel.js:782
  "Use automatic configuration script", // cpanel.js:783
  "Address", // cpanel.js:785 main.js:840
  "Proxy server", // cpanel.js:786
  "Use a proxy server", // cpanel.js:787
  "Advanced...", // cpanel.js:789 cpanel.js:1618 cpanel.js:1633
  "Keyboard Properties", // cpanel.js:799
  "Speed", // cpanel.js:800 cpanel.js:952
  "Character repeat", // cpanel.js:801
  "Repeat delay:", // cpanel.js:803
  "Long", // cpanel.js:804
  "Short", // cpanel.js:804
  "Repeat rate:", // cpanel.js:806
  "Slow", // cpanel.js:807 cpanel.js:910 cpanel.js:955
  "Click here and hold down a key to test repeat rate:", // cpanel.js:808
  "Cursor blink rate", // cpanel.js:810
  "Input Locales", // cpanel.js:826 regional.js:178 regional.js:299
  "Hardware", // cpanel.js:827 cpanel.js:965 cpanel.js:1242
  "Standard 101/102-Key PS/2 Keyboard", // cpanel.js:828 cpanel2.js:59
  "Keyboards", // cpanel.js:828 cpanel2.js:59
  "plugged into keyboard port", // cpanel.js:828
  "Devices:", // cpanel.js:835
  "Device Properties", // cpanel.js:840
  "Device status: This device is working properly.", // cpanel.js:842
  "Manufacturer: (Standard {0} types)", // cpanel.js:845
  "Device type:\t{0}", // cpanel.js:856
  "Manufacturer:\t(Standard {0} types)", // cpanel.js:856
  "Location:\t{0}", // cpanel.js:856 cpanel2.js:924
  "Device status", // cpanel.js:857
  "This device is working properly.", // cpanel.js:859 cpanel2.js:363
  "If you are having problems with this device, click Troubleshooter to start the troubleshooter.", // cpanel.js:859
  "Troubleshooter...", // cpanel.js:860
  "Device usage:", // cpanel.js:861
  "Use this device (enable)", // cpanel.js:862
  "Driver", // cpanel.js:863 cpanel2.js:565
  "Driver Provider:\t{0}", // cpanel.js:865
  "Driver Date:\tNot available", // cpanel.js:865
  "Driver Version:\t5.0", // cpanel.js:865
  "Digital Signer:\t{0}", // cpanel.js:865
  "Driver Details...", // cpanel.js:867
  "Uninstall", // cpanel.js:867 cpanel2.js:1029
  "Update Driver...", // cpanel.js:867
  "Normal Select", // cpanel.js:878 cpanel.js:899
  "Help Select", // cpanel.js:878
  "Working In Background", // cpanel.js:878
  "Busy", // cpanel.js:878
  "Precision Select", // cpanel.js:879
  "Text Select", // cpanel.js:879
  "Handwriting", // cpanel.js:879
  "Unavailable", // cpanel.js:879
  "Vertical Resize", // cpanel.js:880
  "Horizontal Resize", // cpanel.js:880
  "Diagonal Resize 1", // cpanel.js:880
  "Diagonal Resize 2", // cpanel.js:881
  "Move", // cpanel.js:881 fs.js:350 fs.js:417
  "Alternate Select", // cpanel.js:881
  "Link Select", // cpanel.js:881
  "Mouse Properties", // cpanel.js:887
  "Buttons", // cpanel.js:888
  "Button configuration", // cpanel.js:889
  "Right-handed", // cpanel.js:890
  "Left-handed", // cpanel.js:890
  "Left Button:", // cpanel.js:897
  "- Normal Select", // cpanel.js:897
  "- Normal Drag", // cpanel.js:897 cpanel.js:899
  "Right Button:", // cpanel.js:897
  "- Context Menu", // cpanel.js:897
  "- Special Drag", // cpanel.js:897 cpanel.js:898
  "Context Menu", // cpanel.js:898
  "Files and Folders", // cpanel.js:902
  "Single-click to open an item (point to select)", // cpanel.js:905 shell.js:1827
  "Double-click to open an item (single-click to select)", // cpanel.js:906 shell.js:1833
  "Double-click speed", // cpanel.js:907
  "Test area:", // cpanel.js:912
  "Pointers", // cpanel.js:922
  "Scheme", // cpanel.js:923
  "(None)", // cpanel.js:925 shell.js:907 shell.js:1614
  "Tarte Standard (system scheme)", // cpanel.js:925
  "Save As...", // cpanel.js:928 cpanel.js:1108 cpanel.js:1570
  "Customise:", // cpanel.js:929
  "Enable pointer shadow", // cpanel.js:947
  "Cursors", // cpanel.js:948
  "Motion", // cpanel.js:951
  "Adjust how fast your pointer moves", // cpanel.js:954
  "Acceleration", // cpanel.js:956
  "Adjust how much your pointer accelerates as you move it faster", // cpanel.js:958
  "Snap to default", // cpanel.js:961
  "Move pointer to the default button in dialog boxes", // cpanel.js:963
  "PS/2 Compatible Mouse", // cpanel.js:966 cpanel2.js:60
  "Mice and other pointing devices", // cpanel.js:966 cpanel2.js:60
  "plugged into PS/2 mouse port", // cpanel.js:966
  "Kanland", // cpanel.js:977 cpanel.js:978 cpanel.js:981
  "My Location", // cpanel.js:984 cpanel.js:1060
  "Phone And Modem Options", // cpanel.js:988
  "Dialling Rules", // cpanel.js:989
  "The list below shows the locations you have specified. Select the location from which you are dialling.", // cpanel.js:990
  "Locations:", // cpanel.js:991
  "Location", // cpanel.js:992
  "Area Code", // cpanel.js:992 cpanel.js:1075
  "Location from which you are dialling: {0}", // cpanel.js:1003
  "Phone and Modem Options", // cpanel.js:1006 cpanel.js:1083 cpanel.js:1703
  "Are you sure you want to delete the location \"{0}\"?", // cpanel.js:1006
  "New...", // cpanel.js:1009 cpanel.js:1076 cpanel.js:1369
  "Edit...", // cpanel.js:1011 cpanel.js:1076 cpanel.js:1369
  "Modems", // cpanel.js:1018
  "The following modems are installed:", // cpanel.js:1019
  "Modem", // cpanel.js:1020
  "Attached To", // cpanel.js:1020
  "Install New Modem", // cpanel.js:1025
  "Citrouille did not find a modem attached to this computer.", // cpanel.js:1025
  "The following telephony providers are installed on this computer:", // cpanel.js:1029
  "Providers:", // cpanel.js:1030
  "CT H.323 Telephony Service Provider", // cpanel.js:1031
  "NDIS Proxy TAPI Service Provider", // cpanel.js:1031
  "NDISWAN TAPI Service Provider", // cpanel.js:1031
  "TAPI Kernel-Mode Service Provider", // cpanel.js:1032
  "Unimodem 5 Service Provider", // cpanel.js:1032
  "Configure...", // cpanel.js:1036 cpanel.js:1141 cpanel2.js:570
  "What country/region are you in now?", // cpanel.js:1041
  "What area code (or city code) are you in now?", // cpanel.js:1043
  "If you need to specify a carrier code, what is it?", // cpanel.js:1045
  "If you dial a number to access an outside line, what is it?", // cpanel.js:1047
  "The phone system at this location uses:", // cpanel.js:1049
  "Tone dialling", // cpanel.js:1050
  "Pulse dialling", // cpanel.js:1050
  "Location Information", // cpanel.js:1055
  "Before you can make any phone or modem connections, Citrouille needs the following information about your current location.", // cpanel.js:1056
  "New Location", // cpanel.js:1066 cpanel.js:1067
  "Edit Location", // cpanel.js:1067
  "Location name:", // cpanel.js:1071
  "Area Code Rules", // cpanel.js:1073
  "This location has the area code rules shown below.", // cpanel.js:1074
  "Prefixes", // cpanel.js:1075
  "Calling Card", // cpanel.js:1077
  "Select the calling card you will use, or click New to add a different card.", // cpanel.js:1078
  "None (Direct Dial)", // cpanel.js:1079
  "You must type a name for this location.", // cpanel.js:1083
  "Home/Office Desk", // cpanel.js:1090
  "Portable/Laptop", // cpanel.js:1090
  "Presentation", // cpanel.js:1090
  "Always On", // cpanel.js:1091
  "Minimal Power Management", // cpanel.js:1091
  "Max Battery", // cpanel.js:1091
  "After 1 min", // cpanel.js:1092
  "After 2 mins", // cpanel.js:1092
  "After 3 mins", // cpanel.js:1092
  "After 5 mins", // cpanel.js:1092
  "After 10 mins", // cpanel.js:1092
  "After 15 mins", // cpanel.js:1093
  "After 20 mins", // cpanel.js:1093
  "After 25 mins", // cpanel.js:1093
  "After 30 mins", // cpanel.js:1093
  "After 45 mins", // cpanel.js:1093
  "After 1 hour", // cpanel.js:1094
  "After 2 hours", // cpanel.js:1094
  "After 3 hours", // cpanel.js:1094
  "After 4 hours", // cpanel.js:1094
  "After 5 hours", // cpanel.js:1094
  "Power Options Properties", // cpanel.js:1099
  "Power Schemes", // cpanel.js:1100
  "Select the power scheme with the most appropriate settings for this computer. Note that changing the settings below will modify the selected scheme.", // cpanel.js:1101
  "Power schemes", // cpanel.js:1102
  "Settings for {0} power scheme", // cpanel.js:1111
  "Turn off monitor:", // cpanel.js:1114
  "Turn off hard disks:", // cpanel.js:1114
  "Select the power-saving settings you want to use.", // cpanel.js:1118
  "Options", // cpanel.js:1119 help.js:366
  "Always show icon on the taskbar", // cpanel.js:1120
  "Prompt for password when computer goes off standby", // cpanel.js:1121
  "Hibernate", // cpanel.js:1123 cpanel.js:1125
  "When your computer hibernates, it stores whatever it has in memory on your hard disk and then shuts down. When your computer comes out of hibernation, it returns to its previous state.", // cpanel.js:1124
  "Enable hibernate support", // cpanel.js:1126
  "Disk space for hibernation", // cpanel.js:1127
  "Free disk space:\t\t{0} MB", // cpanel.js:1128
  "Disk space required to hibernate:\t{0} MB", // cpanel.js:1128
  "Advanced Power Management (APM) support is available on your computer. APM reduces the power consumption of your computer.", // cpanel.js:1131
  "Advanced Power Management", // cpanel.js:1132
  "Enable Advanced Power Management support", // cpanel.js:1133
  "Current power source:", // cpanel.js:1138
  "Estimated UPS runtime:", // cpanel.js:1138
  "Estimated UPS capacity:", // cpanel.js:1138
  "Battery condition:", // cpanel.js:1138
  "Details", // cpanel.js:1139
  "Manufacturer:\t(None)", // cpanel.js:1140
  "Model:\t\t(None)", // cpanel.js:1140
  "About...", // cpanel.js:1142 cpanel.js:1633
  "About UPS", // cpanel.js:1142
  "Uninterruptible Power Supply", // cpanel.js:1142 cpanel2.js:474
  "Select...", // cpanel.js:1143
  "UPS Selection", // cpanel.js:1144
  "There is no uninterruptible power supply connected to a serial port of this computer.", // cpanel.js:1144
  "Service status", // cpanel.js:1146
  "The UPS service is not running.", // cpanel.js:1147
  "Scanners and Cameras Properties", // cpanel.js:1157
  "Devices", // cpanel.js:1158 cpanel2.js:343
  "The following scanners or cameras are installed:", // cpanel.js:1159
  "Scanners and Cameras", // cpanel.js:1178 cpanel.js:1705
  "The device is not connected. Make sure it is plugged in and turned on, and then try again.", // cpanel.js:1178
  "Scanner and Camera Installation Wizard", // cpanel.js:1186 cpanel.js:1191 cpanel.js:1200
  "Welcome to the Scanner and Camera Installation Wizard", // cpanel.js:1188
  "This wizard helps you install a scanner, digital camera, or other image device.", // cpanel.js:1189
  "To continue, click Next.", // cpanel.js:1189 cpanel.js:1311 cpanel2.js:330
  "Select the manufacturer and model of your device.", // cpanel.js:1191
  "Manufacturer:", // cpanel.js:1194
  "Generic", // cpanel.js:1194 cpanel2.js:739
  "Model:", // cpanel.js:1195
  "Generic Scanner", // cpanel.js:1196 cpanel.js:1207 cpanel.js:1214
  "Generic Digital Camera", // cpanel.js:1196 cpanel.js:1207
  "Have Disk...", // cpanel.js:1198 cpanel2.js:741
  "Select the port your device is attached to.", // cpanel.js:1200
  "Available ports:", // cpanel.js:1201
  "Automatic port select", // cpanel.js:1202
  "Communications Port (COM1)", // cpanel.js:1202 cpanel2.js:63
  "Communications Port (COM2)", // cpanel.js:1203 cpanel2.js:63
  "Printer Port (LPT1)", // cpanel.js:1203 cpanel2.js:63
  "Type a name for this device.", // cpanel.js:1206
  "Name:", // cpanel.js:1209 shell.js:1436
  "Completing the Scanner and Camera Installation Wizard", // cpanel.js:1211
  "You have successfully completed the Scanner and Camera Installation Wizard.", // cpanel.js:1212
  "To close this wizard, click Finish.", // cpanel.js:1212 cpanel.js:1320 cpanel2.js:299
  "ASHBROW-7Q4K2M", // cpanel.js:1219
  "System Properties", // cpanel.js:1222
  "System:", // cpanel.js:1228
  "Registered to:", // cpanel.js:1228
  "Computer:", // cpanel.js:1228
  "x86 Family 6 Model 8 Stepping 3", // cpanel.js:1228 cpanel2.js:500
  "AT/AT COMPATIBLE", // cpanel.js:1228
  "{0} KB RAM", // cpanel.js:1228
  "Network Identification", // cpanel.js:1232 cpanel.js:1302 cpanel.js:1303
  "Citrouille uses the following information to identify your computer on the network.", // cpanel.js:1233
  "Full computer name:\t{0}.", // cpanel.js:1236
  "Workgroup:\t\t{0}", // cpanel.js:1236
  "To use the Network Identification Wizard to join a domain and create a local user, click Network ID.", // cpanel.js:1239
  "Network ID", // cpanel.js:1239
  "To rename this computer or join a domain, click Properties.", // cpanel.js:1240
  "Hardware Wizard", // cpanel.js:1243
  "The Hardware wizard helps you install hardware.", // cpanel.js:1244
  "Hardware Wizard...", // cpanel.js:1245
  "Device Manager", // cpanel.js:1246 cpanel2.js:449 cpanel2.js:528
  "The Device Manager lists all the hardware devices installed on your computer. Use the Device Manager to change the properties of any device.", // cpanel.js:1247
  "Driver Signing...", // cpanel.js:1248
  "Device Manager...", // cpanel.js:1248
  "Hardware Profiles", // cpanel.js:1249 cpanel.js:1338
  "Hardware profiles provide a way for you to set up and store different hardware configurations.", // cpanel.js:1250
  "Hardware Profiles...", // cpanel.js:1251
  "User Profiles", // cpanel.js:1253
  "User profiles contain desktop settings and other information related to your logon. A different profile can be created on each computer you use, or you can select a roaming profile that is the same on every computer you use.", // cpanel.js:1254
  "Profiles stored on this computer:", // cpanel.js:1255
  "Modified", // cpanel.js:1258
  "Local", // cpanel.js:1259
  "Change Type...", // cpanel.js:1263
  "Copy To...", // cpanel.js:1263
  "Performance", // cpanel.js:1266 cpanel2.js:645 cpanel2.js:646
  "Performance options control how applications use memory, which affects the speed of your computer.", // cpanel.js:1267
  "Performance Options...", // cpanel.js:1268
  "Environment Variables", // cpanel.js:1269 cpanel.js:1365
  "Environment variables tell your computer where to find certain types of information.", // cpanel.js:1270
  "Environment Variables...", // cpanel.js:1271
  "Startup and Recovery", // cpanel.js:1272 cpanel.js:1379
  "Startup and recovery options tell your computer how to start and what to do if an error causes your computer to stop.", // cpanel.js:1273
  "Startup and Recovery...", // cpanel.js:1274
  "Identification Changes", // cpanel.js:1280 cpanel.js:1295
  "You can change the name and the membership of this computer. Changes may affect access to network resources.", // cpanel.js:1282
  "Computer name:", // cpanel.js:1283
  "Full computer name:", // cpanel.js:1286
  "More...", // cpanel.js:1288
  "Member of", // cpanel.js:1289
  "Domain:", // cpanel.js:1290
  "Workgroup:", // cpanel.js:1290
  "The new computer name \"{0}\" contains characters that are not allowed, or is longer than 15 characters.", // cpanel.js:1295
  "Welcome to the {0} workgroup.", // cpanel.js:1302
  "You must restart this computer for the changes to take effect.", // cpanel.js:1303
  "Network Identification Wizard", // cpanel.js:1308 cpanel.js:1318
  "Welcome to the Network Identification Wizard", // cpanel.js:1310
  "This wizard helps you connect your computer to a network.", // cpanel.js:1311
  "Connecting to the Network", // cpanel.js:1313
  "How do you use this computer?", // cpanel.js:1313
  "Select the option that best describes your network:", // cpanel.js:1314
  "This computer is part of a business network, and I use it to connect to other computers at work", // cpanel.js:1316
  "This computer is for home use and is not part of a business network", // cpanel.js:1317
  "The computer is not connected to a network. Check that the network cable is plugged in, and then try again.", // cpanel.js:1318 cpanel2.js:716 cpanel2.js:1085
  "Completing the Network Identification Wizard", // cpanel.js:1319
  "You have successfully completed the Network Identification Wizard.", // cpanel.js:1320
  "Driver Signing Options", // cpanel.js:1326
  "During hardware installation, Citrouille might detect software that has not passed testing to verify its compatibility with Citrouille Tarte 2000.", // cpanel.js:1328
  "File signature verification", // cpanel.js:1329
  "Ignore - Install all files, regardless of file signature", // cpanel.js:1330
  "Warn - Display a message before installing an unsigned file", // cpanel.js:1331
  "Block - Prevent installation of unsigned files", // cpanel.js:1332
  "Administrator option", // cpanel.js:1333
  "Apply setting as system default", // cpanel.js:1334
  "You can set up hardware profiles for different hardware configurations. At startup, you can choose the profile you want to use.", // cpanel.js:1339
  "Available hardware profiles:", // cpanel.js:1340
  "Profile 1 (Current)", // cpanel.js:1341
  "Hardware profiles selection", // cpanel.js:1344
  "When Citrouille starts:", // cpanel.js:1345
  "Wait until I select a hardware profile", // cpanel.js:1347
  "Select the first profile listed if I don't select a profile in", // cpanel.js:1347
  "Performance Options", // cpanel.js:1353
  "Application response", // cpanel.js:1354
  "Optimise performance for:", // cpanel.js:1355
  "Applications", // cpanel.js:1356 shell.js:1161
  "Background services", // cpanel.js:1356
  "Virtual memory", // cpanel.js:1358
  "Total paging file size for all drive volumes:", // cpanel.js:1359
  "Virtual Memory", // cpanel.js:1360
  "Drive [Volume Label]\tPaging File Size (MB)", // cpanel.js:1360
  "User variables for {0}", // cpanel.js:1366
  "Variable", // cpanel.js:1367 cpanel.js:1371
  "Value", // cpanel.js:1367 cpanel.js:1371 cpanel2.js:498
  "System variables", // cpanel.js:1370
  "System startup", // cpanel.js:1381
  "Default operating system:", // cpanel.js:1382
  "\"{0}\" /fastdetect", // cpanel.js:1383
  "Display list of operating systems for", // cpanel.js:1384
  "System Failure", // cpanel.js:1385
  "Write an event to the system log", // cpanel.js:1386
  "Send an administrative alert", // cpanel.js:1387
  "Automatically reboot", // cpanel.js:1388
  "Write Debugging Information", // cpanel.js:1389
  "Small Memory Dump (64 KB)", // cpanel.js:1390
  "Kernel Memory Dump", // cpanel.js:1390
  "Complete Memory Dump", // cpanel.js:1391
  "Small Dump Directory:", // cpanel.js:1392
  "%TARTE%\\Minidump", // cpanel.js:1393
  "Overwrite any existing file", // cpanel.js:1394
  "Users and Passwords", // cpanel.js:1403 cpanel.js:1413 cpanel.js:1415
  "Users", // cpanel.js:1404 cpanel2.js:483 cpanel2.js:491
  "Use the list below to grant or deny users access to your computer, and to change passwords and other settings.", // cpanel.js:1406
  "Users must enter a user name and password to use this computer.", // cpanel.js:1407
  "Users for this computer:", // cpanel.js:1408
  "User Name", // cpanel.js:1409 cpanel2.js:502
  "Group", // cpanel.js:1409
  "Administrators", // cpanel.js:1409 cpanel2.js:486 cpanel2.js:550
  "This computer is set up for one user only.", // cpanel.js:1413
  "You cannot remove the user account you are currently logged on with.", // cpanel.js:1415
  "Password for {0}", // cpanel.js:1417
  "To change your password, press Ctrl-Alt-Del and select Change Password.", // cpanel.js:1419
  "Certificate Management", // cpanel.js:1422
  "Manage your passwords, certificates, and other identifiers.", // cpanel.js:1423
  "There are no certificates on this computer.", // cpanel.js:1424
  "Advanced user management", // cpanel.js:1425
  "Local Users and Groups can be used to perform advanced user management tasks.", // cpanel.js:1426
  "Secure Boot Settings", // cpanel.js:1428
  "Secure boot ensures that the Citrouille logon prompt appears only when you press Ctrl-Alt-Delete.", // cpanel.js:1429
  "Require users to press Ctrl-Alt-Delete before logging on", // cpanel.js:1430
  "User name:", // cpanel.js:1437
  "Full name:", // cpanel.js:1437
  "Description:", // cpanel.js:1437 cpanel2.js:277
  "Group Membership", // cpanel.js:1441
  "What level of access do you want to grant this user?", // cpanel.js:1442
  "Standard user (Power Users Group)", // cpanel.js:1444
  "Restricted user (Users Group)", // cpanel.js:1444
  "Other: Administrators", // cpanel.js:1444
  "Tarte Standard", // cpanel.js:1456 cpanel.js:1551
  "(CUT-13:00) Ainahanau Time : Ainahanau", // cpanel.js:1467
  "(CUT-12:00) Ainahanau Outpost Time : Ainahanau", // cpanel.js:1468
  "(CUT-11:00) Abaland Standard Time : Abaland", // cpanel.js:1469
  "(CUT-10:00) West Ditokian Time : Hokan Islands, Powles' Island, Tefania, Tetaari, Vosennac", // cpanel.js:1470
  "(CUT-09:00) Arany Islands Time : Nuteamryn", // cpanel.js:1471
  "(CUT-09:00) West Central Ditokian Time : Isesifoa, Marzon Islands, Nodavanua", // cpanel.js:1472
  "(CUT-08:00) East Central Ditokian Time : Fellnoro-Avantan Chiliadnesia, Karatan", // cpanel.js:1473
  "(CUT-08:00) Far Western Sakanese Time : Hunmea, Nuteamryn, Sirsenritkuni", // cpanel.js:1474
  "(CUT-07:00) Central Amryn Time : Nuteamryn", // cpanel.js:1475
  "(CUT-07:00) East Ditokian Time : Karatan, Tanahosi", // cpanel.js:1476
  "(CUT-07:00) West Mosiran Time : Mosira", // cpanel.js:1477
  "(CUT-06:00) Dagisland Mean Time : Dagisland", // cpanel.js:1478
  "(CUT-06:00) East Mosiran Time : Mosira", // cpanel.js:1479
  "(CUT-06:00) Endrovic Standard Time : Amargigurun, Nuteamryn", // cpanel.js:1480
  "(CUT-06:00) Soalangi Standard Time : Soalang", // cpanel.js:1481
  "(CUT-05:30) Akasoran Mean Time : Akasora, Nanpowan", // cpanel.js:1482
  "(CUT-05:00) Andakland Mean Time : Andakland, Continental Confederation", // cpanel.js:1483
  "(CUT-05:00) Angese Civil Time : Great Quan, Weilian", // cpanel.js:1484
  "(CUT-05:00) Chaidenlek Economic Time : Prathesmiksu", // cpanel.js:1485
  "(CUT-05:00) East Endrovic Standard Time : Amargigurun, Nuteamryn", // cpanel.js:1486
  "(CUT-05:00) Newkingsland Mean Time : Newkingsland", // cpanel.js:1487
  "(CUT-04:00) Manganian Standard Time : Mangania", // cpanel.js:1488
  "(CUT-04:00) Southwestern Sakanese Time : Fuinam, Henuland, Kaltaina, Prathesmiksu, Ukhiava", // cpanel.js:1489
  "(CUT-04:00) Vortopagan Standard Time : Asaria, Brunland, Cooldanning, Lanyde, Latoma, Looluen, Nova Lopan, Odelago, Steensen, Terrimine, Trallwng", // cpanel.js:1490
  "(CUT-03:45) Trans-Tsenkher Time : Fuinam, Zuungazar", // cpanel.js:1491
  "(CUT-03:00) Attraverso Standard Time : Attraverso Islands", // cpanel.js:1492
  "(CUT-03:00) Central Sakanese Standard Time : Bakatt, Marimaa, Salwav, Sava, Tangmon, Tanmoia, Thidanook, Ukhiava, Zuungazar", // cpanel.js:1493
  "(CUT-03:00) East Atinpan Time : Atinpania, Bachdan Islands, Quoccao, Trenia", // cpanel.js:1494
  "(CUT-03:00) West Kenyon Time : Kenyon Islands, South Kenyon Islands", // cpanel.js:1495
  "(CUT-02:30) Afanese Mean Time : Afanagi", // cpanel.js:1496
  "(CUT-02:00) Eastern Sakanese Standard Time : Apastara, Buravetia, Gotzmenistan, Gozetkara, Kansilnatu, Karanfold, Karudesa, Lanizemin, Majamina, Marimaa, Mattidesh, Nadhina, Nekotistan, Qorgastan, Saamarria, Vokanda, Zania", // cpanel.js:1497
  "(CUT-02:00) Wrightsland Mean Time : Wrightsland", // cpanel.js:1498
  "(CUT-01:00) Alittar Central Time : Gozetkara, Ilitaria, Jashastan, Mijinzeh, Six Sisters, Timakana", // cpanel.js:1499
  "(CUT-01:00) West Keronsari Mean Time : Cribuchel, Gioimoi, Owerchisia, Six Sisters, Visiwa", // cpanel.js:1500
  "(CUT-01:00) West Kontarian Standard Time : Fellnor-Avanta, Urumangan Kontaria", // cpanel.js:1501
  "(CUT-01:00) West Therundian Standard Time : Azaluria, Curonia, Jenensavez, Krenland, Krevocoll, Omarbat, Rystokia", // cpanel.js:1502
  "(CUT) Central West Mean Time : Bumen, Emasen, Jashastan, Kewelat, Six Sisters, Timakana", // cpanel.js:1503
  "(CUT) East Keronsari Mean Time : Cribuchel, Holmlund, Nottelapo, Owerchisia, Ropagungwa", // cpanel.js:1504
  "(CUT) East Kontarian Standard Time : Urumangan Kontaria", // cpanel.js:1505
  "(CUT) Therundian Standard Time : Ajaxgul, Avanta, Cunaria, El Puerto, Espatana, Fellnor, Kaganland, Kanland, Loxunterra, Pelerclore, Sanata, Santa Rossa, Subeny, Swanders, Vosennac", // cpanel.js:1506
  "(CUT+01:00) East Therundian Standard Time : Gwerinlur, Penia", // cpanel.js:1507
  "(CUT+01:00) West Panathran Standard Time : Anjab, Bwanai, Inunya, Jenisia, Kumabvazuva, Kwanza, Moradzar, Muburnyika, New Lendisi, Noyinha, Ragcul, Rio de Zafiro, Saga, Shinnan, Six Sisters, South Kupenya, Spinekia, Thaphakwe, Uratia, Xanda", // cpanel.js:1508
  "(CUT+01:30) Kupenyan Central Time : Kupenya", // cpanel.js:1509
  "(CUT+02:00) Central Panathran Standard Time : Abahodia, Abantokuomu, Agalur, Akhan, Azansiland, Blaland, Bonderland, Cidiama, Costa Acero, East Mubbanga, Ekuti Union, Eniya, Hather, Kantu, Lacaludo, Lavosuma, Moradzar, Mubbanga, Nahabatho, New Duncreig, Nuova Campania, Senga Island, Thaphakwe, Werikia", // cpanel.js:1510
  "(CUT+02:00) West Lusatean Time : Gwerinlur", // cpanel.js:1511
  "(CUT+03:00) East Lusatean Time : Gwerinlur", // cpanel.js:1512
  "(CUT+03:00) East Panathran Standard Time : Aldiocha, Gwerinlur, Hangoia, Voseni Hangoa", // cpanel.js:1513
  "(CUT+03:00) Saint Richard Island Time : Nunattiavak", // cpanel.js:1514
  "(CUT+03:00) Torre de Coina Time : Torre de Coina", // cpanel.js:1515
  "(CUT+04:00) Central Anatanic Time : Nunattiavak, Vaughan Islands", // cpanel.js:1516
  "(CUT+05:00) Narhammer Time : Nunattiavak", // cpanel.js:1517
  "(CUT+05:00) Vasetan Standard Time : Casalina, Dobranada, Hullet, Mellumren, New Levamart, Palatia", // cpanel.js:1518
  "(CUT+06:00) God Vind Mean Time : God Vind", // cpanel.js:1519
  "(CUT+06:00) Nye-Nord Fellnor Time : Nye Nord-Fellnor", // cpanel.js:1520
  "(CUT+07:00) Chevaho Time : Chevaho", // cpanel.js:1521
  "(CUT+07:00) Skogen Mean Time : Skogen Island", // cpanel.js:1522
  "(CUT+07:00) Skramstad Time : Nunattiavak", // cpanel.js:1523
  "(CUT+08:00) Hetland Island Time : Hetland Island", // cpanel.js:1524
  "(CUT+08:00) Los Pican Time : Los Picos", // cpanel.js:1525
  "(CUT+08:00) West Nunattiavaki Time : Nunattiavak", // cpanel.js:1526
  "(CUT+08:30) Arveland Standard Time : Arveland", // cpanel.js:1527
  "(CUT+09:00) Central Nunattiavaki Time : Nunattiavak", // cpanel.js:1528
  "(CUT+09:00) Mytosi Central Time : Mantrear, Rosombe, Saint Anne, Vackero", // cpanel.js:1529
  "(CUT+10:00) East Nunattiavaki Time : Nunattiavak", // cpanel.js:1530
  "(CUT+10:00) West Meridon Time : Agnarland, Dimuro, Nova Aheria, Tavociel, Yunkallpa", // cpanel.js:1531
  "(CUT+11:00) Central Meridon Time : Aoiwa, Athanasia, New Cona, Sukuishima", // cpanel.js:1532
  "(CUT+11:00) West Meridon Time : Giorgia, Shinchi", // cpanel.js:1533
  "(CUT+12:00) East Meridon Time : Tirgoyan", // cpanel.js:1534
  "(CUT+13:00) Ringanese Standard Time : Ringa", // cpanel.js:1535
  "Brick", // cpanel.js:1550
  "Desert", // cpanel.js:1550
  "Eggplant", // cpanel.js:1550
  "High Contrast Black", // cpanel.js:1550
  "Lilac", // cpanel.js:1550
  "Maple", // cpanel.js:1550
  "Marine (high colour)", // cpanel.js:1550
  "Plum (high colour)", // cpanel.js:1550
  "Pumpkin (large)", // cpanel.js:1551
  "Rainy Day", // cpanel.js:1551
  "Rose", // cpanel.js:1551
  "Slate", // cpanel.js:1551
  "Spruce", // cpanel.js:1551
  "Storm (VGA)", // cpanel.js:1551
  "Teal (VGA)", // cpanel.js:1551
  "Wheat", // cpanel.js:1551
  "3D Objects", // cpanel.js:1552
  "Active Title Bar", // cpanel.js:1552
  "Active Window Border", // cpanel.js:1552
  "Application Background", // cpanel.js:1552
  "Caption Buttons", // cpanel.js:1552
  "Icon", // cpanel.js:1553
  "Icon Spacing (Horizontal)", // cpanel.js:1553
  "Icon Spacing (Vertical)", // cpanel.js:1553
  "Inactive Title Bar", // cpanel.js:1553
  "Inactive Window Border", // cpanel.js:1553
  "Menu", // cpanel.js:1554
  "Message Box", // cpanel.js:1554 cpanel.js:1564
  "Palette Title", // cpanel.js:1554
  "Scrollbar", // cpanel.js:1554
  "Selected Items", // cpanel.js:1554
  "ToolTip", // cpanel.js:1554
  "Window", // cpanel.js:1554
  "Appearance", // cpanel.js:1562
  "Inactive Window", // cpanel.js:1564
  "Active Window", // cpanel.js:1564
  "Normal", // cpanel.js:1564
  "Disabled", // cpanel.js:1564 cpanel2.js:539 cpanel2.js:539
  "Selected", // cpanel.js:1564
  "Window Text", // cpanel.js:1564
  "Message Text", // cpanel.js:1564
  "Scheme:", // cpanel.js:1570
  "Item:", // cpanel.js:1573
  "Colour:", // cpanel.js:1573 cpanel.js:1576
  "Web", // cpanel.js:1579
  "Show Web content on my Active Desktop", // cpanel.js:1580
  "My Current Home Page", // cpanel.js:1581
  "Synchronise", // cpanel.js:1584
  "New Active Desktop Item", // cpanel.js:1585 main.js:616
  "There is no way onto the Internet from this machine yet.", // cpanel.js:1585
  "To make changes to desktop items, click Show Web content on my Active Desktop.", // cpanel.js:1586
  "Effects", // cpanel.js:1588
  "Desktop icons", // cpanel.js:1589
  "Recycle Bin (full)", // cpanel.js:1591
  "Recycle Bin (empty)", // cpanel.js:1592
  "Change Icon...", // cpanel.js:1596
  "Default Icon", // cpanel.js:1596
  "Visual effects", // cpanel.js:1597
  "Use transition effects for menus and tooltips", // cpanel.js:1598
  "Fade effect", // cpanel.js:1599
  "Scroll effect", // cpanel.js:1599
  "Smooth edges of screen fonts", // cpanel.js:1600
  "Use large icons", // cpanel.js:1601
  "Show icons using all possible colours", // cpanel.js:1602
  "Show window contents while dragging", // cpanel.js:1603
  "Hide keyboard navigation indicators until I use the Alt key", // cpanel.js:1604
  "Display:", // cpanel.js:1609
  "Default Monitor on Citrouille Video Adapter", // cpanel.js:1609
  "256 Colours", // cpanel.js:1612
  "High Colour (16 bit)", // cpanel.js:1612
  "True Colour (24 bit)", // cpanel.js:1612
  "Screen area", // cpanel.js:1614
  "Less", // cpanel.js:1616
  "More", // cpanel.js:1616
  "Citrouille Video Adapter", // cpanel.js:1619 cpanel2.js:54
  "Display adapters", // cpanel.js:1619 cpanel2.js:54
  "PCI bus 1, device 0, function 0", // cpanel.js:1619
  "Audio", // cpanel.js:1624
  "Sound Playback", // cpanel.js:1625
  "Sound Recording", // cpanel.js:1625
  "MIDI Music Playback", // cpanel.js:1625
  "Preferred device:", // cpanel.js:1630
  "CT GS Wavetable SW Synth", // cpanel.js:1631 cpanel.js:1633
  "Citrouille Sound Device", // cpanel.js:1631 cpanel.js:1639 cpanel2.js:64
  "Volume...", // cpanel.js:1632
  "About", // cpanel.js:1633 cpanel2.js:593
  "Use only preferred devices", // cpanel.js:1635
  "Audio Codecs", // cpanel.js:1638 cpanel2.js:64
  "Sound, video and game controllers", // cpanel.js:1638 cpanel.js:1639 cpanel.js:1640
  "on Media Control Devices", // cpanel.js:1638 cpanel.js:1640 cpanel.js:1641
  "PCI bus 0, device 11, function 0", // cpanel.js:1639
  "Legacy Audio Drivers", // cpanel.js:1640 cpanel2.js:64
  "Legacy Video Capture Devices", // cpanel.js:1641 cpanel2.js:65
  "Media Control Devices", // cpanel.js:1642 cpanel2.js:65
  "Video Codecs", // cpanel.js:1643 cpanel2.js:65
  "Time Zone", // cpanel.js:1647
  "Automatically adjust clock for daylight saving changes", // cpanel.js:1666
  "Offline Files", // cpanel.js:1672 cpanel.js:1683
  "Offline files let you work with network files when you are not connected to the network.", // cpanel.js:1673
  "Enable Offline Files", // cpanel.js:1674
  "Synchronise all offline files before logging off", // cpanel.js:1676
  "Enable reminders", // cpanel.js:1677
  "Display reminder balloons every", // cpanel.js:1678
  "Place shortcut to Offline Files folder on the desktop", // cpanel.js:1679
  "Amount of disk space to use for temporary offline files:", // cpanel.js:1680
  "{0}% of drive", // cpanel.js:1681
  "There are no offline files.", // cpanel.js:1683
  "Customises accessibility features for your computer.", // cpanel.js:1697
  "Adds, removes, and configures game controllers, such as joysticks and gamepads.", // cpanel.js:1698
  "Configures your Internet display and connection settings.", // cpanel.js:1699
  "Customises your keyboard settings, such as the cursor blink rate and the character repeat rate.", // cpanel.js:1700
  "Customises your mouse settings, such as the button configuration, double-click speed, mouse pointers, and motion speed.", // cpanel.js:1702
  "Configures your telephone dialling rules and modems.", // cpanel.js:1703
  "Power Options", // cpanel.js:1704
  "Configures energy-saving settings for your computer.", // cpanel.js:1704
  "Configures installed scanners and cameras.", // cpanel.js:1705
  "System", // cpanel.js:1706 cpanel2.js:576 shell.js:1108
  "Provides system information and changes environment settings.", // cpanel.js:1706
  "Manages users and passwords on this computer.", // cpanel.js:1707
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
  "Add/Remove Programs", // cpanel2.js:104 cpanel2.js:156 cpanel2.js:1310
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
  "Date", // cpanel2.js:452 regional.js:298 rundean.js:128
  "Time", // cpanel2.js:452 regional.js:297 shell.js:1489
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
  "Backup Operators", // cpanel2.js:487
  "Backup Operators can override security restrictions for the sole purpose of backing up or restoring files", // cpanel2.js:487
  "Guests", // cpanel2.js:488
  "Guests have the same access as members of the Users group by default", // cpanel2.js:488
  "Power Users", // cpanel2.js:489
  "Power Users possess most administrative powers with some restrictions", // cpanel2.js:489
  "Replicator", // cpanel2.js:490
  "Supports file replication in a domain", // cpanel2.js:490
  "Users are prevented from making accidental or intentional system-wide changes", // cpanel2.js:491
  "CD-ROM Disc", // cpanel2.js:494
  "Computer Management", // cpanel2.js:495 cpanel2.js:641
  "Computer Management (Local)", // cpanel2.js:495
  "System Tools", // cpanel2.js:496 extra.txt
  "System Information", // cpanel2.js:498
  "Item", // cpanel2.js:498 regional.js:193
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
  "Volume", // cpanel2.js:518 cpanel2.js:520 main.js:1082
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
  "Version", // cpanel2.js:580 cpanel2.js:595 cpanel2.js:1226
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
  "Printers", // cpanel2.js:690 cpanel2.js:894 cpanel2.js:1316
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
  "Retry", // cpanel2.js:800 shell.js:603 shell.js:604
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
  "Scheduled Task Wizard", // cpanel2.js:1220 cpanel2.js:1224 cpanel2.js:1233
  "Welcome to the Scheduled Task Wizard", // cpanel2.js:1221
  "This wizard helps you schedule a task for Citrouille to perform, such as running a program at a time that is convenient for you.", // cpanel2.js:1222
  "Click Next to continue.", // cpanel2.js:1222
  "Click the program you want Citrouille to run.", // cpanel2.js:1224
  "To see more programs, click Browse.", // cpanel2.js:1225
  "Application", // cpanel2.js:1226 fs.js:783
  "Type a name for this task.", // cpanel2.js:1233
  "Perform this task:", // cpanel2.js:1235
  "You must type a name for the task.", // cpanel2.js:1238
  "Select the time and day you want this task to start.", // cpanel2.js:1241
  "Start time:", // cpanel2.js:1243 cpanel2.js:1283
  "Start date:", // cpanel2.js:1244 cpanel2.js:1284
  "Enter the name and password of a user. The task will run as if it were started by that user.", // cpanel2.js:1246
  "Enter the user name:", // cpanel2.js:1248
  "Enter the password:", // cpanel2.js:1251
  "Confirm password:", // cpanel2.js:1252
  "If a password is not entered, scheduled tasks might not run.", // cpanel2.js:1253
  "The passwords you typed do not match.", // cpanel2.js:1254
  "You have successfully scheduled the following task:", // cpanel2.js:1255
  "Open advanced properties for this task when I click Finish.", // cpanel2.js:1258
  "Click Finish to add this task to your Tarte schedule.", // cpanel2.js:1259
  "Task", // cpanel2.js:1272 shell.js:1162
  "Run:", // cpanel2.js:1274
  "Start in:", // cpanel2.js:1276
  "Comments:", // cpanel2.js:1277
  "Run as:", // cpanel2.js:1279
  "Set password...", // cpanel2.js:1279
  "Enabled (scheduled task runs at specified time)", // cpanel2.js:1280
  "Schedule", // cpanel2.js:1281
  "Schedule Task:", // cpanel2.js:1283
  "Scheduled Task Completed", // cpanel2.js:1286
  "Delete the task if it is not scheduled to run again.", // cpanel2.js:1287
  "Stop the task if it runs for:", // cpanel2.js:1288
  "hour(s)", // cpanel2.js:1288
  "Power Management", // cpanel2.js:1289
  "Don't start the task if the computer is running on batteries.", // cpanel2.js:1290
  "Installs and removes programs and Tarte components.", // cpanel2.js:1310
  "Add/Remove Hardware", // cpanel2.js:1311
  "Installs, removes, and troubleshoots hardware.", // cpanel2.js:1311
  "Administrative Tools", // cpanel2.js:1312
  "Configures administrative settings for your computer.", // cpanel2.js:1312
  "Network and Dial-up Connections", // cpanel2.js:1314
  "Connects to other computers, networks, and the Internet.", // cpanel2.js:1314
  "Adds, removes, and changes settings for printers.", // cpanel2.js:1316
  "Scheduled Tasks", // cpanel2.js:1318
  "Schedules computer tasks to run automatically.", // cpanel2.js:1318
  "3½ Floppy (A:)", // fs.js:25 shell.js:234 shell.js:664
  "Compact Disc (D:)", // fs.js:25
  "Local Disk ({0})", // fs.js:53
  "Error Deleting File or Folder", // fs.js:199
  "Error Renaming File or Folder", // fs.js:199
  "Error Moving File or Folder", // fs.js:200
  "Error Copying File or Folder", // fs.js:200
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
  "Help", // help.js:622
  "Active Des&ktop", // main.js:605
  "&Show Web Content", // main.js:606
  "Show Desktop &Icons", // main.js:607
  "&Lock Desktop Items", // main.js:611
  "S&ynchronise", // main.js:612
  "&Customise My Desktop...", // main.js:614
  "&New Desktop Item...", // main.js:615
  "The computer is not connected to the Internet.", // main.js:616
  "Links", // main.js:850
  "Cannot find '{0}'. Make sure the path or Internet address is correct.", // main.js:870
  "&Address", // main.js:875
  "&Links", // main.js:876
  "&Desktop", // main.js:877
  "&Quick Launch", // main.js:878
  "&New Toolbar...", // main.js:884
  "New Toolbar", // main.js:891 main.js:898
  "Choose a folder, or type an Internet address:", // main.js:892
  "Cannot find '{0}'.", // main.js:898
  "&Open Volume Controls", // main.js:933
  "&Adjust Audio Properties", // main.js:934
  "&Adjust Date/Time", // main.js:958
  "E&xplore", // main.js:971 shell.js:96 shell.js:111
  "S&earch...", // main.js:972 shell.js:97 shell.js:112
  "&Toolbars", // main.js:984
  "&Cascade Windows", // main.js:986
  "Tile Windows &Horizontally", // main.js:987
  "Tile Windows &Vertically", // main.js:988
  "&Minimise All Windows", // main.js:989
  "Tas&k Manager...", // main.js:993
  "Taskbar and Start Menu Properties", // main.js:1005
  "Always on top", // main.js:1010
  "Show clock", // main.js:1010
  "Mute", // main.js:1131
  "Volume: muted", // main.js:1150
  "Volume: {0}%", // main.js:1151
  "Today: {0}", // main.js:1262
  "(Empty)", // main.js:1325 main.js:1327
  "&My Documents", // main.js:1354
  "&Programs", // main.js:1397
  "F&avourites", // main.js:1399
  "&Documents", // main.js:1401
  "&Settings", // main.js:1402
  "&Control Panel", // main.js:1403
  "&Network and Dial-up Connections", // main.js:1404
  "&Printers", // main.js:1405
  "&Folder Options...", // main.js:1406
  "&Taskbar && Start Menu...", // main.js:1407
  "&Find", // main.js:1409
  "&Files or Folders...", // main.js:1410
  "&Computer...", // main.js:1412
  "&Run...", // main.js:1415
  "&Log Off Citrouille...", // main.js:1417
  "Log Off", // main.js:1419
  "There is only one user on this machine.", // main.js:1419
  "Sh&ut Down...", // main.js:1421
  "Run", // main.js:1456 main.js:1476
  "Type the name of a program:", // main.js:1461
  "Cannot find \"{0}\".", // main.js:1476
  "It is now safe to turn off your computer.", // main.js:1493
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
  "Akasoran", // regional.js:46 regional.js:258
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
  "Installed input locales", // regional.js:166
  "Input language", // regional.js:168
  "Keyboard layout/IME", // regional.js:168
  "Default input locale:  {0}", // regional.js:173
  "Cannot remove the only installed input locale.", // regional.js:178
  "Properties...", // regional.js:184
  "Input Locale Properties", // regional.js:186
  "Input locale:  {0}", // regional.js:186
  "Keyboard layout/IME:  {0}", // regional.js:186
  "Set as Default", // regional.js:189
  "Hot keys for input locales", // regional.js:192
  "Key sequence", // regional.js:193
  "Switch between input locales", // regional.js:193
  "Left Alt+Shift", // regional.js:193
  "Change Key Sequence...", // regional.js:196
  "Change Key Sequence", // regional.js:197
  "Switch input locales", // regional.js:199
  "Ctrl", // regional.js:200
  "Left Alt", // regional.js:200
  "+ Shift", // regional.js:201
  "Enable indicator on taskbar", // regional.js:204
  "Keyboard layout: {0}", // regional.js:219
  "&Show the Indicator", // regional.js:231
  "Add Input Locale", // regional.js:245 regional.js:251
  "Input locale:", // regional.js:246
  "Keyboard layout/IME:", // regional.js:248
  "Same as the input locale's language", // regional.js:249
  "This input locale is already installed.", // regional.js:251
  "Emasic", // regional.js:258
  "Krenish-Gwerinish Runes", // regional.js:258
  "Eastern (Curan letters)", // regional.js:258
  "Regional Options", // regional.js:262 regional.js:416
  "Settings for the current user", // regional.js:264
  "Many programs support international settings for numbers, currencies, times, and dates. Set the locale in order to use the standard settings.", // regional.js:266
  "Your locale (location):", // regional.js:267
  "Menus and dialogs:", // regional.js:275
  "Change Regional Options", // regional.js:281 regional.js:401
  "You must log off or restart your computer for the new settings to take effect.", // regional.js:281
  "Language settings for the system", // regional.js:283
  "Your system is configured to read and write documents in multiple languages.", // regional.js:284
  "Set default...", // regional.js:293
  "Numbers", // regional.js:295
  "Currency", // regional.js:296
  "Appearance samples", // regional.js:333 regional.js:347 regional.js:359
  "Positive:", // regional.js:334 regional.js:348
  "Negative:", // regional.js:335 regional.js:349
  "Decimal symbol:", // regional.js:336 regional.js:353
  "No. of digits after decimal:", // regional.js:337 regional.js:354
  "Digit grouping symbol:", // regional.js:338 regional.js:355
  "Digit grouping:", // regional.js:339 regional.js:356
  "Negative sign symbol:", // regional.js:340
  "Negative number format:", // regional.js:341 regional.js:352
  "Display leading zeros:", // regional.js:342
  "List separator:", // regional.js:343
  "Measurement system:", // regional.js:344
  "Metric", // regional.js:344
  "Imperial", // regional.js:344
  "Currency symbol:", // regional.js:350
  "Position of currency symbol:", // regional.js:351
  "Time sample:", // regional.js:361
  "Time format:", // regional.js:363
  "Time separator:", // regional.js:364
  "PM symbol (morning):", // regional.js:365
  "MM symbol (afternoon):", // regional.js:366
  "Time format notation", // regional.js:368
  "h = hour   m = minute   s = second   t = PM or MM", // regional.js:368
  "h = 12 hour      H = 24 hour", // regional.js:368
  "hh, mm, ss = leading zero     h, m, s = no leading zero", // regional.js:368
  "Calendar", // regional.js:377
  "Calendar type:", // regional.js:378
  "Rundean calendar", // regional.js:378
  "When a two digit year is entered, interpret as a year between:", // regional.js:380
  "1930    and", // regional.js:381
  "Short date", // regional.js:382
  "Short date sample:", // regional.js:383
  "Short date format:", // regional.js:385
  "Date separator:", // regional.js:386
  "Long date", // regional.js:387
  "Long date sample:", // regional.js:388
  "Long date format:", // regional.js:390
  "Select System Locale", // regional.js:395
  "Select the appropriate locale to enable the corresponding code pages and fonts for programs that do not use Unicode.", // regional.js:396
  "You must restart your computer for the new settings to take effect.", // regional.js:401
  "Advanced Regional Options", // regional.js:406
  "Code page conversion tables", // regional.js:407
  "850 (OEM - Multilingual Curan letters)", // regional.js:409
  "932 (ANSI/OEM - Akasoran Shift-JIS)", // regional.js:409
  "1252 (ANSI - Curan letters)", // regional.js:409
  "Customises settings for the display of languages, numbers, times, and dates.", // regional.js:417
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
  "Location: {0}{1}{2}", // shell.js:590
  "{0}\\ is not accessible.", // shell.js:602
  "Format {0}", // shell.js:624 shell.js:629 shell.js:647
  "Citrouille cannot format this drive. Quit any disk utilities or other programs that are using this drive, and make sure that no window is displaying the contents of the drive. Then try formatting again.", // shell.js:624
  "3.5\", 1.44MB, 512 bytes/sector", // shell.js:630
  "Default allocation size", // shell.js:632
  "Capacity:", // shell.js:635
  "File system", // shell.js:636
  "Allocation unit size", // shell.js:637
  "Volume label", // shell.js:638
  "Format options", // shell.js:640
  "Quick Format", // shell.js:642
  "Start", // shell.js:646 shell.js:676 wm.js:450
  "WARNING: Formatting will erase ALL data on this disk.", // shell.js:647
  "To format the disk, click OK. To quit, click CANCEL.", // shell.js:647
  "Formatting {0}", // shell.js:653
  "Format Complete.", // shell.js:653
  "Close", // shell.js:656 shell.js:682 wm.js:96
  "Copy Disk", // shell.js:663
  "Copy from:", // shell.js:670
  "Copy to:", // shell.js:671
  "Reading source disk...", // shell.js:677
  "Writing to destination disk...", // shell.js:679
  "Copy completed successfully.", // shell.js:680
  "Open With", // shell.js:695 shell.js:1910
  "Click the program you want to use to open the file '{0}'.", // shell.js:696
  "Choose the program you want to use:", // shell.js:700
  "Always use this program to open these files", // shell.js:705
  "Find Target", // shell.js:727
  "This shortcut does not point to a file.", // shell.js:727
  "New name:", // shell.js:749
  "Create Shortcut", // shell.js:800 shell.js:828
  "This wizard helps you to create shortcuts to local or network programs, files, folders, computers, or Internet addresses.", // shell.js:815
  "Type the location of the item:", // shell.js:817
  "The file {0} cannot be found.", // shell.js:828
  "Check the spelling and try again.", // shell.js:828
  "Type a name for this shortcut:", // shell.js:840
  "Customise This Folder", // shell.js:877
  "Welcome to the Customise This Folder Wizard", // shell.js:887
  "This wizard helps you change how the folder \"{0}\" looks when you open it.", // shell.js:888
  "Choose what you want to change:", // shell.js:893
  "Modify background picture", // shell.js:897
  "Add folder comment", // shell.js:899
  "Select a background picture for this folder:", // shell.js:906
  "Type the comment you want to appear when the pointer rests on this folder:", // shell.js:917
  "You have successfully completed the Customise This Folder Wizard.", // shell.js:927
  "Local Hard Drives (C:)", // shell.js:977
  "Search Results", // shell.js:987
  "Search for Files and Folders", // shell.js:1002
  "Search for files or folders named:", // shell.js:1006
  "Containing text:", // shell.js:1008
  "Search Now", // shell.js:1012 wm.js:451
  "In Folder", // shell.js:1018
  "Open Containing &Folder", // shell.js:1030
  "Enter your search criteria to begin.", // shell.js:1052
  "Search Results{0}", // shell.js:1065
  "{0} file(s) found", // shell.js:1074
  "System Idle Process", // shell.js:1107
  "&New Task (Run...)", // shell.js:1134
  "E&xit Task Manager", // shell.js:1136
  "&Refresh Now", // shell.js:1138
  "Task Manager &Help Topics", // shell.js:1141
  "&About Task Manager", // shell.js:1143
  "About Task Manager", // shell.js:1144
  "Citrouille Task Manager", // shell.js:1144
  "End Task", // shell.js:1166
  "Switch To", // shell.js:1166
  "New Task...", // shell.js:1167
  "Processes", // shell.js:1170 shell.js:1294
  "Image Name", // shell.js:1171
  "Mem Usage", // shell.js:1171
  "End Process", // shell.js:1175
  "CPU Usage", // shell.js:1202
  "CPU Usage History", // shell.js:1202
  "MEM Usage", // shell.js:1203
  "Memory Usage History", // shell.js:1203
  "Totals", // shell.js:1207
  "Physical Memory (K)", // shell.js:1207
  "Commit Charge (K)", // shell.js:1207
  "Running", // shell.js:1221
  "Handles", // shell.js:1293
  "Threads", // shell.js:1293
  "Total", // shell.js:1295 shell.js:1297
  "Available", // shell.js:1295
  "System Cache", // shell.js:1296
  "Limit", // shell.js:1297
  "Peak", // shell.js:1297
  "Processes: {0}", // shell.js:1307
  "CPU Usage: {0}%", // shell.js:1308
  "Mem Usage: {0}K / {1}K", // shell.js:1309
  "Unable to Terminate Process", // shell.js:1332
  "This is a critical system process. Task Manager cannot end this process.", // shell.js:1332
  "Task Manager Warning", // shell.js:1336
  "WARNING: Terminating a process can cause undesired results including loss of data and system instability. The process will not be given the chance to save its state or data before it is terminated. Are you sure you want to terminate the process?", // shell.js:1336
  "Volume Control", // shell.js:1358 shell.js:1378
  "&Options", // shell.js:1361
  "&Advanced Controls", // shell.js:1362
  "&About Volume Control", // shell.js:1369
  "About Volume Control", // shell.js:1370
  "Citrouille Volume Control", // shell.js:1370
  "Volume:", // shell.js:1379
  "Mute all", // shell.js:1388
  "Asterisk", // shell.js:1401
  "Critical Stop", // shell.js:1402
  "Default sound", // shell.js:1403
  "Exclamation", // shell.js:1404
  "Exit Citrouille", // shell.js:1405
  "New Mail Notification", // shell.js:1406
  "Start Citrouille", // shell.js:1407
  "Empty Recycle Bin", // shell.js:1409
  "Start Navigation", // shell.js:1410
  "Sounds and Multimedia Properties", // shell.js:1415
  "Sound Events", // shell.js:1421
  "Sound Volume", // shell.js:1437
  "Show volume control on the taskbar", // shell.js:1443
  "Date/Time Properties", // shell.js:1466
  "Date & Time", // shell.js:1469
  "Blank", // shell.js:1614
  "Display Properties", // shell.js:1647 shell.js:1687
  "Background", // shell.js:1649
  "Select a background picture as Wallpaper:", // shell.js:1651
  "This picture cannot be used as wallpaper.", // shell.js:1687
  "Tile", // shell.js:1693
  "Stretch", // shell.js:1693
  "Picture Display:", // shell.js:1697
  "Screen Saver", // shell.js:1702 shell.js:1705
  "Preview", // shell.js:1708
  "Wait:", // shell.js:1719
  "Energy saving features of monitor", // shell.js:1721
  "Power...", // shell.js:1722
  "To adjust the power settings for your monitor, click Power.", // shell.js:1723
  "Folder Options", // shell.js:1788 shell.js:1933
  "Active Desktop", // shell.js:1811
  "Enable Web content on my desktop", // shell.js:1813
  "Use Tarte classic desktop", // shell.js:1813
  "Web View", // shell.js:1817
  "Enable Web content in folders", // shell.js:1818
  "Use Tarte classic folders", // shell.js:1818
  "Browse Folders", // shell.js:1821
  "Open each folder in the same window", // shell.js:1822
  "Open each folder in its own window", // shell.js:1822
  "Click items as follows", // shell.js:1825
  "Underline icon titles consistent with my browser", // shell.js:1829
  "Underline icon titles only when I point at them", // shell.js:1830
  "View", // shell.js:1846
  "Folder views", // shell.js:1847
  "You can set all of your folders to the same view.", // shell.js:1848
  "Like Current Folder", // shell.js:1850
  "Reset All Folders", // shell.js:1852
  "Advanced settings:", // shell.js:1854
  "Display the full path in the address bar", // shell.js:1858
  "Display the full path in title bar", // shell.js:1859
  "Hidden files and folders", // shell.js:1860
  "Do not show hidden files and folders", // shell.js:1863
  "Show hidden files and folders", // shell.js:1863
  "Hide file extensions for known file types", // shell.js:1865
  "Hide protected operating system files (Recommended)", // shell.js:1866
  "Show pop-up description for folder and desktop items", // shell.js:1867
  "File Types", // shell.js:1868 shell.js:1871
  "Registered file types:", // shell.js:1869
  "Extensions", // shell.js:1871
  "Details for '{0}' extension", // shell.js:1877 shell.js:1889
  "Opens with:  {0}", // shell.js:1890
  "Choose the program you want to use to open this file type:", // shell.js:1911
  "Sets the date and time on your computer.", // shell.js:1930
  "Changes the desktop background and the screen saver.", // shell.js:1932
  "Changes how folders open and what they show, and which program opens each type of file.", // shell.js:1934
  "Displays and manages the fonts on your computer.", // shell.js:1937
  "Sounds and Multimedia", // shell.js:1939
  "Assigns sounds to events and sets the sound volume.", // shell.js:1940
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
  "Minimise", // wm.js:82
  "Restore", // wm.js:84
  "Maximise", // wm.js:84
  "&Move", // wm.js:308 wm.js:318
  "&Restore", // wm.js:314
  "&Size", // wm.js:320
  "Mi&nimise", // wm.js:322
  "Ma&ximise", // wm.js:323
  "&Remove", // wm.js:767
  "Click here to begin.", // index.html
  "Keyboard layout: KN", // index.html
  "Entertainment", // extra.txt
  "start|&Help", // extra.txt
  "New Bitmap Image.bmp", // extra.txt
  "New Wave Sound.wav", // extra.txt
  "Starting up...", // extra.txt
  "1979-2000   Citrouille Corporation", // extra.txt
  "Copyright ©", // extra.txt
  "Akasoran (Akasora)", // extra.txt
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
