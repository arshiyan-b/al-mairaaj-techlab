# Al Mairaaj Tech Lab

Lessons, quizzes and coding tools for Computer Science, ICT and other computing subjects, at `techlab.almairaaj.com`. Students choose their exam board first, then their subject.

It is a separate React app, like `al-mairaaj-simulators`. It has no backend: quiz scores and code drafts stay in the student's browser.

## Run it

```bash
npm install
npm run dev     # development
npm test        # tools, syllabuses and lessons
npm run build   # makes dist/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/courses.js` | Boards, subjects and syllabuses, and which lessons cover each point |
| `src/content/lessons` | One text file for each lesson. See `docs/writing-lessons.md` |
| `src/data/tools.js` | The tools, and links to the simulators |
| `src/lib/pseudocode.js` | The Cambridge pseudocode interpreter |
| `src/lib/pearson.js` | The Pearson 4CP0 pseudocode interpreter, which also records each step |
| `src/pages/pearson` | The pages made for 4CP0: overview, playground, command set, past papers |
| `src/data/pearson*.js` | The playground's example programs, the command reference, and the past papers guide |
| `src/index.css` | The colours for both themes, and one for each exam board |
| `src/tools` | The screen for each tool |
| `src/pages` | The pages |

Everything under `/caie`, `/akueb` or `/pearson` shows that board only: its menus, search, tools and footer. `useBoard` in `src/ui/bits.jsx` decides, from the address. A tool that belongs to certain boards lists them in `src/data/tools.js`.

Python waits at `input()` with the help of a small service worker, `public/python-input-sw.js`. It needs HTTPS (or localhost). Without it, the tool asks for the inputs before running.

The pictures on cards are in `src/ui/Scene.jsx`, and `src/lib/scenes.js` picks one for each topic from the words in its title. They only run while on the screen. “Pause all movement” in the footer stops them and the background, and the site starts still on devices set to reduce motion.

The moving background is `src/ui/Background.jsx`. It is faint on lessons and tools, and students can pause it from the footer.

Addresses are `/board/subject/topic/lesson`, for example `/caie/o-level-computer-science/3-hardware/cpu`.

## Deploy

On the server:

```bash
cd /var/www
git clone https://github.com/arshiyan-b/al-mairaaj-techlab.git
cd al-mairaaj-techlab
npm ci && npm run build

cp docs/nginx.conf /etc/nginx/sites-available/techlab.almairaaj.com
ln -s /etc/nginx/sites-available/techlab.almairaaj.com /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
certbot --nginx -d techlab.almairaaj.com
```

To update it later: `git pull && npm ci && npm run build`.

Python runs in the browser with Pyodide. The build copies its files to `public/pyodide`, which isn't in git.
