---
title: "Before We Quote, We Read the Drawing: What a Drawing Review Actually Checks"
description: "A slow drawing review saves rework later. Three checks: does the drawing agree with itself, can we make it, and can we prove it is right. Pass all three and the whole job goes faster."
pubDate: 2026-12-02
category: "Machining Tips"
tags: ["drawing review", "DFM", "engineering drawing", "datum", "tolerance", "machining process", "quoting"]
system: "general"
author: "Eternal CNC Engineering Team"
---

When a drawing arrives, the first thing we do is not quote it.

We read it.

Some people think that means glancing at it and saying yes or no. It does not. A glance answers only one question: "have we made something like this before?" A real review asks three different things: does the drawing agree with itself, can we actually make it this way, and how will we prove the part is right when it is done.

Those three checks feel slow. In fact they save time everywhere downstream. A problem missed on the drawing turns into a stopped machine, rework, and revised files later. By then it costs far more than the half hour we would have spent catching it up front.

## 1. Does the drawing agree with itself?

Start with the paper, before any machine is involved.

- **Do the views line up?** Take one feature and trace its position across the views. If you cannot reconcile them, one of the views is wrong.
- **Does the dimension chain close?** Add the dimensions up and compare with the overall. Each one can be right on its own and still not add up.
- **Is the datum clear?** Which face is zero, which hole locates the part. The datum is the line most often left off a drawing. Without it, the machinist picks one, and it may not be the one assembly uses.
- **Do any callouts fight each other?** A tight tolerance in one place and a general tolerance that overrides it in another. Or the 3D model and the 2D drawing disagree. Settle it now or the part will be wrong one way or the other.

When this check turns something up, the best outcome is a quick phone call. The worst is that nobody, including the customer, can say for sure. That is fine too — it is much cheaper to find out now.

<figure style="margin:1.8em 0;">
<svg viewBox="0 0 520 296" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three checks of a drawing review" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border:1px solid #E5E7EB;border-radius:10px;background:#FFFFFF;">
<text x="260" y="30" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Every drawing goes through three checks</text>
<rect x="24" y="52" width="152" height="196" rx="10" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<rect x="184" y="52" width="152" height="196" rx="10" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<rect x="344" y="52" width="152" height="196" rx="10" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="100" y="82" text-anchor="middle" style="font-size:19px;font-weight:700;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">1 · Consistent</text>
<text x="260" y="82" text-anchor="middle" style="font-size:19px;font-weight:700;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">2 · Makable</text>
<text x="420" y="82" text-anchor="middle" style="font-size:19px;font-weight:700;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">3 · Verifiable</text>
<text x="42" y="116" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Views agree</text>
<text x="42" y="148" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Dims close</text>
<text x="42" y="180" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Datum clear</text>
<text x="42" y="212" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Callouts fit</text>
<text x="202" y="116" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Tool access</text>
<text x="202" y="148" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Workholding</text>
<text x="202" y="180" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Machine travel</text>
<text x="202" y="212" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Process order</text>
<text x="362" y="116" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Gauges ready</text>
<text x="362" y="148" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Same datum</text>
<text x="362" y="180" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Report ready</text>
<text x="362" y="212" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Tolerance call</text>
<text x="100" y="262" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Fix on paper</text>
<text x="260" y="262" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Fix in process</text>
<text x="420" y="262" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Fix before ship</text>
<text x="260" y="286" text-anchor="middle" style="font-size:17px;fill:#6B7280;font-family:system-ui, 'Segoe UI', sans-serif;">The further right you find it, the more it costs</text>
</svg>
<figcaption style="margin-top:.6em;font-size:.85rem;color:#6B7280;text-align:center;">Figure 1 · Three checks: the same problem is one edit on paper, and a batch of scrap before shipping</figcaption>
</figure>

## 2. Can we actually make it?

Now the shop floor gets involved. The question is not "can it be made" — most parts can. It is "what will it cost to make it to this standard."

**Can a tool reach it?** An ordinary-looking inside corner becomes a problem if its radius is smaller than the cutter. You either change the design to open the corner, use EDM, or finish it by hand. Those three options cost very different amounts. Spotting the radius during review is much cheaper than hitting it on the machine.

**Will it hold in the fixture?** Thin walls, odd shapes, and parts with no ready datum surface often fail at holding rather than cutting. Poor workholding means tool deflection and distortion, and dimensions drift after the cut. During review we work out how the part sits on the machine. If we cannot, we build a fixture first.

**Is the machine big enough?** Does the envelope fit the travel, are there angles that need five-axis in one setup, does it need special tooling. None of these are impossible. They just need scheduling, not a surprise on the table.

**What is the process order?** Does rough stock need to rest and release stress, does it need aging, which step must be measured at controlled temperature. Decide all this during review, because it sets the lead time.

The answer to this check is not yes or no. It is "yes, at this price, in this many days." The same part can cost very different amounts depending on one corner radius. That judgement belongs before the job starts, not after.

## 3. How will we prove it is right?

This check gets skipped most often, and it belongs in the review.

A tolerance is printed on the drawing, so we ask: what measures that feature? Is the gauge accurate enough? Is the measurement datum the same one called out on the drawing? Some dimensions need a CMM, some need a dedicated fixture. Arrange that ahead of time, not after the part is finished.

More important: **how will you inspect it?** Do you want a dimensional report, a material certificate, first-article inspection? Agree on the format and the pass/fail rule before we start. Otherwise the part is done and both sides are describing different standards.

If this check finds that the drawing asks for something nobody can prove, that is a drawing problem, not a machining problem. Raise it now. It is a lot better than arguing after delivery.

## 4. What actually makes review slow?

It is not careful reading. It is that these steps cannot be skipped.

- **You have to walk the whole route in your head.** From raw stock to finished part, where can each step go wrong, and how does that error affect the next step. That is not looking something up. It is reasoning through it.
- **You have to guess what the drawing left out.** Drawings are never complete. Separating "deliberately unspecified" from "forgotten" takes shop experience. Get it wrong and you learn at rework cost.
- **You have to ask and wait.** A question can take half a day to answer. That half day is not waste. It buys certainty.

So a slow review is about keeping uncertainty out of the shop before the spindle turns. Once it does, every unresolved detail gets paid for in real money.

<figure style="margin:1.8em 0;">
<svg viewBox="0 0 520 308" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cost of finding a problem at each stage" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border:1px solid #E5E7EB;border-radius:10px;background:#FFFFFF;">
<text x="260" y="30" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">The same problem costs very different amounts</text>
<line x1="48" y1="242" x2="474" y2="242" style="stroke:#D9D9D9;stroke-width:1.5;"/>
<rect x="36" y="80" width="108" height="40" rx="8" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="90" y="105" text-anchor="middle" style="font-size:18px;font-weight:700;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Review</text>
<rect x="144" y="114" width="120" height="40" rx="8" style="fill:#FAFAFA;stroke:#9CA3AF;stroke-width:1.5;"/>
<text x="204" y="139" text-anchor="middle" style="font-size:18px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Program</text>
<rect x="264" y="148" width="108" height="40" rx="8" style="fill:#FAFAFA;stroke:#9CA3AF;stroke-width:1.5;"/>
<text x="318" y="173" text-anchor="middle" style="font-size:18px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Machining</text>
<rect x="378" y="196" width="108" height="40" rx="8" style="fill:#FAFAFA;stroke:#9CA3AF;stroke-width:1.5;"/>
<text x="432" y="221" text-anchor="middle" style="font-size:18px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Inspection</text>
<text x="90" y="142" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">One edit</text>
<text x="204" y="176" text-anchor="middle" style="font-size:17px;fill:#6B7280;font-family:system-ui, 'Segoe UI', sans-serif;">Rewrite code</text>
<text x="318" y="210" text-anchor="middle" style="font-size:17px;fill:#6B7280;font-family:system-ui, 'Segoe UI', sans-serif;">Stop the job</text>
<text x="432" y="268" text-anchor="middle" style="font-size:17px;fill:#6B7280;font-family:system-ui, 'Segoe UI', sans-serif;">Rework</text>
<text x="260" y="294" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Find it left, pay less · find it right, pay more</text>
</svg>
<figcaption style="margin-top:.6em;font-size:.85rem;color:#6B7280;text-align:center;">Figure 2 · Review moves the discovery point to the left, where it is cheap</figcaption>
</figure>

## 5. What we actually ask in that half hour

We keep a short list of questions. We do not use all of them every time, but every drawing passes through it.

- **Is this the final revision?** Anything still undecided?
- **Which feature carries the critical tolerance?** Is it a fit, or does it just look important?
- **Is the measurement datum the same one assembly uses?**
- **Any special requirement on inside corners, deep holes, or thin walls?**
- **Is surface finishing before or after final dimensions?** Anything that needs masking?
- **What report do you need at inspection, and against what rule?**

Any one of these can change the price or the lead time. Ask them and the quote is real. Skip them and the quote will be revised later.

Some people worry that asking so much annoys the customer. Our experience is the opposite. **The customers who answer everything up front have the smoothest jobs.** The difficult ones are those who say "whatever you think is best" at the start, then measure against a standard they never mentioned.

<figure style="margin:1.8em 0;">
<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six questions from a drawing review" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border:1px solid #E5E7EB;border-radius:10px;background:#FFFFFF;">
<text x="260" y="30" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Six questions from a drawing review</text>
<rect x="28" y="48" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="71" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">1. Final revision? Anything still undecided?</text>
<rect x="28" y="88" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="111" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">2. Which feature carries the critical tolerance?</text>
<rect x="28" y="128" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="151" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">3. Is the datum the one assembly uses?</text>
<rect x="28" y="168" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="191" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">4. Corners, deep holes, thin walls — special needs?</text>
<rect x="28" y="208" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="231" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">5. Finish before or after size? Masking needed?</text>
<rect x="28" y="248" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="271" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">6. What report, and against what rule?</text>
</svg>
<figcaption style="margin-top:.6em;font-size:.85rem;color:#6B7280;text-align:center;">Figure 3 · Any one of these six questions can change price or lead time</figcaption>
</figure>

## Where we stand on this

Eternal CNC machines precision components for robotics, computing and cooling, medical, and automation equipment. We review the drawing before we quote it — all three checks — so the price and lead time we give you will hold.

Routine quote requests get a reply within two hours, and we tell you the same day whether we can make a drawing. For prototypes or small batches, send it over. Against your tolerances and material, we will tell you honestly whether we can make it, how long it takes, and where one early edit would save the most.

[Free DFM review and quote](/contact/get-a-quote)
