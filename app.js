(() => {
const ITEMS = [
 // Original 11 (12 demos counting secondary button, or 11 distinct elements + secondary variant)
 {
 id: 'button', name: 'Button (Primary)', tag: 'anime-button', cat: 'data', orig: true,
 how: 'Click it. Press squashes, release inverts & fires ',
 html: '<anime-button data-demo="primary">Confirm</anime-button>',
 attrs: 'variant="primary | secondary", type="button | submit", disabled',
 events: 'click; call el.done() to land a check + glint',
 },
 {
 id: 'button-alt', file: 'button', name: 'Button (Secondary)', tag: 'anime-button', cat: 'data', orig: true,
 how: 'Quiet squash with three pink wedges at the corner.',
 html: '<anime-button variant="secondary">Cancel</anime-button>',
 attrs: 'variant="secondary", disabled',
 events: 'click',
 },
 {
 id: 'toggle', name: 'Toggle', tag: 'anime-toggle', cat: 'forms', orig: true,
 how: 'Flip it: 43 painted smear frames, tinted live to the current accent.',
 html: '<anime-toggle label="Notifications"></anime-toggle>',
 attrs: 'checked, disabled, label, name, value',
 events: 'change (read el.checked)',
 },
 {
 id: 'slider', name: 'Slider', tag: 'anime-slider', cat: 'forms', orig: true,
 how: 'Drag fast for cumulus; let go for a flying crescent.',
 html: '<anime-slider value="35" label="Volume"></anime-slider>',
 attrs: 'value, min, max, step, unit, label, name',
 events: 'input, change (read el.value)',
 },
 {
 id: 'checkbox', name: 'Checkbox', tag: 'anime-checkbox', cat: 'forms', orig: true,
 how: 'Tick it for crescents, crystal shards & dotted.',
 html: '<anime-checkbox>Remember me</anime-checkbox>',
 attrs: 'checked, disabled, name, value',
 events: 'change (read el.checked)',
 },
 {
 id: 'radio', name: 'Radio', tag: 'anime-radio', cat: 'forms', orig: true,
 how: 'Pick the other option for wedges, puffs & hollow.',
 html: '<anime-radio label="Plan"><option value="a" selected>Option A</option><option value="b">Option B</option></anime-radio>',
 attrs: 'label, name, disabled; child <option>s',
 events: 'change (read el.value)',
 },
 {
 id: 'input', name: 'Text Input', tag: 'anime-input', cat: 'forms', orig: true,
 how: 'Click it and type to kick up dust at the caret.',
 html: '<anime-input label="Text" placeholder="Type something"></anime-input>',
 attrs: 'type, value, placeholder, label, name, disabled',
 events: 'input, change (read el.value)',
 },
 {
 id: 'tabs', name: 'Tabs', tag: 'anime-tabs', cat: 'nav', orig: true,
 how: 'Pick another tab or use arrow keys.',
 html: '<anime-tabs label="Sections"><option>Home</option><option>Profile</option><option>Settings</option></anime-tabs>',
 attrs: 'label, selected; child <option>s',
 events: 'change (e.detail: index, value, label)',
 },
 {
 id: 'progress', name: 'Progress', tag: 'anime-progress', cat: 'overlay', orig: true, wide: true,
 how: 'Storm cloud & pebbles ride the edge; click to replay.',
 html: '<anime-progress demo label="Loading"></anime-progress>',
 attrs: 'label, demo',
 events: 'anime:done; call el.set(0..1) and el.reset()',
 },
 {
 id: 'rating', name: 'Rating', tag: 'anime-rating', cat: 'forms', orig: true,
 how: 'Give it five stars for an impact burst.',
 html: '<anime-rating label="Rating"></anime-rating>',
 attrs: 'value (0..5), label, name',
 events: 'change (read el.value)',
 },
 {
 id: 'toast', name: 'Toast', tag: 'anime-toast', cat: 'overlay', orig: true,
 how: 'Press Save to streak in with dust.',
 html: '<div class="inline-stack"><anime-button variant="secondary" data-demo="save">Save</anime-button><anime-toast></anime-toast></div>',
 attrs: 'duration (seconds, default 2.6)',
 events: 'Call el.show("Message") and el.hide()',
 },
 {
 id: 'tooltip', name: 'Tooltip', tag: 'anime-tooltip', cat: 'overlay', orig: true,
 how: 'Hover, focus, or tap the help button.',
 html: '<anime-tooltip text="Helpful hint!"></anime-tooltip>',
 attrs: 'text, label',
 events: 'Opens on hover/focus/tap; Escape closes',
 },

 // 25 New Components
 {
 id: 'select', name: 'Select', tag: 'anime-select', cat: 'forms', orig: false,
 how: 'Open the menu and pick an option for wedges.',
 html: '<anime-select label="Studio" placeholder="Choose studio"><option value="mappa">MAPPA</option><option value="bones">Studio Bones</option><option value="trigger">Trigger</option><option value="kyoto">Kyoto Animation</option></anime-select>',
 attrs: 'value, placeholder, label, name, disabled; child <option>s',
 events: 'change (e.detail: value, label, index)',
 },
 {
 id: 'textarea', name: 'Textarea', tag: 'anime-textarea', cat: 'forms', orig: false,
 how: 'Type to kick up dust; hit 40 chars for.',
 html: '<anime-textarea label="Notes" maxlength="40" placeholder="Max 40 chars..."></anime-textarea>',
 attrs: 'value, placeholder, maxlength, rows, label, name, disabled',
 events: 'input, change (read el.value)',
 },
 {
 id: 'number', name: 'Number Stepper', tag: 'anime-number', cat: 'forms', orig: false,
 how: 'Click − / + to pop digits; hit 0 or 5 for.',
 html: '<anime-number value="2" min="0" max="5" label="Frames"></anime-number>',
 attrs: 'value, min, max, step, label, name, disabled',
 events: 'change (e.detail: value)',
 },
 {
 id: 'otp', name: 'OTP / PIN Input', tag: 'anime-otp', cat: 'forms', orig: false,
 how: 'Enter 4 digits to trigger an impact burst.',
 html: '<anime-otp length="4" label="PIN Code" value="2468"></anime-otp>',
 attrs: 'length (default 4), label, name, value, disabled',
 events: 'input, complete, change (e.detail: value)',
 },
 {
 id: 'tags', name: 'Tag Input', tag: 'anime-tags', cat: 'forms', orig: false,
 how: 'Type a tag and press Enter , or × to shatter.',
 html: '<anime-tags value="anime,smear" placeholder="Add tag..."></anime-tags>',
 attrs: 'value (comma-separated), placeholder, name',
 events: 'change (e.detail: value array)',
 },
 {
 id: 'file', name: 'File Dropzone', tag: 'anime-file', cat: 'forms', orig: false,
 how: 'Drag a file over or click to browse for a burst +.',
 html: '<anime-file label="Drop keyframe or click"></anime-file>',
 attrs: 'accept, label, name',
 events: 'change (e.detail: file, name, size)',
 },
 {
 id: 'color', name: 'Color Swatches', tag: 'anime-color', cat: 'forms', orig: false,
 how: 'Pick a swatch to fire a ring, ticks & kira glint.',
 html: '<anime-color label="Accent"></anime-color>',
 attrs: 'value, colors (comma-separated), label, name',
 events: 'change (e.detail: value)',
 },
 {
 id: 'accordion', name: 'Accordion', tag: 'anime-accordion', cat: 'nav', orig: false,
 how: 'Toggle a section to spring it open with puffs.',
 html: '<anime-accordion></anime-accordion>',
 attrs: 'Child <section data-title="..."> elements',
 events: 'change (e.detail: index, open, title)',
 },
 {
 id: 'breadcrumb', name: 'Breadcrumb', tag: 'anime-breadcrumb', cat: 'nav', orig: false,
 how: 'Click any crumb for ticks & hollow.',
 html: '<anime-breadcrumb><option>Home</option><option>UI Kit</option><option>Anime</option></anime-breadcrumb>',
 attrs: 'Child <option> or <a> elements',
 events: 'navigate (e.detail: index, label, value)',
 },
 {
 id: 'pagination', name: 'Pagination', tag: 'anime-pagination', cat: 'nav', orig: false,
 how: 'Switch pages to pop the active pill with dust.',
 html: '<anime-pagination total="5" current="2"></anime-pagination>',
 attrs: 'total, current',
 events: 'change (e.detail: page)',
 },
 {
 id: 'stepper', name: 'Stepper', tag: 'anime-stepper', cat: 'nav', orig: false, wide: true,
 how: 'Click steps to slash through; final step fires ',
 html: '<anime-stepper step="1"><option>Sketch</option><option>Keyframes</option><option>In-between</option><option>Composite</option></anime-stepper>',
 attrs: 'step (0-based index); child <option>s',
 events: 'change (e.detail: step, label)',
 },
 {
 id: 'drawer', name: 'Drawer', tag: 'anime-drawer', cat: 'nav', orig: false,
 how: 'Open the slide-over panel for speed lines.',
 html: '<div class="inline-stack"><anime-button variant="secondary" data-demo="open-drawer">Open Drawer</anime-button><anime-drawer title="Inspector Panel"><p>Slide-over drawer with spring entrance, speed lines, and Escape-to-close support.</p></anime-drawer></div>',
 attrs: 'open, title',
 events: 'open, close; methods el.show(), el.hide()',
 },
 {
 id: 'modal', name: 'Modal Dialog', tag: 'anime-modal', cat: 'overlay', orig: false,
 how: 'Launch the dialog for a spring entrance with corner puffs and glints.',
 html: '<div class="inline-stack"><anime-button variant="secondary" data-demo="open-modal">Open Modal</anime-button><anime-modal title="Anime Dialog"><p>This dialog springs in with corner puffs and glints. Press Escape or use the close button to dismiss it.</p></anime-modal></div>',
 attrs: 'open, title',
 events: 'open, close; methods el.show(), el.hide()',
 },
 {
 id: 'alert', name: 'Alert Banner', tag: 'anime-alert', cat: 'overlay', orig: false,
 how: 'Dismiss with × for puffs & , or pulse it.',
 html: '<div class="inline-stack"><anime-alert tone="success" title="Render Complete" dismissible>All 43 smear frames compiled cleanly.</anime-alert><button class="pill" type="button" data-demo="restore-alert">Reset Alert</button></div>',
 attrs: 'tone="info | success | warning | danger", title, dismissible',
 events: 'dismiss; methods el.pulse, el.dismiss, el.restore()',
 },
 {
 id: 'popover', name: 'Popover', tag: 'anime-popover', cat: 'overlay', orig: false,
 how: 'Click to spring open a speech-bubble card with.',
 html: '<anime-popover label="Inspect Specs" title="Spring Specs">Stiffness: 480 &middot; Damping: 16 &middot; Zero CSS easing.</anime-popover>',
 attrs: 'label, title',
 events: 'Opens on click; closes on Escape or outside click',
 },
 {
 id: 'context', name: 'Context Menu', tag: 'anime-context', cat: 'overlay', orig: false,
 how: 'Right-click (or tap) the zone for a floating menu.',
 html: '<anime-context label="Right-click or tap here"></anime-context>',
 attrs: 'label; child <option>s (with optional danger)',
 events: 'select (e.detail: label, value)',
 },
 {
 id: 'spinner', name: 'Spinner', tag: 'anime-spinner', cat: 'overlay', orig: false,
 how: 'Click the charging ring to fire a burst.',
 html: '<anime-spinner label="Click ring to burst"></anime-spinner>',
 attrs: 'label',
 events: 'burst; method el.complete',
 },
 {
 id: 'skeleton', name: 'Skeleton Loader', tag: 'anime-skeleton', cat: 'overlay', orig: false,
 how: 'Click Reveal to pop into content with kira glints.',
 html: '<div class="inline-stack"><anime-skeleton></anime-skeleton><div class="inline-row"><button class="pill" type="button" data-demo="reveal-skel">Reveal</button><button class="pill" type="button" data-demo="reset-skel">Reset</button></div></div>',
 attrs: 'loaded',
 events: 'Methods el.reveal(), el.reset()',
 },
 {
 id: 'card', name: 'Interactive Card', tag: 'anime-card', cat: 'data', orig: false,
 how: 'Click the card to squash, glint & pop.',
 html: '<anime-card tag="Key Cut" title="Smear Frame #12">Two-tone cel shading with spring squash and crisp ink borders.</anime-card>',
 attrs: 'tag, title',
 events: 'select',
 },
 {
 id: 'badge', name: 'Badge Counter', tag: 'anime-badge', cat: 'data', orig: false,
 how: 'Click to increment the counter on a spring +.',
 html: '<anime-badge label="Inbox" count="3"></anime-badge>',
 attrs: 'label, count',
 events: 'change (e.detail: count); method el.bump(n)',
 },
 {
 id: 'avatar', name: 'Avatar', tag: 'anime-avatar', cat: 'data', orig: false,
 how: 'Click the avatar for a status ring, kira glint.',
 html: '<anime-avatar initials="YF" name="Yutaka Nakamura"></anime-avatar>',
 attrs: 'initials, name',
 events: 'select',
 },
 {
 id: 'chip', name: 'Filter Chip', tag: 'anime-chip', cat: 'data', orig: false,
 how: 'Toggle active state for pink wedges.',
 html: '<div class="inline-row"><anime-chip selected>Impact</anime-chip><anime-chip>Smear</anime-chip><anime-chip>Dust</anime-chip></div>',
 attrs: 'selected',
 events: 'change (e.detail: selected)',
 },
 {
 id: 'copy', name: 'Copy Button', tag: 'anime-copy', cat: 'data', orig: false,
 how: 'Click to invert for 1 frame, copy text & glint.',
 html: '<anime-copy value="npx shadcn add anime-ui/anime-vfx/button" label="Copy install cmd"></anime-copy>',
 attrs: 'value, label',
 events: 'copy (e.detail: value)',
 },
 {
 id: 'kbd', name: 'Keycap', tag: 'anime-kbd', cat: 'data', orig: false,
 how: 'Click the keycap (or press K) to squash it with dust.',
 html: '<div class="inline-row"><anime-kbd key="K" bind="k"></anime-kbd><anime-kbd key="Space"></anime-kbd></div>',
 attrs: 'key, bind (keyboard shortcut)',
 events: 'press',
 },
 {
 id: 'table', name: 'Data Table', tag: 'anime-table', cat: 'data', orig: false, wide: true,
 how: 'Click headers to sort (speed lines) or click a row to select.',
 html: '<anime-table></anime-table>',
 attrs: 'Built-in sortable rows',
 events: 'sort (e.detail: key, asc), select (row object)',
 },
 {
 id: 'date', name: 'Date Picker', tag: 'anime-date', cat: 'forms', orig: false,
 how: 'Open the calendar, step months, and pick a day for wedges.',
 html: '<anime-date label="Release Date"></anime-date>',
 attrs: 'value (YYYY-MM-DD), label, name, disabled',
 events: 'change (e.detail: value)',
 },
 {
 id: 'time', name: 'Time Picker', tag: 'anime-time', cat: 'forms', orig: false,
 how: 'Step hours and single minutes to pop digits; toggle AM/PM.',
 html: '<anime-time label="Air Time"></anime-time>',
 attrs: 'label, name',
 events: 'change (e.detail: value)',
 },
 {
 id: 'combobox', name: 'Combobox', tag: 'anime-combobox', cat: 'forms', orig: false,
 how: 'Type to filter with dust; pick an item for.',
 html: '<anime-combobox placeholder="Search technique..."><option>Impact Frame</option><option>Smear Frame</option><option>Anime Cut</option><option>In-Between</option></anime-combobox>',
 attrs: 'placeholder, name; child <option>s',
 events: 'change (e.detail: value)',
 },
 {
 id: 'range', name: 'Dual Range Slider', tag: 'anime-range', cat: 'forms', orig: false,
 how: 'Drag either handle: both stretch, bubble their value, and kick up cloud on release.',
 html: '<anime-range low="20" high="75"></anime-range>',
 attrs: 'low, high, name',
 events: 'input, change (e.detail: low, high)',
 },
 {
 id: 'password', name: 'Password Field', tag: 'anime-password', cat: 'forms', orig: false,
 how: 'Type for dust and a strength bar; the eye icon reveals or masks the value.',
 html: '<anime-password placeholder="Secret key..."></anime-password>',
 attrs: 'placeholder, name',
 events: 'input (e.detail: value)',
 },
 {
 id: 'signature', name: 'Signature Pad', tag: 'anime-signature', cat: 'forms', orig: false,
 how: 'Draw with ink; click Clear for puffs.',
 html: '<anime-signature></anime-signature>',
 attrs: 'Interactive HTML5 canvas pad',
 events: 'change, clear',
 },
 {
 id: 'navbar', name: 'Navbar', tag: 'anime-navbar', cat: 'nav', orig: false, wide: true,
 how: 'Click links to slide the active pill on a spring +.',
 html: '<anime-navbar brand="Anime"><option>Home</option><option>Components</option><option>Docs</option><option>Studio</option></anime-navbar>',
 attrs: 'brand; child <option>s',
 events: 'navigate (e.detail: index, label)',
 },
 {
 id: 'sidebar', name: 'Sidebar Rail', tag: 'anime-sidebar', cat: 'nav', orig: false,
 how: 'Collapse or expand the rail; icons, labels, and active state adapt.',
 html: '<anime-sidebar></anime-sidebar>',
 attrs: 'Collapsible navigation rail',
 events: 'toggle (e.detail: collapsed), select (item)',
 },
 {
 id: 'command', name: 'Command Palette', tag: 'anime-command', cat: 'nav', orig: false,
 how: 'Click (or press Ctrl/Cmd+K) to search & fire ',
 html: '<anime-command></anime-command>',
 attrs: 'Global ⌘K / Ctrl+K shortcut',
 events: 'run (e.detail: command)',
 },
 {
 id: 'split', name: 'Split Pane', tag: 'anime-split', cat: 'nav', orig: false,
 how: 'Drag the center handle fast for speed lines & wobbles.',
 html: '<anime-split></anime-split>',
 attrs: 'Draggable 2-pane splitter',
 events: 'resize (e.detail: percent)',
 },
 {
 id: 'carousel', name: 'Carousel', tag: 'anime-carousel', cat: 'nav', orig: false, wide: true,
 how: 'Switch slides to spring the track with speed lines.',
 html: '<anime-carousel></anime-carousel>',
 attrs: 'Prev/Next + dot indicators',
 events: 'change (e.detail: index, title)',
 },
 {
 id: 'confirm', name: 'Two-Step Confirm', tag: 'anime-confirm', cat: 'overlay', orig: false,
 how: 'First click arms & shakes ; second click fires ',
 html: '<anime-confirm label="Delete Cut" confirm-label="Confirm Delete?"></anime-confirm>',
 attrs: 'label, confirm-label',
 events: 'confirm',
 },
 {
 id: 'banner', name: 'Announcement Banner', tag: 'anime-banner', cat: 'overlay', orig: false, wide: true,
 how: 'Click CTA for a glint, or × to puff away.',
 html: '<div class="inline-stack"><anime-banner message="v2.0 — 56 Anime Components Live!" cta="Awesome"></anime-banner><button class="pill" type="button" data-demo="restore-banner">Reset Banner</button></div>',
 attrs: 'message, cta',
 events: 'action, dismiss; method el.restore()',
 },
 {
 id: 'countdown', name: 'Countdown Timer', tag: 'anime-countdown', cat: 'overlay', orig: false,
 how: 'Hit Start; each second ticks and 00:00 fires ',
 html: '<anime-countdown seconds="5"></anime-countdown>',
 attrs: 'seconds',
 events: 'done',
 },
 {
 id: 'confetti', name: 'Anime Cannon', tag: 'anime-confetti', cat: 'overlay', orig: false,
 how: 'Click for a full burst, crystal shards, glints & smoke ring!',
 html: '<anime-confetti label="Fire Anime!"></anime-confetti>',
 attrs: 'label',
 events: 'fire; method el.fire()',
 },
 {
 id: 'stat', name: 'Stat KPI Card', tag: 'anime-stat', cat: 'data', orig: false,
 how: 'Click the card to recount the metric on a spring +.',
 html: '<anime-stat label="Keyframes Drawn" value="2480" delta="+24%"></anime-stat>',
 attrs: 'label, value, unit, delta',
 events: 'refresh',
 },
 {
 id: 'timeline', name: 'Timeline', tag: 'anime-timeline', cat: 'data', orig: false,
 how: 'Click any milestone to pop a ring, ticks.',
 html: '<anime-timeline></anime-timeline>',
 attrs: 'Interactive vertical timeline',
 events: 'select (event object)',
 },
 {
 id: 'tree', name: 'File Tree', tag: 'anime-tree', cat: 'data', orig: false,
 how: 'Expand or collapse folders for ticks.',
 html: '<anime-tree></anime-tree>',
 attrs: 'Accessible role="tree"',
 events: 'select (e.detail: file)',
 },
 {
 id: 'meter', name: 'Power Meter', tag: 'anime-meter', cat: 'data', orig: false,
 how: 'Click bars to set level; level 8 fires a burst.',
 html: '<anime-meter value="5"></anime-meter>',
 attrs: 'value (1..8)',
 events: 'change (e.detail: value)',
 },
 {
 id: 'lightbox', name: 'Media Lightbox', tag: 'anime-lightbox', cat: 'data', orig: false,
 how: 'Click the preview to spring open a framed lightbox.',
 html: '<anime-lightbox title="Animator Girl" src="/images/anime/animator-girl.webp"></anime-lightbox>',
 attrs: 'title, src',
 events: 'Opens modal lightbox; Escape closes',
 },
 // 20 Enterprise & Pro Components
 {
 id: 'kanban', name: 'Kanban Board', tag: 'anime-kanban', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Drag cards between lanes (or click to advance) for dust.',
 html: '<anime-kanban></anime-kanban>',
 attrs: '3-lane drag-and-drop workflow',
 events: 'move (e.detail: id, from, to, text)',
 },
 {
 id: 'spreadsheet', name: 'Mini Spreadsheet', tag: 'anime-spreadsheet', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Edit cells or type =SUM(A1:B1) in the formula bar + Enter.',
 html: '<anime-spreadsheet></anime-spreadsheet>',
 attrs: 'Supports =SUM(...) and =AVG(...) formulas',
 events: 'change (e.detail: cell, value)',
 },
 {
 id: 'gantt', name: 'Gantt Timeline', tag: 'anime-gantt', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Drag task bars horizontally for speed lines.',
 html: '<anime-gantt></anime-gantt>',
 attrs: 'Interactive draggable task bars',
 events: 'change (e.detail: task, start)',
 },
 {
 id: 'scheduler', name: 'Calendar Scheduler', tag: 'anime-scheduler', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Click any time slot to schedule or remove an event block.',
 html: '<anime-scheduler></anime-scheduler>',
 attrs: 'Weekly resource time-slot grid',
 events: 'change (e.detail: action, slot)',
 },
 {
 id: 'datagrid', name: 'Pro Data Grid', tag: 'anime-datagrid', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Filter rows, edit Animator inline, or Export CSV for ',
 html: '<anime-datagrid></anime-datagrid>',
 attrs: 'Live filter, inline edit, CSV export',
 events: 'edit (row), export (e.detail: csv)',
 },
 {
 id: 'daterange', name: 'Date Range Picker', tag: 'anime-daterange', cat: 'forms', orig: false, pro: true,
 how: 'Pick start and end dates to sweep the range and lock it.',
 html: '<anime-daterange></anime-daterange>',
 attrs: 'name; form-associated',
 events: 'change (e.detail: start, end)',
 },
 {
 id: 'editor', name: 'Rich Text Editor', tag: 'anime-editor', cat: 'forms', orig: false, pro: true, wide: true,
 how: 'Select text and click B / I / U / Quote for slashes.',
 html: '<anime-editor></anime-editor>',
 attrs: 'WYSIWYG toolbar + contenteditable surface',
 events: 'change (e.detail: html)',
 },
 {
 id: 'transfer', name: 'Transfer List', tag: 'anime-transfer', cat: 'forms', orig: false, pro: true, wide: true,
 how: 'Select items and shuttle them across with speed lines.',
 html: '<anime-transfer></anime-transfer>',
 attrs: 'Dual-list multi-select shuttle',
 events: 'change (e.detail: left, right)',
 },
 {
 id: 'flow', name: 'Node Flow Canvas', tag: 'anime-flow', cat: 'nav', orig: false, pro: true, wide: true,
 how: 'Drag nodes to bend live bezier wires and snap with.',
 html: '<anime-flow></anime-flow>',
 attrs: 'Interactive node-and-wire canvas',
 events: 'move (e.detail: node, x, y)',
 },
 {
 id: 'diff', name: 'Code Diff Viewer', tag: 'anime-diff', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Inspect +/- patches and click Copy Patch for an impact frame.',
 html: '<anime-diff></anime-diff>',
 attrs: 'Unified diff with copy',
 events: 'copy',
 },
 {
 id: 'chart', name: 'Area Chart', tag: 'anime-chart', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Draw-in reveal, gradient fill, grid labels, and a keyboard crosshair.',
 html: '<anime-chart></anime-chart>',
 attrs: 'Canvas-drawn area chart',
 events: 'select (e.detail: index, value)',
 },
 {
 id: 'candlestick', name: 'Candlestick Chart', tag: 'anime-candlestick', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Crisp DPR candles, distinct bull/bear bodies, price grid, and hover OHLC.',
 html: '<anime-candlestick></anime-candlestick>',
 attrs: 'Financial OHLC canvas chart',
 events: 'select (candle OHLC)',
 },
 {
 id: 'gauge', name: 'Radial Gauge', tag: 'anime-gauge', cat: 'data', orig: false, pro: true,
 how: 'Click presets; hitting MAX! (98%) fires a burst.',
 html: '<anime-gauge></anime-gauge>',
 attrs: 'Spring-driven SVG needle',
 events: 'change (e.detail: value)',
 },
 {
 id: 'heatmap', name: 'Activity Heatmap', tag: 'anime-heatmap', cat: 'data', orig: false, pro: true,
 how: 'Click any cell to cycle intensity with ticks.',
 html: '<anime-heatmap></anime-heatmap>',
 attrs: 'Interactive 30-day matrix',
 events: 'change (e.detail: day, level)',
 },
 {
 id: 'compare', name: 'Compare Slider', tag: 'anime-compare', cat: 'overlay', orig: false, pro: true, wide: true,
 how: 'Drag the handle left/right for speed lines.',
 html: '<anime-compare></anime-compare>',
 attrs: 'Before/after clip-path slider',
 events: 'change (e.detail: percent)',
 },
 {
 id: 'dock', name: 'Magnification Dock', tag: 'anime-dock', cat: 'nav', orig: false, pro: true,
 how: 'Hover across icons for macOS magnification; click for.',
 html: '<anime-dock></anime-dock>',
 attrs: 'Pointer-proximity scaling',
 events: 'launch (app object)',
 },
 {
 id: 'tilt', name: '3D Tilt Card', tag: 'anime-tilt', cat: 'data', orig: false, pro: true,
 how: 'Move cursor over card for 3D perspective tilt + glare.',
 html: '<anime-tilt title="3D Keyframe Card"></anime-tilt>',
 attrs: 'title',
 events: 'select',
 },
 {
 id: 'bento', name: 'Bento Grid', tag: 'anime-bento', cat: 'nav', orig: false, pro: true, wide: true,
 how: 'Click any Bento tile for kira glints.',
 html: '<anime-bento></anime-bento>',
 attrs: 'Asymmetric multi-span grid',
 events: 'select (e.detail: tile)',
 },
 {
 id: 'terminal', name: 'CLI Terminal', tag: 'anime-terminal', cat: 'overlay', orig: false, pro: true, wide: true,
 how: 'Type "anime" or "help" and press Enter for a burst.',
 html: '<anime-terminal></anime-terminal>',
 attrs: 'Interactive command emulator',
 events: 'command (e.detail: command)',
 },
 {
 id: 'waveform', name: 'Audio Waveform', tag: 'anime-waveform', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Click Play or scrub any bar for speed lines.',
 html: '<anime-waveform></anime-waveform>',
 attrs: 'Play/Pause + bar scrubber',
 events: 'toggle, scrub',
 },
 // Rare & Specialized Components (112 total)
 {
 id: 'cropper', name: 'Image Cropper', tag: 'anime-cropper', cat: 'data', orig: false, pro: true,
 how: 'Move the box or pull any of eight handles; lock a ratio and crop.',
 html: '<anime-cropper src="/images/anime/animator-girl.webp"></anime-cropper>',
 attrs: 'src, crop region with 8 resize handles',
 events: 'crop (e.detail: x, y, w, h)',
 },
 {
 id: 'gradient', name: 'Gradient Picker', tag: 'anime-gradient', cat: 'forms', orig: false, pro: true,
 how: 'Add or remove stops, edit hex and position, turn the angle dial, copy CSS.',
 html: '<anime-gradient></anime-gradient>',
 attrs: 'Multi-stop gradient, hex editing, angle dial, presets',
 events: 'copy (e.detail: css)',
 },
 {
 id: 'cron', name: 'Cron Builder', tag: 'anime-cron', cat: 'forms', orig: false, pro: true,
 how: 'Pick a schedule preset to translate cron syntax +.',
 html: '<anime-cron></anime-cron>',
 attrs: '5-field cron expression builder',
 events: 'change (e.detail: expr, desc)',
 },
 {
 id: 'query', name: 'Query Builder', tag: 'anime-query', cat: 'forms', orig: false, pro: true, wide: true,
 how: 'Add AND/OR rules to build a live SQL WHERE clause +.',
 html: '<anime-query></anime-query>',
 attrs: 'Dynamic rule builder',
 events: 'change (e.detail: sql)',
 },
 {
 id: 'tour', name: 'Guided Tour', tag: 'anime-tour', cat: 'overlay', orig: false, pro: true,
 how: 'Step through the onboarding walkthrough; Finish fires ',
 html: '<anime-tour></anime-tour>',
 attrs: 'Multi-step walkthrough',
 events: 'complete',
 },
 {
 id: 'json', name: 'JSON Explorer', tag: 'anime-json', cat: 'data', orig: false, pro: true,
 how: 'Collapse or expand nested JSON nodes with ticks.',
 html: '<anime-json></anime-json>',
 attrs: 'Collapsible tree inspector',
 events: 'Interactive tree toggle',
 },
 {
 id: 'hotkey', name: 'Hotkey Recorder', tag: 'anime-hotkey', cat: 'forms', orig: false, pro: true,
 how: 'Click to arm, then press any key combo to capture with ',
 html: '<anime-hotkey></anime-hotkey>',
 attrs: 'Live key-combo capture',
 events: 'change (e.detail: shortcut)',
 },
 {
 id: 'cardinput', name: '3D Card Input', tag: 'anime-cardinput', cat: 'forms', orig: false, pro: true,
 how: 'Type card details; focus CVC to flip the 3D card +.',
 html: '<anime-cardinput></anime-cardinput>',
 attrs: 'Live 3D-flipping payment card',
 events: 'Interactive card preview',
 },
 {
 id: 'radar', name: 'Radar Chart', tag: 'anime-radar', cat: 'data', orig: false, pro: true,
 how: 'Click Switch Build to morph polygon vertices on springs.',
 html: '<anime-radar></anime-radar>',
 attrs: '5-axis spring radar chart',
 events: 'change (e.detail: build)',
 },
 {
 id: 'treemap', name: 'Treemap Chart', tag: 'anime-treemap', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Click any proportional block for ticks.',
 html: '<anime-treemap></anime-treemap>',
 attrs: 'Hierarchical area blocks',
 events: 'select (e.detail: slice)',
 },
 {
 id: 'funnel', name: 'Funnel Chart', tag: 'anime-funnel', cat: 'data', orig: false, pro: true,
 how: 'Click any conversion stage for kira glints.',
 html: '<anime-funnel></anime-funnel>',
 attrs: 'Multi-stage conversion funnel',
 events: 'select (e.detail: stage)',
 },
 {
 id: 'sankey', name: 'Sankey Diagram', tag: 'anime-sankey', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Proportioned ribbons with node and percent labels; hover to isolate a flow.',
 html: '<anime-sankey></anime-sankey>',
 attrs: 'SVG ribbon flow diagram',
 events: 'select (e.detail: flow)',
 },
 {
 id: 'radialbar', name: 'Radial Rings', tag: 'anime-radialbar', cat: 'data', orig: false, pro: true,
 how: 'Click the concentric rings to replay spring progress +.',
 html: '<anime-radialbar></anime-radialbar>',
 attrs: '3-ring spring activity chart',
 events: 'pulse',
 },
 {
 id: 'mindmap', name: 'Mindmap', tag: 'anime-mindmap', cat: 'nav', orig: false, pro: true, wide: true,
 how: 'Click any node in the radial map for puffs.',
 html: '<anime-mindmap></anime-mindmap>',
 attrs: 'Radial node-branch map',
 events: 'select (e.detail: node)',
 },
 {
 id: 'scrubber', name: 'Frame Scrubber', tag: 'anime-scrubber', cat: 'data', orig: false, pro: true, wide: true,
 how: 'Drag the playhead across 24fps keyframe diamonds for.',
 html: '<anime-scrubber></anime-scrubber>',
 attrs: '48-frame timeline scrubber',
 events: 'scrub (e.detail: frame)',
 },
 {
 id: 'totp', name: '2FA Authenticator', tag: 'anime-totp', cat: 'overlay', orig: false, pro: true,
 how: 'Live rotating 6-digit TOTP code; click to copy with.',
 html: '<anime-totp></anime-totp>',
 attrs: '30s rotating TOTP generator',
 events: 'copy (e.detail: code)',
 },
 {
 id: 'flipcard', name: '3D Flip Card', tag: 'anime-flipcard', cat: 'data', orig: false, pro: true,
 how: 'Click to 3D-flip between front and back with a slash.',
 html: '<anime-flipcard></anime-flipcard>',
 attrs: 'front, back',
 events: 'flip (e.detail: flipped)',
 },
 {
 id: 'mention', name: 'Mention Input', tag: 'anime-mention', cat: 'forms', orig: false, pro: true,
 how: 'Type @ to pop the user mention menu +.',
 html: '<anime-mention></anime-mention>',
 attrs: 'Inline @mention trigger',
 events: 'mention (e.detail: user)',
 },
 {
 id: 'marquee', name: 'Infinite Marquee', tag: 'anime-marquee', cat: 'data', orig: false, pro: true, wide: true,
 how: 'The ticker eases to a slow coast on hover or focus, then eases back up.',
 html: '<anime-marquee></anime-marquee>',
 attrs: 'Speed-attribute ticker with slow hover pause',
 events: 'select (e.detail: item)',
 },
 {
 id: 'spotlight', name: 'Spotlight Card', tag: 'anime-spotlight', cat: 'data', orig: false, pro: true,
 how: 'Move the cursor to cast an accent spotlight over a hidden pattern.',
 html: '<anime-spotlight></anime-spotlight>',
 attrs: 'Pointer-tracking accent spotlight and mask reveal',
 events: 'select',
 },
 {
 id: 'magnetic', name: 'Magnetic Button', tag: 'anime-magnetic', cat: 'data', orig: false, pro: true,
 how: 'Hover near the button to pull it on springs; click for ',
 html: '<anime-magnetic label="Magnetic CTA"></anime-magnetic>',
 attrs: 'label',
 events: 'click',
 },
 {
 id: 'reactions', name: 'Reaction Bar', tag: 'anime-reactions', cat: 'data', orig: false, pro: true,
 how: 'Toggle icon reactions for kira glints and ticks.',
 html: '<anime-reactions></anime-reactions>',
 attrs: 'Interactive icon counters',
 events: 'change (e.detail: reaction, count, active)',
 },
 {
 id: 'sortable', name: 'Sortable List', tag: 'anime-sortable', cat: 'nav', orig: false, pro: true,
 how: 'Use ↑ / ↓ buttons to reorder items with puffs.',
 html: '<anime-sortable></anime-sortable>',
 attrs: 'Reorderable list',
 events: 'reorder (e.detail: items)',
 },
 {
 id: 'knob', name: 'Rotary Knob', tag: 'anime-knob', cat: 'forms', orig: false, pro: true,
 how: 'Drag vertically (0–100); hitting 100 fires ',
 html: '<anime-knob></anime-knob>',
 attrs: 'Vertical-drag studio dial',
 events: 'input, change (e.detail: value)',
 },
 {
 id: 'wizard', name: 'Form Wizard', tag: 'anime-wizard', cat: 'forms', orig: false, wide: true,
 how: 'Continue through each step; required fields are checked before the next panel.',
 html: '<anime-wizard success="Brief saved to the render queue."><section data-label="Brief"><anime-input data-required name="title" label="Project title" placeholder="Project title — Neon alley, 12 cuts"></anime-input><anime-select data-required name="format" label="Format" placeholder="Pick a format"><option value="short">Short</option><option value="series">Series</option><option value="mv">Music video</option></anime-select></section><section data-label="Style"><anime-input data-required name="reference" label="Reference" placeholder="Reference — long take, rim light"></anime-input><anime-textarea name="notes" label="Notes" maxlength="120" placeholder="Timing notes, camera moves..."></anime-textarea></section><section data-label="Review"><p>One last look. Finishing locks the brief for the render queue.</p><anime-checkbox data-required name="confirm">I confirm this brief</anime-checkbox></section></anime-wizard>',
 attrs: 'step (0-based), loading, disabled, next-label, finish-label, success, validate="off"; direct child <section data-label> panels with optional [data-required] fields',
 events: 'change (step, label), invalid (step, fields), complete (values); methods next(), prev(), go(i), reset()',
 },
 {
 id: 'audio', name: 'Audio Player', tag: 'anime-audio', cat: 'data', orig: false, wide: true,
 how: 'Play over a waveform seek, adjust volume and speed, and keep time in sync.',
 html: '<anime-audio src="/audio/spring-take.wav" title="Spring take 04"></anime-audio>',
 attrs: 'src, title, volume (0–1), loop, muted, disabled; volume + rate controls',
 events: 'play, pause, timeupdate, seek, ended, error (e.detail); methods play(), pause(), toggle(), seek(seconds)',
 },
  {
 id: 'iconbtn', file: 'icon-button', name: 'Icon Button', tag: 'anime-icon-button', cat: 'data', orig: false,
 how: 'A compact icon action with a spring press, impact ring, and optional badge.',
 html: '<div class="inline-row"><anime-icon-button icon="heart" label="Save to favourites" variant="solid"></anime-icon-button><anime-icon-button icon="sparkles" label="Generate" variant="soft"></anime-icon-button><anime-icon-button icon="copy" label="Copy link"></anime-icon-button><anime-icon-button icon="mail" label="Notifications" badge="3" toggle></anime-icon-button></div>',
 attrs: 'icon, label, variant="outline|solid|soft|ghost", size="sm|md|lg", badge, toggle, pressed, disabled',
 events: 'press (label), change (pressed)',
 },
 {
 id: 'notifications', file: 'notification-center', name: 'Notification Center', tag: 'anime-notification-center', cat: 'overlay', orig: false,
 how: 'An inbox panel with unread counts, filters, and springy read states.',
 html: '<anime-notification-center open></anime-notification-center>',
 attrs: 'open, items (JSON array of {id,kind,title,body,time,unread})',
 events: 'open, close, read (id, title, unread), readall, viewall; methods toggle(force)',
 },
 {
 id: 'ratingsum', file: 'rating-summary', name: 'Rating Summary', tag: 'anime-rating-summary', cat: 'data', orig: false,
 how: 'A review score card with fractional stars that pop in one by one.',
 html: '<anime-rating-summary score="4.8" count="1284" label="Excellent"></anime-rating-summary>',
 attrs: 'score (0–5), max, count, label',
 events: 'display-only; updates on attribute change',
 },
 {
 id: 'store', file: 'app-store', name: 'App Store Buttons', tag: 'anime-app-store', cat: 'data', orig: false,
 how: 'Paired iOS and Android badges with brand marks, sheen, and a spring tap.',
 html: '<anime-app-store></anime-app-store>',
 attrs: 'ios-href, android-href, disabled',
 events: 'download (platform: ios | android)',
 },
 {
 id: 'qr', name: 'QR Code', tag: 'anime-qr', cat: 'data', orig: false,
 how: 'A scannable QR card (versions 1–10, EC M) with a copy-to-clipboard action.',
 html: '<anime-qr value="https://anime-ui.dev" title="Open the demo"></anime-qr>',
 attrs: 'value, label, title; max 214 UTF-8 bytes',
 events: 'copy (value)',
 },
 {
 id: 'social', name: 'Social Buttons', tag: 'anime-social', cat: 'data', orig: false,
 how: 'Provider sign-in buttons with real brand marks and a brand-tinted hover.',
 html: '<anime-social providers="google,github,apple"></anime-social>',
 attrs: 'providers="google,github,apple", disabled',
 events: 'social (provider, name)',
 },
 {
 id: 'video', file: 'video-player', name: 'Video Player', tag: 'anime-video-player', cat: 'data', orig: false, wide: true,
 how: 'A cinematic stage with custom transport, seek rail, mute, and fullscreen.',
 html: '<anime-video-player title="Spring Loop" description="A study in light and motion" current="24" duration="96"></anime-video-player>',
 attrs: 'src, poster, title, description, episode, duration, current, loop, muted, autoplay',
 events: 'play, pause, timeupdate, seek, ended, mute, unmute, fullscreen; methods play(), pause(), toggle(), seek(seconds)',
 },
 {
 id: 'divider', name: 'Content Divider', tag: 'anime-divider', cat: 'data', orig: false,
 how: 'A chapter-break rule that draws itself out from a floating label.',
 html: '<anime-divider label="New chapter"></anime-divider>',
 attrs: 'label',
 events: 'select (label)',
 },
 {
 id: 'emptystate', file: 'empty-state', name: 'Empty State', tag: 'anime-empty-state', cat: 'data', orig: false,
 how: 'A blank-panel illustration and clear next step for empty lists and searches.',
 html: '<anime-empty-state title="No sketches yet" description="This shelf is waiting for its first piece. Start a new canvas and make a mark." action="New sketch"></anime-empty-state>',
 attrs: 'title, description, action, hide-action, compact',
 events: 'action (title)',
 },
 {
 id: 'pie', file: 'pie-chart', name: 'Pie / Donut Chart', tag: 'anime-pie-chart', cat: 'data', orig: false,
 how: 'A spring-animated donut with a hoverable legend and live percentages.',
 html: '<anime-pie-chart values="38,27,21,14" labels="Action,Drama,Slice of life,Fantasy" total="128" caption="tracks" title="Watch mix"></anime-pie-chart>',
 attrs: 'values, labels, title, meta, total, caption',
 events: 'select (index, label, value, percent)',
 },
];

// Theme presets updating both page CSS vars and AnimeFX.P
const THEMES = {
 manga: { page: '#ffffff', text: '#1d1a4a', mute: '#8580b0', line: '#dcdaf0', chip: '#f4f3fc', acc: '#ff5fa8', soft: '#b8b3ff', fxLine: '#5a4fd8' },
 matcha: { page: '#fbfdfb', text: '#123524', mute: '#5c7c6b', line: '#cde3d5', chip: '#eef7f1', acc: '#10b981', soft: '#a7f3d0', fxLine: '#059669' },
 sunset: { page: '#fffdf9', text: '#3b1d0e', mute: '#9a6b52', line: '#f3dccb', chip: '#fff4eb', acc: '#f59e0b', soft: '#fde68a', fxLine: '#d97706' },
 cyber: { page: '#fcfbff', text: '#24134d', mute: '#7b68a8', line: '#dfd4fa', chip: '#f3eeff', acc: '#7c3aed', soft: '#c4b5fd', fxLine: '#6d28d9' },
};

document.querySelectorAll('.th-btn').forEach((btn) => {
 btn.addEventListener('click', () => {
 const t = THEMES[btn.dataset.theme];
 if (!t) return;
 document.querySelectorAll('.th-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
 const r = document.documentElement.style;
 r.setProperty('--page', t.page);
 r.setProperty('--text', t.text);
 r.setProperty('--mute', t.mute);
 r.setProperty('--line', t.line);
 r.setProperty('--chip', t.chip);
 r.setProperty('--acc', t.acc);
 r.setProperty('--soft', t.soft);
 r.setProperty('--sk-ink', t.text);
 r.setProperty('--sk-dim', t.mute);
 r.setProperty('--sk-acc', t.acc);
 r.setProperty('--sk-soft', t.soft);
 if (window.SakugaFX) {
 const P = window.SakugaFX.P;
 P.ink = t.text; P.accent = t.acc; P.shade = t.soft; P.line = t.fxLine; P.sfx[0] = t.text;
 }
 });
});

// Hero form demo
const heroForm = document.getElementById('heroForm');
const heroSubmit = document.getElementById('heroSubmit');
const heroToast = document.getElementById('heroToast');
heroForm.addEventListener('submit', (e) => {
 e.preventDefault();
 const data = new FormData(heroForm);
 const scene = data.get('scene') || 'Untitled Cut';
 setTimeout(() => {
 heroSubmit.done();
 heroToast.show(`Launched: ${scene}`);
 }, 550);
});

// Render cards
const grid = document.getElementById('grid');
const docModal = document.getElementById('docModal');
const docBody = document.getElementById('docBody');
const cards = [];

for (const it of ITEMS) {
 const card = document.createElement('section');
 card.className = 'card' + (it.wide ? ' wide' : '');
 card.dataset.cat = it.cat;
 card.dataset.orig = it.orig ? '1' : '0';
 card.dataset.pro = it.pro ? '1' : '0';
 card.dataset.q = `${it.name} ${it.tag} ${it.how}`.toLowerCase;

 card.innerHTML = `
 <div class="card-hd">
 <h3>${it.name}<span>&lt;${it.tag}&gt;</span></h3>
 <span class="origin${it.pro ? ' pro' : ''}">${it.orig ? 'core' : it.pro ? 'pro' : 'extended'}</span>
 </div>
 <p class="how">${it.how.replace(/\.$/, '')}</p>
 <div class="stage">${it.html}</div>
 <p class="said" aria-live="polite"></p>
 <div class="acts">
 <button class="pill" type="button" data-act="docs">Docs</button>
 <button class="pill" type="button" data-act="copy">Copy HTML</button>
 </div>`;

 const said = card.querySelector('.said');
 const say = (txt) => { said.textContent = txt; };
 grid.append(card);
 cards.push(card);

 // Wire live event feedback
 const el = card.querySelector(it.tag);
 if (it.id === 'button') {
 el.addEventListener('click', () => { say('Clicked -> calling done'); setTimeout(() => el.done(), 720); });
 } else if (it.id === 'button-alt') {
 el.addEventListener('click', () => say('Clicked (secondary)'));
 } else if (it.id === 'toast') {
 card.querySelector('[data-demo=save]').addEventListener('click', () => { el.show('Saved successfully!'); say('show("Saved successfully!")'); });
 } else if (it.id === 'progress') {
 el.addEventListener('anime:done', () => say('Event: anime:done'));
 } else if (it.id === 'tabs') {
 el.addEventListener('change', (e) => say(`Tab: ${e.detail.label}`));
 } else if (it.id === 'drawer') {
 card.querySelector('[data-demo=open-drawer]').addEventListener('click', () => el.show());
 el.addEventListener('open', () => say('Drawer opened'));
 el.addEventListener('close', () => say('Drawer closed'));
 } else if (it.id === 'modal') {
 card.querySelector('[data-demo=open-modal]').addEventListener('click', () => el.show());
 el.addEventListener('open', () => say('Modal opened'));
 el.addEventListener('close', () => say('Modal closed'));
  } else if (it.id === 'alert') {
    card.querySelector('[data-demo=restore-alert]').addEventListener('click', () => { el.restore(); el.pulse(); say('Alert restored'); });
 el.addEventListener('dismiss', () => say('Alert dismissed'));
 } else if (it.id === 'skeleton') {
 card.querySelector('[data-demo=reveal-skel]').addEventListener('click', () => { el.reveal(); say('Revealed'); });
 card.querySelector('[data-demo=reset-skel]').addEventListener('click', () => { el.reset(); say('Reset to skeleton'); });
 } else if (it.id === 'toggle' || it.id === 'checkbox') {
 el.addEventListener('change', () => say(`checked: ${el.checked}`));
 } else if (it.id === 'select' || it.id === 'number' || it.id === 'color' || it.id === 'pagination' || it.id === 'stepper' || it.id === 'tags') {
 el.addEventListener('change', (e) => say(`change: ${JSON.stringify(e.detail)}`));
 } else if (it.id === 'otp') {
 el.addEventListener('complete', (e) => say(`Code complete: ${e.detail.value}`));
 } else if (it.id === 'file') {
 el.addEventListener('change', (e) => say(`File: ${e.detail.name}`));
 } else if (it.id === 'accordion') {
 el.addEventListener('change', (e) => say(`${e.detail.title}: ${e.detail.open ? 'open' : 'closed'}`));
 } else if (it.id === 'breadcrumb') {
 el.addEventListener('navigate', (e) => say(`Navigate: ${e.detail.label}`));
 } else if (it.id === 'context') {
 el.addEventListener('select', (e) => say(`Action: ${e.detail.label}`));
 } else if (it.id === 'spinner') {
 el.addEventListener('burst', () => say('Burst triggered!'));
 } else if (it.id === 'card' || it.id === 'avatar') {
 el.addEventListener('select', () => say('Selected'));
 } else if (it.id === 'badge') {
 el.addEventListener('change', (e) => say(`Count: ${e.detail.count}`));
 } else if (it.id === 'chip') {
 card.querySelectorAll('anime-chip').forEach((ch) => ch.addEventListener('change', (e) => say(`${ch.textContent.trim}: ${e.detail.selected}`)));
 } else if (it.id === 'copy') {
 el.addEventListener('copy', () => say('Copied to clipboard!'));
 } else if (it.id === 'kbd') {
 card.querySelectorAll('anime-kbd').forEach((k) => k.addEventListener('press', () => say(`Pressed ${k.getAttribute('key')}`)));
 } else if (it.id === 'table') {
 el.addEventListener('sort', (e) => say(`Sorted by ${e.detail.key} (${e.detail.asc ? 'asc' : 'desc'})`));
 el.addEventListener('select', (e) => say(`Row: ${e.detail.name}`));
 } else if (it.id === 'range') {
 el.addEventListener('change', (e) => say(`Range: ${e.detail.low}% – ${e.detail.high}%`));
 } else if (it.id === 'signature') {
 el.addEventListener('change', () => say('Signature drawn'));
 el.addEventListener('clear', () => say('Canvas cleared'));
 } else if (it.id === 'navbar') {
 el.addEventListener('navigate', (e) => say(`Nav: ${e.detail.label}`));
 } else if (it.id === 'sidebar') {
 el.addEventListener('toggle', (e) => say(`Collapsed: ${e.detail.collapsed}`));
 el.addEventListener('select', (e) => say(`Selected: ${e.detail.label}`));
 } else if (it.id === 'command') {
 el.addEventListener('run', (e) => say(`Ran: ${e.detail.command}`));
 } else if (it.id === 'split') {
 el.addEventListener('resize', (e) => say(`Left pane: ${e.detail.percent}%`));
 } else if (it.id === 'carousel') {
 el.addEventListener('change', (e) => say(`Slide ${e.detail.index + 1}: ${e.detail.title}`));
 } else if (it.id === 'confirm') {
 el.addEventListener('confirm', () => say('Confirmed!'));
 } else if (it.id === 'banner') {
 card.querySelector('[data-demo=restore-banner]').addEventListener('click', () => { el.restore(); say('Banner restored'); });
 el.addEventListener('action', () => say('CTA clicked'));
 el.addEventListener('dismiss', () => say('Banner dismissed'));
 } else if (it.id === 'countdown') {
 el.addEventListener('done', () => say('Timer finished!'));
 } else if (it.id === 'confetti') {
 el.addEventListener('fire', () => say('Anime fired!'));
 } else if (it.id === 'stat') {
 el.addEventListener('refresh', () => say('Recounted!'));
 } else if (it.id === 'timeline') {
 el.addEventListener('select', (e) => say(`Milestone: ${e.detail.title}`));
 } else if (it.id === 'tree') {
 el.addEventListener('select', (e) => say(`File: ${e.detail.file}`));
 } else if (it.id === 'meter') {
 el.addEventListener('change', (e) => say(`Power: ${e.detail.value}/8`));
 } else if (it.id === 'kanban' || it.id === 'flow') {
 el.addEventListener('move', (e) => say(`Moved: ${JSON.stringify(e.detail)}`));
 } else if (it.id === 'datagrid') {
 el.addEventListener('edit', (e) => say(`Edited: ${e.detail.cut} -> ${e.detail.animator}`));
 el.addEventListener('export', () => say('CSV exported!'));
 } else if (it.id === 'dock') {
 el.addEventListener('launch', (e) => say(`Launched: ${e.detail.name}`));
 } else if (it.id === 'bento') {
 el.addEventListener('select', (e) => say(`Tile: ${e.detail.tile}`));
 } else if (it.id === 'terminal') {
 el.addEventListener('command', (e) => say(`Ran: ${e.detail.command}`));
 } else if (it.id === 'waveform') {
 el.addEventListener('toggle', (e) => say(`Playing: ${e.detail.playing}`));
 el.addEventListener('scrub', (e) => say(`Scrubbed to bar #${e.detail.index + 1}`));
 } else if (it.id === 'chart' || it.id === 'candlestick') {
 el.addEventListener('select', (e) => say(`Point: ${JSON.stringify(e.detail)}`));
 } else if (it.id === 'tilt' || it.id === 'spotlight') {
 el.addEventListener('select', () => say('Card clicked'));
 } else if (it.id === 'cropper') {
 el.addEventListener('crop', (e) => say(`Cropped: ${JSON.stringify(e.detail)}`));
 } else if (it.id === 'gradient' || it.id === 'totp') {
 el.addEventListener('copy', (e) => say(`Copied: ${e.detail.css || e.detail.code}`));
 } else if (it.id === 'tour') {
 el.addEventListener('complete', () => say('Tour completed!'));
 } else if (it.id === 'treemap' || it.id === 'funnel' || it.id === 'sankey' || it.id === 'mindmap' || it.id === 'marquee') {
 el.addEventListener('select', (e) => say(`Selected: ${JSON.stringify(e.detail)}`));
 } else if (it.id === 'radialbar') {
 el.addEventListener('pulse', () => say('Rings replayed!'));
 } else if (it.id === 'scrubber') {
 el.addEventListener('scrub', (e) => say(`Frame ${e.detail.frame}/48`));
 } else if (it.id === 'flipcard') {
 el.addEventListener('flip', (e) => say(`Flipped: ${e.detail.flipped}`));
 } else if (it.id === 'mention') {
 el.addEventListener('mention', (e) => say(`Mentioned ${e.detail.user}`));
 } else if (it.id === 'magnetic') {
 el.addEventListener('click', () => say('Magnetic burst!'));
 } else if (it.id === 'sortable') {
 el.addEventListener('reorder', (e) => say(`Order: ${e.detail.items.join(' | ')}`));
 } else if (el) {
 el.addEventListener('change', (e) => say(e.detail ? `change: ${JSON.stringify(e.detail)}` : `value: ${el.value ?? ''}`));
 }

 // Card actions
 card.querySelector('[data-act=copy]').addEventListener('click', async () => {
 try { await navigator.clipboard.writeText(it.html); say('HTML copied'); } catch { say('Copy unavailable'); }
 });
 card.querySelector('[data-act=docs]').addEventListener('click', () => {
 const file = it.file || it.id;
 docModal.title = `${it.name} (<${it.tag}>)`;
 docBody.innerHTML = `
 <div class="kv">
 <div><strong>Script:</strong> <code>&lt;script src="core.js"&gt;&lt;/script&gt;&lt;script src="components/${file}.js"&gt;&lt;/script&gt;</code></div>
 <div><strong>Attributes:</strong> <code>${it.attrs}</code></div>
 <div><strong>Events / API:</strong> <code>${it.events}</code></div>
 </div>
 <strong>HTML Usage</strong>
 <pre class="code">${it.html.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
 <anime-copy value="${it.html.replace(/"/g, '&quot;')}" label="Copy HTML snippet"></anime-copy>`;
 docModal.show();
 });
}

// Filter & search
let activeCat = 'all';
const searchEl = document.getElementById('search');
function applyFilter() {
  const q = searchEl.value.trim().toLowerCase();
  for (const c of cards) {
    const matchCat = activeCat === 'all'
      || (activeCat === 'original' ? c.dataset.orig === '1'
      : activeCat === 'pro' ? c.dataset.pro === '1'
      : c.dataset.cat === activeCat);
    const matchQ = !q || c.dataset.q.includes(q);
    c.hidden = !(matchCat && matchQ);
  }
}
document.getElementById('cats').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-cat]');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  document.querySelectorAll('#cats button').forEach((b) => b.classList.toggle('active', b === btn));
  applyFilter();
});
searchEl.addEventListener('input', applyFilter);
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault(); searchEl.focus();
  }
});
})();
