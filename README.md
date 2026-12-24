# Valentine's Day Page

A cute, interactive Valentine's Day webpage with playful animations, a mischievous "No" button, multi-language support, and accessibility options.

## Features
- A mascot that watches the pointer and reacts to every choice (dog, cat, bunny, fox, bear or panda)
- Pet the mascot: the cursor becomes a hand, and each click gets a random cute reply
- Personal links that address and sign the letter
- Silly four-question quiz before the letter, where every answer is right (and one runs away)
- Love letter opening: tap the wax seal (or wait 4 seconds) and the letter slides out of its envelope
- Drifting rose petals and hearts, with a burst of petals on Yes
- Playful "No" button that moves, morphs, gets nervous and talks back
- A stamped letter after Yes that can be saved or shared as a picture
- Optional sounds, off by default, with a volume bar under the sound button
- Smooth gliding animation with heart trails
- Love meter that fills with jumps
- Secret mode (LOVE key combo or double-click emoji)
- Emoji header rotation on load and Yes clicks
- Multi-language support with rotating subtitles
- Accessibility controls (font size with reset/percent, colorblind palette, dark mode)
- Respects the system's reduced motion setting
- Cursor effects (heart cursor, cupid cursor in secret mode, trail)
- Persistent preferences via cookies (language and accessibility)
- Minimal footer links (Ko-fi + GitHub)
- Favicon

## How to Use
Open index.html in a browser. Use the language selector in the top-right and the accessibility menu for display options.

## Personal Links
Add any of these to the end of the page's address:

| Setting | Example | What it does |
|---|---|---|
| `to` | `?to=Maria` | Writes "For Maria" on the envelope |
| `from` | `?from=Nikos` | Signs the letter |
| `pet` | `?pet=cat` | Picks the mascot: `dog`, `cat`, `bunny`, `fox`, `bear` or `panda` |
| `lang` | `?lang=en` | Opens in that language, using its file name in `lang/` |

Join several with `&`, for example `?to=Maria&from=Nikos&pet=cat`. Names are part of the link, so anyone who has the link can read them.

## Editing Texts and Languages
Every language has its own file in `lang/` (for example `lang/el.js` for Greek). To add one, copy a file, change the language code and texts, and add its `<script>` line to `index.html`. The language menu follows the order of those lines.

## Files
- `index.html`, `style.css`, `script.js`: the page, its look and its flow
- `mascot.js`, `keepsake.js`, `sounds.js`, `params.js`: the pets, the saved picture, the sounds and the link settings
- `lang/`: all texts, one file per language
- `tests/`: run with `node --test tests/*.test.js`

## Icon Attribution
Cupid bow and arrow icon sourced from SVG Repo:
https://www.svgrepo.com/svg/171822/cupid-bow-and-arrow
Recolored to match the site's pastel palette.

## Font Attribution
Alegreya by Juan Pablo del Peral (Huerta Tipográfica), bundled in `fonts/` under the SIL Open Font License 1.1 (see `fonts/LICENSE.txt`).

---

<details>
<summary>Prompt History</summary>

1. I want to create a simple valentine's day webpage that will have a question "Will you be my valentine?" and two buttons: Yes, No. The yes button will be clickable, but the no button will jump all around the webpage randomly
	- Created the base page with the question, Yes/No buttons, and a moving No button.
2. Awesome, can we change the graphics to something more minimalistic and with more pastel colors? Prefer burgundy, purple, pink and red
	- Restyled the page with a minimal pastel palette and cleaner typography.
3. Great! Can we make the No button morph into a Yes button that's throbbing with a bright red border after 10 jumps? but when pressed, it won't trigger as the Yes button, but will instead make the no button reappear in a corner.
	- Added a jump counter, morph effect, and fake-Yes click behavior with a corner reset.
4. It needs to stop jumping around after the tenth jump to be clickable. After it's clicked it can start jumping around again
	- Stopped movement while morphed and resumed after the fake-Yes click.
5. can we change the background into small hearts floating around?
also, can we make it look more cute?
Take the attached image as an example to make it look a bit cuter
	- Added floating hearts, glassy card styling, and cuter typography/emojis.
6. The no button sometimes disappears altogether. I'm not sure if it might be getting shrunk to zero dimensions, or if it gets moved outside the dimensions of the browser window.
	- Adjusted positioning logic and cleared conflicting styles.
7. it still disappears after jumping around
	- Improved viewport clamping and cleared transforms.
8. Can you figure out what's wrong?
	- Added detailed debug logs and diagnostics for button positioning.
9. It still disappears
	- Tightened position calculations to keep the button inside the viewport.
10. It got hidden again
	- Added clamping and more viewport metrics in logs.
11. Perfect!
Can we add a funny semi-angry text to appear on screen?
	- Added a playful message on fake-Yes click with timed fadeout.
12. Great! can we add more lines (about 20 in total) and have a single one get chosen randomly?
Also, at the load of the page, can we have the two buttons be on the same line, centered vertically on the page?
	- Added a random pool of lines and centered the buttons.
13. They aren't exactly centered. The no button overlaps with the yes button.
	- Fixed layout by returning No to normal flow on load.
14. The no button can get a bit easy to lose. can we make it stand out a bit more? keep the color pastel if you can.
Can we also make the jumps a bit smoother? less of a teleport action, more of a phasing or a sliding action. If you can, make the transition a bit cute by adding something special to it - improvise
	- Enhanced styling, smooth transitions, and added a heart trail effect.
15. the button disappeared again
	- Moved the No button to the body when jumping to avoid stacking/context issues.
16. Perfect!
Can we add a translation button at the corner that switches from Greek to English Language? along with the appropriate translations for all visible text. And add a cookie so that the browser remembers which language has been chosen.
	- Added language switching and cookie persistence.
17. Perfect! Can we make the Greek language the default one?
	- Set Greek as the default if no cookie is present.
18. awesome! can we make the webpage mobile-friendly?
	- Added responsive styles for smaller screens.
19. Great! for mobile devices though, there will be no cursor to hover, so we need to change the behavior of the no button to work differently for these cases
	- Implemented touch-friendly behavior.
20. can we make it so when I click the yes button, the page will reset? not by a reload, but by resetting the buttons and the bottom text.
	- Implemented a timed reset of the UI without reload.
21. make the reset happen 5 seconds after the yes button is clicked
	- Updated the reset delay to 5 seconds.
22. Can we add more supported languages? Let's add support for French, German, Spanish, Portuguese, Italian, Bulgarian, Romanian, Polish, Chinese, Korean, Japanese
	- Added all requested languages and switched to a dropdown.
23. Awesome! Can we add alternative texts to "Μερικές ιστορίες αγάπης δεν επιτρέπουν το "όχι" 🐾"? Maybe 5 alternatives that get selected on page load.
	- Added rotating subtitle options for Greek.
24. Yeah, let's add rotating subtitles for the other languages as well. Feel free to switch up the tone of the text as well, use different emojis. Just keep it cute.
	- Added rotating subtitles for all languages.
25. Yes, please add more variants and make them playful. Also, if you can, change the subtitle emojis for the greek language. The first 4 all use the same emoji.
	- Expanded subtitle pools and varied Greek emojis.
26. Amazing! Can we also add an accessibility button next to the language select button? When inactive, it will display an accessibility icon, but if you click it, it will expand to reveal four buttons:
- + to decrease/increase font size
another button that will toggle colors for colorblinded people
and the fourth button will toggle between dark and light mode
	- Added an accessibility panel with font, colorblind, and theme toggles.
27. Amazing. Can we have the accessibility settings be stored in a cookie like the language?
	- Persisted a11y settings in cookies.
28. Amazing! Can we add a slight incognito footer at the bottom of the page that links to my ko-fi page?
https://ko-fi.com/pastouris
	- Added a subtle Ko-fi link in the footer.
29. Let's make it more minimal, and can you add the github repository link as well?
https://github.com/nkalaitzian/Valentine-s-Day-2026
	- Simplified footer and added GitHub link.
30. Maybe move the text to the lower-left corner.
	- Moved the footer to the lower-left.
31. Great!
Can we also add rotating emojis for the emoji header?
	- Added emoji rotation logic.
32. Actually, let's keep the emojis still
Let them change on page load, or when the yes button is clicked
	- Limited emoji changes to load and Yes clicks.
33. Oh, let's also rotate the subtitle when the yes button is clicked
	- Rotated subtitles on Yes click.
34. Can you create a simple README explaining what the page is?
Also, create a different section at the bottom of it, displaying every prompt I've asked you so far, from the beginning to the end. If I keep prompting you, add them to the end of the readme.
	- Added README with a prompt history section.
35. Can you think of a way to make the webpage more fun?
Either by adding more functionality, an easter egg, or something else.
	- Proposed secret mode, love meter, and cursor trail.
36. I love all three of these ideas.
	- Implemented all three features.
37. In the accessibility buttons, can we add a reset for the font size and a percentage display for how the size has changed?
	- Added a reset control and live font size percentage readout.
38. keep in mind to always update the README.md file with every new prompt
	- Acknowledged and will keep appending new prompts with summaries.
39. Perfect! Can we also add an icon for the browser tab?
	- Added a simple heart favicon and linked it in the HTML head.
40. Can we make the cursor change into a cupid bow and arrow when something happens? improvise on the conditions
	- Added a cupid cursor that activates during secret mode or when the love meter fills.
41. That doesn't really look like a cupid bow and arrow. Can you fix it?
	- Refined the cursor SVG for a clearer cupid arrow look.
42. Maybe just a cupid arrow? Like an arrow with a heart at the pointy end, and feathers at the back.
	- Replaced the cursor with a heart-tipped arrow design.
43. maybe something that looks more like this
	- Updated the cursor SVG to resemble the shared bow-and-arrow style.
44. Change the colors to fit the color scheme
Also, the shape is wrong
	- Adjusted the cursor colors to the pastel palette and simplified the bow silhouette.
45. I've downloaded a SVG from
https://www.svgrepo.com/svg/171822/cupid-bow-and-arrow
can you rename the file, color it with some of the colors we're already using and add a disclaimer in the readme about the source of the icon?
	- Replaced the cursor icon with the downloaded SVG, recolored it, and added attribution.
46. Rotate the svg 90 degrees counterclockwise
	- Rotated the cupid cursor SVG by -90 degrees.
47. Have the cursor be a heart at all times, with the point of the heart pointing to the upper-left
The cursor can still change to the cupid bow when secret mode is turned on
	- Added a heart cursor as the default and kept the cupid cursor for secret mode.
48. Rotate the heart cursor svg 180 degrees
	- Rotated the heart cursor SVG by 180 degrees.
49. secret mode disables dark mode
	- Added combined dark-mode + secret-mode styles so dark mode stays active.
50. Update the readme to showcase all features
	- Expanded the features list to reflect all current functionality.
51. Can we make the Yes button grow like 10% bigger every time the No button jumps? It can reset in size after the yes button is clicked.
	- Added progressive Yes-button scaling per No jump and reset on Yes.
52. it stops getting bigger after the no button jumps 10 times
	- Raised the maximum Yes-button scale so it keeps growing longer.
53. remove the upper limit
	- Removed the cap so the Yes button can grow indefinitely.
54. let's try to improve the site and make it more elegant, romantic and beautiful to look at, with nice smooth animations
	- Proposed three directions: a love letter, a moonlit garden, or polishing the existing look.
55. go with the love letter
but I'm thinking for next year's valentine, we could do a short silly quiz before, and end up with the love letter you're proposing
	- Rebuilt the page as a love letter in a wax-sealed envelope, with new typography, colors and motion. The quiz is planned as the next step.
56. keep all four questions and build the quiz
however on the second, let's have it be dog instead of cat
	- Added the quiz before the envelope in all languages, with the dog as the blanket thief.
57. I tested the site, and it looks perfect
let's refactor index.html and split the css and javascript into their own files
	- Moved the styles to style.css and the behavior to script.js, with no visual or functional changes.
58. let's move every text and translation into its own separate file, separating each language into their own file/folder
	- Moved all texts to one file per language in lang/, and translated the secret mode message and accessibility labels that were English only.
59. can you think of ways to make the site more cutesey and likeable?
	- Proposed a mascot, a No button with feelings, personal names, a keepsake after Yes, and soft sounds.
60. let's add all of them in a plan, and also add a sixth, the ability to choose your mascot with a url param, like `?pet=cat`
	- Wrote the plan for all six features in docs/superpowers/plans/.
61. let's also plan a config page before any of that, inaccessible from nowhere in the page, just if someone knows to go to `/config`
	- Added the config page to the plan, ahead of the other features.
62. go, build everything here starting with the config page
	- Built the config page, mascot, nervous No button, personal names, keepsake picture and sounds.
63. tip: you can upload screenshots in the PR directly with gh / it'll help me review the PR
	- Attached the screenshots to the PR itself instead of committing them.
64. open the PR with the screenshots once the review is done
	- Fixed the review's findings (double tap on Yes, iPhone sound, picture without fonts, screen reader message, secret mode after Yes) and opened the PR.
65. merge it
	- Merged the PR into main, which publishes the site.
66. delete the cuter-valentine branch / also, I click the sound icon and nothing happens
	- Deleted the branch, made every sound three times louder and the sound button answer with the chime.
67. it's too loud / when I go over the sound button, can't it extend downwards into a volume control bar?
	- Lowered the default volume and made the sound button unroll into a volume bar that is remembered.
68. push it
	- Published the volume bar.
69. can we also make the pet interactible? / like when the cursor is hovering over it, it turns into a hand that's about to pet it, and when you pet it, it says something cutesy but random
	- Made the pet a button with hand cursors, a happy squish with hearts, and eight random replies in every language.
70. push it
	- Published the pettable mascot.
</details>
