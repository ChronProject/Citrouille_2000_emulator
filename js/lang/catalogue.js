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
  "Calculator", // accessories.js:157 accessories.js:3600
  "&Edit", // accessories.js:160 accessories.js:1684 accessories.js:3218
  "&Copy", // accessories.js:161 accessories.js:3222 accessories.js:3409
  "Ctrl+C", // accessories.js:161 accessories.js:3222 apps.js:427
  "&Paste", // accessories.js:162 accessories.js:3223 accessories.js:3410
  "Ctrl+V", // accessories.js:162 accessories.js:3223 apps.js:429
  "&View", // accessories.js:164 accessories.js:1688 accessories.js:3230
  "S&tandard", // accessories.js:165
  "&Digit grouping", // accessories.js:167
  "&Help", // accessories.js:169 accessories.js:1709 accessories.js:3247
  "&Help Topics", // accessories.js:170 accessories.js:1710 accessories.js:3248
  "&About Calculator", // accessories.js:172
  "About Calculator", // accessories.js:173
  "Citrouille Calculator", // accessories.js:173
  "Citrouille Tarte 2000", // accessories.js:173 accessories.js:289 accessories.js:580
  "Enter", // accessories.js:219 accessories.js:695 accessories.js:717
  "Delete", // accessories.js:221 addrbook.js:291 addrbook.js:413
  "Access is denied.", // accessories.js:247 accessories.js:388 accessories.js:390
  "The process cannot access the file because it is being used by another process.", // accessories.js:248 accessories.js:251
  "The device is not ready.", // accessories.js:249 accessories.js:347 fs.js:247
  "There is not enough space on the disk.", // accessories.js:250 backup.js:191 backup.js:196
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
  "(C) Copyright 1979-2000 Citrouille Corporation.", // accessories.js:289 accessories.js:605 cpanel.js:23
  "The system cannot find the path specified.", // accessories.js:373 accessories.js:386 accessories.js:505
  "The syntax of the command is incorrect.", // accessories.js:378 accessories.js:411 accessories.js:502
  "The system cannot find the file specified.", // accessories.js:380 accessories.js:512 accessories.js:543
  "The file cannot be copied onto itself.", // accessories.js:385
  "{0} file(s) copied.", // accessories.js:405
  "The current date is: {0}", // accessories.js:408
  "Could Not Find {0}", // accessories.js:413
  "File Not Found", // accessories.js:436 accessories.js:452
  "Volume in drive {0} has no label.", // accessories.js:457 accessories.js:584
  "Volume Serial Number is {0}", // accessories.js:458 accessories.js:585
  "Directory of {0}", // accessories.js:460
  "{0} File(s) {1} bytes", // accessories.js:489
  "{0} Dir(s) {1} bytes free", // accessories.js:490
  "ECHO is on.", // accessories.js:494
  "ECHO is off.", // accessories.js:494
  "A subdirectory or file {0} already exists.", // accessories.js:504
  "The directory is not empty.", // accessories.js:544
  "A duplicate file name exists, or the file cannot be found.", // accessories.js:553
  "Environment variable {0} not defined", // accessories.js:559
  "The current time is: {0}", // accessories.js:567
  "Command Prompt", // accessories.js:568 accessories.js:688 accessories.js:3606
  "The system cannot find the drive specified.", // accessories.js:643
  "'{0}' is not recognised as an internal or external command,", // accessories.js:656
  "operable program or batch file.", // accessories.js:657
  "Tab", // accessories.js:695 accessories.js:722 accessories.js:3376
  "Eraser/Colour Eraser", // accessories.js:764
  "Fill With Colour", // accessories.js:764
  "Pick Colour", // accessories.js:765
  "Magnifier", // accessories.js:765 help.js:1321 magnify.js:532
  "Pencil", // accessories.js:766
  "Brush", // accessories.js:766
  "Airbrush", // accessories.js:767
  "Line", // accessories.js:767 hypertrm.js:676
  "Rectangle", // accessories.js:768
  "Ellipse", // accessories.js:768
  "&Basic colours:", // accessories.js:912
  "&Custom colours:", // accessories.js:916
  "&Define Custom Colours >>", // accessories.js:921
  "Cancel", // accessories.js:924 accessories.js:1271 accessories.js:1514
  "Colour|S&olid", // accessories.js:930
  "Hu&e:", // accessories.js:948
  "&Sat:", // accessories.js:948
  "&Lum:", // accessories.js:948
  "&Red:", // accessories.js:949
  "&Green:", // accessories.js:949
  "Bl&ue:", // accessories.js:949
  "&Add to Custom Colours", // accessories.js:951
  "Bitmap Image in {0}", // accessories.js:1163
  "{0} - Citrouille Paint", // accessories.js:1163
  "Custom Zoom", // accessories.js:1258
  "Current zoom:", // accessories.js:1260
  "Zoom to", // accessories.js:1262
  "Thumbnail", // accessories.js:1280
  "Citrouille Paint", // accessories.js:1464 accessories.js:1474 accessories.js:1484
  "Citrouille Paint cannot read this file.", // accessories.js:1464 accessories.js:1474
  "This is not a valid bitmap file, or its format is not currently supported.", // accessories.js:1464
  "Citrouille Paint cannot save this picture.", // accessories.js:1484 accessories.js:1625
  "24-bit Bitmap", // accessories.js:1498 accessories.js:1622
  "Save As", // accessories.js:1503 accessories.js:2826 apps.js:1595
  "Cannot write to {0}.", // accessories.js:1503 accessories.js:1629 accessories.js:2826
  "Save changes to {0}?", // accessories.js:1513 accessories.js:2836 sndrec.js:433
  "Yes", // accessories.js:1514 accessories.js:2837 addrbook.js:462
  "No", // accessories.js:1514 accessories.js:1516 accessories.js:2837
  "Citrouille Paint cannot set this picture as the wallpaper.", // accessories.js:1522
  "Flip and Rotate", // accessories.js:1552
  "Flip or rotate", // accessories.js:1553
  "Flip horizontal", // accessories.js:1555
  "Flip vertical", // accessories.js:1555
  "Rotate by angle 90°", // accessories.js:1555
  "Rotate by angle 180°", // accessories.js:1556
  "Rotate by angle 270°", // accessories.js:1556
  "Attributes", // accessories.js:1568
  "Width:", // accessories.js:1571 cpanel.js:542 minesweeper.js:502
  "Height:", // accessories.js:1571 minesweeper.js:502
  "Units: Pixels", // accessories.js:1572
  "Please enter a whole number between 1 and 2000.", // accessories.js:1576
  "Pictures", // accessories.js:1588 apps.js:2121 apps.js:2140
  "Citrouille Paint cannot update {0}.", // accessories.js:1615
  "Save Copy As", // accessories.js:1629
  "Edit Colours", // accessories.js:1649
  "untitled - Citrouille Paint", // accessories.js:1658
  "&File", // accessories.js:1661 accessories.js:3207 addrbook.js:181
  "&Update Document", // accessories.js:1662
  "Ctrl+S", // accessories.js:1662 accessories.js:1674 accessories.js:3210
  "Save Copy &As...", // accessories.js:1663
  "&Print...", // accessories.js:1665 accessories.js:1677 accessories.js:3213
  "Ctrl+P", // accessories.js:1665 accessories.js:1677 accessories.js:3213
  "Set As &Wallpaper (Tiled)", // accessories.js:1667 accessories.js:1679
  "Set As Wa&llpaper (Centred)", // accessories.js:1668 accessories.js:1680
  "E&xit && Return to {0}", // accessories.js:1670
  "&New", // accessories.js:1672 accessories.js:3208 apps.js:1662
  "Ctrl+N", // accessories.js:1672 accessories.js:3208 apps.js:1662
  "&Open...", // accessories.js:1673 accessories.js:3209 apps.js:1663
  "Ctrl+O", // accessories.js:1673 accessories.js:3209 apps.js:1663
  "&Save", // accessories.js:1674 accessories.js:3210 apps.js:1664
  "Save &As...", // accessories.js:1675 accessories.js:3211 apps.js:1665
  "E&xit", // accessories.js:1682 accessories.js:3216 addrbook.js:223
  "Alt+F4", // accessories.js:1682 wm.js:329 wm.js:347
  "&Undo", // accessories.js:1685 accessories.js:3219 apps.js:1949
  "Ctrl+Z", // accessories.js:1685 accessories.js:3219 apps.js:385
  "&Repeat", // accessories.js:1686 mplayer.js:121
  "&Tool Box", // accessories.js:1689
  "Ctrl+T", // accessories.js:1689
  "&Colour Box", // accessories.js:1690
  "Ctrl+L", // accessories.js:1690
  "&Status Bar", // accessories.js:1691 accessories.js:3234 addrbook.js:237
  "&Zoom", // accessories.js:1693 mplayer.js:116
  "&Normal Size", // accessories.js:1694
  "Ctrl+PgUp", // accessories.js:1694
  "&Large Size", // accessories.js:1695
  "Ctrl+PgDn", // accessories.js:1695
  "C&ustom...", // accessories.js:1696
  "Show &Grid", // accessories.js:1698
  "Ctrl+G", // accessories.js:1698
  "Show T&humbnail", // accessories.js:1699
  "&Image", // accessories.js:1702
  "&Flip/Rotate...", // accessories.js:1703
  "Ctrl+R", // accessories.js:1703
  "&Invert Colours", // accessories.js:1704
  "Ctrl+I", // accessories.js:1704
  "&Attributes...", // accessories.js:1705
  "Ctrl+E", // accessories.js:1705
  "&Clear Image", // accessories.js:1706
  "Ctrl+Shft+N", // accessories.js:1706
  "&Colours", // accessories.js:1708
  "&Edit Colours...", // accessories.js:1708
  "&About Citrouille Paint", // accessories.js:1712
  "About Citrouille Paint", // accessories.js:1713
  "For Help, click Help Topics on the Help Menu.", // accessories.js:1772
  "Loxbury", // accessories.js:1804 accessories.js:3298 apps.js:1781
  "Citrouille UI", // accessories.js:1804 accessories.js:1853 cplfx.js:259
  "Citrouille Mono", // accessories.js:1805 accessories.js:1805 apps.js:1780
  "Arial", // accessories.js:1806 charmap.js:130 cplfx.js:229
  "Arial Black", // accessories.js:1807 cplfx.js:230 fontview.js:24
  "Verdana", // accessories.js:1808 cplfx.js:230 fontview.js:25
  "Impact", // accessories.js:1809 cplfx.js:230 fontview.js:26
  "Courier New", // accessories.js:1810 cplfx.js:230 fontview.js:27
  "Lucida Console", // accessories.js:1811 cplfx.js:231 fontview.js:28
  "Giorgia", // accessories.js:1813 cplfx.js:231 fontview.js:30
  "Valdino Linetype", // accessories.js:1814 cplfx.js:232 fontview.js:31
  "Lucida Sans Universal", // accessories.js:1815 cplfx.js:232 fontview.js:32
  "Citdings", // accessories.js:1816 charmap.js:23 cplfx.js:232
  "Citrouille Sans Serif", // accessories.js:1817 accessories.js:1817 cplfx.js:192
  "Comic Sans CT", // accessories.js:1818 cplfx.js:233 fontview.js:35
  "Trebuchet CT", // accessories.js:1819 cplfx.js:233 fontview.js:36
  "Symbol", // accessories.js:1820 charmap.js:23 cplfx.js:234
  "Webdings", // accessories.js:1821 charmap.js:23 cplfx.js:234
  "Marlett", // accessories.js:1822 charmap.js:23 cplfx.js:234
  "Document", // accessories.js:1884 apps.js:1406
  "{0} - Taperlettre", // accessories.js:1885
  "Taperlettre", // accessories.js:2271 accessories.js:2694 accessories.js:2836
  "Paragraph", // accessories.js:2276
  "Indentation", // accessories.js:2278
  "Left:", // accessories.js:2288 cpanel2.js:1040
  "Right:", // accessories.js:2289 cpanel2.js:1040
  "First line:", // accessories.js:2290
  "Left", // accessories.js:2293 cpanel.js:1033
  "Right", // accessories.js:2293 cpanel.js:1032
  "Centre", // accessories.js:2294 accessories.js:3312 savers.js:148
  "Alignment:", // accessories.js:2298
  "Invalid number format", // accessories.js:2304 accessories.js:2354
  "The measurement is out of range.", // accessories.js:2311 accessories.js:2355
  "Tabs", // accessories.js:2340
  "Tab stop position:", // accessories.js:2343
  "Set", // accessories.js:2358
  "Clear", // accessories.js:2367 osk.js:117
  "Clear All", // accessories.js:2376 addrbook.js:848 cdplayer.js:419
  "Bitmap Image", // accessories.js:2628 accessories.js:2679 apps.js:373
  "Cannot find {0}.", // accessories.js:2694 accessories.js:2788
  "Insert Object", // accessories.js:2700 accessories.js:2788
  "Create New", // accessories.js:2710
  "Create from File", // accessories.js:2711
  "Object Type:", // accessories.js:2715
  "File:", // accessories.js:2721 hypertrm.js:739
  "Browse...", // accessories.js:2725 backupwin.js:249 backupwin.js:283
  "Link", // accessories.js:2733
  "Display As Icon", // accessories.js:2742
  "Result", // accessories.js:2746
  "It will be displayed as an icon.", // accessories.js:2756
  "Inserts a new {0} object into your document.{1}", // accessories.js:2757
  "Inserts the contents of the file as an object into your document so that you may activate it using the program which created it.{0}", // accessories.js:2758
  "Inserts a picture of the file contents into your document. The picture will be linked to the file so that changes to the file will be reflected in your document.", // accessories.js:2760
  "Inserts an icon into your document which represents the file. The icon will be linked to the file so that changes to the file will be reflected in your document.", // accessories.js:2762
  "Package", // accessories.js:2770
  "Cannot find the file.", // accessories.js:2788
  "Check the file name, or use Browse to find the file.", // accessories.js:2788
  "Document.doc", // accessories.js:2821
  "Taperlettre Documents", // accessories.js:2821 accessories.js:2848
  "Taperlettre has finished searching the document.", // accessories.js:2872
  "Find", // accessories.js:2888 accessories.js:3281 apps.js:1729
  "Find Next", // accessories.js:2891 apps.js:1736 wm.js:471
  "Find what:", // accessories.js:2892 apps.js:1736
  "Date and Time", // accessories.js:2904
  "Available formats:", // accessories.js:2906
  "This is not a valid number.", // accessories.js:3110
  "The number must be between 1 and 1638.", // accessories.js:3110
  "Font", // accessories.js:3125 accessories.js:3170 apps.js:1818
  "Regular", // accessories.js:3127 apps.js:1787 apps.js:1787
  "Cunaric", // accessories.js:3127 accessories.js:3308 cplfx.js:434
  "Bold", // accessories.js:3127 accessories.js:3307 apps.js:1787
  "Bold Cunaric", // accessories.js:3127
  "Font:", // accessories.js:3157 apps.js:1825 charmap.js:143
  "Font style:", // accessories.js:3160 apps.js:1825 osk.js:565
  "Size:", // accessories.js:3161 apps.js:1825 cpanel2.js:1035
  "Underline", // accessories.js:3166 accessories.js:3309 hypertrm.js:676
  "Size must be a number.", // accessories.js:3170
  "Size must be between 1 and 1638 points.", // accessories.js:3170
  "Document - Taperlettre", // accessories.js:3204
  "Page Set&up...", // accessories.js:3214 hypertrm.js:173
  "Cu&t", // accessories.js:3221 accessories.js:3408 apps.js:425
  "Ctrl+X", // accessories.js:3221 apps.js:425 apps.js:1951
  "Cle&ar", // accessories.js:3224
  "Del", // accessories.js:3224 apps.js:1954 dialer.js:143
  "Select A&ll", // accessories.js:3225
  "Ctrl+A", // accessories.js:3225 addrbook.js:228 apps.js:432
  "&Find...", // accessories.js:3227 apps.js:1694
  "Ctrl+F", // accessories.js:3227 addrbook.js:230 apps.js:1694
  "Find &Next", // accessories.js:3228 apps.js:1695
  "&Toolbar", // accessories.js:3234 addrbook.js:236 hypertrm.js:191
  "&Format Bar", // accessories.js:3234
  "&Ruler", // accessories.js:3234
  "&Insert", // accessories.js:3236
  "&Date and Time...", // accessories.js:3237
  "&Object...", // accessories.js:3238
  "F&ormat", // accessories.js:3240
  "&Font...", // accessories.js:3241 accessories.js:3412 hypertrm.js:194
  "&Bullet Style", // accessories.js:3242 accessories.js:3413
  "&Paragraph...", // accessories.js:3244 accessories.js:3415
  "&Tabs...", // accessories.js:3245
  "&About Taperlettre", // accessories.js:3250
  "About Taperlettre", // accessories.js:3251
  "Citrouille Corporation", // accessories.js:3251 cpanel.js:22 fontview.js:19
  "New", // accessories.js:3276 addrbook.js:287 hypertrm.js:257
  "Open", // accessories.js:3277 apps.js:2316 apps.js:2341
  "Save", // accessories.js:3278 apps.js:2341 dialer.js:283
  "Print", // accessories.js:3280 addrbook.js:294 cpanel2.js:988
  "Cut", // accessories.js:3283
  "Copy", // accessories.js:3284 backupwiz.js:16 charmap.js:167
  "Paste", // accessories.js:3285
  "Undo", // accessories.js:3286
  "Date/Time", // accessories.js:3288 help.js:1327 shell.js:2072
  "Align Left", // accessories.js:3311
  "Align Right", // accessories.js:3313
  "Bullets", // accessories.js:3314
  "For Help, press F1", // accessories.js:3419
  "Accessories", // accessories.js:3601 accessories.js:3607 accessories.js:3613
  "Performs basic arithmetic tasks with an on-screen calculator", // accessories.js:3602
  "Performs text-based (command-line) functions", // accessories.js:3608
  "Creates and edits drawings", // accessories.js:3614
  "Creates and edits text documents with complex formatting", // accessories.js:3621
  "Name", // addrbook.js:26 addrbook.js:128 addrbook.js:163
  "E-Mail Address", // addrbook.js:26 addrbook.js:699 addrbook.js:815
  "Business Phone", // addrbook.js:26 addrbook.js:134 addrbook.js:815
  "Home Phone", // addrbook.js:26 addrbook.js:131 addrbook.js:815
  "Company", // addrbook.js:132 cpanel2.js:580
  "Notes", // addrbook.js:135 help.js:15
  "Address Book - Main Identity", // addrbook.js:178
  "&Tools", // addrbook.js:184 apps.js:176 backupwin.js:190
  "&New Contact...", // addrbook.js:203
  "New &Group...", // addrbook.js:204 addrbook.js:288
  "New &Folder...", // addrbook.js:205 addrbook.js:288
  "Propert&ies", // addrbook.js:207
  "&Delete", // addrbook.js:208 addrbook.js:357 addrbook.js:410
  "&Import", // addrbook.js:210
  "&Address Book (WAB)...", // addrbook.js:211 addrbook.js:216
  "&Business Card (vCard)...", // addrbook.js:212 addrbook.js:217
  "&Other Address Book...", // addrbook.js:213 addrbook.js:218
  "E&xport", // addrbook.js:215
  "Address Book", // addrbook.js:221 addrbook.js:294 addrbook.js:362
  "Select &All", // addrbook.js:228 apps.js:432 apps.js:1956
  "&Find People...", // addrbook.js:230
  "Folders and &Groups", // addrbook.js:238
  "&Sort By", // addrbook.js:240
  "&Ascending", // addrbook.js:241
  "D&escending", // addrbook.js:242
  "&Refresh", // addrbook.js:243 apps.js:335 cpanel2.js:396
  "&Send Mail", // addrbook.js:248 addrbook.js:296 addrbook.js:411
  "&Dial", // addrbook.js:249 addrbook.js:296 dialer.js:130
  "&About Address Book", // addrbook.js:256
  "About Address Book", // addrbook.js:257
  "Citrouille Address Book", // addrbook.js:257
  "New &Contact...", // addrbook.js:288 addrbook.js:358
  "Properties", // addrbook.js:290 addrbook.js:516 addrbook.js:656
  "Find People", // addrbook.js:293 addrbook.js:784 addrbook.js:839
  "Action", // addrbook.js:295
  "Folders and Groups", // addrbook.js:301
  "Shared Contacts", // addrbook.js:316 addrbook.js:363
  "Main Identity's Contacts", // addrbook.js:316 addrbook.js:364
  "{0} Object(s)", // addrbook.js:385
  "P&roperties", // addrbook.js:410 apps.js:414 apps.js:711
  "D&ial", // addrbook.js:411
  "Home", // addrbook.js:413 addrbook.js:418 addrbook.js:583
  "End", // addrbook.js:413 addrbook.js:419 apps.js:582
  "Are you sure you want to delete '{0}'?", // addrbook.js:461 shell.js:675
  "Are you sure you want to delete these {0} items?", // addrbook.js:461 shell.js:666
  "Are you sure you want to delete this group?", // addrbook.js:475
  "Are you sure you want to delete this folder?", // addrbook.js:475
  "New Folder", // addrbook.js:489 fs.js:498
  "Type a name for the new folder:", // addrbook.js:490
  "{0} Properties", // addrbook.js:516 addrbook.js:681 apps.js:676
  "Enter name and e-mail information about this contact here.", // addrbook.js:527
  "First:", // addrbook.js:531
  "Middle:", // addrbook.js:531
  "Last:", // addrbook.js:531
  "Title:", // addrbook.js:532 cdplayer.js:396 mplayer.js:424
  "Display:", // addrbook.js:535 cpanel.js:2055
  "Nickname:", // addrbook.js:547
  "Add", // addrbook.js:549 addrbook.js:602 addrbook.js:636
  "Add new:", // addrbook.js:550 addrbook.js:636
  "Edit", // addrbook.js:554 addrbook.js:608 addrbook.js:642
  "Remove", // addrbook.js:558 addrbook.js:609 addrbook.js:643
  "Set as Default", // addrbook.js:559 addrbook.js:656 regional.js:236
  "(Default E-Mail)", // addrbook.js:569
  "Send E-Mail using plain text only.", // addrbook.js:581
  "Enter home information about this contact here.", // addrbook.js:584
  "Street Address:", // addrbook.js:585 addrbook.js:593 addrbook.js:724
  "City:", // addrbook.js:585 addrbook.js:593 addrbook.js:724
  "State/Province:", // addrbook.js:585 addrbook.js:594 addrbook.js:724
  "Zip Code:", // addrbook.js:586 addrbook.js:594 addrbook.js:724
  "Country/Region:", // addrbook.js:586 addrbook.js:594 addrbook.js:725
  "Phone:", // addrbook.js:587 addrbook.js:595 addrbook.js:725
  "Fax:", // addrbook.js:587 addrbook.js:595 addrbook.js:725
  "Cellular:", // addrbook.js:587
  "Personal Web Page:", // addrbook.js:588
  "Business", // addrbook.js:590
  "Enter business-related information about this contact here.", // addrbook.js:591
  "Company:", // addrbook.js:592
  "Job Title:", // addrbook.js:592
  "Department:", // addrbook.js:592
  "Office:", // addrbook.js:593
  "Pager:", // addrbook.js:595
  "Business Web Page:", // addrbook.js:596
  "Personal", // addrbook.js:598
  "Enter personal information about this contact here.", // addrbook.js:599
  "Spouse:", // addrbook.js:600
  "Children:", // addrbook.js:602
  "Birthday:", // addrbook.js:614
  "Anniversary:", // addrbook.js:614
  "Unspecified", // addrbook.js:615
  "Female", // addrbook.js:615 addrbook.js:615
  "Male", // addrbook.js:615 addrbook.js:615
  "Gender:", // addrbook.js:617
  "Other", // addrbook.js:619 addrbook.js:799 addrbook.js:829
  "Add other information about this contact here.", // addrbook.js:620
  "Notes:", // addrbook.js:621 addrbook.js:730
  "Group membership:", // addrbook.js:627
  "NetMeeting", // addrbook.js:633
  "Specify conferencing information for this contact here.", // addrbook.js:634
  "Conferencing addresses:", // addrbook.js:639
  "Digital IDs", // addrbook.js:649 addrbook.js:660
  "Select a digital ID to see its certificates, or import one for this contact.", // addrbook.js:650
  "Select an e-mail address:", // addrbook.js:651
  "Digital IDs:", // addrbook.js:654
  "Import...", // addrbook.js:659
  "The file does not contain a digital ID.", // addrbook.js:661
  "Group", // addrbook.js:683 cpanel.js:1836
  "Type a name for your group, and then add members. You can add contacts from your Address Book, or add new names.", // addrbook.js:684
  "Group Name:", // addrbook.js:686
  "Select Members...", // addrbook.js:687
  "New Contact...", // addrbook.js:688
  "Name:", // addrbook.js:710 addrbook.js:724 addrbook.js:791
  "E-Mail:", // addrbook.js:710
  "Group Details", // addrbook.js:722
  "Enter any additional information about this group here.", // addrbook.js:723
  "Web Page:", // addrbook.js:725
  "You must type a name for this group.", // addrbook.js:739
  "Select Group Members", // addrbook.js:752
  "Select ->", // addrbook.js:759
  "<- Remove", // addrbook.js:760
  "Bigfoot Internet Directory Service", // addrbook.js:779
  "InfoSpace Internet Directory Service", // addrbook.js:779
  "InfoSpace Business Directory", // addrbook.js:780
  "Switchboard Business Directory", // addrbook.js:780
  "Verisign Internet Directory Service", // addrbook.js:780
  "WhoWhere Internet Directory Service", // addrbook.js:781
  "Look in:", // addrbook.js:788 apps.js:2340 cpanel.js:1601
  "People", // addrbook.js:790
  "E-mail:", // addrbook.js:791 cpanel.js:773
  "Address:", // addrbook.js:791 cpanel.js:685 cpanel.js:859
  "Other:", // addrbook.js:791
  "Advanced", // addrbook.js:797 cpanel.js:603 cpanel.js:785
  "Define Criteria", // addrbook.js:798
  "E-mail", // addrbook.js:799 addrbook.js:828
  "Address", // addrbook.js:799 addrbook.js:829 cpanel.js:854
  "Phone", // addrbook.js:799 addrbook.js:829
  "starts with", // addrbook.js:800 addrbook.js:832
  "ends with", // addrbook.js:800 addrbook.js:832
  "sounds like", // addrbook.js:800
  "Add to list", // addrbook.js:805
  "The directory service could not be reached.", // addrbook.js:838
  "The connection to {0} failed. Check your network connection and try again.", // addrbook.js:839
  "{0} name(s) found.", // addrbook.js:844
  "Find Now", // addrbook.js:846
  "Stop", // addrbook.js:847 cdplayer.js:166 defrag.js:292
  "Close", // addrbook.js:853 backupui.js:211 backupui.js:226
  "There is no default mail client or the current mail client cannot fulfill the messaging request. Please run your mail program and set it as the default mail client.", // addrbook.js:870
  "The file does not contain a business card.", // addrbook.js:900
  "vCard files", // addrbook.js:902 addrbook.js:926
  "The file does not contain any contacts.", // addrbook.js:907
  "Text File (Comma Separated Values)", // addrbook.js:909 addrbook.js:927
  "The file is not an Address Book file.", // addrbook.js:915
  "Address Book files", // addrbook.js:924 addrbook.js:928
  "Keeps the names, addresses and phone numbers of the people you know", // addrbook.js:980
  "Before you can set up a page or print a document, you need to install a printer.", // apps.js:39
  "Problem with Shortcut", // apps.js:63 apps.js:88 shell.js:858
  "The item \"{0}\" that this shortcut refers to has been changed or moved, so this shortcut will no longer work properly.", // apps.js:64 apps.js:89 shell.js:858
  "Citrouille", // apps.js:97 apps.js:118 apps.js:193
  "No program is associated with \"{0}\".", // apps.js:97
  "Description: {0}", // apps.js:112
  "Company: Citrouille Corporation", // apps.js:112
  "Size: {0} KB", // apps.js:112 apps.js:124 apps.js:665
  "Location: {0}", // apps.js:118 apps.js:122 apps.js:665
  "My Computer", // apps.js:122 apps.js:162 apps.js:238
  "Type: {0}", // apps.js:124 shell.js:647
  "3½-Inch Floppy Disk", // apps.js:129 cpanel2.js:494
  "Compact Disc", // apps.js:130
  "Local Disk", // apps.js:131 cpanel2.js:494
  "&Map Network Drive...", // apps.js:177
  "&Disconnect Network Drive...", // apps.js:178
  "&Synchronise...", // apps.js:179
  "Folder &Options...", // apps.js:181
  "Back", // apps.js:193 help.js:1479
  "Folders", // apps.js:193
  "Recycle Bin", // apps.js:239 apps.js:748 apps.js:901
  "Citrouille cannot find \"{0}\". Check the spelling and try again.", // apps.js:303
  "&Explorer Bar", // apps.js:315
  "&Search", // apps.js:316 apps.js:1455
  "&Folders", // apps.js:317
  "Lar&ge Icons", // apps.js:321
  "S&mall Icons", // apps.js:323
  "&List", // apps.js:325
  "&Details", // apps.js:327
  "Arrange &Icons", // apps.js:330 apps.js:1161 main.js:673
  "Line &Up Icons", // apps.js:333 apps.js:1162 main.js:684
  "by &Name", // apps.js:343 main.js:674
  "by &Type", // apps.js:344 main.js:675
  "by Si&ze", // apps.js:345 main.js:676
  "&Auto Arrange", // apps.js:347 main.js:678
  "Ne&w", // apps.js:367 main.js:698
  "&Folder", // apps.js:368 main.js:699
  "&Shortcut", // apps.js:370 main.js:700
  "Taperlettre Document", // apps.js:375 fs.js:885 main.js:704
  "Text Document", // apps.js:377 fs.js:884 fs.js:890
  "Wave Sound", // apps.js:379 fs.js:908 main.js:706
  "R&estore", // apps.js:395 apps.js:708 shell.js:195
  "Empty Recycle &Bin", // apps.js:397 apps.js:1170 shell.js:141
  "&Open", // apps.js:403 cpanel2.js:675 main.js:1023
  "Create &Shortcut", // apps.js:406 cpanel2.js:683 cpanel2.js:1069
  "Rena&me", // apps.js:410 cpanel2.js:1071 shell.js:117
  "&Close", // apps.js:416 mplayer.js:98 shell.js:1115
  "&Invert Selection", // apps.js:433
  "&About Citrouille Explorer", // apps.js:441
  "About Citrouille Explorer", // apps.js:442
  "Citrouille Explorer", // apps.js:443 shell.js:1533
  "This product is licensed to:", // apps.js:443
  "Shortcut", // apps.js:530 cpanel2.js:684 cpanel2.js:1445
  "Citrouille cannot create a shortcut here.", // apps.js:530 cpanel2.js:684
  "Do you want the shortcut to be placed on the desktop instead?", // apps.js:530 cpanel2.js:684
  "{0} items Properties", // apps.js:664
  "Type: Multiple", // apps.js:665
  "Origin: {0}", // apps.js:674
  "Type: {0}{1}{2}{3}", // apps.js:677
  "Target: {0}", // apps.js:679 shell.js:650
  "Type: File Folder", // apps.js:689
  "Contains: {0} item(s)", // apps.js:689
  "My Documents", // apps.js:746 backup.js:94 cplfx.js:806
  "Control Panel", // apps.js:753 apps.js:895 fs.js:122
  "Desktop", // apps.js:800 cpanel.js:1886 cpanel.js:1981
  "System Folder", // apps.js:896 fs.js:976
  "{0} object(s){1}", // apps.js:1031
  "Size", // apps.js:1040 cpanel.js:1517 cpanel2.js:175
  "Type", // apps.js:1040 cpanel.js:909 cpanel.js:1517
  "R&efresh", // apps.js:1165 apps.js:1188 main.js:686
  "Paste &Shortcut", // apps.js:1181 apps.js:1204 main.js:691
  "&Customise This Folder...", // apps.js:1198
  "Rename", // apps.js:1240 cpanel.js:1711 cpanel2.js:1077
  "Cannot rename {0}: Access is denied.", // apps.js:1240 main.js:524 shell.js:879
  "Untitled", // apps.js:1448 apps.js:1556 apps.js:1586
  "{0} - Notepad", // apps.js:1448 apps.js:1559
  "&About Notepad", // apps.js:1459
  "About Notepad", // apps.js:1460
  "Citrouille Notepad", // apps.js:1460
  "Notepad", // apps.js:1536 apps.js:1630 apps.js:1667
  "Untitled.txt", // apps.js:1586
  "The text in the {0} file has changed.", // apps.js:1631
  "Do you want to save the changes?", // apps.js:1631
  "Page Se&tup...", // apps.js:1667
  "&Print", // apps.js:1668 shell.js:183
  "Cannot find \"{0}\"", // apps.js:1709
  "Match case", // apps.js:1736
  "Direction", // apps.js:1736
  "Up", // apps.js:1736 apps.js:2325
  "Down", // apps.js:1736
  "Sample", // apps.js:1825
  "AaBbYyZz", // apps.js:1825 hypertrm.js:693 osk.js:569
  "De&lete", // apps.js:1954
  "Time/&Date", // apps.js:1957
  "&Word Wrap", // apps.js:1959
  "Set &Font...", // apps.js:1964
  "{0} - Image Viewer", // apps.js:1990 apps.js:2036 apps.js:2157
  "&About Image Viewer", // apps.js:1999
  "Image Viewer", // apps.js:2000 apps.js:2092 apps.js:2124
  "Citrouille Image Viewer", // apps.js:2000
  "No preview available.", // apps.js:2041
  "Drawing failed.", // apps.js:2048
  "Zoom &In", // apps.js:2105
  "Zoom &Out", // apps.js:2107
  "&Best Fit", // apps.js:2110
  "Ctrl+B", // apps.js:2110 mplayer.js:134
  "&Actual Size", // apps.js:2112
  "Cannot open {0}.", // apps.js:2124 sndrec.js:421 sndrec.js:475
  "It is not a picture.", // apps.js:2124
  "Type: {0}{1}", // apps.js:2166
  "Size: {0} KB{1}", // apps.js:2166
  "Dimensions: {0} x {1} pixels", // apps.js:2169
  "Text Documents", // apps.js:2303 systools.js:112
  "All Files", // apps.js:2304
  "File name:", // apps.js:2325 cplfx.js:831
  "Files of type:", // apps.js:2325
  "Save in:", // apps.js:2340
  "Cannot find the file \"{0}\".", // apps.js:2476
  "Check the file name and try again.", // apps.js:2476
  "{0} already exists.", // apps.js:2486
  "Do you want to replace it?", // apps.js:2486
  "File Explorer", // apps.js:2571
  "Local Disk (C:)", // apps.js:2576 fs.js:25
  "Displays the files and folders on your computer", // apps.js:2582
  "Contains the files and folders that you have deleted", // apps.js:2596
  "Sound Recorder", // apps.js:2605 sndrec.js:421 sndrec.js:433
  "Records, plays and edits sounds", // apps.js:2608
  "Displays pictures", // apps.js:2617
  "Creates and edits text files using basic text formatting", // apps.js:2631
  "Task Manager", // apps.js:2637 cplfx.js:1723 shell.js:1255
  "Cannot find the file '{0}' (or one of its components). Make sure the path and file name are correct and that all required libraries are available.", // apps.js:2653
  "System State", // backup.js:83 backup.js:153 backupwiz.js:45
  "The filename, directory name, or volume label syntax is incorrect.", // backup.js:183 backupwiz.js:155
  "File", // backupui.js:105 backupwin.js:246 backupwiz.js:210
  "Drive:", // backupui.js:180
  "Label:", // backupui.js:180
  "Status:", // backupui.js:183 hypertrm.js:731
  "Time elapsed: {0}", // backupui.js:187 backupui.js:221 backupui.js:228
  "Processing:", // backupui.js:189
  "Estimated:", // backupui.js:193
  "Processed:", // backupui.js:193
  "Files:", // backupui.js:193
  "Bytes:", // backupui.js:193
  "Report...", // backupui.js:201
  "Processing: {0}", // backupui.js:217
  "Advanced Backup Options", // backupwin.js:23
  "Verify data after backup", // backupwin.js:26 backupwiz.js:230
  "Use hardware compression, if available", // backupwin.js:27 backupwiz.js:231
  "Backup type:", // backupwin.js:28
  "Backup Job Information", // backupwin.js:41
  "Backup description:", // backupwin.js:43
  "If the media is overwritten, use this label to identify this media:", // backupwin.js:45
  "Append this backup to the media", // backupwin.js:48 backupwiz.js:236
  "Replace the data on the media with this backup", // backupwin.js:49 backupwiz.js:236
  "Allow only the owner and the Administrator access to the backup data and to any backups appended to this media", // backupwin.js:50
  "Start Backup", // backupwin.js:53 backupwin.js:254
  "Schedule...", // backupwin.js:55
  "Advanced...", // backupwin.js:59 backupwiz.js:187 backupwiz.js:290
  "Options", // backupwin.js:65 cpanel.js:1360 cpanel2.js:1142
  "General", // backupwin.js:68 cpanel.js:549 cpanel.js:578
  "Compute selection information before backup and restore operations", // backupwin.js:69
  "Use the catalogs on the media to speed up building restore catalogs on disk", // backupwin.js:70
  "Verify data after the backup completes", // backupwin.js:71
  "Back up the contents of mounted drives", // backupwin.js:72
  "Restore", // backupwin.js:74 backupwin.js:270 backupwin.js:290
  "When restoring files that already exist:", // backupwin.js:75 backupwiz.js:325
  "Do not replace the file on my computer (recommended)", // backupwin.js:76 backupwiz.js:326
  "Replace the file on disk only if the file on disk is older", // backupwin.js:77 backupwiz.js:327
  "Always replace the file on my computer", // backupwin.js:77 backupwiz.js:327
  "Backup Type", // backupwin.js:79
  "Default Backup Type:", // backupwin.js:80
  "Backup Log", // backupwin.js:85
  "Detailed", // backupwin.js:86
  "Summary", // backupwin.js:87
  "Do not log", // backupwin.js:87
  "Summary: logs only key operations, such as starting the backup and failing to open files.", // backupwin.js:88
  "Emergency Repair Diskette", // backupwin.js:102 backupwin.js:108 backupwin.js:115
  "Insert a blank formatted floppy disk into the floppy disk drive. The repair information is saved on it, and can help you repair your computer if its system files are damaged or erased.", // backupwin.js:103
  "Also back up the registry to the repair directory", // backupwin.js:104
  "Creating the Emergency Repair Diskette.", // backupwin.js:108
  "Please label the disk you just created \"Emergency Repair Disk\" and keep it in a safe place.", // backupwin.js:116
  "Today", // backupwin.js:136
  "Add Job", // backupwin.js:137
  "Scheduled Job Options", // backupwin.js:165
  "Job name:", // backupwin.js:166 backupwiz.js:250
  "Backup - [Untitled]", // backupwin.js:186
  "&Job", // backupwin.js:188
  "&Backup Wizard", // backupwin.js:191
  "&Restore Wizard", // backupwin.js:192
  "&Create an Emergency Repair Disk", // backupwin.js:193
  "Re&port...", // backupwin.js:194
  "&Options...", // backupwin.js:195 mplayer.js:118 solitaire.js:93
  "&Contents", // backupwin.js:197 minesweeper.js:122 solitaire.js:101
  "&Search for Help on...", // backupwin.js:198 minesweeper.js:123 solitaire.js:102
  "&Using Help", // backupwin.js:199 minesweeper.js:124 solitaire.js:103
  "&About Backup", // backupwin.js:200
  "About Backup", // backupwin.js:201
  "Citrouille Backup", // backupwin.js:201
  "&Load Selections...", // backupwin.js:216
  "&Save Selections", // backupwin.js:217
  "Save Selections &As...", // backupwin.js:218
  "Welcome", // backupwin.js:229
  "Welcome to the Citrouille Tarte 2000 Backup and Recovery Tools", // backupwin.js:230
  "You can back up your programs and files, restore them from a backup, and make an Emergency Repair Disk.", // backupwin.js:231
  "Backup Wizard", // backupwin.js:232 backupwiz.js:257
  "The Backup Wizard helps you create a backup of your programs and files.", // backupwin.js:232
  "Restore Wizard", // backupwin.js:233 backupwiz.js:337
  "The Restore Wizard helps you restore your programs and files from a backup.", // backupwin.js:233
  "Emergency Repair Disk", // backupwin.js:234
  "Creates a disk that can help you repair your computer if its system files are damaged or erased.", // backupwin.js:234
  "Backup", // backupwin.js:240 backupwin.js:258 backupwin.js:261
  "Click to select the check box for any drive, folder, or file that you want to back up.", // backupwin.js:241
  "Backup destination:", // backupwin.js:247
  "Backup media or file name:", // backupwin.js:249
  "Backup options:", // backupwin.js:252
  "No log.", // backupwin.js:252
  "Detailed log.", // backupwin.js:252
  "Summary log.", // backupwin.js:252
  "You have not selected anything to back up. Select at least one item.", // backupwin.js:258 backupwiz.js:205
  "Set created {0}", // backupwin.js:265 backupwiz.js:28
  "Media created {0}", // backupwin.js:265 backupwiz.js:28
  "Click to select the check box for any drive, folder, or file that you want to restore.", // backupwin.js:271
  "Original location", // backupwin.js:279 backupwiz.js:285 backupwiz.js:312
  "Alternate location", // backupwin.js:279 backupwiz.js:286 backupwiz.js:312
  "Single folder", // backupwin.js:280 backupwiz.js:286 backupwiz.js:313
  "Restore files to:", // backupwin.js:282 backupwiz.js:311
  "Alternate location:", // backupwin.js:283 backupwiz.js:315
  "Import File...", // backupwin.js:286 backupwiz.js:302
  "Start Restore", // backupwin.js:287
  "You have not selected anything to restore. Select at least one item.", // backupwin.js:290 backupwiz.js:304
  "Confirm Restore", // backupwin.js:294
  "Click OK to start the restore operation.", // backupwin.js:294
  "Schedule Jobs", // backupwin.js:300
  "Backup Selection Files", // backupwin.js:310 backupwin.js:325
  "Load Selections", // backupwin.js:311
  "The file is not a backup selection file.", // backupwin.js:311
  "Backup.bks", // backupwin.js:325
  "Backs up and restores your programs and files", // backupwin.js:350
  "Backup File", // backupwin.js:353
  "Backup Selection File", // backupwin.js:354
  "Normal", // backupwiz.js:16 cpanel.js:1993
  "Incremental", // backupwiz.js:16
  "Differential", // backupwiz.js:16
  "Daily", // backupwiz.js:16 cpanel2.js:1218
  "Backs up all selected files and marks each one as backed up.", // backupwiz.js:18
  "Backs up all selected files without marking them as backed up.", // backupwiz.js:19
  "Backs up only the selected files that have changed since the last backup, and marks them as backed up.", // backupwiz.js:20
  "Backs up only the selected files that have changed since the last backup, without marking them as backed up.", // backupwiz.js:21
  "Backs up the selected files that have changed since the last backup, without marking them as backed up.", // backupwiz.js:22
  "Backup Progress", // backupwiz.js:60
  "Backing up files from your computer...", // backupwiz.js:60
  "Backup cancelled.", // backupwiz.js:61
  "Backup failed.", // backupwiz.js:66
  "Backup completed. Verify completed.", // backupwiz.js:70
  "Backup completed.", // backupwiz.js:70
  "Restore Progress", // backupwiz.js:113
  "Restoring files to your computer...", // backupwiz.js:114
  "Restore cancelled.", // backupwiz.js:114
  "Restore failed.", // backupwiz.js:119
  "Restore completed.", // backupwiz.js:119
  "Backup.bkf", // backupwiz.js:142
  "Backup Files", // backupwiz.js:142 backupwiz.js:146
  "Import File", // backupwiz.js:148
  "The file is not a backup file.", // backupwiz.js:148
  "Everything on this computer", // backupwiz.js:165
  "Backup file: {0}", // backupwiz.js:166
  "Backup type: {0}", // backupwiz.js:166
  "What to back up: {0}", // backupwiz.js:166
  "Nothing selected", // backupwiz.js:166
  "Completing the Backup Wizard", // backupwiz.js:181
  "You have successfully completed the Backup Wizard. You specified the following settings:", // backupwiz.js:182
  "To close this wizard and schedule the backup, click Finish.", // backupwiz.js:184
  "To close this wizard and start the backup, click Finish.", // backupwiz.js:184
  "To specify advanced backup settings, click Advanced.", // backupwiz.js:186
  "Welcome to the Backup Wizard", // backupwiz.js:192
  "This wizard helps you back up your programs and files. A backup protects your data if the hard disk fails or something is deleted by accident.", // backupwiz.js:193
  "To continue, click Next.", // backupwiz.js:193 backupwiz.js:296 cpanel.js:982
  "What to Back Up", // backupwiz.js:195
  "You can specify the items you want to back up.", // backupwiz.js:195
  "What do you want to back up?", // backupwiz.js:196
  "Back up everything on my computer", // backupwiz.js:197
  "Back up selected files, drives, or network data", // backupwiz.js:198
  "Only back up the System State data", // backupwiz.js:198
  "Items to Back Up", // backupwiz.js:200
  "Select the check box next to any drive, folder, or file that you want to back up.", // backupwiz.js:200
  "Where to Store the Backup", // backupwiz.js:208
  "You can store your backup in a file.", // backupwiz.js:208
  "Select the backup media type:", // backupwiz.js:209
  "Choose a place to save your backup:", // backupwiz.js:211
  "Type of Backup", // backupwiz.js:222
  "You can choose the type of backup that is most suitable for your needs.", // backupwiz.js:222
  "Select the type of backup:", // backupwiz.js:223
  "How to Back Up", // backupwiz.js:228
  "You can choose how to back up your data.", // backupwiz.js:228
  "Media Options", // backupwiz.js:233
  "You can add this backup to the file or replace what it holds.", // backupwiz.js:233
  "The file you chose already holds a backup. How do you want to store this one?", // backupwiz.js:235
  "The file you chose does not hold a backup yet.", // backupwiz.js:235
  "Backup Label", // backupwiz.js:239
  "You can give the backup and the media labels of your own.", // backupwiz.js:239
  "Backup label:", // backupwiz.js:241
  "Media label:", // backupwiz.js:242
  "When to Back Up", // backupwiz.js:244
  "You can run the backup now or schedule it for later.", // backupwiz.js:244
  "Now", // backupwiz.js:246
  "Later", // backupwiz.js:246
  "You must type a name for the job.", // backupwiz.js:253
  "Backup {0}", // backupwiz.js:270
  "Completing the Restore Wizard", // backupwiz.js:282
  "You have successfully completed the Restore Wizard. You specified the following settings:", // backupwiz.js:283
  "Files to restore: {0}", // backupwiz.js:285
  "Restore to: {0}", // backupwiz.js:285
  "To close this wizard and start the restore, click Finish.", // backupwiz.js:287
  "To specify advanced restore settings, click Advanced.", // backupwiz.js:289
  "Welcome to the Restore Wizard", // backupwiz.js:295
  "This wizard helps you restore your programs and files from a backup.", // backupwiz.js:296
  "What to Restore", // backupwiz.js:298
  "You can restore from a backup file you have catalogued or one you import.", // backupwiz.js:298
  "Select the check box next to any drive, folder, or file that you want to restore.", // backupwiz.js:299
  "Where to Restore", // backupwiz.js:308
  "You can restore the files to where they were or to another place.", // backupwiz.js:308
  "How to Restore", // backupwiz.js:324
  "You can choose what happens to files that are already on your computer.", // backupwiz.js:324
  "Advanced Restore Options", // backupwiz.js:329
  "You can choose what else to restore.", // backupwiz.js:329
  "Restore security", // backupwiz.js:331
  "Restore removable storage database", // backupwiz.js:332
  "Restore junction points, not the folders and file data they reference", // backupwiz.js:333
  "CD Player", // cdplayer.js:78 cdplayer.js:133 cdplayer.js:513
  "&Disc", // cdplayer.js:81
  "&Options", // cdplayer.js:83 shell.js:1486
  "&Internet", // cdplayer.js:84
  "&1 Audio CD (D:)", // cdplayer.js:101
  "&1 Compact Disc (D:)", // cdplayer.js:101
  "&Normal View", // cdplayer.js:110
  "&Tiny View", // cdplayer.js:111
  "Track Time &Elapsed", // cdplayer.js:113
  "Track Time &Remaining", // cdplayer.js:114
  "&CD Time Elapsed", // cdplayer.js:115
  "CD Ti&me Remaining", // cdplayer.js:116
  "&Playlist...", // cdplayer.js:123
  "Pre&ferences...", // cdplayer.js:124
  "&Standard", // cdplayer.js:126 mplayer.js:110
  "&Random", // cdplayer.js:126
  "Repeat &Track", // cdplayer.js:126
  "Repeat &All", // cdplayer.js:127
  "Pre&view", // cdplayer.js:127
  "&Download Track Names", // cdplayer.js:132
  "There is no way onto the Internet from this machine yet.", // cdplayer.js:133 cpanel.js:2036 mplayer.js:350
  "&About CD Player", // cdplayer.js:140
  "About CD Player", // cdplayer.js:141
  "Citrouille CD Player", // cdplayer.js:141
  "Play", // cdplayer.js:164 mplayer.js:182 sndrec.js:242
  "Previous Track", // cdplayer.js:168
  "Skip Back", // cdplayer.js:169
  "Skip Forward", // cdplayer.js:170
  "Next Track", // cdplayer.js:171
  "Eject", // cdplayer.js:173
  "Volume", // cdplayer.js:175 cpanel2.js:518 cpanel2.js:520
  "Mute", // cdplayer.js:179 main.js:1184 mplayer.js:191
  "Track {0}", // cdplayer.js:191 cdplayer.js:391
  "No Disc", // cdplayer.js:343
  "Audio CD", // cdplayer.js:347
  "Please insert an audio CD", // cdplayer.js:350
  "Total Play: {0} m:s", // cdplayer.js:350
  "Track: {0} m:s", // cdplayer.js:351
  "Disc Settings", // cdplayer.js:389
  "Artist:", // cdplayer.js:394
  "Available Tracks:", // cdplayer.js:399
  "Play List:", // cdplayer.js:400
  "Track name:", // cdplayer.js:408
  "Set Name", // cdplayer.js:412
  "Add to Playlist", // cdplayer.js:417
  "Reset", // cdplayer.js:420 charmap.js:206
  "Preferences", // cdplayer.js:439 cpanel2.js:1009
  "Time display options", // cdplayer.js:442
  "Track time elapsed", // cdplayer.js:443
  "Track time remaining", // cdplayer.js:443
  "CD time elapsed", // cdplayer.js:444
  "CD time remaining", // cdplayer.js:444
  "Preview time", // cdplayer.js:451
  "Plays audio CDs", // cdplayer.js:515
  "Windows: Symbol", // charmap.js:65
  "Unicode", // charmap.js:66
  "Windows: Western", // charmap.js:66
  "Character Map", // charmap.js:108 charmap.js:467
  "A&bout Character Map...", // charmap.js:112
  "About Character Map", // charmap.js:122
  "Citrouille Character Map", // charmap.js:122
  "Help", // charmap.js:151 help.js:1762 magnify.js:391
  "Characters to copy:", // charmap.js:164
  "Select", // charmap.js:166
  "Advanced view", // charmap.js:175
  "Character set:", // charmap.js:180
  "Go to Unicode:", // charmap.js:183
  "Group by:", // charmap.js:185
  "All", // charmap.js:186 cpanel.js:1279 cpanel2.js:1014
  "Unicode Subrange", // charmap.js:186 charmap.js:377
  "Unicode Category", // charmap.js:187 charmap.js:377
  "Search for:", // charmap.js:189
  "Search", // charmap.js:191 charmap.js:206 help.js:1561
  "No matching characters.", // charmap.js:244
  "Character Code: 0x{0}", // charmap.js:250
  "Keystroke: {0}", // charmap.js:257
  "Select a group to show only its characters.", // charmap.js:379
  "Selects special characters and copies them to your documents", // charmap.js:469
  "Tarlen Ashbrow", // cpanel.js:25
  "Apply", // cpanel.js:203 cpanel.js:1875 cpanel2.js:979
  "Save Scheme", // cpanel.js:229
  "Install From Disk", // cpanel.js:244 cpanel.js:250
  "Insert the manufacturer's installation disk into the drive selected, and then click OK.", // cpanel.js:245
  "Copy manufacturer's files from:", // cpanel.js:246
  "The specified location does not contain information about your printer.", // cpanel.js:250
  "The specified location does not contain information about your hardware.", // cpanel.js:251
  "< Back", // cpanel.js:271 shell.js:949 shell.js:969
  "Next >", // cpanel.js:272 cpanel.js:300 shell.js:950
  "Finish", // cpanel.js:300 shell.js:970 shell.js:1054
  "High Contrast Black (large)", // cpanel.js:503 cplfx.js:165 cplfx.js:665
  "Settings", // cpanel.js:510 cpanel.js:559 cpanel.js:762
  "Accessibility Options", // cpanel.js:517 cpanel.js:2169 help.js:1324
  "Keyboard", // cpanel.js:518 cpanel.js:2172 help.js:1333
  "StickyKeys", // cpanel.js:519 cplfx.js:1126
  "Use StickyKeys if you want to use Shift, Ctrl, or Alt key by pressing one key at a time.", // cpanel.js:519
  "Use StickyKeys", // cpanel.js:520
  "FilterKeys", // cpanel.js:521 cplfx.js:1126
  "Use FilterKeys if you want Citrouille to ignore brief or repeated keystrokes, or slow the repeat rate.", // cpanel.js:521
  "Use FilterKeys", // cpanel.js:522
  "ToggleKeys", // cpanel.js:523 cplfx.js:1126
  "Use ToggleKeys if you want to hear tones when pressing Caps Lock, Num Lock, and Scroll Lock.", // cpanel.js:523
  "Use ToggleKeys", // cpanel.js:524
  "Show extra keyboard help in programs", // cpanel.js:526
  "Sound", // cpanel.js:528
  "SoundSentry", // cpanel.js:529
  "Use SoundSentry if you want Citrouille to generate visual warnings when your system makes a sound.", // cpanel.js:529
  "Use SoundSentry", // cpanel.js:530
  "ShowSounds", // cpanel.js:531
  "Use ShowSounds to tell your programs to display captions for the speech and sounds they make.", // cpanel.js:532
  "Use ShowSounds", // cpanel.js:533
  "Display", // cpanel.js:535 help.js:1328 help.js:1558
  "High Contrast", // cpanel.js:536 cplfx.js:1126
  "Use this option if you want Citrouille to use colours and fonts designed for easy reading.", // cpanel.js:536
  "Use High Contrast", // cpanel.js:537
  "Cursor Options", // cpanel.js:538
  "Move the sliders to change the speed that the cursor blinks (blink rate) and the width of the cursor.", // cpanel.js:539
  "Blink Rate:", // cpanel.js:540
  "None", // cpanel.js:541 cpanel.js:882 cpanel.js:1120
  "Fast", // cpanel.js:541 cpanel.js:876 cpanel.js:882
  "Narrow", // cpanel.js:543
  "Wide", // cpanel.js:543
  "Mouse", // cpanel.js:545 cpanel.js:2174 help.js:1334
  "MouseKeys", // cpanel.js:546 cplfx.js:1126
  "Use MouseKeys if you want to control the pointer with the numeric keypad on your keyboard.", // cpanel.js:546
  "Use MouseKeys", // cpanel.js:547
  "Automatic reset", // cpanel.js:550
  "Turn off accessibility features after idle for:", // cpanel.js:551
  "Notification", // cpanel.js:554 cplfx.js:1204 cplfx.js:1219
  "Give warning message when turning a feature on", // cpanel.js:555
  "Make a sound when turning a feature on or off", // cpanel.js:556
  "SerialKey devices", // cpanel.js:557
  "SerialKey devices allow alternative access to keyboard and mouse features.", // cpanel.js:558
  "Support SerialKey devices", // cpanel.js:559
  "Administrative options", // cpanel.js:562
  "Apply all settings to logon desktop", // cpanel.js:563
  "Apply all settings to defaults for new users", // cpanel.js:564
  "2-axis, 2-button joystick", // cpanel.js:572
  "2-axis, 4-button joystick", // cpanel.js:572
  "2-button flight yoke w/throttle", // cpanel.js:572
  "3-axis, 2-button joystick", // cpanel.js:573
  "3-axis, 4-button joystick", // cpanel.js:573
  "4-button flight yoke w/throttle", // cpanel.js:574
  "Game Controllers", // cpanel.js:577 cpanel.js:580 cpanel.js:593
  "These settings help you configure the game controllers installed on your computer.", // cpanel.js:579
  "Status", // cpanel.js:582 cpanel.js:1377 cpanel2.js:477
  "Not connected", // cpanel.js:586
  "Add...", // cpanel.js:590 cpanel.js:760 cpanel.js:1191
  "Are you sure you want to delete {0}?", // cpanel.js:593
  "The game controller is not connected. Make sure it is plugged in to the game port, and then try again.", // cpanel.js:597
  "Troubleshoot...", // cpanel.js:601 cpanel.js:924 cpanel.js:1417
  "Controller IDs", // cpanel.js:604
  "Controller ID", // cpanel.js:608
  "Game Controller", // cpanel.js:608
  "Change...", // cpanel.js:611 cpanel.js:1567 cpanel.js:1751
  "Port Driver", // cpanel.js:613
  "Port Driver:", // cpanel.js:614
  "(none)", // cpanel.js:614 cpanel.js:1816 shell.js:2033
  "Poll with interrupts enabled", // cpanel.js:615
  "Add Game Controller", // cpanel.js:621
  "Select a game controller from the list below, and then click OK. If your controller does not appear in the list, click Add Other.", // cpanel.js:622
  "Game controllers:", // cpanel.js:623
  "Rudder/Pedals", // cpanel.js:628
  "Port:", // cpanel.js:629 cpanel.js:859
  "Gameport", // cpanel.js:629
  "Accessibility", // cpanel.js:641 cpanel.js:703 help.js:1321
  "Always expand ALT text for images", // cpanel.js:641 cpanel.js:659
  "Move system caret with focus/selection changes", // cpanel.js:641 cpanel.js:659
  "Browsing", // cpanel.js:642
  "Disable script debugging", // cpanel.js:642 cpanel.js:656
  "Display a notification about every script error", // cpanel.js:642 cpanel.js:655
  "Enable folder view for FTP sites", // cpanel.js:642 cpanel.js:655
  "Enable page transitions", // cpanel.js:643
  "Notify when downloads complete", // cpanel.js:643
  "Reuse windows for launching shortcuts", // cpanel.js:643
  "Show friendly HTTP error messages", // cpanel.js:644
  "Show friendly URLs", // cpanel.js:644
  "Underline links", // cpanel.js:644
  "Use inline AutoComplete", // cpanel.js:644
  "Use smooth scrolling", // cpanel.js:645 cpanel.js:658
  "HTTP 1.1 settings", // cpanel.js:646
  "Use HTTP 1.1", // cpanel.js:646
  "Use HTTP 1.1 through proxy connections", // cpanel.js:646 cpanel.js:656
  "Multimedia", // cpanel.js:647
  "Play animations", // cpanel.js:647
  "Play sounds in web pages", // cpanel.js:647
  "Play videos in web pages", // cpanel.js:647
  "Show pictures", // cpanel.js:647
  "Smart image dithering", // cpanel.js:647
  "Printing", // cpanel.js:648
  "Print background colours and images", // cpanel.js:648 cpanel.js:657
  "Search from the Address bar", // cpanel.js:649 cpanel.js:793
  "Display results, and go to the most likely site", // cpanel.js:649 cpanel.js:660
  "Do not search from the Address bar", // cpanel.js:649 cpanel.js:660
  "Just display the results in the main window", // cpanel.js:650 cpanel.js:661 cpanel.js:664
  "Just go to the most likely site", // cpanel.js:650 cpanel.js:661
  "Security", // cpanel.js:651 cpanel.js:706
  "Check for publisher's certificate revocation", // cpanel.js:651
  "Do not save encrypted pages to disk", // cpanel.js:651 cpanel.js:657
  "Empty Temporary Internet Files folder when browser is closed", // cpanel.js:652 cpanel.js:658
  "Use SSL 2.0", // cpanel.js:652
  "Use SSL 3.0", // cpanel.js:652
  "Warn about invalid site certificates", // cpanel.js:653
  "Warn if changing between secure and not secure mode", // cpanel.js:653
  "Internet", // cpanel.js:667
  "This zone contains all Web sites you haven't placed in other zones", // cpanel.js:667
  "Local intranet", // cpanel.js:668
  "This zone contains all Web sites that are on your organisation's intranet.", // cpanel.js:668
  "Trusted sites", // cpanel.js:669
  "This zone contains Web sites that you trust not to damage your computer or data.", // cpanel.js:669
  "Restricted sites", // cpanel.js:670
  "This zone contains Web sites that could potentially damage your computer or data.", // cpanel.js:670
  "Low", // cpanel.js:671 cpanel.js:1120 cplfx.js:1267
  "- Minimal safeguards and warning prompts are provided", // cpanel.js:671
  "- Most content is downloaded and run without prompts", // cpanel.js:671
  "- All active content can run", // cpanel.js:671
  "Medium-low", // cpanel.js:672
  "- Same as Medium without prompts", // cpanel.js:672
  "- Most content will be run without prompts", // cpanel.js:672
  "- Unsigned Tarte controls will not be downloaded", // cpanel.js:672 cpanel.js:673
  "Medium", // cpanel.js:673 cpanel.js:1120
  "- Safe browsing and still functional", // cpanel.js:673
  "- Prompts before downloading potentially unsafe content", // cpanel.js:673
  "High", // cpanel.js:674 cpanel.js:1120 cplfx.js:1267
  "- The safest way to browse but also the least functional", // cpanel.js:674
  "- Less secure features are disabled", // cpanel.js:674
  "Internet Properties", // cpanel.js:677
  "Home page", // cpanel.js:679
  "You can change which page to use for your home page.", // cpanel.js:684
  "Use Current", // cpanel.js:687
  "Use Default", // cpanel.js:688 cpanel.js:1107
  "Use Blank", // cpanel.js:689
  "Temporary Internet files", // cpanel.js:690
  "Pages you view on the Internet are stored in a special folder for quick viewing later.", // cpanel.js:691
  "Delete Files...", // cpanel.js:692 cpanel.js:2135
  "Delete Files", // cpanel.js:693
  "Delete all files in the Temporary Internet Files folder?", // cpanel.js:693
  "Settings...", // cpanel.js:694 cpanel.js:743
  "History", // cpanel.js:695
  "The History folder contains links to pages you've visited, for quick access to recently viewed pages.", // cpanel.js:696
  "Days to keep pages in history:", // cpanel.js:697
  "Clear History", // cpanel.js:698
  "Internet Options", // cpanel.js:699 cpanel.js:831 cpanel.js:2171
  "Are you sure you want to delete all items in your History folder?", // cpanel.js:699
  "Colours...", // cpanel.js:702
  "Colours", // cpanel.js:702 cpanel.js:2057
  "Fonts...", // cpanel.js:702
  "Fonts", // cpanel.js:702 help.js:1330 shell.js:2079
  "Languages...", // cpanel.js:703
  "Language Preference", // cpanel.js:703
  "Accessibility...", // cpanel.js:703
  "Select a Web content zone to specify its security settings.", // cpanel.js:707
  "Security level for this zone", // cpanel.js:719
  "Custom Level...", // cpanel.js:729
  "Security Settings", // cpanel.js:729 cpanel2.js:534
  "Default Level", // cpanel.js:730
  "Content", // cpanel.js:738
  "Content Advisor", // cpanel.js:739 cpanel.js:742
  "Ratings help you control the Internet content that can be viewed on this computer.", // cpanel.js:740
  "Enable...", // cpanel.js:741
  "Content Advisor could not access the ratings file. The file may be missing or corrupted.", // cpanel.js:742
  "Certificates", // cpanel.js:744 cpanel.js:1851 cpanel.js:1851
  "Use certificates to positively identify yourself, certification authorities, and publishers.", // cpanel.js:745
  "Certificates...", // cpanel.js:746
  "Certificate Manager", // cpanel.js:746
  "Publishers...", // cpanel.js:746
  "Authenticode(tm) Security Technology", // cpanel.js:746
  "Personal information", // cpanel.js:747
  "AutoComplete stores previous entries and suggests matches for you.", // cpanel.js:748
  "AutoComplete...", // cpanel.js:749
  "AutoComplete Settings", // cpanel.js:749
  "CT Profile Assistant stores your personal information.", // cpanel.js:750
  "My Profile...", // cpanel.js:751
  "Connections", // cpanel.js:753
  "Use the Internet Connection Wizard to connect your computer to the Internet.", // cpanel.js:754
  "Setup...", // cpanel.js:755
  "Dial-up settings", // cpanel.js:756
  "Never dial a connection", // cpanel.js:763
  "Dial whenever a network connection is not present", // cpanel.js:763
  "Always dial my default connection", // cpanel.js:764
  "Set Default", // cpanel.js:765
  "Current:  None", // cpanel.js:766
  "Local Area Network (LAN) settings", // cpanel.js:767
  "LAN Settings...", // cpanel.js:768
  "Programs", // cpanel.js:770 cpanel2.js:141 cpanel2.js:243
  "Internet programs", // cpanel.js:771
  "You can specify which program Citrouille automatically uses for each Internet service.", // cpanel.js:772
  "HTML editor:", // cpanel.js:773
  "Newsgroups:", // cpanel.js:773
  "Internet call:", // cpanel.js:773
  "Calendar:", // cpanel.js:774
  "Contact list:", // cpanel.js:774
  "You can reset Citrouille Search defaults for home and search pages.", // cpanel.js:779
  "Reset Web Settings...", // cpanel.js:780
  "Reset Web Settings", // cpanel.js:781
  "You can reset your home and search pages to their defaults.", // cpanel.js:781
  "Citrouille Search should check to see whether it is the default browser", // cpanel.js:783
  "Settings:", // cpanel.js:786
  "Restore Defaults", // cpanel.js:809 hypertrm.js:563 shell.js:1982
  "These settings take effect the next time the browser starts.", // cpanel.js:814
  "Check for newer versions of stored pages:", // cpanel.js:819
  "Every visit to the page", // cpanel.js:821
  "Every time you start the browser", // cpanel.js:821
  "Automatically", // cpanel.js:822
  "Never", // cpanel.js:822 cpanel.js:1305 cpanel2.js:1289
  "Temporary Internet files folder", // cpanel.js:823
  "Current location:", // cpanel.js:824
  "Amount of disk space to use:", // cpanel.js:825
  "16 MB", // cpanel.js:826
  "Move Folder...", // cpanel.js:829
  "Citrouille will log you off to finish moving the Temporary Internet Files folder. Do you want to continue?", // cpanel.js:831
  "View Files...", // cpanel.js:838 cpanel.js:2142
  "View Objects...", // cpanel.js:839
  "Local Area Network (LAN) Settings", // cpanel.js:847
  "Automatic configuration", // cpanel.js:849
  "Automatic configuration may override manual settings. To ensure the use of manual settings, disable automatic configuration.", // cpanel.js:850
  "Automatically detect settings", // cpanel.js:851
  "Use automatic configuration script", // cpanel.js:852
  "Proxy server", // cpanel.js:855
  "Use a proxy server", // cpanel.js:856
  "Keyboard Properties", // cpanel.js:868
  "Speed", // cpanel.js:869 cpanel.js:1113 narrator.js:377
  "Character repeat", // cpanel.js:870
  "Repeat delay:", // cpanel.js:872 cplfx.js:1242
  "Long", // cpanel.js:873
  "Short", // cpanel.js:873
  "Repeat rate:", // cpanel.js:875 cplfx.js:1243
  "Slow", // cpanel.js:876 cpanel.js:1044 cpanel.js:1116
  "Click here and hold down a key to test repeat rate:", // cpanel.js:877
  "Cursor blink rate", // cpanel.js:880
  "Input Locales", // cpanel.js:896 regional.js:225 regional.js:346
  "Hardware", // cpanel.js:897 cpanel.js:1126 cpanel.js:1501
  "Standard 101/102-Key PS/2 Keyboard", // cpanel.js:898 cpanel2.js:59
  "Keyboards", // cpanel.js:898 cpanel.js:960 cpanel2.js:59
  "plugged into keyboard port", // cpanel.js:898
  "Devices:", // cpanel.js:908
  "Device Properties", // cpanel.js:913
  "Device status: This device is working properly.", // cpanel.js:915
  "Manufacturer: (Standard {0} types)", // cpanel.js:919
  "Device type:\t{0}", // cpanel.js:930
  "Manufacturer:\t(Standard {0} types)", // cpanel.js:930
  "Location:\t{0}", // cpanel.js:930 cpanel2.js:1003
  "Device status", // cpanel.js:931
  "This device is working properly.", // cpanel.js:933 cpanel2.js:363
  "If you are having problems with this device, click Troubleshooter to start the troubleshooter.", // cpanel.js:933
  "Troubleshooter...", // cpanel.js:934
  "Device usage:", // cpanel.js:935
  "Use this device (enable)", // cpanel.js:936
  "Driver", // cpanel.js:937 cpanel2.js:565
  "Driver Provider:\t{0}", // cpanel.js:939
  "Driver Date:\tNot available", // cpanel.js:939
  "Driver Version:\t5.0", // cpanel.js:939
  "Digital Signer:\t{0}", // cpanel.js:939 cpanel.js:969
  "Driver Details...", // cpanel.js:941
  "Uninstall", // cpanel.js:941 cpanel2.js:1109
  "Confirm Device Removal", // cpanel.js:942
  "Warning: You are about to uninstall this device from your system.", // cpanel.js:944
  "Update Driver...", // cpanel.js:946
  "Mice and other pointing devices", // cpanel.js:960 cpanel.js:1127 cpanel2.js:60
  "Display adapters", // cpanel.js:961 cpanel.js:2071 cpanel2.js:54
  "Sound, video and game controllers", // cpanel.js:961 cpanel.js:2090 cpanel.js:2091
  "Driver File Details", // cpanel.js:964
  "Driver files:", // cpanel.js:966
  "No driver files are required or have been loaded for this device.", // cpanel.js:967
  "Provider:\t{0}", // cpanel.js:969
  "File version:\t{0}", // cpanel.js:969
  "Copyright:\t{0}", // cpanel.js:969
  "Not available", // cpanel.js:969 cpanel.js:969 cpanel.js:970
  "Not digitally signed", // cpanel.js:970
  "Upgrade Device Driver Wizard", // cpanel.js:979
  "Welcome to the Upgrade Device Driver Wizard", // cpanel.js:981
  "This wizard helps you upgrade a device driver for a hardware device.", // cpanel.js:982
  "Install Hardware Device Drivers", // cpanel.js:984
  "A device driver is a software program that enables a hardware device to work with an operating system.", // cpanel.js:984
  "This wizard upgrades drivers for the following hardware device:", // cpanel.js:985
  "Upgrading to a newer version of a device driver may add functionality to or improve the performance of this device.", // cpanel.js:987
  "What do you want the wizard to do?", // cpanel.js:988
  "Search for a suitable driver for my device (recommended)", // cpanel.js:989
  "Display a list of the known drivers for this device so that I can choose a specific driver", // cpanel.js:990
  "Locate Driver Files", // cpanel.js:992
  "Where do you want Citrouille to search for driver files?", // cpanel.js:992
  "Search for driver files for the following hardware device:", // cpanel.js:993
  "The wizard searches for suitable drivers in its driver database on your computer and in any of the following optional search locations that you specify.", // cpanel.js:995
  "Optional search locations:", // cpanel.js:996
  "Floppy disk drives", // cpanel.js:998 cpanel2.js:57
  "CD-ROM drives", // cpanel.js:998
  "Specify a location", // cpanel.js:998
  "Tarte Actualisation", // cpanel.js:998 cpanel2.js:215 cpanel2.js:741
  "Completing the Upgrade Device Driver Wizard", // cpanel.js:1002
  "The wizard could not find a better match for your hardware than the driver you currently have installed.", // cpanel.js:1004
  "To close this wizard, click Finish.", // cpanel.js:1004 cpanel.js:1453 cpanel.js:1666
  "Normal Select", // cpanel.js:1012 cpanel.js:1033
  "Help Select", // cpanel.js:1012
  "Working In Background", // cpanel.js:1012
  "Busy", // cpanel.js:1012
  "Precision Select", // cpanel.js:1013
  "Text Select", // cpanel.js:1013
  "Handwriting", // cpanel.js:1013
  "Unavailable", // cpanel.js:1013 cpanel.js:1732 cpanel.js:1733
  "Vertical Resize", // cpanel.js:1014
  "Horizontal Resize", // cpanel.js:1014
  "Diagonal Resize 1", // cpanel.js:1014
  "Diagonal Resize 2", // cpanel.js:1015
  "Move", // cpanel.js:1015 fs.js:382 fs.js:451
  "Alternate Select", // cpanel.js:1015
  "Link Select", // cpanel.js:1015
  "Mouse Properties", // cpanel.js:1021
  "Buttons", // cpanel.js:1022
  "Button configuration", // cpanel.js:1023
  "Right-handed", // cpanel.js:1024
  "Left-handed", // cpanel.js:1024
  "Left Button:", // cpanel.js:1031
  "- Normal Select", // cpanel.js:1031
  "- Normal Drag", // cpanel.js:1031 cpanel.js:1033
  "Right Button:", // cpanel.js:1031
  "- Context Menu", // cpanel.js:1031
  "- Special Drag", // cpanel.js:1031 cpanel.js:1032
  "Context Menu", // cpanel.js:1032
  "Files and Folders", // cpanel.js:1036
  "Single-click to open an item (point to select)", // cpanel.js:1039 shell.js:1970
  "Double-click to open an item (single-click to select)", // cpanel.js:1040 shell.js:1976
  "Double-click speed", // cpanel.js:1041
  "Test area:", // cpanel.js:1046 cplfx.js:1231 cplfx.js:1246
  "Pointers", // cpanel.js:1056
  "Scheme", // cpanel.js:1057
  "(None)", // cpanel.js:1059 shell.js:1032 shell.js:1743
  "Tarte Black (system scheme)", // cpanel.js:1059
  "Tarte Inverted (system scheme)", // cpanel.js:1059
  "Tarte Standard (extra large) (system scheme)", // cpanel.js:1060
  "Tarte Standard (large) (system scheme)", // cpanel.js:1060
  "Tarte Standard (system scheme)", // cpanel.js:1061
  "Confirm Cursor Scheme Removal", // cpanel.js:1076
  "Are you sure you want to remove the cursor scheme '{0}'?", // cpanel.js:1076
  "Save As...", // cpanel.js:1080 cpanel.js:1341 cpanel.js:2014
  "Save this cursor scheme as:", // cpanel.js:1081
  "Customise:", // cpanel.js:1087
  "Enable pointer shadow", // cpanel.js:1108
  "Cursors", // cpanel.js:1109
  "Motion", // cpanel.js:1112
  "Adjust how fast your pointer moves", // cpanel.js:1115
  "Acceleration", // cpanel.js:1117
  "Adjust how much your pointer accelerates as you move it faster", // cpanel.js:1119
  "Snap to default", // cpanel.js:1122
  "Move pointer to the default button in dialog boxes", // cpanel.js:1124
  "PS/2 Compatible Mouse", // cpanel.js:1127 cpanel2.js:60
  "plugged into PS/2 mouse port", // cpanel.js:1127
  "Kanland", // cpanel.js:1139 cpanel.js:1140 cpanel.js:1148
  "CT H.323 Telephony Service Provider", // cpanel.js:1141 cpanel.js:1144
  "NDIS Proxy TAPI Service Provider", // cpanel.js:1141 cpanel.js:1144
  "NDISWAN TAPI Service Provider", // cpanel.js:1141 cpanel.js:1144
  "TAPI Kernel-Mode Service Provider", // cpanel.js:1142 cpanel.js:1145
  "Unimodem 5 Service Provider", // cpanel.js:1142 cpanel.js:1145
  "My Location", // cpanel.js:1151 cpanel.js:1241 hypertrm.js:579
  "Phone And Modem Options", // cpanel.js:1155
  "Dialling Rules", // cpanel.js:1156
  "The list below shows the locations you have specified. Select the location from which you are dialling.", // cpanel.js:1157
  "Locations:", // cpanel.js:1158
  "Location", // cpanel.js:1159
  "Area Code", // cpanel.js:1159 cpanel.js:1277
  "Location from which you are dialling: {0}", // cpanel.js:1170
  "Phone and Modem Options", // cpanel.js:1173 cpanel.js:1212 cpanel.js:1216
  "Are you sure you want to delete the location \"{0}\"?", // cpanel.js:1173
  "New...", // cpanel.js:1176 cpanel.js:1284 cpanel.js:1778
  "Edit...", // cpanel.js:1178 cpanel.js:1282 cpanel.js:1779
  "Modems", // cpanel.js:1185
  "The following modems are installed:", // cpanel.js:1186
  "Modem", // cpanel.js:1187
  "Attached To", // cpanel.js:1187
  "Install New Modem", // cpanel.js:1192
  "Citrouille did not find a modem attached to this computer.", // cpanel.js:1192
  "The following telephony providers are installed on this computer:", // cpanel.js:1196
  "Providers:", // cpanel.js:1197
  "Add Provider", // cpanel.js:1205 cpanel.js:1206
  "All the telephony providers are already installed.", // cpanel.js:1205
  "Select the telephony provider you want to install from the list below, and then click Add.", // cpanel.js:1207
  "Are you sure you want to remove this telephony provider?", // cpanel.js:1212
  "Configure...", // cpanel.js:1214 cpanel.js:1382 cpanel2.js:570
  "The selected telephony provider has no settings that can be configured.", // cpanel.js:1216
  "What country/region are you in now?", // cpanel.js:1222
  "What area code (or city code) are you in now?", // cpanel.js:1224
  "If you need to specify a carrier code, what is it?", // cpanel.js:1226
  "If you dial a number to access an outside line, what is it?", // cpanel.js:1228
  "The phone system at this location uses:", // cpanel.js:1230
  "Tone dialling", // cpanel.js:1231
  "Pulse dialling", // cpanel.js:1231
  "Location Information", // cpanel.js:1236
  "Before you can make any phone or modem connections, Citrouille needs the following information about your current location.", // cpanel.js:1237
  "Edit Area Code Rule", // cpanel.js:1249
  "New Area Code Rule", // cpanel.js:1249
  "This area code rule will only apply to calls made to the area code and prefix combination you specify below.", // cpanel.js:1251
  "Area code:", // cpanel.js:1252 hypertrm.js:513
  "Prefixes", // cpanel.js:1253 cpanel.js:1277
  "Specify the prefixes to be used for this area code rule.", // cpanel.js:1254
  "Include all the prefixes within this area code", // cpanel.js:1255
  "Include only the prefixes in the list below:", // cpanel.js:1255
  "Prefixes:", // cpanel.js:1256
  "Rules", // cpanel.js:1257
  "When dialling phone numbers that contain the prefixes above:", // cpanel.js:1258
  "Dial:", // cpanel.js:1259
  "Include the area code", // cpanel.js:1260
  "Type an area code.", // cpanel.js:1262
  "New Location", // cpanel.js:1267 cpanel.js:1268
  "Edit Location", // cpanel.js:1268
  "Location name:", // cpanel.js:1272
  "Area Code Rules", // cpanel.js:1274
  "This location has the area code rules shown below.", // cpanel.js:1275
  "Calling Card", // cpanel.js:1286
  "Select the calling card you will use, or click New to add a different card.", // cpanel.js:1287
  "None (Direct Dial)", // cpanel.js:1288
  "You must type a name for this location.", // cpanel.js:1292
  "Home/Office Desk", // cpanel.js:1300
  "Portable/Laptop", // cpanel.js:1300
  "Presentation", // cpanel.js:1300 magnify.js:383
  "Always On", // cpanel.js:1301
  "Minimal Power Management", // cpanel.js:1301
  "Max Battery", // cpanel.js:1301
  "After 1 min", // cpanel.js:1302
  "After 2 mins", // cpanel.js:1302
  "After 3 mins", // cpanel.js:1302
  "After 5 mins", // cpanel.js:1302
  "After 10 mins", // cpanel.js:1302
  "After 15 mins", // cpanel.js:1303
  "After 20 mins", // cpanel.js:1303
  "After 25 mins", // cpanel.js:1303
  "After 30 mins", // cpanel.js:1303
  "After 45 mins", // cpanel.js:1303
  "After 1 hour", // cpanel.js:1304
  "After 2 hours", // cpanel.js:1304
  "After 3 hours", // cpanel.js:1304
  "After 4 hours", // cpanel.js:1304
  "After 5 hours", // cpanel.js:1304
  "Power Options Properties", // cpanel.js:1312
  "Power Schemes", // cpanel.js:1313
  "Select the power scheme with the most appropriate settings for this computer. Note that changing the settings below will modify the selected scheme.", // cpanel.js:1315
  "Power schemes", // cpanel.js:1316
  "Delete Scheme", // cpanel.js:1332
  "Are you sure you want to delete the power scheme: \"{0}\"?", // cpanel.js:1332
  "Save this power scheme as:", // cpanel.js:1343
  "Settings for {0} power scheme", // cpanel.js:1352
  "Turn off monitor:", // cpanel.js:1355
  "Turn off hard disks:", // cpanel.js:1355
  "System standby:", // cpanel.js:1356
  "Select the power-saving settings you want to use.", // cpanel.js:1359
  "Always show icon on the taskbar", // cpanel.js:1361
  "Prompt for password when computer goes off standby", // cpanel.js:1362
  "Hibernate", // cpanel.js:1364 cpanel.js:1366
  "When your computer hibernates, it stores whatever it has in memory on your hard disk and then shuts down. When your computer comes out of hibernation, it returns to its previous state.", // cpanel.js:1365
  "Enable hibernate support", // cpanel.js:1367
  "Disk space for hibernation", // cpanel.js:1368
  "Free disk space:\t\t{0} MB", // cpanel.js:1369
  "Disk space required to hibernate:\t{0} MB", // cpanel.js:1369
  "Advanced Power Management (APM) support is available on your computer. APM reduces the power consumption of your computer.", // cpanel.js:1372
  "Advanced Power Management", // cpanel.js:1373
  "Enable Advanced Power Management support", // cpanel.js:1374
  "Current power source:", // cpanel.js:1379
  "Estimated UPS runtime:", // cpanel.js:1379
  "Estimated UPS capacity:", // cpanel.js:1379
  "Battery condition:", // cpanel.js:1379
  "Details", // cpanel.js:1380 mplayer.js:431 sndrec.js:570
  "Manufacturer:\t(None)", // cpanel.js:1381
  "Model:\t\t(None)", // cpanel.js:1381
  "About...", // cpanel.js:1383 cpanel.js:2085
  "About UPS", // cpanel.js:1383
  "Uninterruptible Power Supply", // cpanel.js:1383 cpanel2.js:474
  "Select...", // cpanel.js:1384
  "UPS Selection", // cpanel.js:1385
  "There is no uninterruptible power supply connected to a serial port of this computer.", // cpanel.js:1385
  "Service status", // cpanel.js:1387
  "The UPS service is not running.", // cpanel.js:1388
  "Scanners and Cameras Properties", // cpanel.js:1398
  "Devices", // cpanel.js:1399 cpanel2.js:343
  "The following scanners or cameras are installed:", // cpanel.js:1400
  "Scanners and Cameras", // cpanel.js:1419 cpanel.js:2177 help.js:1340
  "The device is not connected. Make sure it is plugged in and turned on, and then try again.", // cpanel.js:1419
  "Scanner and Camera Installation Wizard", // cpanel.js:1427 cpanel.js:1432 cpanel.js:1441
  "Welcome to the Scanner and Camera Installation Wizard", // cpanel.js:1429
  "This wizard helps you install a scanner, digital camera, or other image device.", // cpanel.js:1430
  "Select the manufacturer and model of your device.", // cpanel.js:1432
  "Manufacturer:", // cpanel.js:1435
  "Generic", // cpanel.js:1435 cpanel2.js:739 cpanel2.js:842
  "Model:", // cpanel.js:1436
  "Generic Scanner", // cpanel.js:1437 cpanel.js:1448 cpanel.js:1455
  "Generic Digital Camera", // cpanel.js:1437 cpanel.js:1448
  "Have Disk...", // cpanel.js:1439 cpanel2.js:741 cpanel2.js:844
  "Select the port your device is attached to.", // cpanel.js:1441
  "Available ports:", // cpanel.js:1442
  "Automatic port select", // cpanel.js:1443
  "Communications Port (COM1)", // cpanel.js:1443 cpanel2.js:63
  "Communications Port (COM2)", // cpanel.js:1444 cpanel2.js:63
  "Printer Port (LPT1)", // cpanel.js:1444 cpanel2.js:63
  "Type a name for this device.", // cpanel.js:1447
  "Completing the Scanner and Camera Installation Wizard", // cpanel.js:1452
  "You have successfully completed the Scanner and Camera Installation Wizard.", // cpanel.js:1453
  "ASHBROW-7Q4K2M", // cpanel.js:1460
  "Profile 1", // cpanel.js:1467
  "System Properties", // cpanel.js:1481
  "System:", // cpanel.js:1487
  "Registered to:", // cpanel.js:1487
  "Computer:", // cpanel.js:1487
  "x86 Family 6 Model 8 Stepping 3", // cpanel.js:1487 cpanel2.js:500
  "AT/AT COMPATIBLE", // cpanel.js:1487
  "{0} KB RAM", // cpanel.js:1487
  "Network Identification", // cpanel.js:1491 cpanel.js:1635 cpanel.js:1636
  "Citrouille uses the following information to identify your computer on the network.", // cpanel.js:1492
  "Full computer name:\t{0}.", // cpanel.js:1495
  "Workgroup:\t\t{0}", // cpanel.js:1495
  "To use the Network Identification Wizard to join a domain and create a local user, click Network ID.", // cpanel.js:1498
  "Network ID", // cpanel.js:1498
  "To rename this computer or join a domain, click Properties.", // cpanel.js:1499
  "Hardware Wizard", // cpanel.js:1502
  "The Hardware wizard helps you install hardware.", // cpanel.js:1503
  "Hardware Wizard...", // cpanel.js:1504
  "Device Manager", // cpanel.js:1505 cpanel2.js:449 cpanel2.js:528
  "The Device Manager lists all the hardware devices installed on your computer. Use the Device Manager to change the properties of any device.", // cpanel.js:1506
  "Driver Signing...", // cpanel.js:1507
  "Device Manager...", // cpanel.js:1507
  "Hardware Profiles", // cpanel.js:1508 cpanel.js:1687
  "Hardware profiles provide a way for you to set up and store different hardware configurations.", // cpanel.js:1509
  "Hardware Profiles...", // cpanel.js:1510
  "User Profiles", // cpanel.js:1512
  "User profiles contain desktop settings and other information related to your logon. A different profile can be created on each computer you use, or you can select a roaming profile that is the same on every computer you use.", // cpanel.js:1513
  "Profiles stored on this computer:", // cpanel.js:1514
  "Modified", // cpanel.js:1517
  "Local", // cpanel.js:1518
  "Change Type...", // cpanel.js:1525
  "Copy To...", // cpanel.js:1525
  "Performance", // cpanel.js:1528 cpanel2.js:645 cpanel2.js:646
  "Performance options control how applications use memory, which affects the speed of your computer.", // cpanel.js:1529
  "Performance Options...", // cpanel.js:1530
  "Environment Variables", // cpanel.js:1531 cpanel.js:1760
  "Environment variables tell your computer where to find certain types of information.", // cpanel.js:1532
  "Environment Variables...", // cpanel.js:1533
  "Startup and Recovery", // cpanel.js:1534 cpanel.js:1805
  "Startup and recovery options tell your computer how to start and what to do if an error causes your computer to stop.", // cpanel.js:1535
  "Startup and Recovery...", // cpanel.js:1536
  "Change Profile Type", // cpanel.js:1545
  "When {0} logs onto this computer, should the operating system use the roaming profile or just the locally cached copy of the roaming profile.", // cpanel.js:1546
  "Roaming profile", // cpanel.js:1548
  "Local profile", // cpanel.js:1548
  "Copy To", // cpanel.js:1561 cpanel.js:1571
  "Copy profile to", // cpanel.js:1562
  "Permitted to use", // cpanel.js:1565
  "The specified path is invalid.", // cpanel.js:1571
  "Error Copying File or Folder", // cpanel.js:1572 fs.js:230
  "Cannot copy NTUSER: The process cannot access the file because it is being used by another process.", // cpanel.js:1572
  "Browse for Folder", // cpanel.js:1588
  "Choose a folder:", // cpanel.js:1589
  "Administrators", // cpanel.js:1599 cpanel.js:1836 cpanel2.js:486
  "Backup Operators", // cpanel.js:1599 cpanel2.js:487
  "Guests", // cpanel.js:1599 cpanel2.js:488
  "Power Users", // cpanel.js:1599 cpanel2.js:489
  "Replicator", // cpanel.js:1599 cpanel2.js:490
  "Users", // cpanel.js:1599 cpanel.js:1831 cpanel2.js:483
  "Select User or Group", // cpanel.js:1600
  "In Folder", // cpanel.js:1602 shell.js:1143
  "Identification Changes", // cpanel.js:1610 cpanel.js:1627
  "You can change the name and the membership of this computer. Changes may affect access to network resources.", // cpanel.js:1612
  "Computer name:", // cpanel.js:1613
  "Full computer name:", // cpanel.js:1618
  "More...", // cpanel.js:1620
  "Member of", // cpanel.js:1621
  "Domain:", // cpanel.js:1622
  "Workgroup:", // cpanel.js:1622
  "The new computer name \"{0}\" contains characters that are not allowed, or is longer than 15 characters.", // cpanel.js:1627
  "Welcome to the {0} workgroup.", // cpanel.js:1635
  "You must restart this computer for the changes to take effect.", // cpanel.js:1636
  "DNS Suffix and NetBIOS Computer Name", // cpanel.js:1643
  "Primary DNS suffix of this computer:", // cpanel.js:1645
  "Change primary DNS suffix when domain membership changes", // cpanel.js:1647
  "NetBIOS computer name:", // cpanel.js:1648
  "This name is used for interoperability with older computers and services.", // cpanel.js:1650
  "Network Identification Wizard", // cpanel.js:1654 cpanel.js:1664
  "Welcome to the Network Identification Wizard", // cpanel.js:1656
  "This wizard helps you connect your computer to a network.", // cpanel.js:1657
  "Connecting to the Network", // cpanel.js:1659
  "How do you use this computer?", // cpanel.js:1659
  "Select the option that best describes your network:", // cpanel.js:1660
  "This computer is part of a business network, and I use it to connect to other computers at work", // cpanel.js:1662
  "This computer is for home use and is not part of a business network", // cpanel.js:1663
  "The computer is not connected to a network. Check that the network cable is plugged in, and then try again.", // cpanel.js:1664 cpanel2.js:716 cpanel2.js:921
  "Completing the Network Identification Wizard", // cpanel.js:1665
  "You have successfully completed the Network Identification Wizard.", // cpanel.js:1666
  "Driver Signing Options", // cpanel.js:1672
  "During hardware installation, Citrouille might detect software that has not passed testing to verify its compatibility with Citrouille Tarte 2000.", // cpanel.js:1674
  "File signature verification", // cpanel.js:1675
  "Ignore - Install all files, regardless of file signature", // cpanel.js:1676
  "Warn - Display a message before installing an unsigned file", // cpanel.js:1677
  "Block - Prevent installation of unsigned files", // cpanel.js:1678
  "Administrator option", // cpanel.js:1679
  "Apply setting as system default", // cpanel.js:1680
  "You can set up hardware profiles for different hardware configurations. At startup, you can choose the profile you want to use.", // cpanel.js:1688
  "Available hardware profiles:", // cpanel.js:1689
  "(Current)", // cpanel.js:1691
  "From:", // cpanel.js:1697
  "To:", // cpanel.js:1698
  "Warning", // cpanel.js:1703 cpanel2.js:455 shell.js:1941
  "The profile name is already in use.", // cpanel.js:1703
  "Copy Profile", // cpanel.js:1709
  "Copy of {0}", // cpanel.js:1709
  "Rename Profile", // cpanel.js:1711
  "Confirm Profile Delete", // cpanel.js:1714
  "Are you sure you want to delete the hardware profile \"{0}\"?", // cpanel.js:1714
  "Hardware profiles selection", // cpanel.js:1718 cpanel.js:1739
  "When Citrouille starts:", // cpanel.js:1719
  "Wait until I select a hardware profile", // cpanel.js:1721
  "Select the first profile listed if I don't select a profile in", // cpanel.js:1721
  "Dock ID:", // cpanel.js:1732
  "Serial Number:", // cpanel.js:1733
  "This is a portable computer", // cpanel.js:1735
  "The docking state is unknown", // cpanel.js:1736
  "The computer is docked", // cpanel.js:1736
  "The computer is undocked", // cpanel.js:1736
  "Always include this profile as an option when Citrouille starts", // cpanel.js:1740
  "Performance Options", // cpanel.js:1745
  "Application response", // cpanel.js:1746
  "Optimise performance for:", // cpanel.js:1747
  "Applications", // cpanel.js:1748 shell.js:1286
  "Background services", // cpanel.js:1748
  "Virtual memory", // cpanel.js:1750
  "Total paging file size for all drive volumes:", // cpanel.js:1751
  "Virtual Memory", // cpanel.js:1752
  "Drive [Volume Label]\tPaging File Size (MB)", // cpanel.js:1752
  "User variables for {0}", // cpanel.js:1761
  "New User Variable", // cpanel.js:1761
  "Edit User Variable", // cpanel.js:1761
  "System variables", // cpanel.js:1762
  "New System Variable", // cpanel.js:1762
  "Edit System Variable", // cpanel.js:1762
  "Variable", // cpanel.js:1764
  "Value", // cpanel.js:1764 cpanel2.js:498
  "Variable Name:", // cpanel.js:1794
  "Variable Value:", // cpanel.js:1794
  "System startup", // cpanel.js:1807
  "Default operating system:", // cpanel.js:1808
  "\"{0}\" /fastdetect", // cpanel.js:1809
  "Display list of operating systems for", // cpanel.js:1810
  "System Failure", // cpanel.js:1811
  "Write an event to the system log", // cpanel.js:1812
  "Send an administrative alert", // cpanel.js:1813
  "Automatically reboot", // cpanel.js:1814
  "Write Debugging Information", // cpanel.js:1815
  "Small Memory Dump (64 KB)", // cpanel.js:1816
  "Kernel Memory Dump", // cpanel.js:1816
  "Complete Memory Dump", // cpanel.js:1817
  "Small Dump Directory:", // cpanel.js:1818
  "%TARTE%\\Minidump", // cpanel.js:1819
  "Overwrite any existing file", // cpanel.js:1820
  "Users and Passwords", // cpanel.js:1830 cpanel.js:1840 cpanel.js:1842
  "Use the list below to grant or deny users access to your computer, and to change passwords and other settings.", // cpanel.js:1833
  "Users must enter a user name and password to use this computer.", // cpanel.js:1834
  "Users for this computer:", // cpanel.js:1835
  "User Name", // cpanel.js:1836 cpanel2.js:502
  "This computer is set up for one user only.", // cpanel.js:1840
  "You cannot remove the user account you are currently logged on with.", // cpanel.js:1842
  "Password for {0}", // cpanel.js:1844
  "To change your password, press Ctrl-Alt-Del and select Change Password.", // cpanel.js:1846
  "Certificate Management", // cpanel.js:1849
  "Manage your passwords, certificates, and other identifiers.", // cpanel.js:1850
  "There are no certificates on this computer.", // cpanel.js:1851
  "Advanced user management", // cpanel.js:1852
  "Local Users and Groups can be used to perform advanced user management tasks.", // cpanel.js:1853
  "Secure Boot Settings", // cpanel.js:1855
  "Secure boot ensures that the Citrouille logon prompt appears only when you press Ctrl-Alt-Delete.", // cpanel.js:1856
  "Require users to press Ctrl-Alt-Delete before logging on", // cpanel.js:1857
  "User name:", // cpanel.js:1864 cplfx.js:1736 cplfx.js:1810
  "Full name:", // cpanel.js:1864
  "Description:", // cpanel.js:1864 cpanel2.js:277
  "Group Membership", // cpanel.js:1868
  "What level of access do you want to grant this user?", // cpanel.js:1869
  "Standard user (Power Users Group)", // cpanel.js:1871
  "Restricted user (Users Group)", // cpanel.js:1871
  "Other: Administrators", // cpanel.js:1871
  "Tarte Standard", // cpanel.js:1886 cpanel.js:2010 cplfx.js:48
  "(CUT-13:00) Ainahanau Time : Ainahanau", // cpanel.js:1898
  "(CUT-12:00) Ainahanau Outpost Time : Ainahanau", // cpanel.js:1899
  "(CUT-11:00) Abaland Standard Time : Abaland", // cpanel.js:1900
  "(CUT-10:00) West Ditokian Time : Hokan Islands, Powles' Island, Tefania, Tetaari, Vosennac", // cpanel.js:1901
  "(CUT-09:00) Arany Islands Time : Nuteamryn", // cpanel.js:1902
  "(CUT-09:00) West Central Ditokian Time : Isesifoa, Marzon Islands, Nodavanua", // cpanel.js:1903
  "(CUT-08:00) East Central Ditokian Time : Fellnoro-Avantan Chiliadnesia, Karatan", // cpanel.js:1904
  "(CUT-08:00) Far Western Sakanese Time : Hunmea, Nuteamryn, Sirsenritkuni", // cpanel.js:1905
  "(CUT-07:00) Central Amryn Time : Nuteamryn", // cpanel.js:1906
  "(CUT-07:00) East Ditokian Time : Karatan, Tanahosi", // cpanel.js:1907
  "(CUT-07:00) West Mosiran Time : Mosira", // cpanel.js:1908
  "(CUT-06:00) Dagisland Mean Time : Dagisland", // cpanel.js:1909
  "(CUT-06:00) East Mosiran Time : Mosira", // cpanel.js:1910
  "(CUT-06:00) Endrovic Standard Time : Amargigurun, Nuteamryn", // cpanel.js:1911
  "(CUT-06:00) Soalangi Standard Time : Soalang", // cpanel.js:1912
  "(CUT-05:30) Akasoran Mean Time : Akasora, Nanpowan", // cpanel.js:1913
  "(CUT-05:00) Andakland Mean Time : Andakland, Continental Confederation", // cpanel.js:1914
  "(CUT-05:00) Angese Civil Time : Great Quan, Weilian", // cpanel.js:1915
  "(CUT-05:00) Chaidenlek Economic Time : Prathesmiksu", // cpanel.js:1916
  "(CUT-05:00) East Endrovic Standard Time : Amargigurun, Nuteamryn", // cpanel.js:1917
  "(CUT-05:00) Newkingsland Mean Time : Newkingsland", // cpanel.js:1918
  "(CUT-04:00) Manganian Standard Time : Mangania", // cpanel.js:1919
  "(CUT-04:00) Southwestern Sakanese Time : Fuinam, Henuland, Kaltaina, Prathesmiksu, Ukhiava", // cpanel.js:1920
  "(CUT-04:00) Vortopagan Standard Time : Asaria, Brunland, Cooldanning, Lanyde, Latoma, Looluen, Nova Lopan, Odelago, Steensen, Terrimine, Trallwng", // cpanel.js:1921
  "(CUT-03:45) Trans-Tsenkher Time : Fuinam, Zuungazar", // cpanel.js:1922
  "(CUT-03:00) Attraverso Standard Time : Attraverso Islands", // cpanel.js:1923
  "(CUT-03:00) Central Sakanese Standard Time : Bakatt, Marimaa, Salwav, Sava, Tangmon, Tanmoia, Thidanook, Ukhiava, Zuungazar", // cpanel.js:1924
  "(CUT-03:00) East Atinpan Time : Atinpania, Bachdan Islands, Quoccao, Trenia", // cpanel.js:1925
  "(CUT-03:00) West Kenyon Time : Kenyon Islands, South Kenyon Islands", // cpanel.js:1926
  "(CUT-02:30) Afanese Mean Time : Afanagi", // cpanel.js:1927
  "(CUT-02:00) Eastern Sakanese Standard Time : Apastara, Buravetia, Gotzmenistan, Gozetkara, Kansilnatu, Karanfold, Karudesa, Lanizemin, Majamina, Marimaa, Mattidesh, Nadhina, Nekotistan, Qorgastan, Saamarria, Vokanda, Zania", // cpanel.js:1928
  "(CUT-02:00) Wrightsland Mean Time : Wrightsland", // cpanel.js:1929
  "(CUT-01:00) Alittar Central Time : Gozetkara, Ilitaria, Jashastan, Mijinzeh, Six Sisters, Timakana", // cpanel.js:1930
  "(CUT-01:00) West Keronsari Mean Time : Cribuchel, Gioimoi, Owerchisia, Six Sisters, Visiwa", // cpanel.js:1931
  "(CUT-01:00) West Kontarian Standard Time : Fellnor-Avanta, Urumangan Kontaria", // cpanel.js:1932
  "(CUT-01:00) West Therundian Standard Time : Azaluria, Curonia, Jenensavez, Krenland, Krevocoll, Omarbat, Rystokia", // cpanel.js:1933
  "(CUT) Central West Mean Time : Bumen, Emasen, Jashastan, Kewelat, Six Sisters, Timakana", // cpanel.js:1934
  "(CUT) East Keronsari Mean Time : Cribuchel, Holmlund, Nottelapo, Owerchisia, Ropagungwa", // cpanel.js:1935
  "(CUT) East Kontarian Standard Time : Urumangan Kontaria", // cpanel.js:1936
  "(CUT) Therundian Standard Time : Ajaxgul, Avanta, Cunaria, El Puerto, Espatana, Fellnor, Kaganland, Kanland, Loxunterra, Pelerclore, Sanata, Santa Rossa, Subeny, Swanders, Vosennac", // cpanel.js:1937
  "(CUT+01:00) East Therundian Standard Time : Gwerinlur, Penia", // cpanel.js:1938
  "(CUT+01:00) West Panathran Standard Time : Anjab, Bwanai, Inunya, Jenisia, Kumabvazuva, Kwanza, Moradzar, Muburnyika, New Lendisi, Noyinha, Ragcul, Rio de Zafiro, Saga, Shinnan, Six Sisters, South Kupenya, Spinekia, Thaphakwe, Uratia, Xanda", // cpanel.js:1939
  "(CUT+01:30) Kupenyan Central Time : Kupenya", // cpanel.js:1940
  "(CUT+02:00) Central Panathran Standard Time : Abahodia, Abantokuomu, Agalur, Akhan, Azansiland, Blaland, Bonderland, Cidiama, Costa Acero, East Mubbanga, Ekuti Union, Eniya, Hather, Kantu, Lacaludo, Lavosuma, Moradzar, Mubbanga, Nahabatho, New Duncreig, Nuova Campania, Senga Island, Thaphakwe, Werikia", // cpanel.js:1941
  "(CUT+02:00) West Lusatean Time : Gwerinlur", // cpanel.js:1942
  "(CUT+03:00) East Lusatean Time : Gwerinlur", // cpanel.js:1943
  "(CUT+03:00) East Panathran Standard Time : Aldiocha, Gwerinlur, Hangoia, Voseni Hangoa", // cpanel.js:1944
  "(CUT+03:00) Saint Richard Island Time : Nunattiavak", // cpanel.js:1945
  "(CUT+03:00) Torre de Coina Time : Torre de Coina", // cpanel.js:1946
  "(CUT+04:00) Central Anatanic Time : Nunattiavak, Vaughan Islands", // cpanel.js:1947
  "(CUT+05:00) Narhammer Time : Nunattiavak", // cpanel.js:1948
  "(CUT+05:00) Vasetan Standard Time : Casalina, Dobranada, Hullet, Mellumren, New Levamart, Palatia", // cpanel.js:1949
  "(CUT+06:00) God Vind Mean Time : God Vind", // cpanel.js:1950
  "(CUT+06:00) Nye-Nord Fellnor Time : Nye Nord-Fellnor", // cpanel.js:1951
  "(CUT+07:00) Chevaho Time : Chevaho", // cpanel.js:1952
  "(CUT+07:00) Skogen Mean Time : Skogen Island", // cpanel.js:1953
  "(CUT+07:00) Skramstad Time : Nunattiavak", // cpanel.js:1954
  "(CUT+08:00) Hetland Island Time : Hetland Island", // cpanel.js:1955
  "(CUT+08:00) Los Pican Time : Los Picos", // cpanel.js:1956
  "(CUT+08:00) West Nunattiavaki Time : Nunattiavak", // cpanel.js:1957
  "(CUT+08:30) Arveland Standard Time : Arveland", // cpanel.js:1958
  "(CUT+09:00) Central Nunattiavaki Time : Nunattiavak", // cpanel.js:1959
  "(CUT+09:00) Mytosi Central Time : Mantrear, Rosombe, Saint Anne, Vackero", // cpanel.js:1960
  "(CUT+10:00) East Nunattiavaki Time : Nunattiavak", // cpanel.js:1961
  "(CUT+10:00) West Meridon Time : Agnarland, Dimuro, Nova Aheria, Tavociel, Yunkallpa", // cpanel.js:1962
  "(CUT+11:00) Central Meridon Time : Aoiwa, Athanasia, New Cona, Sukuishima", // cpanel.js:1963
  "(CUT+11:00) West Meridon Time : Giorgia, Shinchi", // cpanel.js:1964
  "(CUT+12:00) East Meridon Time : Tirgoyan", // cpanel.js:1965
  "(CUT+13:00) Ringanese Standard Time : Ringa", // cpanel.js:1966
  "3D Objects", // cpanel.js:1981 cplfx.js:85
  "Active Title Bar", // cpanel.js:1981 cplfx.js:85 cplfx.js:368
  "Active Window Border", // cpanel.js:1981 cplfx.js:85 cplfx.js:368
  "Application Background", // cpanel.js:1981 cplfx.js:86
  "Caption Buttons", // cpanel.js:1981 cplfx.js:369
  "Icon", // cpanel.js:1982 cplfx.js:369
  "Icon Spacing (Horizontal)", // cpanel.js:1982 cplfx.js:370
  "Icon Spacing (Vertical)", // cpanel.js:1982 cplfx.js:370
  "Inactive Title Bar", // cpanel.js:1982 cplfx.js:86 cplfx.js:371
  "Inactive Window Border", // cpanel.js:1982 cplfx.js:87 cplfx.js:371
  "Menu", // cpanel.js:1983 cplfx.js:87 cplfx.js:372
  "Message Box", // cpanel.js:1983 cpanel.js:1993 cplfx.js:87
  "Palette Title", // cpanel.js:1983 cplfx.js:372
  "Scrollbar", // cpanel.js:1983 cplfx.js:88 cplfx.js:373
  "Selected Items", // cpanel.js:1983 cplfx.js:88 cplfx.js:373
  "ToolTip", // cpanel.js:1983 cplfx.js:88 cplfx.js:373
  "Window", // cpanel.js:1983 cplfx.js:89
  "Appearance", // cpanel.js:1991
  "Inactive Window", // cpanel.js:1993
  "Active Window", // cpanel.js:1993
  "Disabled", // cpanel.js:1993 cpanel2.js:539 cpanel2.js:539
  "Selected", // cpanel.js:1993
  "Window Text", // cpanel.js:1993
  "Message Text", // cpanel.js:1993
  "Scheme:", // cpanel.js:2014
  "Save this colour scheme as:", // cpanel.js:2015
  "Web", // cpanel.js:2030
  "Show Web content on my Active Desktop", // cpanel.js:2031
  "My Current Home Page", // cpanel.js:2032
  "Synchronise", // cpanel.js:2035
  "New Active Desktop Item", // cpanel.js:2036 main.js:669
  "To make changes to desktop items, click Show Web content on my Active Desktop.", // cpanel.js:2037
  "Effects", // cpanel.js:2039
  "Desktop icons", // cpanel.js:2040
  "Visual effects", // cpanel.js:2043
  "Use transition effects for menus and tooltips", // cpanel.js:2044
  "Fade effect", // cpanel.js:2045
  "Scroll effect", // cpanel.js:2045
  "Smooth edges of screen fonts", // cpanel.js:2046
  "Use large icons", // cpanel.js:2047
  "Show icons using all possible colours", // cpanel.js:2048
  "Show window contents while dragging", // cpanel.js:2049
  "Hide keyboard navigation indicators until I use the Alt key", // cpanel.js:2050
  "Default Monitor on Citrouille Video Adapter", // cpanel.js:2055
  "256 Colours", // cpanel.js:2058
  "High Colour (16 bit)", // cpanel.js:2058
  "True Colour (24 bit)", // cpanel.js:2058
  "Screen area", // cpanel.js:2060
  "Less", // cpanel.js:2066
  "More", // cpanel.js:2066
  "{0} by {1} pixels", // cpanel.js:2068
  "Citrouille Video Adapter", // cpanel.js:2071 cpanel2.js:54
  "PCI bus 1, device 0, function 0", // cpanel.js:2071
  "Audio", // cpanel.js:2076
  "Sound Playback", // cpanel.js:2077
  "Sound Recording", // cpanel.js:2077
  "MIDI Music Playback", // cpanel.js:2077
  "Preferred device:", // cpanel.js:2082
  "CT GS Wavetable SW Synth", // cpanel.js:2083 cpanel.js:2085
  "Citrouille Sound Device", // cpanel.js:2083 cpanel.js:2091 cpanel2.js:64
  "Volume...", // cpanel.js:2084
  "About", // cpanel.js:2085 cpanel2.js:593
  "Use only preferred devices", // cpanel.js:2087
  "Audio Codecs", // cpanel.js:2090 cpanel2.js:64
  "on Media Control Devices", // cpanel.js:2090 cpanel.js:2092 cpanel.js:2093
  "PCI bus 0, device 11, function 0", // cpanel.js:2091
  "Legacy Audio Drivers", // cpanel.js:2092 cpanel2.js:64
  "Legacy Video Capture Devices", // cpanel.js:2093 cpanel2.js:65
  "Media Control Devices", // cpanel.js:2094 cpanel2.js:65
  "Video Codecs", // cpanel.js:2095 cpanel2.js:65
  "Time Zone", // cpanel.js:2099
  "Automatically adjust clock for daylight saving changes", // cpanel.js:2118
  "Offline Files", // cpanel.js:2124 cpanel.js:2141 cpanel.js:2142
  "Offline files let you work with network files when you are not connected to the network.", // cpanel.js:2125
  "Enable Offline Files", // cpanel.js:2126
  "Synchronise all offline files before logging off", // cpanel.js:2128
  "Enable reminders", // cpanel.js:2129
  "Display reminder balloons every", // cpanel.js:2130
  "Place shortcut to Offline Files folder on the desktop", // cpanel.js:2131
  "Amount of disk space to use for temporary offline files:", // cpanel.js:2132
  "{0}% of drive", // cpanel.js:2133
  "Confirm File Delete", // cpanel.js:2137 cpanel2.js:1230 shell.js:674
  "Delete these offline files?", // cpanel.js:2138
  "Delete only the temporary offline files", // cpanel.js:2139
  "Delete all the offline files", // cpanel.js:2139
  "There are no offline files.", // cpanel.js:2141 cpanel.js:2142
  "Offline Files - Advanced Settings", // cpanel.js:2145
  "When a network connection is lost", // cpanel.js:2146
  "Notify me and begin working offline", // cpanel.js:2147
  "Never allow my computer to go offline", // cpanel.js:2147
  "Exception list", // cpanel.js:2149
  "There are no exceptions.", // cpanel.js:2150
  "Customises accessibility features for your computer.", // cpanel.js:2169
  "Adds, removes, and configures game controllers, such as joysticks and gamepads.", // cpanel.js:2170
  "Configures your Internet display and connection settings.", // cpanel.js:2171
  "Customises your keyboard settings, such as the cursor blink rate and the character repeat rate.", // cpanel.js:2172
  "Customises your mouse settings, such as the button configuration, double-click speed, mouse pointers, and motion speed.", // cpanel.js:2174
  "Configures your telephone dialling rules and modems.", // cpanel.js:2175
  "Power Options", // cpanel.js:2176 help.js:1337
  "Configures energy-saving settings for your computer.", // cpanel.js:2176
  "Configures installed scanners and cameras.", // cpanel.js:2177
  "System", // cpanel.js:2178 cpanel2.js:576 help.js:1343
  "Provides system information and changes environment settings.", // cpanel.js:2178
  "Manages users and passwords on this computer.", // cpanel.js:2179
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
  "Network adapters", // cpanel2.js:62 cpanel2.js:1092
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
  "Add/Remove Programs", // cpanel2.js:104 cpanel2.js:156 cpanel2.js:1454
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
  "Open:", // cpanel2.js:240 mplayer.js:345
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
  "&Action", // cpanel2.js:396 defrag.js:219
  "&Choose Columns...", // cpanel2.js:398 defrag.js:220
  "C&ustomise...", // cpanel2.js:399 defrag.js:220
  "There are no items to show in this view.", // cpanel2.js:431 cpanel2.js:434
  "Date", // cpanel2.js:452 regional.js:345 rundean.js:131
  "Time", // cpanel2.js:452 regional.js:344 shell.js:1614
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
  "System Tools", // cpanel2.js:496 help.js:1320 extra.txt
  "System Information", // cpanel2.js:498
  "Item", // cpanel2.js:498 regional.js:240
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
  "Layout", // cpanel2.js:518 cpanel2.js:854
  "File System", // cpanel2.js:518 cpanel2.js:520 defrag.js:271
  "Partition", // cpanel2.js:519
  "Basic", // cpanel2.js:519
  "Healthy (System)", // cpanel2.js:519
  "Disk Defragmenter", // cpanel2.js:520 defrag.js:216 defrag.js:341
  "Session Status", // cpanel2.js:520 defrag.js:271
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
  "Drivers", // cpanel2.js:578
  "ODBC Drivers that are installed on your system:", // cpanel2.js:579
  "Version", // cpanel2.js:580 cpanel2.js:595 cpanel2.js:1347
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
  "LPT1:", // cpanel2.js:656 cpanel2.js:702 cpanel2.js:727
  "LPT2:", // cpanel2.js:656 cpanel2.js:727
  "LPT3:", // cpanel2.js:656 cpanel2.js:727
  "COM1:", // cpanel2.js:656 cpanel2.js:727
  "COM2:", // cpanel2.js:656 cpanel2.js:728
  "COM3:", // cpanel2.js:656 cpanel2.js:728
  "COM4:", // cpanel2.js:656 cpanel2.js:728
  "FILE:", // cpanel2.js:656 cpanel2.js:728 cpanel2.js:902
  "Add Printer", // cpanel2.js:662 cpanel2.js:995
  "Starts the Add Printer Wizard, which helps you install a printer.", // cpanel2.js:663
  "Documents: {0}", // cpanel2.js:666
  "Status: {0}", // cpanel2.js:666 cpanel2.js:1066 cpanel2.js:1225
  "Model: {0}", // cpanel2.js:666
  "Error", // cpanel2.js:666 cpanel2.js:1003 fontview.js:97
  "Ready", // cpanel2.js:666 cpanel2.js:1003 mplayer.js:195
  "Set as De&fault Printer", // cpanel2.js:676
  "Printing Pr&eferences...", // cpanel2.js:677
  "Pa&use Printing", // cpanel2.js:678
  "Cancel All Documents", // cpanel2.js:679
  "S&haring...", // cpanel2.js:680
  "Use Printer Offline", // cpanel2.js:681
  "Printers", // cpanel2.js:690 cpanel2.js:973 cpanel2.js:1460
  "Are you sure you want to delete the printer {0}?", // cpanel2.js:690
  "Generic / Text Only", // cpanel2.js:702 cpanel2.js:740 cpanel2.js:843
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
  "Serial Port", // cpanel2.js:727 cpanel2.js:728 cpanel2.js:728
  "Print to File", // cpanel2.js:728 cpanel2.js:902
  "Port", // cpanel2.js:729 cpanel2.js:820
  "Printer", // cpanel2.js:729
  "Local Port", // cpanel2.js:732 cpanel2.js:902 cpanel2.js:916
  "Type:", // cpanel2.js:733 mplayer.js:425
  "The manufacturer and model determine which printer to use.", // cpanel2.js:735
  "Select the manufacturer and model of your printer. If your printer came with an installation disk, click Have Disk. If your printer is not listed, consult your printer documentation for a compatible printer.", // cpanel2.js:736
  "Manufacturers:", // cpanel2.js:739 cpanel2.js:842
  "Printers:", // cpanel2.js:740 cpanel2.js:843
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
  "Print Test Page", // cpanel2.js:766 cpanel2.js:890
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
  "Test Page", // cpanel2.js:782 cpanel2.js:890
  "A test page is now being sent to the printer. Depending on the speed of your printer, it may take a minute or two before the page is printed.", // cpanel2.js:783
  "The test page briefly demonstrates the printer's ability to print graphics and text, and it provides technical information about the printer driver.", // cpanel2.js:783
  "Troubleshoot", // cpanel2.js:784 cpanel2.js:784
  "Printers Folder", // cpanel2.js:799
  "There was an error writing to {0} for the document {1}: The device is not connected.", // cpanel2.js:799
  "Do you want to retry or cancel the job?", // cpanel2.js:799
  "Retry", // cpanel2.js:800 shell.js:722 shell.js:723
  "&Printer", // cpanel2.js:811
  "&Document", // cpanel2.js:812
  "&Pause", // cpanel2.js:812 defrag.js:242 hypertrm.js:213
  "&Resume", // cpanel2.js:812 defrag.js:242 hypertrm.js:214
  "Res&tart", // cpanel2.js:813
  "&Cancel", // cpanel2.js:813
  "Document Name", // cpanel2.js:820
  "Owner", // cpanel2.js:820
  "Submitted", // cpanel2.js:820
  "Error - Printing", // cpanel2.js:825
  "1 KB", // cpanel2.js:825
  "{0} document(s) in queue", // cpanel2.js:826
  "Add Printer Driver Wizard", // cpanel2.js:835
  "Welcome to the Add Printer Driver Wizard", // cpanel2.js:836
  "This wizard helps you install a printer driver.", // cpanel2.js:837
  "Printer Driver Selection", // cpanel2.js:839
  "Select the manufacturer and model of your printer.", // cpanel2.js:839
  "Completing the Add Printer Driver Wizard", // cpanel2.js:846
  "You have successfully completed the Add Printer Driver Wizard. You specified the following printer driver settings:", // cpanel2.js:847
  "Manufacturer:\tGeneric", // cpanel2.js:847
  "Model:\tGeneric / Text Only", // cpanel2.js:847
  "{0} Printing Preferences", // cpanel2.js:853
  "Orientation", // cpanel2.js:856 cpanel2.js:1038
  "Portrait", // cpanel2.js:856 cpanel2.js:1038
  "Landscape", // cpanel2.js:856 cpanel2.js:1038
  "Page Order", // cpanel2.js:857
  "Front to Back", // cpanel2.js:857
  "Back to Front", // cpanel2.js:857
  "Pages Per Sheet:", // cpanel2.js:858
  "Letter", // cpanel2.js:860 cpanel2.js:864 cpanel2.js:1035
  "Generic / Text Only Advanced Options", // cpanel2.js:861
  "Paper/Output", // cpanel2.js:863
  "Paper Size:", // cpanel2.js:864
  "Legal", // cpanel2.js:864 cpanel2.js:1035
  "B5 (JIS)", // cpanel2.js:864
  "Executive", // cpanel2.js:864
  "Copy Count:", // cpanel2.js:865
  "Paper/Quality", // cpanel2.js:868
  "Tray Selection", // cpanel2.js:869
  "Paper Source:", // cpanel2.js:870
  "Automatically Select", // cpanel2.js:870 cpanel2.js:1036
  "Location:", // cpanel2.js:884 mplayer.js:424
  "Comment:", // cpanel2.js:885
  "Model:\t{0}", // cpanel2.js:887
  "Features", // cpanel2.js:888
  "Colour: No", // cpanel2.js:889
  "Double-sided: No", // cpanel2.js:889
  "Staple: No", // cpanel2.js:889
  "Speed: Unknown", // cpanel2.js:889
  "Maximum resolution: Unknown", // cpanel2.js:889
  "Printing Preferences...", // cpanel2.js:890
  "Sharing", // cpanel2.js:892
  "You can share this printer with other users on your network. To enable sharing for this printer, click Shared as.", // cpanel2.js:894
  "Not shared", // cpanel2.js:895
  "Shared as:", // cpanel2.js:895
  "Ports", // cpanel2.js:898
  "Print to the following port(s). Documents will print to the first free checked port.", // cpanel2.js:900
  "Add Port...", // cpanel2.js:915
  "Standard TCP/IP Port", // cpanel2.js:916
  "Printer Ports", // cpanel2.js:917 cpanel2.js:935 cpanel2.js:936
  "Available port types:", // cpanel2.js:918
  "Add Standard TCP/IP Printer Port Wizard", // cpanel2.js:921
  "Port Name", // cpanel2.js:923 cpanel2.js:929
  "Enter a port name:", // cpanel2.js:924
  "The port already exists.", // cpanel2.js:929
  "Delete Port", // cpanel2.js:933
  "The requested resource is in use.", // cpanel2.js:935
  "Are you sure you want to delete this port?", // cpanel2.js:936
  "Configure Port...", // cpanel2.js:940
  "Configure LPT Port", // cpanel2.js:944
  "Timeout (seconds)", // cpanel2.js:945
  "Transmission Retry:", // cpanel2.js:946
  "Port Settings", // cpanel2.js:950 hypertrm.js:554
  "Bits per second:", // cpanel2.js:952 hypertrm.js:561
  "Data bits:", // cpanel2.js:953 hypertrm.js:561
  "Parity:", // cpanel2.js:953 hypertrm.js:561
  "Even", // cpanel2.js:953 hypertrm.js:557
  "Odd", // cpanel2.js:953 hypertrm.js:557
  "Mark", // cpanel2.js:953 hypertrm.js:557
  "Stop bits:", // cpanel2.js:954 hypertrm.js:562
  "Flow control:", // cpanel2.js:954 hypertrm.js:562
  "Xon / Xoff", // cpanel2.js:954 hypertrm.js:559
  "There is nothing to configure for this port.", // cpanel2.js:958
  "Always available", // cpanel2.js:962
  "Available from", // cpanel2.js:962
  "Priority:", // cpanel2.js:964
  "Driver:", // cpanel2.js:965
  "New Driver...", // cpanel2.js:965
  "Spool print documents so program finishes printing faster", // cpanel2.js:967
  "Print directly to the printer", // cpanel2.js:968
  "A printer named {0} already exists.", // cpanel2.js:973
  "Select Printer", // cpanel2.js:990
  "Status:\t{0}", // cpanel2.js:1003
  "Comment:\t{0}", // cpanel2.js:1003
  "Print to file", // cpanel2.js:1008
  "Find Printer...", // cpanel2.js:1010
  "Find Printers", // cpanel2.js:1010
  "The computer is not connected to a network.", // cpanel2.js:1010
  "Page Range", // cpanel2.js:1013
  "Selection", // cpanel2.js:1014
  "Current Page", // cpanel2.js:1014
  "Pages:", // cpanel2.js:1014
  "Enter either a single page number or a single page range. For example, 5-12", // cpanel2.js:1016
  "Number of copies:", // cpanel2.js:1018
  "Collate", // cpanel2.js:1019
  "Page Setup", // cpanel2.js:1031
  "Paper", // cpanel2.js:1034
  "Source:", // cpanel2.js:1036
  "Margins (millimeters)", // cpanel2.js:1039
  "Top:", // cpanel2.js:1041
  "Bottom:", // cpanel2.js:1041
  "Header:", // cpanel2.js:1043
  "Footer:", // cpanel2.js:1043
  "Page &p", // cpanel2.js:1043
  "Printer...", // cpanel2.js:1045
  "Local Area Connection", // cpanel2.js:1057
  "Network cable unplugged", // cpanel2.js:1060
  "Make New Connection", // cpanel2.js:1063
  "Connects to another computer, to the Internet, or to a private network.", // cpanel2.js:1064
  "LAN Connection", // cpanel2.js:1066
  "Type: LAN Connection", // cpanel2.js:1066
  "Stat&us", // cpanel2.js:1068
  "En&able", // cpanel2.js:1068
  "Disa&ble", // cpanel2.js:1068
  "Connection name:", // cpanel2.js:1078
  "A connection name cannot contain any of the following characters:", // cpanel2.js:1082
  "Connect using:", // cpanel2.js:1090 hypertrm.js:514
  "PCI bus 0, device 9, function 0", // cpanel2.js:1092
  "Components checked are used by this connection:", // cpanel2.js:1093
  "Client for Citrouille Networks", // cpanel2.js:1095
  "Allows your computer to access resources on a Citrouille network.", // cpanel2.js:1095
  "File and Printer Sharing for Citrouille Networks", // cpanel2.js:1096
  "Allows other computers to access resources on your computer using a Citrouille network.", // cpanel2.js:1096
  "Internet Protocol (TCP/IP)", // cpanel2.js:1097
  "Transmission Control Protocol/Internet Protocol. The default wide area network protocol that provides communication across diverse interconnected networks.", // cpanel2.js:1097
  "Install...", // cpanel2.js:1108
  "Select Network Component Type", // cpanel2.js:1108
  "All the network components on this machine are installed.", // cpanel2.js:1108
  "Show icon in taskbar when connected", // cpanel2.js:1111
  "Advanced TCP/IP Settings", // cpanel2.js:1118
  "IP Settings", // cpanel2.js:1120
  "IP addresses", // cpanel2.js:1121
  "IP address", // cpanel2.js:1122
  "Subnet mask", // cpanel2.js:1122
  "DHCP Enabled", // cpanel2.js:1122
  "Default gateways:", // cpanel2.js:1124
  "Gateway", // cpanel2.js:1125
  "Metric", // cpanel2.js:1125 regional.js:391
  "Automatic metric", // cpanel2.js:1127
  "DNS server addresses, in order of use:", // cpanel2.js:1129
  "The following three settings are applied to all connections with TCP/IP enabled. For resolution of unqualified names:", // cpanel2.js:1131
  "Append primary and connection specific DNS suffixes", // cpanel2.js:1132
  "Register this connection's addresses in DNS", // cpanel2.js:1133
  "Use this connection's DNS suffix in DNS registration", // cpanel2.js:1134
  "WINS addresses, in order of use:", // cpanel2.js:1136
  "Enable LMHOSTS lookup", // cpanel2.js:1138
  "NetBIOS setting", // cpanel2.js:1139
  "Default: Use NetBIOS setting from the DHCP server", // cpanel2.js:1140
  "Enable NetBIOS over TCP/IP", // cpanel2.js:1140
  "Disable NetBIOS over TCP/IP", // cpanel2.js:1141
  "Optional settings:", // cpanel2.js:1143
  "IP security", // cpanel2.js:1144
  "TCP/IP filtering", // cpanel2.js:1144
  "Internet Protocol (TCP/IP) Properties", // cpanel2.js:1150
  "You can get IP settings assigned automatically if your network supports this capability. Otherwise, you need to ask your network administrator for the appropriate IP settings.", // cpanel2.js:1153
  "Obtain an IP address automatically", // cpanel2.js:1154
  "Use the following IP address:", // cpanel2.js:1154
  "IP address:", // cpanel2.js:1157
  "Subnet mask:", // cpanel2.js:1157
  "Default gateway:", // cpanel2.js:1157
  "Obtain DNS server address automatically", // cpanel2.js:1159
  "Use the following DNS server addresses:", // cpanel2.js:1159
  "Preferred DNS server:", // cpanel2.js:1162
  "Alternate DNS server:", // cpanel2.js:1162
  "TCP/IP Error", // cpanel2.js:1175
  "You must enter an IP address.", // cpanel2.js:1175
  "Network Connection Wizard", // cpanel2.js:1181 cpanel2.js:1198
  "Welcome to the Network Connection Wizard", // cpanel2.js:1182
  "Using this wizard you can create a connection to other computers and networks, enabling applications such as e-mail, Web browsing, file sharing, and printing.", // cpanel2.js:1183
  "Network Connection Type", // cpanel2.js:1185
  "You can choose the type of network connection you want to create, based on your network configuration and your networking needs.", // cpanel2.js:1185
  "Dial-up to private network", // cpanel2.js:1187
  "Connect using my phone line (modem or ISDN).", // cpanel2.js:1187
  "Dial-up to the Internet", // cpanel2.js:1188
  "Connect to the Internet through a phone line (modem or ISDN).", // cpanel2.js:1188
  "Connect to a private network through the Internet", // cpanel2.js:1189
  "Create a Virtual Private Network (VPN) connection or 'tunnel' through the Internet.", // cpanel2.js:1189
  "Accept incoming connections", // cpanel2.js:1190
  "Let other computers connect to mine by phone line, the Internet, or direct cable.", // cpanel2.js:1190
  "Connect directly to another computer", // cpanel2.js:1191
  "Connect using my serial, parallel, or infrared port.", // cpanel2.js:1191
  "There is no modem installed on this computer. To install a modem, open Phone and Modem Options in Control Panel.", // cpanel2.js:1199
  "Select a Device", // cpanel2.js:1202
  "This is the device that will be used to make the connection.", // cpanel2.js:1202
  "Select a device:", // cpanel2.js:1203
  "Direct Parallel (LPT1)", // cpanel2.js:1204
  "Communications cable between two computers (COM1)", // cpanel2.js:1204
  "Completing the Network Connection Wizard", // cpanel2.js:1206
  "The connection needs a cable between this computer and the other one before it can be used.", // cpanel2.js:1207
  "Weekly", // cpanel2.js:1218
  "Monthly", // cpanel2.js:1218
  "One time only", // cpanel2.js:1218
  "When my computer starts", // cpanel2.js:1218
  "When I log on", // cpanel2.js:1219
  "Add Scheduled Task", // cpanel2.js:1221
  "Starts the Scheduled Task Wizard.", // cpanel2.js:1222
  "Schedule: {0}", // cpanel2.js:1225
  "Next Run Time: {0}", // cpanel2.js:1225
  "Last Run Time: {0}", // cpanel2.js:1225
  "&Run", // cpanel2.js:1228
  "&End Task", // cpanel2.js:1228
  "Are you sure you want to send \"{0}\" to the Recycle Bin?", // cpanel2.js:1230
  "Run at system startup", // cpanel2.js:1238
  "Run at user logon", // cpanel2.js:1239
  "At {0} {1}, starting {2}", // cpanel2.js:1240
  "every day", // cpanel2.js:1240
  "every week", // cpanel2.js:1240
  "every month", // cpanel2.js:1240
  "At system startup", // cpanel2.js:1295
  "At logon", // cpanel2.js:1296
  "Could not start", // cpanel2.js:1303
  "Scheduled Task Wizard", // cpanel2.js:1341 cpanel2.js:1345 cpanel2.js:1354
  "Welcome to the Scheduled Task Wizard", // cpanel2.js:1342
  "This wizard helps you schedule a task for Citrouille to perform, such as running a program at a time that is convenient for you.", // cpanel2.js:1343
  "Click Next to continue.", // cpanel2.js:1343
  "Click the program you want Citrouille to run.", // cpanel2.js:1345
  "To see more programs, click Browse.", // cpanel2.js:1346
  "Application", // cpanel2.js:1347 fs.js:892
  "Type a name for this task.", // cpanel2.js:1354
  "Perform this task:", // cpanel2.js:1356
  "You must type a name for the task.", // cpanel2.js:1359
  "Select the time and day you want this task to start.", // cpanel2.js:1362
  "Start time:", // cpanel2.js:1364 cpanel2.js:1427
  "Start date:", // cpanel2.js:1365 cpanel2.js:1428
  "Enter the name and password of a user. The task will run as if it were started by that user.", // cpanel2.js:1367
  "Enter the user name:", // cpanel2.js:1369
  "Enter the password:", // cpanel2.js:1372
  "Confirm password:", // cpanel2.js:1373 cpanel2.js:1415
  "If a password is not entered, scheduled tasks might not run.", // cpanel2.js:1374
  "The passwords you typed do not match.", // cpanel2.js:1375 cpanel2.js:1417
  "You have successfully scheduled the following task:", // cpanel2.js:1376
  "Open advanced properties for this task when I click Finish.", // cpanel2.js:1379
  "Click Finish to add this task to your Tarte schedule.", // cpanel2.js:1380
  "Task", // cpanel2.js:1395 shell.js:1287
  "Run:", // cpanel2.js:1398
  "The file is not a program that can be scheduled.", // cpanel2.js:1403
  "Start in:", // cpanel2.js:1407
  "Comments:", // cpanel2.js:1408
  "Run as:", // cpanel2.js:1410
  "Set password...", // cpanel2.js:1410
  "Set Password", // cpanel2.js:1412 cpanel2.js:1417
  "Password:", // cpanel2.js:1415 cplfx.js:1810 cplfx.js:1896
  "The account information could not be set.", // cpanel2.js:1419
  "The specific error is:", // cpanel2.js:1419
  "0x8007052e: Logon failure: unknown user name or bad password.", // cpanel2.js:1419
  "Enabled (scheduled task runs at specified time)", // cpanel2.js:1424
  "Schedule", // cpanel2.js:1425
  "Schedule Task:", // cpanel2.js:1427
  "Scheduled Task Completed", // cpanel2.js:1430
  "Delete the task if it is not scheduled to run again.", // cpanel2.js:1431
  "Stop the task if it runs for:", // cpanel2.js:1432
  "hour(s)", // cpanel2.js:1432
  "Power Management", // cpanel2.js:1433
  "Don't start the task if the computer is running on batteries.", // cpanel2.js:1434
  "Installs and removes programs and Tarte components.", // cpanel2.js:1454
  "Add/Remove Hardware", // cpanel2.js:1455 help.js:1325
  "Installs, removes, and troubleshoots hardware.", // cpanel2.js:1455
  "Administrative Tools", // cpanel2.js:1456
  "Configures administrative settings for your computer.", // cpanel2.js:1456
  "Network and Dial-up Connections", // cpanel2.js:1458 help.js:1335
  "Connects to other computers, networks, and the Internet.", // cpanel2.js:1458
  "Adds, removes, and changes settings for printers.", // cpanel2.js:1460
  "Scheduled Tasks", // cpanel2.js:1462 help.js:1341
  "Schedules computer tasks to run automatically.", // cpanel2.js:1462
  "Global", // cpanel2.js:1483
  "Configure drives independently", // cpanel2.js:1486
  "Use one setting for all drives", // cpanel2.js:1486
  "Do not move files to the Recycle Bin. Remove files immediately when deleted.", // cpanel2.js:1489 cpanel2.js:1510
  "Maximum size of Recycle Bin (percent of each drive):", // cpanel2.js:1492
  "Display delete confirmation dialog", // cpanel2.js:1495
  "Maximum size of Recycle Bin (percent of drive):", // cpanel2.js:1513
  "Hard disk size:", // cpanel2.js:1517
  "Maximum size of Recycle Bin (MB):", // cpanel2.js:1517
  "Recycle Bin Properties", // cpanel2.js:1526
  "Brick", // cplfx.js:26 cplfx.js:155
  "Desert", // cplfx.js:27 cplfx.js:156
  "Eggplant", // cplfx.js:28 cplfx.js:157
  "High Contrast #1", // cplfx.js:29 cplfx.js:160
  "High Contrast #2", // cplfx.js:30 cplfx.js:163
  "High Contrast Black", // cplfx.js:31 cplfx.js:166
  "High Contrast White", // cplfx.js:32 cplfx.js:169
  "Lilac", // cplfx.js:33 cplfx.js:171
  "Maple", // cplfx.js:34 cplfx.js:172
  "Marine (high colour)", // cplfx.js:35 cplfx.js:173
  "Plum (high colour)", // cplfx.js:36 cplfx.js:174
  "Pumpkin (large)", // cplfx.js:37 cplfx.js:175
  "Rainy Day", // cplfx.js:38 cplfx.js:176
  "Red, White, and Blue (VGA)", // cplfx.js:39 cplfx.js:177
  "Rose", // cplfx.js:40 cplfx.js:179
  "Rose (large)", // cplfx.js:41 cplfx.js:178
  "Slate", // cplfx.js:42 cplfx.js:180
  "Spruce", // cplfx.js:43 cplfx.js:181
  "Storm (VGA)", // cplfx.js:44 cplfx.js:182
  "Tarte Classic", // cplfx.js:45 cplfx.js:187
  "Teal (VGA)", // cplfx.js:49 cplfx.js:183
  "Wheat", // cplfx.js:50 cplfx.js:184
  "High Contrast #1 (extra large)", // cplfx.js:158
  "High Contrast #1 (large)", // cplfx.js:159
  "High Contrast #2 (extra large)", // cplfx.js:161
  "High Contrast #2 (large)", // cplfx.js:162
  "High Contrast Black (extra large)", // cplfx.js:164
  "High Contrast White (extra large)", // cplfx.js:167
  "High Contrast White (large)", // cplfx.js:168
  "Lilac (large)", // cplfx.js:170
  "Tarte Classic (extra large)", // cplfx.js:185
  "Tarte Classic (large)", // cplfx.js:186
  "Tarte Standard (extra large)", // cplfx.js:188
  "Tarte Standard (large)", // cplfx.js:189
  "Small Fonts", // cplfx.js:192 cplfx.js:249
  "Microsoft Sans Serif", // cplfx.js:195
  "Times New Roman", // cplfx.js:195
  "Item:", // cplfx.js:407
  "Colour 1:", // cplfx.js:408
  "Colour 2:", // cplfx.js:408
  "Colour:", // cplfx.js:436 savers.js:184
  "Other...", // cplfx.js:747
  "Colour", // cplfx.js:760 savers.js:158 savers.js:187
  "Recycle Bin (full)", // cplfx.js:807
  "Recycle Bin (empty)", // cplfx.js:807
  "Change Icon", // cplfx.js:830
  "%SystemRoot%\\System\\shell32.dll", // cplfx.js:832
  "Current icon:", // cplfx.js:835
  "Change Icon...", // cplfx.js:863 hypertrm.js:615
  "Default Icon", // cplfx.js:870
  "Monitor Settings", // cplfx.js:975
  "Your desktop has been reconfigured. Do you want to keep these settings?", // cplfx.js:976
  "Reverting in {0} seconds.", // cplfx.js:980
  "The keyboard shortcut to turn on StickyKeys is to press the SHIFT key 5 times.", // cplfx.js:1128
  "The keyboard shortcut to turn on FilterKeys is to hold down the right SHIFT key for 8 seconds.", // cplfx.js:1129
  "The keyboard shortcut to turn on ToggleKeys is to hold down the NUM LOCK key for 5 seconds.", // cplfx.js:1130
  "The keyboard shortcut to turn on High Contrast is to press left ALT, left SHIFT, and PRINT SCREEN at the same time.", // cplfx.js:1131
  "The keyboard shortcut to turn on MouseKeys is to press left ALT, left SHIFT, and NUM LOCK at the same time.", // cplfx.js:1132
  "You are about to turn on StickyKeys. StickyKeys lets you press the SHIFT, CTRL, or ALT key by pressing one key at a time.", // cplfx.js:1135
  "You are about to turn on FilterKeys. FilterKeys makes your keyboard ignore brief or repeated keystrokes and slows down the repeat rate.", // cplfx.js:1136
  "You are about to turn on ToggleKeys. ToggleKeys plays a tone when you press CAPS LOCK, NUM LOCK, or SCROLL LOCK.", // cplfx.js:1137
  "You are about to turn on High Contrast. High Contrast changes the colours and fonts on your screen to make them easier to read.", // cplfx.js:1138
  "You are about to turn on MouseKeys. MouseKeys lets you move the pointer with the numeric keypad.", // cplfx.js:1139
  "To keep StickyKeys on, click OK. To cancel StickyKeys, click Cancel. To change the settings for StickyKeys, click Settings.", // cplfx.js:1142
  "To keep FilterKeys on, click OK. To cancel FilterKeys, click Cancel. To change the settings for FilterKeys, click Settings.", // cplfx.js:1143
  "To keep ToggleKeys on, click OK. To cancel ToggleKeys, click Cancel. To change the settings for ToggleKeys, click Settings.", // cplfx.js:1144
  "To keep High Contrast on, click OK. To cancel High Contrast, click Cancel. To change the settings for High Contrast, click Settings.", // cplfx.js:1145
  "To keep MouseKeys on, click OK. To cancel MouseKeys, click Cancel. To change the settings for MouseKeys, click Settings.", // cplfx.js:1146
  "Keyboard shortcut", // cplfx.js:1192
  "Use shortcut", // cplfx.js:1194
  "Settings for StickyKeys", // cplfx.js:1199
  "The shortcut for StickyKeys is: Press the SHIFT key five times.", // cplfx.js:1200
  "Press modifier key twice to lock", // cplfx.js:1202
  "Turn StickyKeys off if two keys are pressed at once", // cplfx.js:1203
  "Make sounds when modifier key is pressed", // cplfx.js:1205
  "Show StickyKeys status on screen", // cplfx.js:1206
  "Settings for FilterKeys", // cplfx.js:1210
  "The shortcut for FilterKeys is: Hold down right SHIFT for eight seconds.", // cplfx.js:1212
  "Filter options", // cplfx.js:1213
  "Ignore repeated keystrokes", // cplfx.js:1214
  "Ignore quick keystrokes and slow down the repeat rate", // cplfx.js:1214
  "Click and type here to test FilterKeys settings:", // cplfx.js:1217
  "Beep when keys pressed or accepted", // cplfx.js:1220
  "Show FilterKey status on screen", // cplfx.js:1221
  "Advanced Settings for FilterKeys", // cplfx.js:1227 cplfx.js:1237
  "BounceKeys", // cplfx.js:1229
  "Ignore keystrokes repeated faster than:", // cplfx.js:1230
  "RepeatKeys", // cplfx.js:1239
  "No keyboard repeat", // cplfx.js:1240
  "Slow down keyboard repeat rates", // cplfx.js:1240
  "SlowKeys", // cplfx.js:1244
  "Keys must be held down for:", // cplfx.js:1245
  "Settings for ToggleKeys", // cplfx.js:1251
  "The shortcut for ToggleKeys is: Hold down NUM LOCK for five seconds.", // cplfx.js:1252
  "Settings for High Contrast", // cplfx.js:1256
  "The shortcut for High Contrast is: Press left ALT+left SHIFT+PRINT SCREEN.", // cplfx.js:1257
  "High Contrast appearance scheme", // cplfx.js:1258
  "Your current appearance scheme is:", // cplfx.js:1259
  "Settings for MouseKeys", // cplfx.js:1264
  "The shortcut for MouseKeys is: Press left ALT+left SHIFT+NUM LOCK.", // cplfx.js:1265
  "Pointer speed", // cplfx.js:1266
  "Top speed:", // cplfx.js:1267
  "Acceleration:", // cplfx.js:1268
  "Hold down Ctrl to speed up and Shift to slow down", // cplfx.js:1269
  "On", // cplfx.js:1270
  "Off", // cplfx.js:1270
  "Use MouseKeys when NUM LOCK is:", // cplfx.js:1271
  "Show MouseKey status on screen", // cplfx.js:1272
  "Settings for SerialKeys", // cplfx.js:1276
  "Serial port:", // cplfx.js:1277
  "Baud rate:", // cplfx.js:1278
  "Settings for SoundSentry", // cplfx.js:1482
  "Choose the visual warning:", // cplfx.js:1483
  "Flash active caption bar", // cplfx.js:1485
  "Flash active window", // cplfx.js:1485
  "Flash desktop", // cplfx.js:1486
  "AC power", // cplfx.js:1595
  "&Adjust Power Properties", // cplfx.js:1615
  "Citrouille Security", // cplfx.js:1711
  "Logon Information", // cplfx.js:1712
  "You are logged on as {0}.", // cplfx.js:1713
  "Logon Date: {0}", // cplfx.js:1714
  "Use the Task Manager to close an application that is not responding.", // cplfx.js:1715
  "Lock Computer", // cplfx.js:1717
  "Log Off...", // cplfx.js:1720
  "Shut Down...", // cplfx.js:1721
  "Change Password...", // cplfx.js:1722
  "Change Password", // cplfx.js:1732 cplfx.js:1743 cplfx.js:1747
  "{0} (this computer)", // cplfx.js:1735
  "Log on to:", // cplfx.js:1736
  "Old Password:", // cplfx.js:1736
  "New Password:", // cplfx.js:1736
  "Confirm New Password:", // cplfx.js:1736
  "The user name or old password is incorrect. Letters in passwords must be typed using the correct case.", // cplfx.js:1743
  "The passwords you typed do not match. Type the same password in both text boxes.", // cplfx.js:1747
  "Your password has been changed.", // cplfx.js:1753
  "Computer Locked", // cplfx.js:1791
  "This computer is in use and has been locked.", // cplfx.js:1795
  "Only {0} or an administrator can unlock this computer.", // cplfx.js:1796
  "Press Ctrl-Alt-Delete to unlock this computer.", // cplfx.js:1797
  "Unlock Computer", // cplfx.js:1804 cplfx.js:1817
  "This computer is in use and has been locked. Only {0} or an administrator can unlock this computer.", // cplfx.js:1807
  "The password is incorrect. Please retype your password. Letters in passwords must be typed using the correct case.", // cplfx.js:1818
  "The computer is locked. Only {0} or an administrator can unlock this computer.", // cplfx.js:1819
  "Please wait...", // cplfx.js:1861
  "Saving your settings...", // cplfx.js:1862
  "Welcome to Citrouille", // cplfx.js:1881
  "Press Ctrl-Alt-Delete to begin.", // cplfx.js:1884
  "Requiring users to press Ctrl-Alt-Delete before logging on helps keep your password secure.", // cplfx.js:1886
  "Log On to Citrouille", // cplfx.js:1893
  "Shutdown...", // cplfx.js:1902
  "Logon Message", // cplfx.js:1915
  "The system could not log you on. Make sure your User name and domain are correct, then type your password again. Letters in passwords must be typed using the correct case.", // cplfx.js:1919
  "Volume ({0})", // defrag.js:161
  "Volume size", // defrag.js:162
  "Cluster size", // defrag.js:163
  "Used space", // defrag.js:164
  "Free space", // defrag.js:165 defrag.js:296
  "Percent free space", // defrag.js:166
  "Volume fragmentation", // defrag.js:168
  "Total fragmentation", // defrag.js:169
  "File fragmentation", // defrag.js:170 defrag.js:173
  "Free space fragmentation", // defrag.js:171
  "Total files", // defrag.js:174
  "Average file size", // defrag.js:175
  "Total fragmented files", // defrag.js:176
  "Total excess fragments", // defrag.js:177
  "Average fragments per file", // defrag.js:178
  "Pagefile fragmentation", // defrag.js:180
  "Pagefile size", // defrag.js:181
  "Total fragments", // defrag.js:182
  "Directory fragmentation", // defrag.js:184
  "Total directories", // defrag.js:185
  "Fragmented directories", // defrag.js:186
  "Excess directory fragments", // defrag.js:187
  "&About Disk Defragmenter", // defrag.js:223
  "About Disk Defragmenter", // defrag.js:224
  "Citrouille Disk Defragmenter", // defrag.js:224
  "&Analyse", // defrag.js:240
  "&Defragment", // defrag.js:241
  "&Stop", // defrag.js:243 mplayer.js:129
  "&View Report", // defrag.js:244
  "Capacity", // defrag.js:271
  "Free Space", // defrag.js:271
  "% Free Space", // defrag.js:271
  "Estimated disk usage before defragmentation:", // defrag.js:277
  "Estimated disk usage after defragmentation:", // defrag.js:279
  "Analyse", // defrag.js:289
  "Defragment", // defrag.js:290 defrag.js:343 defrag.js:344
  "View Report", // defrag.js:293 defrag.js:343 defrag.js:344
  "Fragmented files", // defrag.js:296
  "Contiguous files", // defrag.js:296
  "System files", // defrag.js:296
  "Resume", // defrag.js:307
  "Analysing", // defrag.js:330 defrag.js:373
  "Analysed", // defrag.js:338
  "Analysis is complete for: ({0})", // defrag.js:342
  "You should defragment this volume.", // defrag.js:342
  "You do not need to defragment this volume.", // defrag.js:342
  "Defragmenting", // defrag.js:355 defrag.js:373
  "Defragmented", // defrag.js:368
  "Defragmentation is complete for: ({0}).", // defrag.js:369
  "Paused", // defrag.js:373 mplayer.js:452 mplayer.js:498
  "Analysis Report", // defrag.js:387
  "Defragmentation Report", // defrag.js:387
  "Volume information:", // defrag.js:389
  "Most fragmented files:", // defrag.js:392
  "Fragments", // defrag.js:396
  "File Size", // defrag.js:396
  "File name", // defrag.js:396
  "Report.txt", // defrag.js:402
  "Rearranges the files on a disk so that programs start faster", // defrag.js:431
  "There are no phone lines available.", // dialer.js:23
  "Phone Dialer", // dialer.js:109 dialer.js:244 dialer.js:259
  "&Connect", // dialer.js:112
  "&Hang Up", // dialer.js:131
  "&Speed Dial...", // dialer.js:138
  "&Connect Using...", // dialer.js:148
  "&Dialing Properties...", // dialer.js:149
  "Show &Log...", // dialer.js:151
  "&Log Calls", // dialer.js:152
  "&About Phone Dialer", // dialer.js:159
  "About Phone Dialer", // dialer.js:160
  "Citrouille Phone Dialer", // dialer.js:160
  "Number to dial:", // dialer.js:173
  "Dial", // dialer.js:177 hypertrm.js:590
  "Speed dial", // dialer.js:190
  "To install a modem, open Phone and Modem Options in Control Panel.", // dialer.js:244
  "No phone line", // dialer.js:246
  "Dialing", // dialer.js:261 hypertrm.js:424
  "Dialing {0}...", // dialer.js:262
  "Using {0}.", // dialer.js:263
  "Hang Up", // dialer.js:264
  "Hung up", // dialer.js:264 dialer.js:266 dialer.js:268
  "Not answered", // dialer.js:269
  "The call was not answered.", // dialer.js:269
  "Program Speed Dial", // dialer.js:276
  "Enter a name and a number for speed dial button {0}:", // dialer.js:277
  "Number:", // dialer.js:280
  "Save and Dial", // dialer.js:284
  "Speed Dial", // dialer.js:296
  "Button", // dialer.js:298
  "Number to dial", // dialer.js:298
  "Connect Using", // dialer.js:317
  "Line used for calling:", // dialer.js:318
  "Dials phone numbers for you and keeps a log of the calls", // dialer.js:402
  "Downloaded Program Files", // diskcleanup.js:29
  "Downloaded Program Files are ActiveX controls and Java applets downloaded automatically from the Internet when you view certain pages. They are temporarily stored in the Downloaded Program Files folder on your hard disk.", // diskcleanup.js:30
  "Temporary Internet Files", // diskcleanup.js:31
  "The Temporary Internet Files folder contains Web pages stored on your hard disk for quick viewing. Your personalised settings for Web pages will be left intact.", // diskcleanup.js:32
  "The Recycle Bin contains files you have deleted from your computer. These files are not permanently removed until you empty the Recycle Bin.", // diskcleanup.js:34
  "Temporary files", // diskcleanup.js:35
  "Programs sometimes store temporary information in a TEMP folder. Before a program exits, it usually deletes this information. You can safely delete temporary files that have not been modified in over a week.", // diskcleanup.js:36
  "Disk Cleanup Drive Selection", // diskcleanup.js:77
  "Select the drive you want to clean up.", // diskcleanup.js:78
  "Drives:", // diskcleanup.js:79
  "Disk Cleanup", // diskcleanup.js:98 diskcleanup.js:132 diskcleanup.js:187
  "Disk Cleanup is calculating how much space you will be able to free on ({0}). This may take a few minutes to complete.", // diskcleanup.js:99
  "Scanning: {0}", // diskcleanup.js:100 diskcleanup.js:107
  "You can use Disk Cleanup to free up to {0} of disk space on ({1}).", // diskcleanup.js:127
  "Disk Cleanup for ({0})", // diskcleanup.js:129
  "Files to delete:", // diskcleanup.js:134
  "Total amount of disk space you gain:", // diskcleanup.js:148
  "View Files", // diskcleanup.js:153
  "More Options", // diskcleanup.js:157
  "Tarte components", // diskcleanup.js:158
  "You can free more disk space by removing optional Tarte components that you do not use.", // diskcleanup.js:159
  "Clean up...", // diskcleanup.js:160 diskcleanup.js:163
  "Installed programs", // diskcleanup.js:161
  "You can free more disk space by removing programs that you no longer use.", // diskcleanup.js:162
  "Are you sure you want to perform these actions?", // diskcleanup.js:187
  "Disk Cleanup is cleaning up unnecessary files on ({0}). This may take several minutes to complete.", // diskcleanup.js:201
  "Frees space on your hard disk by removing files you do not need", // diskcleanup.js:233
  "Version 2.30", // fontview.js:21
  "© 1999 {0}. All Rights Reserved.", // fontview.js:21
  "Version 1.00", // fontview.js:22
  "© 2000 {0}. All Rights Reserved.", // fontview.js:22 fontview.js:23 fontview.js:27
  "Version 2.82", // fontview.js:23 fontview.js:27 fontview.js:29
  "Version 2.35", // fontview.js:24 fontview.js:25 fontview.js:26
  "© 1996 {0}. All Rights Reserved.", // fontview.js:24 fontview.js:25 fontview.js:28
  "© 1991 {0}. All Rights Reserved.", // fontview.js:26
  "Version 2.00", // fontview.js:28 fontview.js:31 fontview.js:32
  "© 1998 {0}. All Rights Reserved.", // fontview.js:32
  "Version 1.55", // fontview.js:33
  "© 1992-1999 {0}. All Rights Reserved.", // fontview.js:33
  "Version 1.01", // fontview.js:34
  "© 1995 {0}. All Rights Reserved.", // fontview.js:35 fontview.js:37 fontview.js:39
  "Version 1.22", // fontview.js:36
  "Version 2.20", // fontview.js:37
  "Version 1.03", // fontview.js:38
  "© 1997 {0}. All Rights Reserved.", // fontview.js:38
  "Version 1.20", // fontview.js:39
  "TrueType", // fontview.js:41 fontview.js:101
  "OpenType", // fontview.js:41
  "Raster", // fontview.js:41
  "The quick brown fox jumps over the lazy dog. 1234567890", // fontview.js:44
  "The file {0} is not a valid font file.", // fontview.js:97
  "Typeface name:", // fontview.js:123
  "File size:", // fontview.js:124
  "Done", // fontview.js:129
  "Font Viewer", // fontview.js:130 fontview.js:148
  "Displays fonts", // fontview.js:151
  "3½ Floppy (A:)", // fs.js:25 shell.js:233 shell.js:788
  "Compact Disc (D:)", // fs.js:25
  "Local Disk ({0})", // fs.js:67
  "Audio CD ({0})", // fs.js:80
  "Error Deleting File or Folder", // fs.js:229
  "Error Renaming File or Folder", // fs.js:229
  "Error Moving File or Folder", // fs.js:230
  "Error Creating File or Folder", // fs.js:231
  "Error Restoring File or Folder", // fs.js:231
  "You must type a filename.", // fs.js:234
  "A filename cannot contain any of the following characters:", // fs.js:235
  "Cannot delete {0}: {1}", // fs.js:240
  "Cannot rename {0}: {1}", // fs.js:240
  "Cannot move {0}: {1}", // fs.js:240
  "Cannot copy {0}: {1}", // fs.js:241
  "Cannot create {0}: {1}", // fs.js:241
  "Cannot restore {0}: {1}", // fs.js:241
  "Make sure the disk is not full or write-protected and that the file is not currently in use.", // fs.js:245
  "It is being used by another person or program.", // fs.js:246
  "Close any programs that might be using the file and try again.", // fs.js:246
  "There is not enough free disk space.", // fs.js:248
  "Delete one or more files to free disk space, and then try again.", // fs.js:248
  "The destination folder is a subfolder of the source folder.", // fs.js:249
  "A file with the name you specified already exists. Specify a different file name.", // fs.js:250
  "&Undo {0}", // fs.js:347
  "New Text Document.txt", // fs.js:499
  "New Taperlettre Document.doc", // fs.js:500
  "Shortcut to {0}", // fs.js:831
  "Compiled HTML Help file", // fs.js:886
  "CT-DOS Batch File", // fs.js:888
  "Configuration Settings", // fs.js:889
  "Setup Information", // fs.js:891
  "Application Extension", // fs.js:893
  "Device Driver", // fs.js:894
  "System File", // fs.js:895
  "DAT File", // fs.js:896
  "Control Panel extension", // fs.js:897
  "Tarte Control", // fs.js:898
  "NLS File", // fs.js:899
  "EVT File", // fs.js:900
  "CT-DOS Application", // fs.js:902
  "Cursor", // fs.js:903 hypertrm.js:675
  "TrueType Font File", // fs.js:905
  "OpenType Font File", // fs.js:906
  "Font file", // fs.js:907
  "MP3 Audio", // fs.js:909
  "Video Clip", // fs.js:911
  "Movie Clip", // fs.js:912 fs.js:913
  "MP4 Video", // fs.js:914
  "WebM Video", // fs.js:915
  "Ogg Vorbis Audio", // fs.js:916
  "PNG Image", // fs.js:918
  "GIF Image", // fs.js:919
  "JPEG Image", // fs.js:920 fs.js:921
  "HyperTerminal Session", // fs.js:923
  "Address Book File", // fs.js:924
  "vCard File", // fs.js:925
  "File Folder", // fs.js:979
  "{0} File", // fs.js:1011
  "Introducing Citrouille Tarte 2000", // help.js:1314
  "Files and folders", // help.js:1315
  "Games", // help.js:1318 extra.txt
  "Minesweeper", // help.js:1318 minesweeper.js:81 minesweeper.js:552
  "Solitaire", // help.js:1318 solitaire.js:66 solitaire.js:464
  "Entertainment", // help.js:1319 extra.txt
  "Narrator", // help.js:1321 narrator.js:301 narrator.js:306
  "On-Screen Keyboard", // help.js:1321 osk.js:156 osk.js:170
  "Utility Manager", // help.js:1321 utilman.js:113 utilman.js:184
  "Personalising your computer", // help.js:1322
  "Folder Options", // help.js:1329 shell.js:1922 shell.js:2076
  "Regional Options", // help.js:1339 regional.js:309 regional.js:463
  "Sounds and Multimedia", // help.js:1342 shell.js:2082
  "Citrouille Help", // help.js:1380 help.js:1451 help.js:1591
  "Cannot find the file {0}.", // help.js:1380
  "Show &Tabs", // help.js:1446
  "Hide &Tabs", // help.js:1446
  "&Back", // help.js:1447
  "&Forward", // help.js:1448
  "&Home", // help.js:1449
  "Hide", // help.js:1478 help.js:1715
  "Forward", // help.js:1480
  "Contents", // help.js:1495
  "Index", // help.js:1503
  "Type in the keyword to find:", // help.js:1504 help.js:1562
  "List Topics", // help.js:1564
  "Select topic to display:", // help.js:1567
  "No topics found.", // help.js:1591
  "Related Topics", // help.js:1696
  "Show", // help.js:1715
  "Auto detect", // hypertrm.js:31 hypertrm.js:58 hypertrm.js:426
  "Minitel", // hypertrm.js:31
  "Viewdata", // hypertrm.js:31
  "VT340+", // hypertrm.js:31
  "Xmodem", // hypertrm.js:32
  "1K Xmodem", // hypertrm.js:32
  "Ymodem", // hypertrm.js:32
  "Ymodem-G", // hypertrm.js:32
  "Zmodem", // hypertrm.js:32 hypertrm.js:719
  "Zmodem with Crash Recovery", // hypertrm.js:32
  "Kermit", // hypertrm.js:32
  "Direct to Com1", // hypertrm.js:49
  "Direct to Com2", // hypertrm.js:49
  "Untitled - HyperTerminal", // hypertrm.js:145
  "&Call", // hypertrm.js:151 hypertrm.js:199
  "&Transfer", // hypertrm.js:152
  "&New Connection", // hypertrm.js:168
  "HyperTerminal", // hypertrm.js:173 hypertrm.js:174 hypertrm.js:217
  "Prop&erties", // hypertrm.js:176
  "Paste to &Host", // hypertrm.js:184
  "&Disconnect", // hypertrm.js:200
  "&Wait for a Call", // hypertrm.js:202
  "&Stop Waiting", // hypertrm.js:203
  "&Send File...", // hypertrm.js:208
  "&Receive File...", // hypertrm.js:209
  "Capture &Text", // hypertrm.js:210
  "&Start...", // hypertrm.js:211
  "S&top", // hypertrm.js:212
  "Send Te&xt File...", // hypertrm.js:216
  "Capture to &Printer", // hypertrm.js:217
  "&About HyperTerminal", // hypertrm.js:224
  "About HyperTerminal", // hypertrm.js:225
  "Citrouille HyperTerminal", // hypertrm.js:225
  "Call", // hypertrm.js:260
  "Disconnect", // hypertrm.js:261
  "Send", // hypertrm.js:263 hypertrm.js:707 hypertrm.js:707
  "Receive", // hypertrm.js:264 hypertrm.js:710 hypertrm.js:710
  "Capture", // hypertrm.js:284
  "Print echo", // hypertrm.js:284
  "Connected {0}", // hypertrm.js:424
  "Waiting for a call", // hypertrm.js:424
  "Disconnected", // hypertrm.js:424
  "{0} - HyperTerminal", // hypertrm.js:433
  "Connection Description", // hypertrm.js:465
  "New Connection", // hypertrm.js:466
  "Enter a name and choose an icon for the connection:", // hypertrm.js:470
  "Icon:", // hypertrm.js:474
  "Country/region:", // hypertrm.js:513
  "Phone number:", // hypertrm.js:513 hypertrm.js:585
  "Connect To", // hypertrm.js:530 hypertrm.js:609
  "Enter details for the phone number that you want to dial:", // hypertrm.js:534
  "Com1", // hypertrm.js:547
  "Com2", // hypertrm.js:547
  "The modem's settings are changed in Phone and Modem Options in Control Panel.", // hypertrm.js:549
  "Connect", // hypertrm.js:580
  "Your location:", // hypertrm.js:587
  "Dialing Properties...", // hypertrm.js:588
  "Modify...", // hypertrm.js:597
  "Use country/region code and area code", // hypertrm.js:618
  "Redial on busy", // hypertrm.js:619
  "Function, arrow, and ctrl keys act as", // hypertrm.js:621
  "Terminal keys", // hypertrm.js:622
  "Windows keys", // hypertrm.js:622
  "Backspace key sends", // hypertrm.js:623
  "Ctrl+H", // hypertrm.js:624
  "Ctrl+H, Space, Ctrl+H", // hypertrm.js:624
  "Terminal Setup...", // hypertrm.js:626
  "Emulation:", // hypertrm.js:627
  "Telnet terminal ID:", // hypertrm.js:629
  "Backscroll buffer lines:", // hypertrm.js:632
  "Play sound when connecting or disconnecting", // hypertrm.js:633
  "Input Translation...", // hypertrm.js:634
  "Host Translation Setup", // hypertrm.js:635
  "The input translation of the host's character set is not in use.", // hypertrm.js:635
  "ASCII Setup...", // hypertrm.js:637
  "ASCII Setup", // hypertrm.js:651
  "ASCII Sending", // hypertrm.js:653
  "Send line ends with line feeds", // hypertrm.js:654
  "Echo typed characters locally", // hypertrm.js:655
  "Line delay:", // hypertrm.js:658
  "Character delay:", // hypertrm.js:659
  "ASCII Receiving", // hypertrm.js:660
  "Append line feeds to incoming line ends", // hypertrm.js:661
  "Force incoming data to 7-bit ASCII", // hypertrm.js:662
  "Wrap lines that exceed terminal width", // hypertrm.js:663
  "ANSI Terminal Setup", // hypertrm.js:673
  "Block", // hypertrm.js:676
  "Blink", // hypertrm.js:677
  "Send File", // hypertrm.js:707
  "{0} file send for {1}", // hypertrm.js:707
  "Sending:", // hypertrm.js:707
  "Receive File", // hypertrm.js:710
  "{0} file receive for {1}", // hypertrm.js:710
  "Storing as:", // hypertrm.js:710
  "Place the file on the computer that will receive it, and then choose a protocol.", // hypertrm.js:715
  "Place the file in a folder on this computer, and then choose a protocol.", // hypertrm.js:715
  "Filename:", // hypertrm.js:717
  "Place received file in the following folder:", // hypertrm.js:717
  "Protocol:", // hypertrm.js:721
  "Waiting", // hypertrm.js:731
  "Capture Text", // hypertrm.js:738 hypertrm.js:747
  "Start", // hypertrm.js:745 narrator.js:204 narrator.js:204
  "HyperTerminal sessions", // hypertrm.js:780 hypertrm.js:807
  "The file {0} is not a HyperTerminal connection.", // hypertrm.js:786
  "Do you want to save session {0}?", // hypertrm.js:798
  "You are currently connected. Do you want to disconnect now?", // hypertrm.js:814
  "You are currently connected. Are you sure you want to disconnect?", // hypertrm.js:828
  "Connects to other computers, Telnet sites, bulletin boards and online services", // hypertrm.js:910
  "Citrouille Magnifier", // magnify.js:344
  "Citrouille Magnifier is intended to provide a minimum level of functionality for users with slight visual impairments. Most users with visual impairments will need a magnification utility with higher functionality for daily use.", // magnify.js:346
  "Magnifier Settings", // magnify.js:373
  "Magnification level:", // magnify.js:375
  "Tracking", // magnify.js:378
  "Follow mouse cursor", // magnify.js:380
  "Follow keyboard focus", // magnify.js:381
  "Follow text editing", // magnify.js:382
  "Invert colours", // magnify.js:385
  "Start Minimised", // magnify.js:386
  "Show Magnifier", // magnify.js:387
  "Exit", // magnify.js:390 narrator.js:358 welcome.js:75
  "Enlarges part of the screen for people with low vision", // magnify.js:534
  "Active Des&ktop", // main.js:658
  "&Show Web Content", // main.js:659
  "Show Desktop &Icons", // main.js:660
  "&Lock Desktop Items", // main.js:664
  "S&ynchronise", // main.js:665
  "&Customise My Desktop...", // main.js:667
  "&New Desktop Item...", // main.js:668
  "The computer is not connected to the Internet.", // main.js:669
  "Links", // main.js:903
  "Cannot find '{0}'. Make sure the path or Internet address is correct.", // main.js:923
  "&Address", // main.js:928
  "&Links", // main.js:929
  "&Desktop", // main.js:930
  "&Quick Launch", // main.js:931
  "&New Toolbar...", // main.js:937
  "New Toolbar", // main.js:944 main.js:951
  "Choose a folder, or type an Internet address:", // main.js:945
  "Cannot find '{0}'.", // main.js:951
  "&Open Volume Controls", // main.js:986
  "&Adjust Audio Properties", // main.js:987
  "&Adjust Date/Time", // main.js:1011
  "E&xplore", // main.js:1024 shell.js:95 shell.js:110
  "S&earch...", // main.js:1025 shell.js:96 shell.js:111
  "&Toolbars", // main.js:1037
  "&Cascade Windows", // main.js:1039
  "Tile Windows &Horizontally", // main.js:1040
  "Tile Windows &Vertically", // main.js:1041
  "&Minimise All Windows", // main.js:1042
  "Tas&k Manager...", // main.js:1046
  "Taskbar and Start Menu Properties", // main.js:1058
  "Always on top", // main.js:1063
  "Show clock", // main.js:1063
  "Volume: muted", // main.js:1203
  "Volume: {0}%", // main.js:1204
  "Today: {0}", // main.js:1315
  "(Empty)", // main.js:1378 main.js:1380
  "&My Documents", // main.js:1407
  "&Programs", // main.js:1450
  "F&avourites", // main.js:1452
  "&Documents", // main.js:1454
  "&Settings", // main.js:1455 osk.js:174
  "&Control Panel", // main.js:1456
  "&Network and Dial-up Connections", // main.js:1457
  "&Printers", // main.js:1458
  "&Folder Options...", // main.js:1459
  "&Taskbar && Start Menu...", // main.js:1460
  "&Find", // main.js:1462
  "&Files or Folders...", // main.js:1463
  "&Computer...", // main.js:1465
  "&Run...", // main.js:1468
  "&Log Off Citrouille...", // main.js:1470
  "Sh&ut Down...", // main.js:1471
  "Run", // main.js:1506 main.js:1530 regional.js:34
  "Type the name of a program:", // main.js:1511
  "Cannot find \"{0}\".", // main.js:1530
  "Log off {0}", // main.js:1543
  "Ends your session, leaving the computer running on full power.", // main.js:1543
  "Shut down", // main.js:1544
  "Ends your session and shuts down Citrouille so that you can safely turn off power.", // main.js:1544
  "Restart", // main.js:1545
  "Ends your session, shuts down Citrouille, and starts Citrouille again.", // main.js:1545
  "Stand by", // main.js:1546
  "Maintains your session, keeping the computer running on low power with data still in memory.", // main.js:1546
  "Shut Down Citrouille", // main.js:1550
  "What do you want the computer to do?", // main.js:1557
  "Log Off Citrouille", // main.js:1586
  "Are you sure you want to log off?", // main.js:1586
  "It is now safe to turn off your computer.", // main.js:1609
  "Anonymous", // minesweeper.js:45 minesweeper.js:46 minesweeper.js:46
  "&Game", // minesweeper.js:84 solitaire.js:69
  "&Beginner", // minesweeper.js:107
  "&Intermediate", // minesweeper.js:107
  "&Expert", // minesweeper.js:107
  "&Custom...", // minesweeper.js:108
  "&Marks (?)", // minesweeper.js:110
  "Co&lour", // minesweeper.js:111
  "&Sound", // minesweeper.js:112
  "Best &Times...", // minesweeper.js:114
  "&About Minesweeper", // minesweeper.js:126
  "About Minesweeper", // minesweeper.js:127
  "Citrouille Minesweeper", // minesweeper.js:127
  "Custom Field", // minesweeper.js:491
  "Mines:", // minesweeper.js:502
  "Beginner:", // minesweeper.js:515
  "Intermediate:", // minesweeper.js:515
  "Expert:", // minesweeper.js:515
  "Fastest Mine Sweepers", // minesweeper.js:518
  "Reset Scores", // minesweeper.js:538
  "You have the fastest time for beginner level.", // minesweeper.js:546
  "You have the fastest time for intermediate level.", // minesweeper.js:547
  "You have the fastest time for expert level.", // minesweeper.js:548
  "Please enter your name.", // minesweeper.js:564
  "Clears a field of mines without setting one off", // minesweeper.js:624
  "Citrouille Media Player", // mplayer.js:54 mplayer.js:66 mplayer.js:303
  "&Play", // mplayer.js:59 mplayer.js:128 shell.js:164
  "F&avorites", // mplayer.js:60
  "&Go", // mplayer.js:61
  "&About Citrouille Media Player", // mplayer.js:65
  "About Citrouille Media Player", // mplayer.js:66
  "Open &URL...", // mplayer.js:97
  "Co&mpact", // mplayer.js:110
  "M&inimal", // mplayer.js:110
  "&Full Screen", // mplayer.js:111
  "Alt+Enter", // mplayer.js:111
  "S&tatistics", // mplayer.js:113
  "&Captions", // mplayer.js:114
  "&Always on Top", // mplayer.js:115
  "&Fit to Window", // mplayer.js:116
  "Pla&yback", // mplayer.js:119
  "&Auto Rewind", // mplayer.js:120
  "&Fast Forward", // mplayer.js:131
  "&Rewind", // mplayer.js:132
  "Pre&vious", // mplayer.js:134
  "&Next", // mplayer.js:135 mplayer.js:158
  "V&olume", // mplayer.js:137
  "&Up", // mplayer.js:138
  "&Down", // mplayer.js:139
  "&Mute", // mplayer.js:140
  "&Add to Favorites...", // mplayer.js:146
  "&Organize Favorites...", // mplayer.js:147
  "&Previous", // mplayer.js:157
  "Previous", // mplayer.js:186
  "Rewind", // mplayer.js:187 sndrec.js:240
  "Fast Forward", // mplayer.js:188 sndrec.js:241
  "Next", // mplayer.js:189
  "Invalid file format.", // mplayer.js:303 mplayer.js:310 mplayer.js:334
  "{0} - Citrouille Media Player", // mplayer.js:317
  "Media Files", // mplayer.js:331
  "Open URL", // mplayer.js:343 mplayer.js:350
  "The file {0} cannot be found.", // mplayer.js:366 shell.js:953
  "Organize Favorites", // mplayer.js:370
  "Duration:", // mplayer.js:425 mplayer.js:443
  "Copyright:", // mplayer.js:426 sndrec.js:571
  "No copyright information", // mplayer.js:426 sndrec.js:571
  "Statistics", // mplayer.js:442
  "State:", // mplayer.js:443
  "Position:", // mplayer.js:443 savers.js:147 sndrec.js:232
  "Picture size:", // mplayer.js:443
  "Volume:", // mplayer.js:443 shell.js:1504
  "Playback", // mplayer.js:446 mplayer.js:475
  "Playing", // mplayer.js:452 mplayer.js:498
  "Stopped", // mplayer.js:452 mplayer.js:498
  "No picture", // mplayer.js:455
  "Auto rewind", // mplayer.js:476
  "Repeat", // mplayer.js:477
  "Visualisation", // mplayer.js:479
  "Bars", // mplayer.js:480
  "Waves", // mplayer.js:480
  "Plays sound and video files", // mplayer.js:587
  "{0}, menu", // narrator.js:139 narrator.js:255 narrator.js:263
  "{0}, button", // narrator.js:140 narrator.js:141
  "{0}, check box, checked", // narrator.js:143
  "{0}, check box, not checked", // narrator.js:143
  "{0}, option button, selected", // narrator.js:144
  "{0}, option button, not selected", // narrator.js:144
  "{0}, edit box", // narrator.js:146
  "{0}, unavailable", // narrator.js:152
  "Active window, {0}", // narrator.js:161 narrator.js:175 narrator.js:220
  "Spacebar", // narrator.js:191 osk.js:550
  "Insert", // narrator.js:213 osk.js:107 osk.js:107
  "Narrator could not open.", // narrator.js:301
  "Citrouille Tarte 2000 could not start this program. Your computer may not have the required text-to-speech hardware or software required to use Narrator.", // narrator.js:301
  "Narrator is a text-to-speech utility for users who are blind or have low vision. It reads what is displayed on the screen: the active window, menu options and the text you type.", // narrator.js:308
  "Narrator is designed to work with Notepad, Taperlettre, Control Panel programs and the desktop, and may not read words aloud correctly in other programs. It is intended to provide a minimum level of functionality. Most users who are blind or have low vision will need a screen reader with higher functionality for daily use.", // narrator.js:308
  "Announce events on screen", // narrator.js:353
  "Read typed characters", // narrator.js:354
  "Move mouse pointer to the active item", // narrator.js:355
  "Start Narrator minimised", // narrator.js:356
  "Voice...", // narrator.js:359
  "Voice Settings", // narrator.js:375
  "Pitch", // narrator.js:377
  "Reads what is on the screen aloud", // narrator.js:399
  "On-Screen Keyboard is intended to provide a minimum level of functionality for users with mobility impairments. Most users with mobility impairments will need a utility program with higher functionality for daily use.", // osk.js:158
  "&Keyboard", // osk.js:173
  "Num", // osk.js:259
  "Caps", // osk.js:259
  "Scroll", // osk.js:259
  "Enhanced Keyboard", // osk.js:481
  "Standard Keyboard", // osk.js:482
  "Regular Layout", // osk.js:484
  "Block Layout", // osk.js:485
  "Always on Top", // osk.js:494
  "&Use Click Sound", // osk.js:496
  "&Typing Mode...", // osk.js:498
  "&About On-Screen Keyboard...", // osk.js:507
  "About On-Screen Keyboard", // osk.js:508
  "Citrouille On-Screen Keyboard", // osk.js:508
  "Typing Mode", // osk.js:519
  "Click to select", // osk.js:521
  "Hover to select", // osk.js:521
  "Joystick or key to select", // osk.js:521
  "Minimum time to hover:", // osk.js:524
  "Scanning interval:", // osk.js:527
  "Advanced Settings", // osk.js:543
  "Select with", // osk.js:545
  "Serial, parallel, or game port", // osk.js:547
  "Keyboard key:", // osk.js:547
  "Types with a keyboard shown on the screen", // osk.js:622
  "Mithalvan", // regional.js:25 rundean.js:16
  "Sithvan", // regional.js:25 rundean.js:17
  "Ungertre", // regional.js:25 rundean.js:18
  "Mithaltre", // regional.js:25 rundean.js:19
  "Sithtre", // regional.js:25 rundean.js:20
  "Ungerbruni", // regional.js:25 rundean.js:21
  "Mithalbruni", // regional.js:25 rundean.js:22
  "Sithbruni", // regional.js:25 rundean.js:23
  "Ungergull", // regional.js:26 rundean.js:24
  "Mithalgull", // regional.js:26 rundean.js:25
  "Sithgull", // regional.js:26 rundean.js:26
  "Ungervan", // regional.js:26 rundean.js:27
  "Mva", // regional.js:27
  "Sva", // regional.js:27
  "Utr", // regional.js:27
  "Mtr", // regional.js:27
  "Str", // regional.js:27
  "Ubr", // regional.js:27
  "Mbr", // regional.js:27
  "Sbr", // regional.js:27
  "Ugu", // regional.js:27
  "Mgu", // regional.js:27
  "Sgu", // regional.js:27
  "Uva", // regional.js:27
  "Pro", // regional.js:29
  "Def", // regional.js:29
  "Tri", // regional.js:29
  "Tet", // regional.js:29
  "Pem", // regional.js:29
  "Ekt", // regional.js:29
  "Ili", // regional.js:29
  "Luminario", // regional.js:32
  "Roriario", // regional.js:32
  "Atilario", // regional.js:32
  "Vinicio", // regional.js:32
  "Trenazio", // regional.js:32
  "Consario", // regional.js:32
  "Giovenale", // regional.js:32
  "Rundenio", // regional.js:32
  "Dositesio", // regional.js:32
  "Algescenzio", // regional.js:33
  "Silenario", // regional.js:33
  "Duttunario", // regional.js:33
  "Lum", // regional.js:34 regional.js:39
  "Ror", // regional.js:34 regional.js:39
  "Ati", // regional.js:34 regional.js:39
  "Vin", // regional.js:34 regional.js:39
  "Tre", // regional.js:34 regional.js:36 regional.js:39
  "Con", // regional.js:34 regional.js:39
  "Gio", // regional.js:34
  "Dos", // regional.js:34 regional.js:39
  "Alg", // regional.js:34 regional.js:39
  "Sil", // regional.js:34 regional.js:39
  "Dut", // regional.js:34
  "Odoritedì", // regional.js:35
  "Trenadì", // regional.js:35
  "Lisiadì", // regional.js:35
  "Aquilonedì", // regional.js:35
  "Goizedì", // regional.js:35
  "Lunedì", // regional.js:35
  "Soledì", // regional.js:35
  "Odo", // regional.js:36 regional.js:41
  "Lis", // regional.js:36
  "Aqu", // regional.js:36 regional.js:41
  "Goi", // regional.js:36 regional.js:41
  "Lun", // regional.js:36 regional.js:41
  "Sol", // regional.js:36 regional.js:41
  "Luminaire", // regional.js:37
  "Roriaire", // regional.js:37
  "Atilaire", // regional.js:37
  "Vinace", // regional.js:37
  "Trenace", // regional.js:37
  "Consaire", // regional.js:37
  "Juvenal", // regional.js:37
  "Rundane", // regional.js:37
  "Dosithée", // regional.js:37
  "Algescent", // regional.js:38
  "Silenaire", // regional.js:38
  "Ductunaire", // regional.js:38
  "Juv", // regional.js:39
  "Duc", // regional.js:39
  "Odoridi", // regional.js:40
  "Trenadi", // regional.js:40
  "Lysidi", // regional.js:40
  "Aquilondi", // regional.js:40
  "Goizédi", // regional.js:40
  "Lunedi", // regional.js:40
  "Soldi", // regional.js:40
  "Lys", // regional.js:41
  "Akasoran", // regional.js:70 regional.js:305
  "Akasora", // regional.js:70
  "Avansch", // regional.js:71
  "Avanta", // regional.js:71
  "Cunarian", // regional.js:72 regional.js:73
  "Cunaria", // regional.js:72
  "Dimuro", // regional.js:73
  "Fellnorian", // regional.js:74 regional.js:75
  "Fellnor", // regional.js:74
  "Nunattiavak", // regional.js:75 regional.js:77 regional.js:81
  "NÞ", // regional.js:75 regional.js:77 regional.js:81
  "Gweraeg", // regional.js:76 regional.js:77
  "Gwerinlur", // regional.js:76
  "Kagan", // regional.js:78
  "Kaganland", // regional.js:78
  "Kanish", // regional.js:79 regional.js:80 regional.js:81
  "Athanasia", // regional.js:79
  "Krenish", // regional.js:82
  "Krenland", // regional.js:82
  "KÞ", // regional.js:82
  "Swanish", // regional.js:83
  "Swanders", // regional.js:83
  "Voseni", // regional.js:84 regional.js:85
  "New Cona", // regional.js:84
  "Vosennac", // regional.js:85
  "Avansk (Avand)", // regional.js:94
  "Cunariano (Cunaria)", // regional.js:95
  "Cunariano (Dimuro)", // regional.js:96
  "Fellnorsk (Fellnor)", // regional.js:97
  "Fellnorsk (Nunattiavak)", // regional.js:98
  "Kagansch (Kaganland)", // regional.js:101
  "Kanish (Athanasia)", // regional.js:102
  "Kanish (Kanland)", // regional.js:103
  "Kanish (Nunattiavak)", // regional.js:104
  "Sƿanisc (Sƿanders)", // regional.js:106
  "Vosenais (Nouvelle Cona)", // regional.js:107
  "Vosenais (Vosennac)", // regional.js:108
  "Installed input locales", // regional.js:213
  "Input language", // regional.js:215
  "Keyboard layout/IME", // regional.js:215
  "Default input locale:  {0}", // regional.js:220
  "Cannot remove the only installed input locale.", // regional.js:225
  "Properties...", // regional.js:231
  "Input Locale Properties", // regional.js:233
  "Input locale:  {0}", // regional.js:233
  "Keyboard layout/IME:  {0}", // regional.js:233
  "Hot keys for input locales", // regional.js:239
  "Key sequence", // regional.js:240
  "Switch between input locales", // regional.js:240
  "Left Alt+Shift", // regional.js:240
  "Change Key Sequence...", // regional.js:243
  "Change Key Sequence", // regional.js:244
  "Switch input locales", // regional.js:246
  "Ctrl", // regional.js:247
  "Left Alt", // regional.js:247
  "+ Shift", // regional.js:248
  "Enable indicator on taskbar", // regional.js:251
  "Keyboard layout: {0}", // regional.js:266
  "&Show the Indicator", // regional.js:278
  "Add Input Locale", // regional.js:292 regional.js:298
  "Input locale:", // regional.js:293
  "Keyboard layout/IME:", // regional.js:295
  "Same as the input locale's language", // regional.js:296
  "This input locale is already installed.", // regional.js:298
  "Emasic", // regional.js:305
  "Krenish-Gwerinish Runes", // regional.js:305
  "Eastern (Curan letters)", // regional.js:305
  "Settings for the current user", // regional.js:311
  "Many programs support international settings for numbers, currencies, times, and dates. Set the locale in order to use the standard settings.", // regional.js:313
  "Your locale (location):", // regional.js:314
  "Menus and dialogs:", // regional.js:322
  "Change Regional Options", // regional.js:328 regional.js:448
  "You must log off or restart your computer for the new settings to take effect.", // regional.js:328
  "Language settings for the system", // regional.js:330
  "Your system is configured to read and write documents in multiple languages.", // regional.js:331
  "Set default...", // regional.js:340
  "Numbers", // regional.js:342
  "Currency", // regional.js:343
  "Appearance samples", // regional.js:380 regional.js:394 regional.js:406
  "Positive:", // regional.js:381 regional.js:395
  "Negative:", // regional.js:382 regional.js:396
  "Decimal symbol:", // regional.js:383 regional.js:400
  "No. of digits after decimal:", // regional.js:384 regional.js:401
  "Digit grouping symbol:", // regional.js:385 regional.js:402
  "Digit grouping:", // regional.js:386 regional.js:403
  "Negative sign symbol:", // regional.js:387
  "Negative number format:", // regional.js:388 regional.js:399
  "Display leading zeros:", // regional.js:389
  "List separator:", // regional.js:390
  "Measurement system:", // regional.js:391
  "Imperial", // regional.js:391
  "Currency symbol:", // regional.js:397
  "Position of currency symbol:", // regional.js:398
  "Time sample:", // regional.js:408
  "Time format:", // regional.js:410
  "Time separator:", // regional.js:411
  "PM symbol (morning):", // regional.js:412
  "MM symbol (afternoon):", // regional.js:413
  "Time format notation", // regional.js:415
  "h = hour   m = minute   s = second   t = PM or MM", // regional.js:415
  "h = 12 hour      H = 24 hour", // regional.js:415
  "hh, mm, ss = leading zero     h, m, s = no leading zero", // regional.js:415
  "Calendar", // regional.js:424
  "Calendar type:", // regional.js:425
  "Rundean calendar", // regional.js:425
  "When a two digit year is entered, interpret as a year between:", // regional.js:427
  "1930    and", // regional.js:428
  "Short date", // regional.js:429
  "Short date sample:", // regional.js:430
  "Short date format:", // regional.js:432
  "Date separator:", // regional.js:433
  "Long date", // regional.js:434
  "Long date sample:", // regional.js:435
  "Long date format:", // regional.js:437
  "Select System Locale", // regional.js:442
  "Select the appropriate locale to enable the corresponding code pages and fonts for programs that do not use Unicode.", // regional.js:443
  "You must restart your computer for the new settings to take effect.", // regional.js:448
  "Advanced Regional Options", // regional.js:453
  "Code page conversion tables", // regional.js:454
  "850 (OEM - Multilingual Curan letters)", // regional.js:456
  "932 (ANSI/OEM - Akasoran Shift-JIS)", // regional.js:456
  "1252 (ANSI - Curan letters)", // regional.js:456
  "Customises settings for the display of languages, numbers, times, and dates.", // regional.js:464
  "Protadag", // rundean.js:35
  "Pr", // rundean.js:35
  "Deftdag", // rundean.js:36
  "De", // rundean.js:36
  "Tritosdag", // rundean.js:37
  "Tr", // rundean.js:37
  "Tetardag", // rundean.js:38
  "Te", // rundean.js:38
  "Pempdag", // rundean.js:39
  "Pe", // rundean.js:39
  "Ektosdag", // rundean.js:40
  "Ek", // rundean.js:40
  "Iliosdag", // rundean.js:41
  "Il", // rundean.js:41
  "Starfield", // savers.js:26
  "Marquee", // savers.js:26
  "Settings for Starfield", // savers.js:133
  "Starfield density:", // savers.js:136
  "Warp speed:", // savers.js:138
  "Settings for Marquee", // savers.js:145
  "Random", // savers.js:148
  "Speed:", // savers.js:149
  "Background colour:", // savers.js:155
  "Choose...", // savers.js:157 savers.js:186
  "Text:", // savers.js:162
  "Format Text...", // savers.js:164
  "Auto&Play", // shell.js:92
  "Cop&y Disk...", // shell.js:98
  "E&ject", // shell.js:99
  "Form&at...", // shell.js:100
  "Mana&ge", // shell.js:112
  "&Find Target...", // shell.js:157
  "Open Wit&h...", // shell.js:179
  "Open Wit&h", // shell.js:187
  "&Choose Program...", // shell.js:190
  "Se&nd To", // shell.js:197
  "Sort &by Name", // shell.js:208
  "Desktop (create shortcut)", // shell.js:237
  "Location: {0}{1}{2}", // shell.js:647
  "Confirm Multiple File Delete", // shell.js:665
  "Are you sure you want to send these {0} items to the Recycle Bin?", // shell.js:667
  "Confirm Folder Delete", // shell.js:670
  "Are you sure you want to delete the folder '{0}' and all its contents?", // shell.js:671
  "Are you sure you want to remove the folder '{0}' and move all its contents to the Recycle Bin?", // shell.js:672
  "Are you sure you want to send '{0}' to the Recycle Bin?", // shell.js:676
  "'{0}' is too large for the Recycle Bin. Do you want to permanently delete it?", // shell.js:702
  "{0}\\ is not accessible.", // shell.js:721
  "Format {0}", // shell.js:748 shell.js:753 shell.js:771
  "Citrouille cannot format this drive. Quit any disk utilities or other programs that are using this drive, and make sure that no window is displaying the contents of the drive. Then try formatting again.", // shell.js:748
  "3.5\", 1.44MB, 512 bytes/sector", // shell.js:754
  "Default allocation size", // shell.js:756
  "Capacity:", // shell.js:759
  "File system", // shell.js:760
  "Allocation unit size", // shell.js:761
  "Volume label", // shell.js:762
  "Format options", // shell.js:764
  "Quick Format", // shell.js:766
  "WARNING: Formatting will erase ALL data on this disk.", // shell.js:771
  "To format the disk, click OK. To quit, click CANCEL.", // shell.js:771
  "Formatting {0}", // shell.js:777
  "Format Complete.", // shell.js:777
  "Copy Disk", // shell.js:787
  "Copy from:", // shell.js:794
  "Copy to:", // shell.js:795
  "Reading source disk...", // shell.js:801
  "Writing to destination disk...", // shell.js:803
  "Copy completed successfully.", // shell.js:804
  "Open With", // shell.js:819 shell.js:2053
  "Click the program you want to use to open the file '{0}'.", // shell.js:820
  "Choose the program you want to use:", // shell.js:824
  "Always use this program to open these files", // shell.js:829
  "Find Target", // shell.js:851
  "This shortcut does not point to a file.", // shell.js:851
  "New name:", // shell.js:873
  "Create Shortcut", // shell.js:924 shell.js:953
  "This wizard helps you to create shortcuts to local or network programs, files, folders, computers, or Internet addresses.", // shell.js:939
  "Type the location of the item:", // shell.js:941
  "Check the spelling and try again.", // shell.js:953
  "Type a name for this shortcut:", // shell.js:965
  "Customise This Folder", // shell.js:1002
  "Welcome to the Customise This Folder Wizard", // shell.js:1012
  "This wizard helps you change how the folder \"{0}\" looks when you open it.", // shell.js:1013
  "Choose what you want to change:", // shell.js:1018
  "Modify background picture", // shell.js:1022
  "Add folder comment", // shell.js:1024
  "Select a background picture for this folder:", // shell.js:1031
  "Type the comment you want to appear when the pointer rests on this folder:", // shell.js:1042
  "You have successfully completed the Customise This Folder Wizard.", // shell.js:1052
  "Local Hard Drives (C:)", // shell.js:1102
  "Search Results", // shell.js:1112
  "Search for Files and Folders", // shell.js:1127
  "Search for files or folders named:", // shell.js:1131
  "Containing text:", // shell.js:1133
  "Search Now", // shell.js:1137 wm.js:472
  "Open Containing &Folder", // shell.js:1155
  "Enter your search criteria to begin.", // shell.js:1177
  "Search Results{0}", // shell.js:1190
  "{0} file(s) found", // shell.js:1199
  "System Idle Process", // shell.js:1232
  "&New Task (Run...)", // shell.js:1259
  "E&xit Task Manager", // shell.js:1261
  "&Refresh Now", // shell.js:1263
  "Task Manager &Help Topics", // shell.js:1266
  "&About Task Manager", // shell.js:1268
  "About Task Manager", // shell.js:1269
  "Citrouille Task Manager", // shell.js:1269
  "End Task", // shell.js:1291
  "Switch To", // shell.js:1291
  "New Task...", // shell.js:1292
  "Processes", // shell.js:1295 shell.js:1419
  "Image Name", // shell.js:1296
  "Mem Usage", // shell.js:1296
  "End Process", // shell.js:1300
  "CPU Usage", // shell.js:1327
  "CPU Usage History", // shell.js:1327
  "MEM Usage", // shell.js:1328
  "Memory Usage History", // shell.js:1328
  "Totals", // shell.js:1332
  "Physical Memory (K)", // shell.js:1332
  "Commit Charge (K)", // shell.js:1332
  "Running", // shell.js:1346 utilman.js:115
  "Handles", // shell.js:1418
  "Threads", // shell.js:1418
  "Total", // shell.js:1420 shell.js:1422
  "Available", // shell.js:1420
  "System Cache", // shell.js:1421
  "Limit", // shell.js:1422
  "Peak", // shell.js:1422
  "Processes: {0}", // shell.js:1432
  "CPU Usage: {0}%", // shell.js:1433
  "Mem Usage: {0}K / {1}K", // shell.js:1434
  "Unable to Terminate Process", // shell.js:1457
  "This is a critical system process. Task Manager cannot end this process.", // shell.js:1457
  "Task Manager Warning", // shell.js:1461
  "WARNING: Terminating a process can cause undesired results including loss of data and system instability. The process will not be given the chance to save its state or data before it is terminated. Are you sure you want to terminate the process?", // shell.js:1461
  "Volume Control", // shell.js:1483 shell.js:1503
  "&Advanced Controls", // shell.js:1487
  "&About Volume Control", // shell.js:1494
  "About Volume Control", // shell.js:1495
  "Citrouille Volume Control", // shell.js:1495
  "Mute all", // shell.js:1513
  "Asterisk", // shell.js:1526
  "Critical Stop", // shell.js:1527
  "Default sound", // shell.js:1528
  "Exclamation", // shell.js:1529
  "Exit Citrouille", // shell.js:1530
  "New Mail Notification", // shell.js:1531
  "Start Citrouille", // shell.js:1532
  "Empty Recycle Bin", // shell.js:1534
  "Start Navigation", // shell.js:1535
  "Sounds and Multimedia Properties", // shell.js:1540
  "Sounds", // shell.js:1542 sndrec.js:403 sndrec.js:418
  "Sound Events", // shell.js:1546
  "Sound Volume", // shell.js:1562
  "Show volume control on the taskbar", // shell.js:1568
  "Date/Time Properties", // shell.js:1591
  "Date & Time", // shell.js:1594
  "Blank", // shell.js:1743
  "Display Properties", // shell.js:1777 shell.js:1817
  "Background", // shell.js:1779
  "Select a background picture as Wallpaper:", // shell.js:1781
  "This picture cannot be used as wallpaper.", // shell.js:1817
  "Tile", // shell.js:1823
  "Stretch", // shell.js:1823
  "Picture Display:", // shell.js:1827
  "Screen Saver", // shell.js:1832 shell.js:1835
  "Preview", // shell.js:1841
  "Wait:", // shell.js:1853
  "Energy saving features of monitor", // shell.js:1855
  "Power...", // shell.js:1856
  "To adjust the power settings for your monitor, click Power.", // shell.js:1857
  "These files are required for Citrouille to start and run properly.", // shell.js:1941
  "Are you sure you want to display them?", // shell.js:1941
  "Active Desktop", // shell.js:1954
  "Enable Web content on my desktop", // shell.js:1956
  "Use Tarte classic desktop", // shell.js:1956
  "Web View", // shell.js:1960
  "Enable Web content in folders", // shell.js:1961
  "Use Tarte classic folders", // shell.js:1961
  "Browse Folders", // shell.js:1964
  "Open each folder in the same window", // shell.js:1965
  "Open each folder in its own window", // shell.js:1965
  "Click items as follows", // shell.js:1968
  "Underline icon titles consistent with my browser", // shell.js:1972
  "Underline icon titles only when I point at them", // shell.js:1973
  "View", // shell.js:1989
  "Folder views", // shell.js:1990
  "You can set all of your folders to the same view.", // shell.js:1991
  "Like Current Folder", // shell.js:1993
  "Reset All Folders", // shell.js:1995
  "Advanced settings:", // shell.js:1997
  "Display the full path in the address bar", // shell.js:2001
  "Display the full path in title bar", // shell.js:2002
  "Hidden files and folders", // shell.js:2003
  "Do not show hidden files and folders", // shell.js:2006
  "Show hidden files and folders", // shell.js:2006
  "Hide file extensions for known file types", // shell.js:2008
  "Hide protected operating system files (Recommended)", // shell.js:2009
  "Show pop-up description for folder and desktop items", // shell.js:2010
  "File Types", // shell.js:2011 shell.js:2014
  "Registered file types:", // shell.js:2012
  "Extensions", // shell.js:2014
  "Details for '{0}' extension", // shell.js:2020 shell.js:2032
  "Opens with:  {0}", // shell.js:2033
  "Choose the program you want to use to open this file type:", // shell.js:2054
  "Sets the date and time on your computer.", // shell.js:2073
  "Changes the desktop background and the screen saver.", // shell.js:2075
  "Changes how folders open and what they show, and which program opens each type of file.", // shell.js:2077
  "Displays and manages the fonts on your computer.", // shell.js:2080
  "Assigns sounds to events and sets the sound volume.", // shell.js:2083
  "Mono", // sndrec.js:41
  "Stereo", // sndrec.js:41
  "PCM {0}, {1} Bit, {2}", // sndrec.js:42
  "Untitled - Sound Recorder", // sndrec.js:144
  "Effect&s", // sndrec.js:149
  "&About Sound Recorder", // sndrec.js:153
  "About Sound Recorder", // sndrec.js:154
  "Citrouille Sound Recorder", // sndrec.js:154
  "&Revert...", // sndrec.js:186
  "&Properties", // sndrec.js:187
  "&Paste Insert", // sndrec.js:196
  "Paste Mi&x", // sndrec.js:197
  "&Insert File...", // sndrec.js:198
  "&Mix with File...", // sndrec.js:199
  "Delete &Before Current Position", // sndrec.js:201
  "Delete &After Current Position", // sndrec.js:202
  "A&udio Properties", // sndrec.js:204
  "&Increase Volume (by 25%)", // sndrec.js:211
  "&Decrease Volume", // sndrec.js:212
  "I&ncrease Speed (by 100%)", // sndrec.js:214
  "D&ecrease Speed", // sndrec.js:215
  "&Add Echo", // sndrec.js:217
  "&Reverse", // sndrec.js:218
  "Length:", // sndrec.js:234 sndrec.js:571
  "Record", // sndrec.js:244
  "{0} - Sound Recorder", // sndrec.js:336
  "Sound Recorder cannot save a sound it cannot edit.", // sndrec.js:398
  "It is not a sound file.", // sndrec.js:421 sndrec.js:475 sndrec.js:478
  "Revert", // sndrec.js:442
  "Revert to the saved version of {0}?", // sndrec.js:442
  "Delete all the sound before the current position?", // sndrec.js:490
  "Delete all the sound after the current position?", // sndrec.js:490
  "There is no sound recording device.", // sndrec.js:500
  "To record sounds, your computer must be equipped with a microphone.", // sndrec.js:500
  "Data size:", // sndrec.js:572
  "Audio format:", // sndrec.js:573
  "Compressed {0}", // sndrec.js:573
  "Unknown", // sndrec.js:573
  "Format Conversion", // sndrec.js:578
  "Choose from:", // sndrec.js:580
  "All formats", // sndrec.js:581
  "Convert Now...", // sndrec.js:582
  "CD Quality", // sndrec.js:600
  "Radio Quality", // sndrec.js:600
  "Telephone Quality", // sndrec.js:600
  "{0}, {1} Bit, {2}   {3} kb/sec", // sndrec.js:606
  "Sound Selection", // sndrec.js:611
  "Format:", // sndrec.js:622
  "Attributes:", // sndrec.js:624
  "&Deal", // solitaire.js:89
  "De&ck...", // solitaire.js:92
  "&About Solitaire", // solitaire.js:105
  "About Solitaire", // solitaire.js:106
  "Citrouille Solitaire", // solitaire.js:106
  "Score: {0}", // solitaire.js:210
  "Time: {0}", // solitaire.js:211
  "Congratulations, you win!", // solitaire.js:464
  "Deal again?", // solitaire.js:464
  "Draw", // solitaire.js:598
  "Draw One", // solitaire.js:599
  "Draw Three", // solitaire.js:600
  "Scoring", // solitaire.js:601
  "Standard", // solitaire.js:602
  "Vegas", // solitaire.js:603
  "Timed game", // solitaire.js:614
  "Status bar", // solitaire.js:614
  "Outline dragging", // solitaire.js:614
  "Keep running score", // solitaire.js:615
  "Select Card Back", // solitaire.js:625
  "Plays a game of Klondike Solitaire", // solitaire.js:707
  "Do not show this message again", // utilman.js:92
  "Not running", // utilman.js:115
  "Start automatically when Citrouille starts", // utilman.js:128
  "Start automatically when Utility Manager starts", // utilman.js:130
  "Starts and stops the accessibility programs", // utilman.js:186
  "Register Now", // welcome.js:25
  "Register your copy of Citrouille Tarte 2000 with Citrouille Corporation for product support and news of updates.", // welcome.js:26
  "Discover Tarte", // welcome.js:28
  "Take a tour of Citrouille Tarte 2000, from the desktop and the Start menu to the programs that come with it.", // welcome.js:29
  "Connect to the Internet", // welcome.js:32
  "Set up this computer to connect to the Internet through a network or a modem.", // welcome.js:33
  "Getting Started with Citrouille Tarte", // welcome.js:48
  "Getting Started", // welcome.js:56 welcome.js:93
  "Show this screen at startup", // welcome.js:74
  "Registers your copy of Citrouille Tarte 2000, takes a tour of it and connects it to the Internet", // welcome.js:95
  "Minimise", // wm.js:86
  "Maximise", // wm.js:88
  "&Move", // wm.js:327 wm.js:337
  "&Restore", // wm.js:333
  "&Size", // wm.js:339
  "Mi&nimise", // wm.js:341
  "Ma&ximise", // wm.js:342
  "&Remove", // wm.js:804
  "Click here to begin.", // index.html
  "Keyboard layout: KN", // index.html
  "start|&Help", // extra.txt
  "New Bitmap Image.bmp", // extra.txt
  "New Wave Sound.wav", // extra.txt
  "Starting up...", // extra.txt
  "1979-2000   Citrouille Corporation", // extra.txt
  "Copyright ©", // extra.txt
  "minutes", // extra.txt
  "{0} minutes", // extra.txt
  "{0} seconds", // extra.txt
  "sol|&Undo", // extra.txt
  "sr|&Revert...", // extra.txt
  "dfrg|&Action", // extra.txt
  "bk|&View", // extra.txt
  "dfrg|&Stop", // extra.txt
  "Communications", // extra.txt
  "ht|&Font...", // extra.txt
  "wab|&Delete", // extra.txt
  "abl|&Send Mail", // extra.txt
  "wab|&Tools", // extra.txt
  "101 keys", // extra.txt
  "102 keys", // extra.txt
  "106 keys", // extra.txt
  "seconds", // extra.txt
  "Escape", // extra.txt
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
  "help:recycle",
  "help:find",
  "help:shortcuts",
  "help:calc",
  "help:minesweeper",
  "help:minefield",
  "help:solitaire",
  "help:soloptions",
  "help:magnify",
  "help:osk",
  "help:narrator",
  "help:utilman",
  "help:cmd",
  "help:paint",
  "help:imageview",
  "help:notepad",
  "help:sound",
  "help:soundedit",
  "help:cdplayer",
  "help:cdlist",
  "help:mplayer",
  "help:taperlettre",
  "help:taskmgr",
  "help:control",
  "help:display",
  "help:saver",
  "help:datetime",
  "help:sounds",
  "help:fonts",
  "help:fontview",
  "help:appearance",
  "help:effects",
  "help:settings",
  "help:mouse",
  "help:keyboard",
  "help:access",
  "help:power",
  "help:regional",
  "help:users",
  "help:system",
  "help:folderopts",
  "help:views",
  "help:startmenu",
  "help:draganddrop",
  "help:printers",
  "help:phone",
  "help:tasks",
  "help:hardware",
  "help:inet",
  "help:network",
  "help:addremove",
  "help:gamectl",
  "help:scanners",
  "help:offline",
  "help:taperruler",
  "help:tapobject",
  "help:cleanmgr",
  "help:defrag",
  "help:defragwin",
  "help:backup",
  "help:restore",
  "help:bkschedule",
  "help:erd",
  "help:charmap",
  "help:dialer",
  "help:hypertrm",
  "help:wab",
  null
];
