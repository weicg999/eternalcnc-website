---
title: "What the Quote Doesn't Say: Eight Costs That Show Up Later"
description: "A CNC quote is five lines; the invoice is longer. Eight costs that never appear on the quote, plus an included / not included table for your next RFQ."
pubDate: 2026-12-16
category: "Machining Tips"
system: "general"
tags: ["CNC machining", "quoting", "procurement", "hidden cost", "RFQ"]
author: "Eternal CNC Engineering Team"
readingTime: "7 min read"
---

A CNC quote usually has five lines: material, machining, quantity, lead time, total. Put three quotes side by side, pick the cheapest, and it looks like a decision.

The five lines are not the whole cost. What gets added at settlement is almost never on the table — usually not because anyone hid it, but because the trade assumes "everyone knows this." The shop doesn't write it. The buyer doesn't ask.

These eight get missed most often, and they are the ones that cause arguments right before delivery.

## 1. Second setup: the price assumes one clamping, your drawing has three sides

A part that can't be finished in one clamping is not in the same price class as one that can.

Turning the part over is not just rotating it: re-indicate, re-touch the tool, re-run the first article. Each of those takes a machine and a person. Go from one setup to three and the hours don't triple — they multiply, because indicating and first-article checks are fixed costs, and the smaller the batch, the bigger their share.

A 0.5 mm wall or an 8:1 depth-to-width pocket makes it worse. A little extra clamping force and the part springs, so you usually need soft jaws or a support fixture made for this job.

There is only one question that verifies it: "How many setups is this price based on?" A quote that can't answer will probably grow later.

We run 30 CNC machines including 5-axis. On multi-sided parts a single 5-axis setup covers more faces — but if the quote was estimated as three 3-axis setups and production is scheduled on a 5-axis, the two prices won't match.

## 2. Deburring: the finishing operation nobody quotes

Milling always leaves a burr. Sharp edges, cross holes, inside corners — the closer a feature is to a mating surface, the more the burr matters.

On a quote deburring is often one word, or nothing at all. It is real labour: two minutes per part is thirty-plus hours on a thousand.

"Deburr, chamfer C0.5" on a drawing and a blank are two different prices. Written down, the quote is accurate. Not written, you either pay later or the burr ships.

Same for surface roughness. Standard milled finish is Ra 1.6–3.2. A few faces finer than that means a different toolpath, a finishing pass, sometimes hand work.

## 3. Surface finishing: priced by area, not by part, and there is a queue

Anodizing, plating and passivation are priced nothing like machining: by surface area, by rack, by minimum lot charge — not by piece count. Add one blind hole that has to be masked and the price moves.

Masking is the most commonly missed item. Threads, mating faces and conductive surfaces cannot take the film; someone has to protect them by hand, and if it's done badly the part is reworked.

Time counts too. Outside processing runs on its own queue; if it sits in the middle of your schedule it drags the whole lead time. We do process review and follow-up on finishing, but the line belongs to long-term partner shops, not to us.

The most common disagreement: the quote says "finishing not included" and the buyer read it as included.

## 4. Inspection: 100% and sampling are an order of magnitude apart

A ±0.05 mm general tolerance gets sampled. A ±0.01 mm critical dimension usually gets measured part by part.

What you are paying for is people and time. Gauges need hands, data needs recording, reports need signing. Full inspection on a thousand parts versus a hundred-part sample is several times the cost.

Two documents get confused: the first-article inspection report and the outgoing inspection report. The first proves the machine, program and fixture are right. The second proves this lot is good. Which one, how many pages, who signs — settle it before the quote.

Inspection is either inside the unit price or listed separately. It never disappears.

## 5. Packaging: the money you save is usually paid back in damage

An anodized aluminum part is a finished surface. Dump it in a box and one knock writes it off.

Bags per part, dividers, protective film on critical faces — all labour and material. The per-piece cost looks small; at low volume its share of the unit price climbs. Export adds crates, moisture protection and labelling.

"Packaging" can mean three different standards. If it isn't written, it gets done the cheapest way, and then the argument starts.

## 6. Fixtures: a one-time cost, amortized over how many?

Soft jaws, dedicated fixtures, vacuum plates and profile supports are not part of the part, but you can't make the part without them.

Same part, 100 pieces versus 10,000: the same fixture amortized per unit differs by two orders of magnitude. So the unit price alone isn't enough — ask whether the fixture is included, and over how many pieces it is spread.

Prototyping makes the trade-off sharper: build the fixture and the sample is expensive but production is stable; skip it and the sample is cheap but consistency breaks when you scale. Decide before the sample, not after.

We machine to drawing and start at one piece with no batch minimum — which makes the fixture line something to agree on before the order, not after.

## 7. Freight: who pays, is it insured, how many shipments

Who pays freight is the item most often redefined at the last minute.

Collect versus prepaid: same unit price on paper, different money out. Insurance is another line. Split delivery is the clearest one: two shipments, two freights, and the second one is smaller and more expensive per piece. Write all three into the confirmation email before the order; it beats arguing afterwards.

## 8. Scrap and rework: the line nobody wants to raise

Trial cuts, setup, a first article that fails — whose material is that?

A proper quote already contains an implicit scrap rate. It just isn't printed. The less clearly it is written, the more likely it becomes an argument when something goes wrong.

Rework caused by a drawing revision matters more. One version change and the parts already cut may be scrap. Who pays can be settled in one sentence before the order, or in a long conversation after.

Thin walls at 0.5 mm, 8:1 pockets, and parts up to 1200×600×500 are hard by nature and carry a higher scrap rate. A quote far below everyone else is sometimes not efficiency — it's this line not counted. And when it surfaces, the conversation is no longer about money, it's about lead time.

## How to use this: add one column to the quote

One action is enough: ask the supplier to add a column to the quote, one word per row — included, or not included.

| Line | What to ask |
| --- | --- |
| Setups | How many setups is this price based on? |
| Deburring | Deburred and chamfered to what standard? |
| Surface finishing | Included, or quoted separately? Who masks threads and mating faces? |
| Inspection | Sample or 100%? First-article report, outgoing report, or both? |
| Packaging | Bagged per part? Dividers? Export crate? |
| Fixtures | Included in the unit price, or amortized over how many pieces? |
| Freight | Prepaid or collect? Insured? One shipment or several? |
| Rework | Who pays for scrap from setup, first article, or a drawing revision? |

With that column, three quotes finally sit on the same basis. When the basis isn't level, the cheapest one is usually the most expensive.

## The last honest line

We would rather put these eight on the quote than argue about them at delivery. Prototypes 3–5 business days, small batches 7–10 business days, quotes within 2 hours, minimum order 1 piece. ISO 9001:2015, certificate 49226Q00513R001, scope: machining and sales of hardware components.

You can negotiate the unit price. You can't negotiate an operation away. An operation you cut doesn't disappear — it comes back before delivery, in a different form.
