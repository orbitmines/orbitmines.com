import Post, {
  Arc, BlueprintIcons16, BlueprintIcons20, BR, JetBrainsMono, PaperProps, Section,
  Title, renderable, useCounter,
  Reference,
  Row,
  Col,
  Block,
} from "../lib/post/Post";
import { PHYSICS } from "./references";

import * as React from "react";
import { notation } from "@orbitmines/physics/notation";
import { PROVED } from "@orbitmines/physics/theorems";
import { Drawn } from "./PhysicsDrawn";
import ORGANIZATIONS from "src/lib/organizations/ORGANIZATIONS";

/** The package's notation, bound to this site's React; `PROVED` makes `<Eq theorem=…>` resolve. */
const { Bar, D, Eq, F, Film, Frac, Hat, Head, K, Rows, Sub, Sup, V } = notation(React, PROVED);

/** The colour the rest of the article uses for an aside inside a set line. */
const FAINT = '#6c7080';

/**
 * A paragraph that has anything but text in it.
 *
 * `Paragraph` in `Post.tsx` groups consecutive STRINGS into one block and
 * gives anything else a centred row of its own, so a sentence with an <Eq>
 * symbol or an emphasis in it would arrive centred and on its own line. This
 * is the same left-aligned span the sections above already write out by hand,
 * named once instead of repeated.
 */
const Para = ({ children }: { children: React.ReactNode }) =>
  <span style={{ textAlign: 'left', width: '100%' }}>{children}</span>;

/**
 * A node's own radius, which is the one length in the model that is not a
 * distance between two things.
 *
 * A node is a CELL, not a point — the cube x,y,z in [0,1] — which is a nuisance
 * the moment the model goes continuous, because then every coordinate names an
 * interval and nothing sits AT a place. Displacing the lattice by half a step
 * and naming a node by its CENTRE fixes that: coordinates become points again.
 * What it costs is that a node then has a radius, and the radius is a half.
 *
 * Drawn in the DERIVED colour rather than the counted one because it is not put
 * in. Given one step a tick, a cell is one step across, so its radius is a half
 * and there was never a choice about it. `gravity.ts` calls it `CORE`, which is
 * `HALF` in `field.ts`, and both are this.
 */
const HALF = <D><Bar>½</Bar></D>;

/**
 * A lattice film that keeps its size on a narrow screen: below `min` pixels it stops shrinking and runs
 * past the column on both sides, clipped, centred on the middle - the source - so the labels and rays stay
 * legible and only the far ends of the line are cut off.
 */
const WideFilm = ({ id, min = 720 }: { id: string; min?: number }) =>
  <div style={{ width: '100%', overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
    <Film id={id} style={{ minWidth: min, flexShrink: 0 }}/>
  </div>;

/**
 * The booklet's cover: the sun (2026-09-12) behind the OrbitMines logo, with
 * the project's name underneath the sun in white bold JetBrains Mono.
 */
const Cover = () => <Row center="xs">
  {/* Everything is sized off the wrapper's width (container units), so the
      logo/sun/title keep their proportions from phone to desktop. */}
  <div style={{width: '100%', maxWidth: '560px', containerType: 'inline-size', padding: '0 4%'}}>
    <div style={{
      position: 'relative',
      width: '100%',
      aspectRatio: '1266 / 1186',
      backgroundImage: 'url(/2026-09-12_Sun.png)',
      backgroundSize: '78%',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <img src="/logo.png" alt="OrbitMines" style={{width: '100%', height: 'auto', display: 'block'}} />
    </div>
    <div style={{
      fontFamily: JetBrainsMono.family,
      fontSize: '6cqw',
      fontWeight: 'bold',
      // Bold is the heaviest JetBrains Mono weight shipped; the stroke
      // thickens it past that.
      WebkitTextStroke: '0.35cqw #ffffff',
      letterSpacing: '0.04em',
      color: '#ffffff',
      lineHeight: 1.1,
      textAlign: 'center',
      marginTop: '-14cqw',
    }}>Physics Project</div>
  </div>
</Row>;

/**
 * OrbitMines: Notes on Physics — a booklet rather than a paper.
 *
 * WHY IT IS A BOOK. What was one article is three things that are read
 * separately and that fail separately. Gravity comes out of the lattice with
 * its scale unfitted; magnetism comes out of the same integral once the signs
 * are kept, and owes one coupling; the electric half is not started. Those are
 * three different kinds of statement about three different amounts of
 * evidence, and running them together as one paper made the weakest of them
 * borrow the credibility of the strongest.
 *
 * So they are arcs, in the order they build on each other, and each one says
 * at its head what it has actually earned. `references.tsx` carries the same
 * three as `NOTES_ON_PHYSICS.NOTES`, so a note is citable on its own.
 *
 * AND THE ORDER IS NOT A NARRATIVE CHOICE. `tests/nopolarity` measures it:
 * with the polarity taken out, every gravitational prediction here is
 * identical to every digit quoted. So Gravity does not depend on Magnetism,
 * Magnetism does depend on the emission Gravity is built out of, and the
 * electric half depends on a model of matter neither of them has. The arcs are
 * in dependency order because the model is.
 *
 * The subsections inside each arc are not written yet; the arcs are the
 * skeleton they will hang from.
 *
 * WHERE THE PARTS LIVE. The model, its theorems and its visuals are all in
 * `@orbitmines/physics` (../physics); this file only renders them. The
 * notation comes from its `notation`, and `PhysicsDrawn.tsx` paints the stills
 * it declares onto a canvas.
 */
const Physics = () => {
  const referenceCounter = useCounter();

  /**
   * One citation, so that a paper can be named the way a paper is named.
   *
   * `Reference`'s `simple` form sets `title (year)`, so the title carries the
   * author and the journal and this carries the year — which is the shortest
   * thing that is still a citation rather than a link with a word on it. The
   * links go to the publisher of record or to the arXiv entry, never to a
   * summary of one.
   */
  const Ref = ({ of, year, at }: { of: string, year?: string, at: string }) =>
    <Reference is="reference" simple inline index={referenceCounter()}
      reference={{ title: of, year, link: at }} />;
  const Footnote = ({ of, year, at }: { of: string, year?: string, at: string }) =>
    <Reference is="footnote" simple inline index={referenceCounter()}
      reference={{ title: of, year, link: at }} />;

  const book: Omit<PaperProps, 'children'> = {
    book: true,
    ...PHYSICS.reference,
    title: renderable<React.ReactNode>((PHYSICS.reference.title as any), () => <>
      <Title>OrbitMines: Physics Project</Title>
    </>),
    cover: <Cover />,
    header: <>
    </>,
    pdf: {
      fonts: [JetBrainsMono, BlueprintIcons20, BlueprintIcons16],
    },
    Reference: (props: {}) => (<></>),
    references: referenceCounter,
  };

  return <Post {...book}>

    <Arc head="2026-12-31. G">
      I should probably preface this by saying that I am not a physicist by training. So my writing will likely not inheret the same culture as you would see in say a typical physics paper. My hope is that these ideas are useful enough to forgive those transgressions.
      <BR/>
      So here goes.
      <BR/>
      Emergence. That's the topic at play here. The question is: "How do you recover gravity and electromagnetism from local interactions?". I personally wanted a discrete model of physics I could point to which had such properties, and so birthed this idea.
      <BR/>
      Specifically, the idea would be the universe's tendency to exhibit XOR behavior on several scales. This is at least how I came to this idea. Two separate examples would be magnetism, and charged matter. In both cases: Opposites attract, Sameness repells. Hence my naming it XOR.
      <BR/>
      The model is essentially this idea taken to an extreme. But it is important to note that the theory for gravity is (mostly) independent on that for magnetism, but later in the magnetism section, they will be equivalenced by means of XOR.
      <BR/>
      I will later expand on those ideas to bring them to full fruition, but for now, let's get started with gravity.

      <BR/>

      <span className="bp5-text-muted" style={{width: '100%', textAlign: 'left'}}>
        Oh, and by the way, everything discussed here you can also find @ <Reference is="reference" simple inline index={referenceCounter()} reference={{organizations: [ORGANIZATIONS.orbitmines_research, ORGANIZATIONS.github], title: "github.com/orbitmines/physics", link: "https://github.com/orbitmines/physics"}}/>.
      </span>

      <Section head="Gravity">
        Gravity in this model comes down to two essential rules:
        <BR/>
        (G/1) Annihilation: When two rays meet, they annihilate, leaving a single neutral spatial point behind.

        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.annihilation"/></Col>
        </Row>

        (G/2) Creation: On all axis, a neutral point expands into two points with oppositely pointing rays.
        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.creation"/></Col>
        </Row>
      
        It is important to grasp how we'll be using these rule definitions in our discrete model, because that will make some things explicit about what the model does, and doesn't assume:

        <BR/>

        The model doesn't assume a scale at which these rules should apply. This is important: It would say that there can be discretisation effects if you did assume a scale. And those could be very real based on which frame you chose exactly.

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>For this reason<span className="bp5-text-muted">, and the added incapability of our contemporary computers for the necessary scale</span>, there is not actually a discrete 'lattice-like' model which we run. Instead we define the rules as discrete rules, and extrapolate from them a continuous version. But it is important to not forget: This will always be an approximation. Scale-invariance will break once you pick your frame. <span className="bp5-text-muted">(As will additional complications present itself in a pure discrete setting in making the rules work properly)</span></span>
        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>The rules would give us a 'why' to the physics we see. <span className="bp5-text-muted">(I will explore actual possible discrete configurations at a later date in a separate arc/section.)</span></span>

        <BR/>

        Then there's the way a ray propegates through space, its movement rule:

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>(G/c) Movement: A ray propagates always at <K><Bar>c</Bar></K>. And refracts on a previously annihilated (G/1) point.</span>

        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.movement"/></Col>
        </Row>

        So it moves every tick of the universe. Default behavior of how it moves depends on the space it currently occupies. If it currently occupies a spatial point on which annihilation (G/1) happened previously, there are more ways out of that point than a point in which annihilation didn't previously happen.

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>This <K><Bar>c</Bar></K>, is light speed in discrete terms, without making an assumption to our SI units. For the equations in the model we'll always use this bar notation above a variable to indicate discrete units (this might create some ambiguities, but it will at least be the case in my writing). Therefore it will always be 1, as the maximum speed in any universe we can imagine. Something which travels every tick of the universe (every discrete time-step).</span>

        <Eq>
          <K><Bar>c</Bar></K> = <Frac over={<><K><Bar>STEP</Bar></K> = 1</>} under={<><K><Bar>TICK</Bar></K> = 1</>} /> =
          1 <F>(<Bar>x</Bar>/<Bar>t</Bar>)</F>
        </Eq>

        <Head>Sources</Head>

        Which is where the model stops and starts making some assumptions. Specifically on how or why something would emit one of these rays. And why something would move or not move. In the model I call this a 'source'. Always paired with that word will come the following connotation: There could be a version of the model where you properly phrase what it would mean to make those 'decisions' on when to move, when to emit a ray. But a model with a source, is not such a model. This is in essence a simplification, just to show a particular effect, a particular theory. 
        
        <BR/>

        (G/S.1) Emission: A source has free rein on whether, and on which spatial connections to neighbours it activates a ray, every tick of the universe.

        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.emission"/></Col>
        </Row>
        <Row center="xs">
          <Col xs={12} md={9} lg={7}><Film id="gravity.rain"/></Col>
        </Row>

        <BR/>

        (G/S.v) Movement: A source has free rein on whether to move, or to stand still, every tick of the universe.

        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.transport"/></Col>
        </Row>

        <span style={{width: '100%', textAlign: 'left'}}>The default, is that ray movement (G/c) and source movement (G/S.v), are quite similar. But source movement, is more like what aggregate behavior would tend to do. For instance, (1) whereas a ray only remembers where its heading, a source also remembers its momentum. (2) A ray is refracted by chance <span className="bp5-text-muted">(though there's no reason to think this couldn't just be an occilation in a discrete setting)</span>, while a source is locally steered towards where local space around it is most annihilated. And there are some other differences, we'll get to.</span>

        <span style={{width: '100%', textAlign: 'left'}} className="bp5-text-muted">Here again though, it could be that a source's movement could be derived from dynamics, where momentum and this aggregate behavior fall out. But a model with a source, does not go there.</span>

        <Row center="xs">
          <Col xs={12} md={8} lg={6}><Film id="gravity.pull"/></Col>
          <Col xs={12} md={8} lg={6}><Film id="gravity.pass"/></Col>
        </Row>
        <Row center="xs">
          <Col xs={12} md={9} lg={7}><Film id="solar.inner"/></Col>
        </Row>

        (G/S.2) Attenuation: A source has free rein on deciding what happens to rays which pass through its boundary.

        <BR/>

        Since the source could actually be some region of space where our rays interact in a more complicated way than we currently have with just the vacuum: We don't know what might happen to them as they interact with a source. They could partially move through them, be scattered or bend, or be totally absorbed (which would cause a shadowing effect), or something completely different.

        <BR/>

        The default (inaccurate) setting is that a source is totally transparent, and its inner body works the exact same as the vacuum.

        <Head>Some things to note</Head>

        Out of these dynamics fall a few important facts which make the whole thing work, and are important for a complete picture:

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>(1) An empty vacuum is out of phase with the emitted rays by a source. <span className="bp5-text-muted">On a tick, the vacuum is either creating (G/2) all its points. Or then the next tick annihilating (G/1) all of them. Rays sent out by a source, fall in between that dynamics. Which allows them to propagate instead of directly annihilating with the vacuum at the first tick.</span></span>
        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>(2) Rays occupying spatial points, prevent them from handing back annihilated (G/1) space back to the vacuum. <span className="bp5-text-muted">As creation (G/2) defines, rays present on a point prevent it from firing the creation rule. The creation rule would be what slowly returns the annihilated space to the vacuum if there wasn't a ray present. This interaction ensures the space stays annihilated, which causes rays to refract (this refraction is necessary to achieve a spherical gravitational pull in a discrete setting).</span></span>

        <span style={{width: '100%', textAlign: 'left'}}>(3) Taking those two facts together, a discrepancy in the vacuum spreads at <K><Bar>c</Bar></K>, which we could call gravity.</span>
        
        <Head>Mass</Head>

        <span style={{width: '100%', textAlign: 'left'}}>These rules leave us with the following idea of what mass actually is in this model. Since the rays are what causes spatial annihilation which is what influences movement, mass is simply how many of these rays we're able to emit from a source. Specifically, <V><Bar>m</Bar></V>, its discrete mass, would be expressed in how often per tick we would emit a ray.</span>

        <span style={{width: '100%', textAlign: 'left'}}>The things which would influence this, are how many neighbours we have around our spatial point, which we'll refer to as <F>l.</F><K><Bar>DEG</Bar></K> (degree), or I like to call it the local spatial density. "<F>l.</F>" signalling that we mean a local variable here. If we had more of them, we could pulse to more space around us.</span>

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>And the other is how often. Which is why at the very least, mass would be proportional to often one emits a ray. We can give this quantity a name. How often a particular direction is activated by the source. Each direction (whether dynamically allocated or not), has this property. It's a number between 0 and <K><Bar>c</Bar></K> as a fraction on how often we emit.</span>

        <Eq>
          <i><Bar>m</Bar></i><Sub>x</Sub> = <F>% <Bar>t</Bar>
          <span style={{ padding: '0 1.4em' }} />
          0 ≤ <V><Bar>m</Bar><Sub>x</Sub></V> ≤ <K><Bar>c</Bar></K></F>
          <span style={{ padding: '0 1.4em' }} />
          <i><Bar>m</Bar></i><Sub>x</Sub>.<D>period</D> = <Frac over={<>1</>} under={<><i><Bar>m</Bar></i><Sub>x</Sub></>} /> <F><Bar>t</Bar></F>
        </Eq>

        <span style={{width: '100%', textAlign: 'left'}} className="bp5-text-muted">Though there's nothing stopping us from defining a source which only emits rays in a particular direction (which would result in directional gravity), we typically assume that on aggregate, something with mass spherically let's its surroundings know about that mass (to which extend that holds on a small scale, I'll once again explore at a later date). Furthermore, there's also no reason to think that this needs to be a perfect period, as long as aggregate behavior is still a particular value. Nor is there a reason to think that this cannot be dynamical and vary slightly over time.</span>

        <span style={{width: '100%', textAlign: 'left'}}>Though that's a useful quantity, that would be a quantity we couldn't compare to other masses which vary in <F>l.</F><K><Bar>DEG</Bar></K>. We could measure the number of rays sent out, but that wouldn't mean anything if we don't know the portion of space it occupies. So we need a measure of effective gravity, across a growing shell (a ball) around the local point the source is located at. Which would be something we could intuit as mass. The only problem with that quantity being, that it depends on spatial structure, which could be dynamic and/or non-trivial. Taking all that into account, we get an equation for mass, looking something like this:</span>

        <Eq theory="G" theorem="gravity.mass"/>

        Whenever there's a derived equation you can click on in to see how it's derived! Right now it includes some things I haven't yet explained, which we'll get to, but try it!

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>The important pieces to understand being <F>l.</F><K>choose</K>(<i><Bar>m</Bar></i><Sub>x·<F>l.</F><K><Bar>DEG</Bar></K></Sub>): which is the free parameter we've given to the source which determines which connections (<F>l.</F><K><Bar>DEG</Bar></K>) and how often per connection (<i><Bar>m</Bar></i><Sub>x</Sub>) emission tends to happen. This would be a number between 0 and <F>l.</F><K><Bar>DEG</Bar></K>. And the bottom part <F>l.</F><K>shell</K>(<Bar>R</Bar>), being with respect to the growing shell I mentioned.</span>

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>Though this would be a useful measure of mass, which necessarily depends on the surrounding space, it doesn't quite fit with intuition of what we assume mass to be. Which is why there's the following definition also, which we'll tend to use. By assuming that we have gravity at an instant at infinite range. <span className="bp5-text-muted">Note that this measure of mass does come with the assumption that the spatial structure surrounding the mass is somewhat irrelevant)</span></span>

        <Eq theory="G" theorem="gravity.saturation"/>

        <Head>Mass/velocity tradeoff</Head>

        Now that you have some inkling of what it means to have mass in this model, I can introduce the next idea:

        <BR/>

        The model does make a single restriction on the freedoms given to a source. Which is if you move in some direction at some tick in the universe, you cannot also emit a ray in that direction. Likely, in an accurate physics model, you wouldn't emit in any direction (though I'll explore that idea in a subsequent post later). Which is like saying, if you're always moving (light), you cannot also let the universe know you have mass (in that direction).

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>Which means at the very least, there's a tradeoff between 'emitting mass' and velocity (at least in the direction of movement). For the full equation of what that tradeoff will look like, we'd need some notion of what 'not moving nor emitting mass' means - which is kind of an artifact of having the abstraction of sources in our model. For now though, I let the <F>l.</F><K>choose</K> term in the mass equation also signal a choice of multiplication with the current velocity, the (1 - <i>β</i>), so that we're aware of this tradeoff. Likely a complete model will make that term more expressive than just a dependency on velocity, so expect that parameter to become more complete at a later date.</span>

        For the purposes of this article we won't need this tradeoff, but it's good to be aware of it.

        <BR/>

        Alrighty, now we have all the building blocks to properly dive into the continuous setup.

        <Section head="The Continuous Model">
          This section will be dedicated to combining all the rules previously mentioned into a single equation, which will be the continuous model of those discrete rules; describing the dynamics of a system. This single equation will be the point from which we'll derive our gravitational laws later (and importantly how the model differs from them). Here it is:

          <Eq theory="G" theorem="vacuum.equation"/>

          <Para>[TODO] Every rule there is a line, and each line reads the same way: <V>ρ</V>(<V>x</V>, <V>d</V>) is how likely the way <V>d</V> out of the place <V>x</V> holds a ray. Nothing in it is chosen by hand. Each line is read off by running its rule in every small neighbourhood it can find itself in, with every draw it can make, and writing down what comes out on average. <span className="bp5-text-muted">(Which is also why it works for any set of rules, not just these: change a rule in the editor and the line changes with it.)</span></Para>

          <Para>[TODO] So, in words. (G/1): a ray survives a tick only if nothing is facing it across its edge, so <V>ρ</V> becomes <V>ρ</V>(1 − <V>ρ̄</V>), <V>ρ̄</V> being the way facing it. (G/c): every ray moves on one step, so what was at <V>x</V> − <V>d</V> is now at <V>x</V>. (G/2): a point lights the rays a step on along a line only if that line is dark where it stands, and both rays it would light are dark too. And the sources just add what they send, and move by what they're pushed.</Para>

          <Para>[TODO] There's one rule in there you haven't seen yet: (G/t) Refraction. A point trades two of its lit ways for two dark ones, as long as the two pairs point the same way on the whole. It's the "refracts on a previously annihilated point" from (G/c), made into its own rule: rays turn, but nothing about how many there are, or where they head on the whole, ever changes.</Para>

          <Head>The vacuum</Head>

          <Para>[TODO] First thing to do with it: leave it alone. Start from a nearly empty space, nothing in it, and let it run. It doesn't run away, nor does it die out. Within a few ticks it settles, at about a fifth of every way lit:</Para>

          <Eq theory="G" theorem="vacuum.occupancy"/>

          <Para>[TODO] <span className="bp5-text-muted">It's worth pointing out that this isn't a vacuum that's kept somewhere. It's made again every tick: rays meet and are gone, points light up again, and it comes out at the same fifth. Running the rays themselves, they agree: .200 against the field's .198. (In two dimensions they don't yet, by about 8%. That's a correlation the field doesn't carry yet, and something I'll come back to.)</span></Para>

          <Para>[TODO] And where it has room, it grows. Start it from a single point on a line and nothing else: the point splits (G/2), its rays go out a step a tick (G/c), and where two meet they fold back into one (G/1). Only the two ends have nothing to meet, so the line grows by a point each way, every tick.</Para>

          <Row center="xs">
            <Col xs={12}><Film id="space.expansion"/></Col>
          </Row>

          <Para>[TODO] And there's one thing none of the rules can change: the total heading of all the rays together. Annihilation takes two rays heading opposite ways, creation makes two, refraction trades pairs with the same sum. So whatever heading there is, is carried on at one step a tick:</Para>

          <Eq theory="G" theorem="heading.kept"/>

          <Head>A single body</Head>

          <Para>[TODO] Now put a body in it, sending a few rays every tick. Since the vacuum is remade every tick, a body barely changes how many rays there are around it: only within a few steps of it. Past that, the vacuum is the vacuum again:</Para>

          <Eq theory="G" theorem="count.screened"/>

          <Para>[TODO] But what it sends isn't gone. The heading is kept, so what a body sends goes through every sphere around it, however big, the same. Spread over the sphere, that's a current falling as 1/<V>R</V><Sup>2</Sup>, and twice as much for something twice as bright:</Para>

          <Eq theory="G" theorem="outflow.kept"/>

          <Para>[TODO] <span className="bp5-text-muted">Note that nobody wrote down 1/<V>R</V><Sup>2</Sup> anywhere. What's written down is that no rule changes the heading, and 1/<V>R</V><Sup>2</Sup> is just what one kept current through ever bigger spheres comes to.</span></Para>

          <Head>Two bodies</Head>

          <Para>[TODO] Take two bodies that send nothing. They do still do something to each other: each one changes the vacuum around it a bit, so up close they push apart. But only up close, a few steps further and it's gone:</Para>

          <Eq theory="G" theorem="force.short"/>

          <Para>[TODO] Then let both send. What's left once you take out what each does on its own, is what's only there because both send: their rays meeting. And that pulls them together, by the product of what each sends, over the square of their distance. That's Newton. With two things more, both from the rules: the pull takes time to get there, a step a tick, so a body pulls from where it was when it sent, not where it is now. (A moving body's sendings bunch up ahead of it, which is the Doppler shift, and that's already in it, nothing to add.) And the bracket at the end, which we'll come to with galaxies:</Para>

          <Eq theory="G" theorem="gravity.newton"/>

          <Row center="xs">
            <Col xs={12} md={9} lg={7}><Film id="gravity.rain"/></Col>
          </Row>
          <Row center="xs">
            <Col xs={12} md={8} lg={6}><Film id="gravity.rest"/></Col>
            <Col xs={12} md={8} lg={6}><Film id="gravity.pass"/></Col>
          </Row>

          <Para>[TODO] <span className="bp5-text-muted">Here <V><Bar>m</Bar></V> is the mass from before: what crosses the shells far out, (1 − <V>ρ</V>)<V>κ</V> of the rays a body sends a tick. And <V><Bar>G</Bar></V> comes out of the rules as a number in ticks; what that is in our units depends on what a tick is, which the rules don't say.</span></Para>

          <Para>[TODO] And there's the equivalence principle, for free. What a body pulls with, and what keeps it from being pushed, are both the rays it sends. The share of them that does the pulling, (1 − <V>ρ</V>) and <V>κ</V>, isn't the body's but the vacuum's, so it's the same for every body. A feather and a hammer fall together, not because it was postulated, it was never put in:</Para>

          <Eq theory="G" theorem="gravity.equivalence"/>

          <Para>[TODO] That only holds while they're dim. A bright body's own rays get in the way of the rays coming in from the other, so it pulls less than Newton says the brighter it gets:</Para>

          <Eq theory="G" theorem="gravity.shadowing"/>

          <Row center="xs">
            <Col xs={12} md={9} lg={7}><Film id="gravity.pull"/></Col>
          </Row>
          <Row center="xs">
            <Col xs={12} md={9} lg={7}><Film id="solar.inner"/></Col>
          </Row>

          <Para>[TODO] <span className="bp5-text-muted">All of these run on the rules themselves, the films in a cube where the rays and the field agree. The inner solar system is still drawn on the plane, it's too wide for a cube for now.</span></Para>
        </Section>
        <Section head="General relativity">
          <Para>[TODO] Then there's general relativity. It comes from the same place as the mass/velocity tradeoff: a source moves or it emits, every tick (G/S.1). And a body is rays turning, each one still going a step a tick. So whatever part of that step goes into moving somewhere isn't left for standing where it is, and only standing does it send. Its clock, how often it does anything at all, runs slow the faster it goes.</Para>

          <Eq theory="G" theorem="gravity.clock"/>

          <Para>[TODO] Now take a body that falls in from far away. The pull does work on it the whole way in, and it doesn't matter what it's made of, it's the rays it meets that pull it. So every body passes a given distance at the same speed:</Para>

          <Eq theory="G" theorem="gravity.fall"/>

          <Para>[TODO] A body held still there is passed by the falling one at that speed, and nothing tells the two apart but that speed. So the held one is the one that's moving, against what everything there does, and its clock runs slow by exactly that. A ruler held there is long by the same factor. And that's Schwarzschild's metric:</Para>

          <Eq theory="G" theorem="gravity.metric"/>

          <Para>[TODO] Light has no clock of its own, so it reads both: the slow clock and the long ruler. Which is why a ray passing a body is turned twice as much as Newton would say. That's refraction (G/t): a ray turning towards where it's slower.</Para>

          <Eq theory="G" theorem="gravity.deflection"/>

          <Para>[TODO] And at <V>r</V><Sub>s</Sub> the clock stops. Nothing there can stand, so nothing there sends. Light that passes closer than a little over two and a half <V>r</V><Sub>s</Sub> doesn't come back out, which is the shadow a black hole casts.</Para>

          <Eq theory="G" theorem="gravity.horizon"/>

          <Para>[TODO] <span className="bp5-text-muted">Both are general relativity's own numbers, since the metric is Schwarzschild's: so they're held to what general relativity is held to. The tightest test of the metric far from a body has it at γ<Sub>PPN</Sub> = 1 + (2.1 ± 2.3)·10<Sup>−5</Sup> <Ref of={'Bertotti, Iess & Tortora, "A test of general relativity using radio links with the Cassini spacecraft", Nature 425:374'} year="2003" at="https://doi.org/10.1038/nature01997" />, where this says exactly 1. And close to one, the shadow of Sgr A* comes out within <V>δ</V> = −0.08 ± 0.09 of Schwarzschild's <Ref of={'Event Horizon Telescope Collaboration, "First Sagittarius A* Event Horizon Telescope Results. VI. Testing the Black Hole Metric", ApJL 930:L17'} year="2022" at="https://doi.org/10.3847/2041-8213/ac6756" />, where this says 0.</span></Para>

          <Para>[TODO] <span className="bp5-text-muted">What's derived here is the metric. Mercury's perihelion and the Shapiro delay follow from it the way they do in general relativity, but they're not run off the rules yet.</span></Para>
        </Section>
        <Section head="Galaxy rotation curves">
          <Para>[TODO] So far everything we've done gives us Newton. Something going round a body at a radius needs <V>v</V><Sup>2</Sup> = <V>R</V><V>g</V>, and with a pull falling as 1/<V>R</V><Sup>2</Sup> the speed falls as 1/√<V>R</V> the further out you go. That's what our solar system does. Galaxies don't: their stars keep going round at about the same speed however far out you look. That's the flat rotation curve, and it's usually where dark matter gets added. Let's see what the rules say instead.</Para>

          <Head>The boundary of a source</Head>

          <Para>[TODO] Think of what a body is up against. All around it the vacuum is busy: every tick, rays meet and annihilate (G/1), and empty points expand again (G/2). Wherever it can, the vacuum makes room. Except where a body is. At its boundary, the vacuum tries to expand into it, and it can't: the body is in the way.</Para>

          <Para>[TODO] So where does that go? Remember the freedoms we left a source: (G/S.v) whether and how it moves, and (G/S.2) what happens to the rays which pass through its boundary. Up to now we let a source simply be pushed by whatever arrives. But it doesn't have to let go of that push right away. A source isn't a single ray, it's a whole lot of them together, so it can hold on to what it's pushed by for a while. That's not a new rule, it's just one way of filling in a freedom we already had: a source holds what it meets.</Para>

          <Para>[TODO] And it lets what it holds go the only way anything ever goes back to the vacuum: in pairs, since a ray only ever annihilates with one facing it (G/1). Where does it let it go? Right there at its boundary, into the room the vacuum was trying to make there and couldn't. That room is the vacuum's, not the body's, so we don't get to pick how much of it there is. And it pushes back. So a body gets pushed twice: once by what arrives, and once more by letting go of what it held.</Para>

          <Para>[TODO] Now here's the thing. That second push is something it meets too. So it holds that as well, lets that go as well, and gets pushed by it again. Acceleration driving more acceleration. Write the pull down and it shows up inside itself: Newton's pull, times one plus the room at the boundary over the pull itself:</Para>

          <Para>[TODO] <V>g</V> = <V>g</V><Sub>N</Sub> (1 + <V>a</V><Sub>0</Sub> / <V>g</V>)</Para>

          <Para>[TODO] Where a body pulls hard, close to it, the bit of room at its boundary hardly adds anything, and it's just Newton. Where it pulls weakly, far out in a galaxy, that room is most of what there is, and it keeps adding to itself. Work out where that settles, and you get:</Para>

          <Eq theory="G" theorem="rotation.curve"/>

          <Para>[TODO] Which is two things at once. Where what arrives is far above <V>a</V><Sub>0</Sub>, it's just <V>g</V><Sub>N</Sub>: Newton, so the solar system doesn't change. Where it's far below, it's √(<V>g</V><Sub>N</Sub> <V>a</V><Sub>0</Sub>), which falls as 1/<V>R</V> instead of 1/<V>R</V><Sup>2</Sup>. Put that in <V>v</V><Sup>2</Sup> = <V>R</V><V>g</V>, and <V>R</V> drops out: <V>v</V><Sup>4</Sup> = <V>G</V><V>M</V><V>a</V><Sub>0</Sub>. The speed stops falling. A flat rotation curve, and one which only depends on the mass of what's actually there.</Para>

          <Para>[TODO] <span className="bp5-text-muted">If that looks familiar: a pull that goes over from <V>g</V><Sub>N</Sub> to √(<V>g</V><Sub>N</Sub> <V>a</V><Sub>0</Sub>) is <Ref of={'Milgrom, "A modification of the Newtonian dynamics as a possible alternative to the hidden mass hypothesis", ApJ 270:365'} year="1983" at="https://doi.org/10.1086/161130" />'s, and of all the ways of going from one end to the other, this one is the "simple" one <Ref of={'Famaey & Binney, "Modified Newtonian dynamics in the Milky Way", MNRAS 363:603'} year="2005" at="https://doi.org/10.1111/j.1365-2966.2005.09474.x" /> picked by hand. Here it isn't picked: it's what a store emptied in pairs comes to.</span></Para>

          <Head>Where <V>a</V><Sub>0</Sub> comes from</Head>

          <Para>[TODO] Then there's <V>a</V><Sub>0</Sub>, the room the vacuum would have made. That's not something we get to choose either: it's what the settled vacuum does. Of all the creation (G/2) it tries, it blocks most of it itself, rays sitting on points stop them from expanding. A body can only keep from growing what the vacuum would actually have made of itself, that share it doesn't block (1 − <V>A</V>). And it keeps it from growing at the rate the vacuum makes room, before folds take any of it back:</Para>

          <Eq theory="G" theorem="a0.empty"/>

          <Para>[TODO] That's in a world with nothing else in it. Ours has matter in it. And matter does two things here: it sends rays the vacuum makes room from, so the world as a whole grows faster with it; and it changes the vacuum a body meets, so <V>a</V><Sub>0</Sub> changes with it too. So there's two easy readings, both wrong: that <V>a</V><Sub>0</Sub> is the empty world's and only the growth changes, or that <V>a</V><Sub>0</Sub> grows right along with it. Running the vacuum with matter in it, it does neither. <V>a</V><Sub>0</Sub> follows the world's growth, but not all the way:</Para>

          <Eq theory="G" theorem="a0.measured"/>

          <Para>[TODO] <span className="bp5-text-muted">The one thing taken from measurement there is how much matter there is, the Ω<Sub>Λ</Sub>: how much faster our world grows than its vacuum alone would. Everything else is the rules'. Note that this makes <V>a</V><Sub>0</Sub> something dynamic: earlier, with more matter around, <V>a</V><Sub>0</Sub>/<V>c</V><V>H</V> would have been smaller.</span></Para>

          <Head>Against what's measured</Head>

          <Para>[TODO] So let's check it. Take every galaxy SPARC measured, lay each from its own gas, disc and bulge at their own mass-to-light, and run it on that law. Nothing is fitted. Newton is off by 0.26 dex over the 3166 radii they measured; this is off by 0.09:</Para>

          <Para>[TODO] <span className="bp5-text-muted">The galaxies, their curves and their gas, disc and bulge, are SPARC's <Ref of={'Lelli, McGaugh & Schombert, "SPARC: Mass Models for 175 Disk Galaxies with Spitzer Photometry and Accurate Rotation Curves", AJ 152:157'} year="2016" at="https://doi.org/10.3847/0004-6256/152/6/157" />, the Tully-Fisher galaxies are from <Ref of={'Lelli, McGaugh, Schombert, Desmond & Katz, "The baryonic Tully-Fisher relation for different velocity definitions and implications for galaxy angular momentum", MNRAS 484:3267'} year="2019" at="https://doi.org/10.1093/mnras/stz205" />, and the six discs from ten billion years ago are <Ref of={'Genzel et al., "Strongly baryon-dominated disk galaxies at the peak of galaxy formation ten billion years ago", Nature 543:397'} year="2017" at="https://arxiv.org/abs/1703.04310" />'s.</span></Para>

          <Row center="xs">
            <Col xs={12}><WideFilm id="galaxy.curves"/></Col>
          </Row>
          <Row center="xs">
            <Col xs={12} md={8} lg={6}><Film id="galaxy.rar"/></Col>
            <Col xs={12} md={8} lg={6}><Film id="galaxy.simulation"/></Col>
          </Row>

          <Para>[TODO] A galaxy can be taken as one source with all its mass in a middle, or as its mass scattered over its stars. Both land where galaxies are measured to be, along Tully-Fisher:</Para>

          <Row center="xs">
            <Col xs={12} md={8} lg={6}><Film id="galaxy.point"/></Col>
            <Col xs={12} md={8} lg={6}><Film id="galaxy.many"/></Col>
          </Row>

          <Para>[TODO] And since it's a local thing, every star held by what it meets, it's equal and opposite, and we can run whole galaxies on it. The Milky Way, laid from what's measured of it, goes round flat at about 220 km/s. And Andromeda, at the angle it's measured at, coming at us as measured: under these rules the two are bound. They pass some 35 kpc apart, swing out, and come back together about 2 Gyr later:</Para>

          <Row center="xs">
            <Col xs={12} md={8} lg={6}><Film id="video.milkyway"/></Col>
            <Col xs={12} md={8} lg={6}><Film id="video.andromeda"/></Col>
          </Row>
          <Row center="xs">
            <Col xs={12}><WideFilm id="video.collision"/></Col>
          </Row>

          <Para>[TODO] <span className="bp5-text-muted">All of this runs on the continuous model of the rules. Whether a source holding what it meets falls out the same way on the discrete rays themselves, I'll explore in a later section.</span></Para>
        </Section>
      </Section>

      <Section head="What's next? (magnetism)">

      </Section>

      {/*
        * The old gravity sections ("Gravity OLD", the XOR/Layer 2/Electromagnetism/Magnetism/QM sections, the
        * "AI Generated" block and its TODOs) are on the `physics-xor` branch, untouched.
        */}
    </Arc>
    <Arc head={<span className="bp5-text-disabled">202X-XX-XX. G^XOR</span>}>
      <Section head={<span className="bp5-text-disabled">G^XOR: Gravity + Magnetism</span>}></Section>
    </Arc>
    <Arc head={<span className="bp5-text-disabled">202X-XX-XX. G^XOR^2</span>}>
      <Section head={<span className="bp5-text-disabled">G^XOR^2: Electromagnetism</span>}></Section>
    </Arc>
  </Post>;
};

export default Physics;
