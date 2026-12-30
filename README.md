# ASE WARS

[Play it](https://razor29.github.io/ase-game/)

A long time ago, in a calendar far, far away… Gal promoted himself while Yariv went for coffee. Nine episodes, ten bosses and six game modes stand between you and Jesse’s performance review.

**Aim with the mouse, click or hold F to shoot, press Space to jump and use A / D to dodge.** On a phone, drag Fire to aim while firing.

## Modes

| Mode | What happens |
| --- | --- |
| [Campaign](https://razor29.github.io/ase-game/) | Eight coworkers in a new order every time, then Yariv, then Episode X: A.M.I.R., the Autonomous Machine for Imaginary Results. It has a secret weapon. Every round is harder than the last, and each win is saved in this browser |
| [Overtime](https://razor29.github.io/ase-game/?mode=overtime) | Endless shifts on one health bar. Pick one of three perks after each. Every fourth shift is double-booked |
| [Double-booked](https://razor29.github.io/ase-game/?mode=pairs) | Eight fights against two or three bosses at once. They take turns, and the last ones standing get angry |
| [Inbox Zero](https://razor29.github.io/ase-game/?mode=inbox) | No bosses, just waves of mail. Shoot everything except the green phishing mail |
| [Daily stand-up](https://razor29.github.io/ase-game/?daily) | One fight a day with two odd rules. It is the same for everyone, and the result copies to your clipboard |
| [Custom invite](https://razor29.github.io/ase-game/?mode=custom) | Pick up to three bosses, stack any of twelve conditions, then send the link to a colleague with your score to beat |

Pace has three settings: Casual Friday, Full-time and On call. On call bosses aim where you are going to be.

[Level Select](https://razor29.github.io/ase-game/?levels) starts any episode without moving your campaign checkpoint. You can also link to a boss directly, such as [Gal](https://razor29.github.io/ase-game/?boss=gal), [Elad](https://razor29.github.io/ase-game/?boss=elad) or [Yehuda](https://razor29.github.io/ase-game/?boss=yehuda).

## Reading an attack

Every shot paints its path on the floor ahead of it. **A wide red path with arrows is going to hit you where you stand. A thin green one is going to miss.** Step aside or jump and it changes as you move.

The shot itself has a colour that tells you what else you can do about it.

| Colour | Do this |
| --- | --- |
| Red | Dodge it. Lines on the floor show where a volley will go. They are amber while he aims, then turn red or green when the aim locks |
| Cyan | Shoot it back, or dash through it |
| Violet | Shoot it down |
| Gold | A shockwave. Jump over it |
| Green | Safe. Stand here, or leave it alone |

Red arcs around the crosshair point at anything that is about to hit you, longer the sooner it lands. Let one pass close by for a near miss: it adds score, style and shield charge. Style climbs from Intern to Acting Gal and multiplies your score. Getting hit is embarrassing and costs you rank.

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Move | WASD | Left stick |
| Shoot | Hold left click or F | Hold Fire |
| Jump | Space or J | Jump |
| Dash | Shift | Dash |
| Shield | Q when charged | Shield |
| Swap weapons | E, 1, 2, 3 or right click | Swap |
| Reload | Automatic or R | Automatic |
| Pause | Esc, P or Ⅱ | Ⅱ |
| Music volume | Pause → Music | Pause → Music |
| Mute all sound | V or speaker icon | Speaker icon |
| Aim | Mouse or left/right arrow keys | Swipe or drag Fire |

## Weapons

1. **CC-9000.** Accurate at any range. Land seven hits in a row to power up the eighth.
2. **Panini.** Six pellets. Get close and center it.
3. **PDF-614.** Fires the whole slide deck. It travels, so lead the target. The blast clears shots out of the air, and aiming it at your own feet is a jump.

## Winning a duel

Everyone arrives from wherever they really were. Click to skip the entrance; it is not on the clock.

- Airborne hits deal 50% extra damage. A gold token doubles damage for six seconds. The two do not stack.
- Explore the side ramps, vault onto intact cover and step on blue launch pads to reach the upper decks.
- Cover stops projectiles. Shoot a case or dash through it when the boss is close and the blast deals 36 damage. Pick up the drop for a reload, a fresh dash and either up to 24 HP or four seconds of rapid fire.
- Dash through an attack at the last second to slow time and counter. Press Q when charged to clear incoming shots.
- Keep the pressure on and the orange bar under a boss’s health fills up. At the end of it is **burnout**: the attack is cancelled, the boss sits down for two seconds, and dashing into them delivers a performance review for 70 damage. Each one takes longer to earn.
- Sidestep Michael’s punch so he crashes into cover. Shoot Sean’s eggs before they hatch. Yaron will return your return, so win the rally.
- [Yehuda](https://razor29.github.io/ase-game/?boss=yehuda) throws תעודות כשרות. Shoot a certificate back for 72 damage.
- Yariv throws Jesse’s tennis balls. Leave the circles, then shoot the bounce back at him. When Jesse barks, move off the pink paw print. She is invulnerable and a mandatory cuddle costs 12 HP.
- Tal’s cola comes from the ceiling. Leave the circles, then shoot the cans that keep rolling.
- A.M.I.R. throws three tasks at a time and tells you about it. The one with the blue ring can be reassigned: shoot it back. The epic comes from above.
- A.M.I.R. calls in its secret weapon when it is nearly finished. Do not be fooled by the shadow. Shoot his chairs out of the air and jump when he stomps.
- When A.M.I.R. hallucinates, only three of the seven shots are real. The real ones are solid.

## Soundtrack

Every boss has a theme, and it picks up after the halftime joke. The title crawl, menu and mode screens have their own music: a heroic space-opera score played by an orchestra we could afford. All of it is original and synthesised from scratch. Pause and select Music to cycle through volume settings independently of the sound effects. Your browser remembers the setting.

A.M.I.R. has a voice. It is nobody’s: a made-up robot, generated on a laptop from a written description and then put through a vocoder.

## Office Cam

Watch all ten animated sketches from the menu and download the GIFs. [Open Office Cam](https://razor29.github.io/ase-game/?cam=gal). The GIF downloads need a connection.

## High scores

Everybody shares one board for the campaign, Overtime, Inbox Zero and the daily stand-up. Pick a nickname after a run and your best score goes up. The game sends the nickname, the score and one line about the run. No score is sent until you pick a name.

To run a copy with a board of its own:

1. Create a separate free project at [supabase.com](https://supabase.com) just for this.
2. Open its SQL Editor, paste in [leaderboard.sql](leaderboard.sql) and run it.
3. Copy the project address and the **publishable** key into the top of [src/board.js](src/board.js), then test and build. Both are meant to be public. The secret key and the database password are not, and the board refuses to work with a secret key. Leave the address and key empty, and the game never mentions a board or contacts anyone.

Anyone with the link can read the board. The table itself is out of reach: the public key can only ask for the top 25 or hand in a score, which the database checks, caps and keeps only if it is better. The game still runs on the player’s machine, so a determined colleague can cheat. That is what the daily stand-up is for.

A free project goes to sleep after a quiet week. Scores wait in each player’s browser until someone presses Resume in the dashboard.

## Development

Serve the repository root with `python3 -m http.server 8000`. Use a WebGL 2 browser and try landscape on phones. Run `npm ci`, `node --test test.mjs` and `npm run build` after changes to refresh the bundle and offline manifest for GitHub Pages.

This is an unofficial office parody. The dialogue and situations are fictional. See [NOTICE.txt](NOTICE.txt) for third-party licenses.
