---
title: "CNC Crashes Are Not Bad Luck: What to Check Before the Program Leaves the Office"
description: "Most CNC crashes happen during rapid moves, not cutting. Five checks cover simulation, offsets, fixture clearance and dry run before a program hits the machine."
pubDate: 2026-12-28
category: "Machining Tips"
tags: ["crash prevention", "toolpath verification", "dry run", "single block", "G00", "work offset", "Mastercam", "collision detection", "tool length offset"]
system: "general"
author: "Eternal CNC Engineering Team"
---

When a machine crashes, most people assume a programming error or an operator who was not paying attention. That diagnosis is too coarse.

Trace a crash backwards and the most common point of origin is not a cutting move. It is one of the moves where no chip is cut: the first G00 at the top of the program, the first G00 after a tool change, the instant a work offset switches, or the rapid back to machine home at the end. The tool is not in the material, it is travelling at rapid speed, and the holder, the collet nut and the long boring bar are all moving with it.

The short version: a crash is rarely a syntax bug. It is an assumption built into the program that no longer matches the machine in front of you. So before the program leaves the programmer's desk, the question is not "is the code correct" but "which assumptions have never been tested".

## 1. Simulation passed. So why did it crash?

Two things get confused here: toolpath verification and machine simulation.

Toolpath verification traces the tip of the tool against the stock. It assumes there is no holder, no fixture and no machine travel limit. For catching gouges, that is enough. For catching crashes, it is not.

Machine simulation puts the holder, collet, turret, fixture and machine components into the same scene. Mastercam 2024 reworked the workflow here: for mills and routers, simulation settings now live in the Machine Group Setup panel, the former Components tab content moved to Stock Setup and Workholding, and Stock Override lets you choose the stock model on the way into simulation. More useful still, Mastercam Simulator can export collision reports: Save Report writes a CSV listing each offending move, the event, the components involved and the range of the event, which can be handed to someone else to review. Mill-turn simulation also checks tool orientation.

But simulation is only responsible for what you entered. If the tool library holds a cutter with no holder and no gauge-line stickout, a clear tip proves nothing about the holder. If the tool length in the library does not match the tool in the spindle, the clearance on screen is fiction. "No collision in simulation" means "no collision in the model you built", not "no collision on the machine".

## 2. The two most dangerous lines: the first G00, and the first G00 after a tool change

There is an old shop rule worth taping to the monitor: the first G00 in a program, and the first G00 after every tool change, are the blocks where crashes cluster.

The reason is not mysterious:

- At program start, the modal state left by the previous job, the tool sitting in the spindle and the actual Z height may not match the program header;
- After a tool change, the new tool may stick out far more than the last one. Boring bars and deep-cavity cutters are the usual suspects: one sweep of the turret or the tool-change arm and they catch the workpiece or a clamp;
- If the tool has not retracted to a safe height before or after the change, a single rapid at an angle drives straight into the stock or the fixture.

A crude but effective habit: put the retract G00 before a tool change well clear of the stock, then use a second G00 to position at the start point. In single block there is room to react if the first move is off. An extra move is cheap. A few seconds of rapid is nothing next to a spindle hit.

## 3. The program did not change. The zero did.

This category stings because not a line of code may be wrong.

- **Wrong work offset:** G54 and G55 confused, or a second-op offset never updated after re-fixturing. The whole toolpath shifts onto the fixture.
- **Wrong tool length offset:** length never measured, wrong H number, or a decimal point in the wrong place. One missing decimal turns 0.5 into 5, and the first plunge is ten times too deep.
- **Cutter compensation or a canned cycle left active:** G41/G42 never cancelled, or a G81 drilling cycle still modal when the next move starts. The control keeps executing the previous state.
- **The G53 trap:** G53 moves in machine coordinates, not work coordinates. It can be perfectly legal code and still crash, because if the tool is still above the workpiece or the fixture when G53 sends it to machine home, the rapid takes it straight through the clamp. This is the one most often missed in a post-mortem that concludes "the program was fine".

Offsets and modal state are conditions on the shop floor, not text in a posted file. The setup sheet has to state which tool, which H, which D, which G54 and where the tool retracts before a change, so the programmer and the operator are reading the same table.

## 4. Model the fixture, not just the stock

Plenty of simulation models contain one block of stock and nothing else. No vise, no clamps, no locating blocks, no parallels. The toolpath circles the stock cleanly and the rapid puts a cutter into a clamp bolt.

Mastercam 2024 assigns fixture and workholding setup to the Workholding page for exactly this reason: it makes the step mandatory rather than decorative. At minimum, model the fixture body, clamps and bolts, the exposed stock on the part, and the machine travel envelope. Model the stock as it arrives, too. Castings and forgings often carry more stock than the program assumes, which eats the clearance on the first rapid.

One more thing worth clearing: Mastercam's machine simulation flags near misses as well as hard collisions. A holder skimming the fixture or a collet nut wrapping past a boss did not crash this time. Next batch, with slightly different stock or a clamp that has loosened, it will. Treat a near miss as a finding to fix, not as "no alarm, good to go".

## 5. The last gate: dry run, single block, override

Simulation is virtual. The dry run on the machine checks the real coordinates and the real offsets.

A safe sequence to start with:

1. Check the tool number, tool length, cutter offset and work offset on the setup sheet against what is actually loaded;
2. Turn on single block and run one block at a time, every rapid move included;
3. Drop the feed override. The usual dry-run range is 25–50% of programmed feed, which buys reaction time;
4. Watch the remaining-distance readout and confirm the move length matches what you expect;
5. Watch the first G00 of every tool, and check the tool is clear of the part and the fixture before any G53 to machine home.

One rule is easy to forget: **dry run and single block are setup modes, not machining modes.** Before the real run, reset feed override, dry run and single block. Cutting production with dry-run speed and rapid moves still at rapid is worse, not safer.

## 6. One picture for the order

<figure style="margin:1.8em 0;">
<svg viewBox="0 0 520 338" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five checks before a program leaves the office" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border:1px solid #E5E7EB;border-radius:10px;background:#FFFFFF;">
<text x="24" y="30" style="font-family:system-ui, sans-serif;font-size:21px;font-weight:700;fill:#1F2937;">Five checks before the program goes out</text>
<rect x="16" y="46" width="488" height="52" rx="8" style="fill:#FAFAFA;stroke:#D9D9D9;"/>
<circle cx="40" cy="72" r="13" style="fill:#8B0000;"/>
<text x="40" y="78" text-anchor="middle" style="font-family:system-ui, sans-serif;font-size:17px;font-weight:700;fill:#FFFFFF;">1</text>
<text x="64" y="65" style="font-family:system-ui, sans-serif;font-size:18px;font-weight:700;fill:#1F2937;">Toolpath and machine sim</text>
<text x="64" y="90" style="font-family:system-ui, sans-serif;font-size:17px;fill:#4B5563;">Holder, collet, tool length entered?</text>
<rect x="16" y="104" width="488" height="52" rx="8" style="fill:#FAFAFA;stroke:#D9D9D9;"/>
<circle cx="40" cy="130" r="13" style="fill:#8B0000;"/>
<text x="40" y="136" text-anchor="middle" style="font-family:system-ui, sans-serif;font-size:17px;font-weight:700;fill:#FFFFFF;">2</text>
<text x="64" y="123" style="font-family:system-ui, sans-serif;font-size:18px;font-weight:700;fill:#1F2937;">The two risky G00s</text>
<text x="64" y="148" style="font-family:system-ui, sans-serif;font-size:17px;fill:#4B5563;">First move, first after a change</text>
<rect x="16" y="162" width="488" height="52" rx="8" style="fill:#FAFAFA;stroke:#D9D9D9;"/>
<circle cx="40" cy="188" r="13" style="fill:#8B0000;"/>
<text x="40" y="194" text-anchor="middle" style="font-family:system-ui, sans-serif;font-size:17px;font-weight:700;fill:#FFFFFF;">3</text>
<text x="64" y="181" style="font-family:system-ui, sans-serif;font-size:18px;font-weight:700;fill:#1F2937;">Offsets and modal state</text>
<text x="64" y="206" style="font-family:system-ui, sans-serif;font-size:17px;fill:#4B5563;">G54, H/D, decimals, cancel cycles</text>
<rect x="16" y="220" width="488" height="52" rx="8" style="fill:#FAFAFA;stroke:#D9D9D9;"/>
<circle cx="40" cy="246" r="13" style="fill:#8B0000;"/>
<text x="40" y="252" text-anchor="middle" style="font-family:system-ui, sans-serif;font-size:17px;font-weight:700;fill:#FFFFFF;">4</text>
<text x="64" y="239" style="font-family:system-ui, sans-serif;font-size:18px;font-weight:700;fill:#1F2937;">Fixture and travel</text>
<text x="64" y="264" style="font-family:system-ui, sans-serif;font-size:17px;fill:#4B5563;">Clamps, vise, stock, near misses</text>
<rect x="16" y="278" width="488" height="52" rx="8" style="fill:#FAFAFA;stroke:#D9D9D9;"/>
<circle cx="40" cy="304" r="13" style="fill:#8B0000;"/>
<text x="40" y="310" text-anchor="middle" style="font-family:system-ui, sans-serif;font-size:17px;font-weight:700;fill:#FFFFFF;">5</text>
<text x="64" y="297" style="font-family:system-ui, sans-serif;font-size:18px;font-weight:700;fill:#1F2937;">Dry run and reset</text>
<text x="64" y="322" style="font-family:system-ui, sans-serif;font-size:17px;fill:#4B5563;">Single block, override, distance</text>
</svg>
<figcaption style="margin-top:.6em;font-size:.85rem;color:#6B7280;text-align:center;">Figure 1 · Five checks before a program leaves the office: the first four at the computer, the fifth on the machine</figcaption>
</figure>

The first four gates happen at the computer and cost only time. Only the fifth touches the machine. The order cannot be reversed: an interference that should have been caught in simulation and is left for the dry run to discover is not verification, it is a bet.

## Where we stand on this

Our shop runs 30 CNC machines, and programming and machining work from the same setup sheet: tool number, tool length, cutter offset, work offset and retract height in writing, with the collision report handed over alongside the program. There is nothing sophisticated about it. It puts the assumptions in the program where the next person can check them.

What program safety saves is never a few seconds of rapid. It is the spindle, the fixture and the delivery date. If something on your drawing is uncertain, we can go through it before quoting.

[Free DFM review and quote](/contact/get-a-quote)

## Sources

- Mastercam, [Exporting Collision Reports (Mastercam 2024)](https://my.mastercam.com/whats-new-2024/whats-new-2024_exporting_collisions): collision reports export to CSV, listing moves, event, objects involved and the range of the event.
- Mastercam, [New Mastercam Simulator Workflow for Mill and Router Machines (Mastercam 2024)](https://my.mastercam.com/whats-new-2024/whats-new-2024_simulator_options): simulation settings consolidated in Machine Group Setup, Components moved to Stock Setup and Workholding, Stock Override supported.
- Mastercam, [Mastercam Simulator new features (Mastercam 2024)](https://my.mastercam.com/whats-new-2024/?tid=1596): tool orientation checking in mill-turn simulation and collision report export.
- Industrial Monitor Direct, [CNC Machine Crash Prevention: Dry Run Safety and G-Code Best Practices](https://industrialmonitordirect.com/pl/blogs/knowledgebase/cnc-machine-crash-prevention-dry-run-safety-and-g-code-best-practices): 25–50% feed range for dry run, single block, remaining distance and the G53 G00 risk.
