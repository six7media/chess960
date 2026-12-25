# Third-party software and assets

Chess960 is free software under the GNU General Public License, version 3 or later (`LICENSE`).
It ships these third-party works:

| Component/asset | Exact version/source | License | Required notices/obligations | How satisfied |
|---|---|---|---|---|
| chessops (chess rules) | 0.15.1, npm; https://github.com/niklasf/chessops | GPL-3.0-or-later | Copyleft: the whole program is GPL; source offered with any public copy | Project licensed GPL-3.0-or-later; `LICENSE` shipped as `LICENSE.txt`; source offer tracked in `docs/OPEN-ITEMS.md` (`source`) |
| @badrap/result (used by chessops) | 0.3.1, npm | MIT | Copyright notice | This file |
| cburnett chess pieces | lichess-org/lila `public/piece/cburnett` at commit 8f16c305d51d | GPL-2.0-or-later (author: Colin M.L. Burnett) | Attribution, same licence family | This file; shipped as `NOTICES.txt` |
| Handjet font | @fontsource/handjet 5.3.1 (latin, weight 600) | OFL-1.1 | Licence and copyright with the font | This file; full text below |
| Overpass font | @fontsource/overpass 5.3.0 (latin, weights 400 and 700) | OFL-1.1 | Licence and copyright with the font | This file; full text below |
| The-Kupo-Nut style library CSS (`src/lib/`) | kit 0.9.1 | six7 Media's own work | none | n/a |

Build and test tools (Vite, TypeScript, ESLint, Vitest, Playwright, axe-core, Lighthouse CI) are not shipped.
The SBOM check (`python3 scripts/run_checks.py --only sbom`) lists every dependency.

## Font licence

Handjet: Copyright 2018 The Handjet Project Authors (https://github.com/rosettatype/Handjet/)

Overpass: Copyright 2021 The Overpass Project Authors (https://github.com/RedHatOfficial/Overpass)

Both are licensed under the SIL Open Font License, Version 1.1:

```text
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```
