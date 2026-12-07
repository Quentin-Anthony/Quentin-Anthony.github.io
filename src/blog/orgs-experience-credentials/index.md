---
title: "On Orgs, Experience, and Credentials"
date: 2026-12-06
description: "Non-technical advice on PhDs, labs, gaining experience, and standing out, written on a plane."
---

*Non-technical advice post I wrote on a plane. I was reading the [discourse](https://x.com/niloofar_mire/status/2119974277038633296) around [niloofar](https://x.com/niloofar_mire) and [will depue](https://x.com/willdepue) and wanted to speak a bit on this from my perspective, specifically on orgs, gaining experience, and credentials/title. I am not some sage and instead view this as a public diary entry of items I would have benefited from or find myself sharing often. I start with a ton of pretext (I HATE implied or unsubstantiated statements) so feel free to skip around if you already know portions or just don't give a fuck.*

First off the primary point of a PhD is to teach someone how to do research. It's an antiquated system but it's useful to indirectly teach ppl to stick with depth marathons over breadth sprints like in undergrad/masters, it teaches how to rapidly build a deep enough knowledge of a field to see its shortcomings (lit review and exploratory baselines), and then to ideate on ways to resolve them. There are several potential second-order benefits such as learning how to take and give constructive criticism (peer review), how to stick to a crushing problem for a long time despite lack of reward signals, and how to work on a team and fight the problem instead of each other.[^politics] One can of course gain all of this outside of this inefficient 3-6yr process and there are some with HS/BS/MS doing better research than those with PhDs often bc of being exposed to better reward signals and putting more effort into unbiased metacognition/self-reflection. Active effort looks very different from osmosis learning, but more on that later.

This logic of learning without the degree, however, extends to bachelor's and masters as well in two main ways here. First, while one can gain breadth of expertise by oneself, the point of formal institutions is to give external reward signals (in <=masters these are grades and internships, in PhD this is advisor feedback and peer review). They provide the beaten path for those who don't know what they don't know, and are prone to pitfalls and local optima. This, I believe, is why each of these degrees looks so easy in hindsight and partially why "don't get x degree like I did" is common advice. Knowledge is like an optical illusion, and once you see the "correct" image it's hard to see what you saw at the onset.

<figure>
<svg class="fig" viewBox="0 0 700 170" role="img" aria-label="The word HINDSIGHT, drawn only by the shadows of its letters">
<g font-family="'Arial Black', 'Helvetica Neue', Helvetica, Arial, sans-serif" font-weight="900" font-size="112" text-anchor="middle">
<text x="361" y="131" textLength="640" lengthAdjust="spacingAndGlyphs" style="fill: currentColor">HINDSIGHT</text>
<text x="350" y="120" textLength="640" lengthAdjust="spacingAndGlyphs" style="fill: var(--bg)">HINDSIGHT</text>
</g>
</svg>
<figcaption>Only the shadows of the letters are drawn. Once you read the word, it is hard to go back to seeing loose shapes.</figcaption>
</figure>

Secondly there is considerable vestigial baggage in institutional goals/incentives and the students' goals. Bachelors are meant to give you an education, not to prep you for a job. PhD is meant to prepare you for academia, not for industry research. Seemingly subtle distinctions that are important to understand going in.

With the above two in mind, I myself seriously weighed skipping bachelors, and then after bachelors weighed skipping PhD, but I'm very glad I didn't looking backwards. It would be more net work in hindsight to build my curriculum, seek external feedback, find opportunities, and signal my ability to potential orgs. You really can't connect the dots looking forwards, only backwards (ty [Steve](https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says)). As part of my opinion, I would also like to propose a third option here, which I believe has served me well anytime I've done it, which is to proactively take your program by the reins and make it serve your interests. Some examples that fit my own context would be taking courses out of order, testing out of intro weed out classes and gen-eds so that I could get to research faster, getting involved in undergrad research immediately by showing up to prof offices and just asking how to be useful without being too burdensome, demonstrating the usefulness of giving me feedback by trying to genuinely understand authority's perspective and advancing their goals as well as my own, skipping most lectures if it's clear that the textbook is a more direct source of info, taking all PhD core courses at once and just showing up for exams bc PhD gpa doesn't matter compared to research and experience if I don't care about post-doc or academia, getting into interesting projects like [eleutherai's 20B training run on coreweave](https://blog.eleuther.ai/announcing-20b/) by working for free and being useful/agentic on initial grunt work, switching from physics BS to comp sci PhD bc quantum was too far out and I was genuinely interested in distributed DL + willing to start over and be a less competitive applicant. I'm not some paragon to emulate but am trying to convey with more concrete examples that picking and choosing aspects of the system to serve my larger goals has been doable thus far and I, at least, have been happy with it. Most rules are fake and people want young people to succeed as long as they don't cause problems and will back up their asks. I think dropouts do a similar thing, in that they get the prestige for future quality filtering + just enough networking for critical mass, then launch and learn the rest. Those first few big gradient steps show enough of the optimization landscape for successive iterative refinement. Not all fields allow this but ours certainly does, since the vein of recording everything digitally and sharing it is in comp sci dna.[^llms] I think learning in general should be viewed as fitting somewhere on this spectrum.

::: aside
For example I'm currently learning ballet and getting back into sketching. Sketching is easier to self-judge and communicate the 2d concepts, so it can be learned via books and videos. Ballet basically requires live and in-person instruction since it's hard to communicate feedback offline, and in established mediums like books or virtually. Every move spans time and space, and each frame requires high-fidelity precision on the entire body state, and there are countless foundational pitfalls that require costly unlearning. Similarly, the mechanics of the attn op are easy to convey by reading a paper, but distributed training concepts needs some cluster time, and finally learning training alchemy/intuition needs tons of costly empirical ablation experience or rare open logbooks. The degree of whether you need an external institution to get good at what you want depends on your subject of choice or circumstance. From my pov ofc I COULD learn most of what I know now by running MPI on my laptop and use loopback on its GPU to simulate and then train a bunch of tiny models on it with a bunch of textbooks ready to go, but get real I would likely not be able to do this as quickly due to not knowing yet what is representative and making uncorrected errors.

<figure>
<svg class="fig diagram" viewBox="0 0 700 190" role="img" aria-label="A spectrum from learnable alone to needing an institution: sketching and the attention op on the left, distributed training in the middle, training intuition and ballet on the right">
<g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="17" style="fill: currentColor">
<line x1="30" y1="95" x2="662" y2="95" style="stroke: currentColor" stroke-width="2"/>
<path d="M662 89 L674 95 L662 101 Z"/>
<circle cx="80" cy="95" r="7" style="fill: var(--link)"/>
<text x="80" y="72" text-anchor="middle">Sketching</text>
<circle cx="190" cy="95" r="7" style="fill: var(--link)"/>
<text x="190" y="125" text-anchor="middle">Attention op</text>
<circle cx="360" cy="95" r="7" style="fill: var(--link)"/>
<text x="360" y="72" text-anchor="middle">Distributed training</text>
<circle cx="520" cy="95" r="7" style="fill: var(--link)"/>
<text x="520" y="125" text-anchor="middle">Training intuition</text>
<circle cx="630" cy="95" r="7" style="fill: var(--link)"/>
<text x="630" y="72" text-anchor="middle">Ballet</text>
<text x="30" y="170" style="fill: var(--sub)">Books, videos, papers</text>
<text x="674" y="170" text-anchor="end" style="fill: var(--sub)">In-person feedback, costly experience</text>
</g>
</svg>
<figcaption>How much an outside institution helps, for the examples above.</figcaption>
</figure>
:::

Basically I am saying that essentially any use or non-use of education to reach your goals is acceptable as long as you've thought it through, and the only losers here are those who expect to passively gain desired outcomes by osmosis in their education program. It sounds obvious by itself which is why I'm so laborious with context to make it more concrete. Gotta poke your head up periodically, think through where you are and where you wanna be, make a decision, then trust the process for a bit, rinse/repeat with the feedback. Otherwise you spend the whole time in agonizing indecision, and grab onto some collection of external advice that likely isn't applicable enough to you.

Corporate labs, ai research nonprofits, and startup neolabs are actually great environments for PhD skills and are more direct + better paying than academic programs. This is largely due to them being full of recently minted PhDs in STEM cell fields (physics, math, stats, comp sci) who have the research ability without the massive paycheck requirements of those already in the field. Actually, the field is so rapidly moving that [crystallized intelligence](https://en.wikipedia.org/wiki/Fluid_and_crystallized_intelligence) can be harmful (outdated priors, disconnect between perceived seniority and ability, unwillingness to be or look like a beginner), so those with higher fluid/crystallized intelligence ratios and less self importance will thrive.

As a lengthy sidenote, selective pursuits of established knowledge is enormously helpful, since many recent papers tend to laboriously rediscover old theory. I can definitely say this is true in my subfield of perf optim, and I often find it massively more useful to go to source papers and re-derive why their finding was most appropriate in their context rather than take their final design and try to port it to current reality.[^recomp] There are similar opportunities reading old textbooks on HPC, scientific computing, and numerical analysis. Ultimately a large part of our field nowadays is to know enough first principles to act as verifier for model output perf optims, push back when they or someone else is pushing something that doesn't add up, and enough willingness for visceral hands-on to find all the weird edge cases that smooth first principles don't appear to initially imply.

Ok so if you're with me that labs are more direct and better paid, the issue now is how does one get the attention of a lab like this? With models so effective and widespread, old conventions no longer apply. Every candidate has numerous slopped "personal projects", writes personalized emails/resumes, and can crush leetcode. We are in an arms race of candidate differentiators and hiring institution filtering heuristics. Unfortunately, with AI there is more noise to separate your signal from and orgs fall to simpler/cheaper heuristics to wrangle the volume and to lean on external orgs' quality filters that a candidate has already passed.[^credentials] This is everywhere! VC rounds and acquisitions also often boil down to simple and shitty heuristics like team education and institutional pedigree, and I don't always blame them for weighing external votes of quality heavily due to the pace of option inflow.

This leads me to my thesis here. Just like going back and deriving why original papers came to their design from first principles, we must go back and derive why personal projects, personalized emails, and pedigree were heuristics for so long. They were ways to stand out and signal your quality among a noise baseline. DO NOT listen to "gurus" who made it in and try to imitate their "ways to get in". Everyone sees those! I myself get ~20 "personalized" emails a day about my research, and every job position has hundreds or thousands of applicants conveniently tailor-made to the position. You are either wasting time/tokens or selecting for institutions with weak or outdated heuristics.[^anti-ai] You need to stand out by demonstrating your ability to work on difficult problems, to think critically/creatively.

This is vague advice so let me give some heuristics. The first is to follow your genuine interest in some topic, get totally up to speed on it, then share your unique take on either the learning process (evergreen from [@swyx](https://x.com/swyx): [Learn In Public](https://swyx.io/learn-in-public)) or on something you did to help the topic, or both in succession. This is especially useful for positions like ai research bc you're demonstrating lit review and some research. You stand out here via novelty (new or underexplored topics, or a new take on an existing topic). Don't write some rehash blog on "understanding the attention mechanism" with obviously zero-shot Claude animations I can get that anywhere. But you can absolutely share novel things about something as explored as attention by digging deep and following your curiosity and unique perspective. The reader can tell when you actually deeply understand the topic yourself, because you'll know what to include and how to convey it. Other heuristics for how to know if you're on the right track are to focus on the substance of progress instead of the appearance, including to yourself. It should feel mentally perspiratory, otherwise it's too easy to be worth doing or too hard to really engage/grok.

Even my advice here is reheated "[the next Zuckerberg won't make a social network](https://en.wikipedia.org/wiki/Zero_to_One)" advice. You're not gonna become a young billionaire like [alexandr wang](https://en.wikipedia.org/wiki/Alexandr_Wang) by making the 1000th RL data company selling to openai/anthropic give me a fucking break. I think of advice as kind of like optimization theory. Each piece of advice comes with implicit/explicit assumptions and tends to be overgeneralized, and is a proposed gradient tensor in some optimization landscape scored by your custom personal loss function. Applying everyone's grads just cancels out, so one must apply it selectively in the context of your landscape and scored by your loss function.

<figure>
<svg class="fig diagram" viewBox="0 0 700 270" role="img" aria-label="Left: eight advice arrows from one point in all directions, which sum to almost nothing. Right: on a loss landscape, the two arrows that point downhill are applied and the rest are ignored.">
<defs>
<marker id="ah-fg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" style="fill: currentColor"/></marker>
<marker id="ah-link" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" style="fill: var(--link)"/></marker>
<marker id="ah-sub" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" style="fill: var(--sub)"/></marker>
</defs>
<g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="17" style="fill: currentColor">
<text x="170" y="24" text-anchor="middle">Applying everyone's advice</text>
<g style="stroke: currentColor" stroke-width="2" marker-end="url(#ah-fg)">
<line x1="170" y1="140" x2="230" y2="140"/>
<line x1="170" y1="140" x2="115" y2="135"/>
<line x1="170" y1="140" x2="170" y2="90"/>
<line x1="170" y1="140" x2="175" y2="188"/>
<line x1="170" y1="140" x2="210" y2="180"/>
<line x1="170" y1="140" x2="128" y2="102"/>
<line x1="170" y1="140" x2="135" y2="175"/>
<line x1="170" y1="140" x2="203" y2="103"/>
</g>
<circle cx="170" cy="140" r="5" style="fill: var(--link)"/>
<text x="170" y="240" text-anchor="middle" style="fill: var(--sub)">The sum barely moves you</text>
<text x="525" y="24" text-anchor="middle">Applying advice that fits your landscape</text>
<g fill="none" style="stroke: var(--sub)" stroke-width="1.2">
<ellipse cx="575" cy="130" rx="120" ry="80"/>
<ellipse cx="575" cy="130" rx="80" ry="52"/>
<ellipse cx="575" cy="130" rx="40" ry="26"/>
</g>
<text x="575" y="135" text-anchor="middle" style="fill: var(--sub)">min</text>
<g style="stroke: var(--sub)" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#ah-sub)">
<line x1="440" y1="200" x2="395" y2="215"/>
<line x1="440" y1="200" x2="432" y2="236"/>
<line x1="440" y1="200" x2="405" y2="170"/>
</g>
<g style="stroke: var(--link)" stroke-width="2.5" marker-end="url(#ah-link)">
<line x1="440" y1="200" x2="498" y2="168"/>
<line x1="440" y1="200" x2="486" y2="150"/>
</g>
<circle cx="440" cy="200" r="5" style="fill: var(--link)"/>
<text x="525" y="262" text-anchor="middle" style="fill: var(--sub)">Solid: applied. Dashed: ignored.</text>
</g>
</svg>
<figcaption>Advice as gradients. Summed together they cancel. Picked to fit your own loss, they move you downhill.</figcaption>
</figure>

Everything is a unique context-dependent zeitgeist-capturing thrust except for everything that isn't. You're not gonna get the certainty you're seeking from anyone, including me, so spend that time introspecting, playing with first principles and re-deriving, understanding your field of interest until its present shortcomings are obvious or your disinterest is obvious. Good luck, and don't forget to share your findings so that I can learn about it!

[^politics]: Unless the problem is human ofc, including yourself, in which case you need to navigate politics.

[^llms]: And is partially why LLMs are so rapidly catching up on our field. So much training data, instant reward feedback on ideation/efforts, and the producer/consumer of the models are often the same people/teams/companies.

[^recomp]: E.g. for activation recomp on a new model block or hw arch, I went back to [Reducing Activation Recomputation in Large Transformer Models](https://arxiv.org/abs/2205.05198) a few yrs ago and re-derived everything in a notebook, so now I can first-principles create the appropriate activation recomp for an attn kernel on [trainium](https://aws.amazon.com/ai/machine-learning/trainium/). This also exposes their implied assumptions, like NVSwitch in the [original tensor parallel paper](https://arxiv.org/abs/1909.08053), which lets me better derive novel parallelisms and mappings on new topologies like a tpu/trn2 torus or a direct point-to-point topology like mi300/mi355.

[^credentials]: Paradoxically, these are often credentials like if you're from a top school or whether you have a PhD! Juniors are having a harder time bc they lack credentials and often lack the experience to know how they are perceived by the institutions they court.

[^anti-ai]: To be clear the takeaway here is not to be anti-ai. We all work with it every day and demonstrated tasteful ai usage is also a strong positive signal to convey. Since we all work with it every day, all hiring institutions have a little [pangram](https://www.pangram.com) in their head that knows when you're trying to bs, so stop trying to. The last thing anyone wants is some Claude meat wrapper to give me even more unverified work to wrangle, which is the real bottleneck of the day. When your application/blog/codebase/paper is getting such little time in the institution's initial quality filter, you better comb that over and verify it actually makes sense and is interesting + to the point.
