import Post, {
  Arc, BlueprintIcons16, BlueprintIcons20, BR, JetBrainsMono, PaperProps, Section,
  Title, renderable, useCounter,
  Reference,
  Row,
  Col,
  Block,
} from "../lib/post/Post";
import { PHYSICS } from "./references";
import { MATRIX } from "./PhysicsMatrix";

import * as React from "react";
import { notation } from "@orbitmines/physics/notation";
import { PROVED } from "@orbitmines/physics/theorems";
import { Drawn } from "./PhysicsDrawn";
import ORGANIZATIONS from "src/lib/organizations/ORGANIZATIONS";

/** The package's notation, bound to this site's React; `PROVED` makes `<Eq theorem=…>` resolve. */
const { Bar, D, Eq, F, Film, Frac, Hat, Head, K, Rows, Sub, Sup, V } = notation(React, PROVED);

/** The colour the rest of the article uses for an aside inside a set line. */
const FAINT = '#6c7080';

/** A verdict's colour in the physics matrix. */
const MATRIX_STATE: Record<string, string> = { holds: '#7fb8d4', partial: '#d8c890', fails: 'indianred', unknown: '#e0a878', 'not measurable': '#a0a4b0', 'not run': FAINT, idea: FAINT };

/**
 * A paragraph that has anything but text in it.
 *
 * `Paragraph` in `Post.tsx` groups consecutive STRINGS into one block and
 * gives anything else a centred row of its own, so a sentence with an <Eq>
 * symbol or an emphasis in it would arrive centred and on its own line. This
 * is the same left-aligned span the sections above already write out by hand,
 * named once instead of repeated.
 */
export const Para = ({ children }: { children: React.ReactNode }) =>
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

    <Arc head="2026-12-31. OrbitMines: Physics Project">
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

      <Para>
      The current thinking is that the ideas fall into three buckets. G (Gravity), G<Sup>XOR</Sup> (Gravity + Magnetism) and G<Sup>XOR<Sup>2</Sup></Sup> (Gravity + Electromagnetism). The idea is rather simple. If one had to propegates information in little discrete packets - travelling rays. What consequences can we extrapolate from that? Whether gravity, energy, or any other physics idea.
      </Para>

      <Row center="xs">
        <Col xs={12}><WideFilm id="rule.movement"/></Col>
      </Row>

      The three buckets are quickly defined as follows (I'll expand on them in more detail later.):
      <BR/>
      <Para>
        - G: Unpolarized rays annihilate (G/1) each other and are either created spontanously in empty space (G/2).

        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.annihilation"/></Col>
        </Row>

        <BR/>
        - G<Sup>XOR</Sup>: G, but rays are polarized. Opposites annihilate, sameness repells (XOR).
        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.xor.opposite"/></Col>
        </Row>
        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.xor.alike"/></Col>
        </Row>
        <BR/>
        - G<Sup>XOR<Sup>2</Sup></Sup>: G<Sup>XOR</Sup>, but every ray instead of a single polarity, a dual polarity which share an interaction: steering.
        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.steering"/></Col>
        </Row>
      </Para>
      
      <BR/>

      I will later expand on those ideas to bring them to full fruition, but for now, let's get started with gravity.

      <BR/>

      <span className="bp5-text-muted" style={{width: '100%', textAlign: 'left'}}>
        Oh, and by the way, everything discussed here you can also find @ <Reference is="reference" simple inline index={referenceCounter()} reference={{organizations: [ORGANIZATIONS.orbitmines_research, ORGANIZATIONS.github], title: "github.com/orbitmines/physics", link: "https://github.com/orbitmines/physics"}}/>.
        I am also working on an interactive website for working with the physics ideas in this repo. Progress is marked there until ready for release. 
      </span>

      <Section head="Introduction">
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

        <Eq>
          <i><Bar>m</Bar></i>(<Bar>R</Bar>) = <span className="bp5-text-muted" style={{ padding: '0 .4em' }}>what of</span> <F>l.</F><K>choose</K>(<i><Bar>m</Bar></i><Sub>x·<F>l.</F><K><Bar>DEG</Bar></K>·√(1 − <V>β</V><Sup>2</Sup>)</Sub>) <span className="bp5-text-muted" style={{ padding: '0 .4em' }}>crosses</span> <F>l.</F><K>shell</K>(<Bar>R</Bar>)
        </Eq>

        <span style={{width: '100%', textAlign: 'left'}}>The important pieces to understand being <F>l.</F><K>choose</K>(<i><Bar>m</Bar></i><Sub>x·<F>l.</F><K><Bar>DEG</Bar></K>·√(1 − <V>β</V><Sup>2</Sup>)</Sub>): which is the free parameter we've given to the source which determines which connections (<F>l.</F><K><Bar>DEG</Bar></K>) and how often per connection (<i><Bar>m</Bar></i><Sub>x</Sub>) emission tends to happen. This would be a number between 0 and <F>l.</F><K><Bar>DEG</Bar></K>. And the bottom part <F>l.</F><K>shell</K>(<Bar>R</Bar>), being with respect to the growing shell I mentioned.</span>

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>Though this would be a useful measure of mass, which necessarily depends on the surrounding space, it doesn't quite fit with intuition of what we assume mass to be. Which is why there's the following definition also, which we'll tend to use. By assuming that we have gravity at an instant at infinite range. <span className="bp5-text-muted">(Note that this measure of mass does come with the assumption that the spatial structure surrounding the mass is somewhat irrelevant)</span></span>

        <Eq>
          <i><Bar>m</Bar></i> = <F>lim</F><Sub><Bar>R</Bar> → ∞</Sub> <i><Bar>m</Bar></i>(<Bar>R</Bar>) <span className="bp5-text-muted" style={{ padding: '0 .4em' }}>what of it still crosses the shell, however far out</span>
        </Eq>

        <Head>Mass/velocity tradeoff</Head>

        Now that you have some inkling of what it means to have mass in this model, I can introduce the next idea:

        <BR/>

        The model does make a single restriction on the freedoms given to a source. Which is if you move in some direction at some tick in the universe, you cannot also emit a ray in that direction. Likely, in an accurate physics model, you wouldn't emit in any direction (though I'll explore that idea in a subsequent post later). Which is like saying, if you're always moving (light), you cannot also let the universe know you have mass (in that direction).

        <BR/>

        <span style={{width: '100%', textAlign: 'left'}}>Which means at the very least, there's a tradeoff between 'emitting mass' and velocity (at least in the direction of movement). For the full equation of what that tradeoff will look like, we'd need some notion of what 'not moving nor emitting mass' means - which is kind of an artifact of having the abstraction of sources in our model. For now though, I let the <F>l.</F><K>choose</K> term in the mass equation also signal a choice of multiplication with the current velocity, the (1 - <i>β</i>), so that we're aware of this tradeoff. Likely a complete model will make that term more expressive than just a dependency on velocity, so expect that parameter to become more complete at a later date.</span>
      </Section>

      <Section head="What's next?">
        There's a lot of ideas to unpack before we can use these ideas properly in physics. It will be that each component will be usefully used on its own. Notably the following - with some references to similar ideas:

        <Head>Rays, the rules and the vacuum</Head>
        <Para>- Everything is propagation: information moves in discrete packets, rays travelling at c, and everything else in physics is what follows from that. Three buckets: G (gravity), G^XOR (gravity + magnetism) and G^XOR² (gravity + electromagnetism). (As already the case, except where sources are concerned) Ideally we would have a theory without a source. Where the dynamics of the space define all scales. <Footnote of={"Fredkin, \"Digital mechanics\", Physica D 45:254"} year="1990" at="https://doi.org/10.1016/0167-2789(90)90186-S"/> <Footnote of={"'t Hooft, \"The Cellular Automaton Interpretation of Quantum Mechanics\", arXiv:1405.1548"} year="2014" at="https://arxiv.org/abs/1405.1548"/> <Footnote of={"Wolfram, \"A Class of Models with the Potential to Represent Fundamental Physics\", arXiv:2004.08210"} year="2020" at="https://arxiv.org/abs/2004.08210"/></Para>
        <Para>- A ray refracts on a folded (annihilated) point, causing light to bend. (Do the rays which cause this folding similarly bend for gravity?) <Footnote of={"Dicke, \"Gravitation without a Principle of Equivalence\", Rev. Mod. Phys. 29:363"} year="1957" at="https://doi.org/10.1103/RevModPhys.29.363"/></Para>
        <Para>- The vacuum has dynamics.</Para>
        <Para>- The tick is order-free: no conflict, no priorities and no extra memory, each place changed from its own state. Irreversibility is fine; reversibility should only be bookkeeping. <Footnote of={"Margolus, \"Physics-like models of computation\", Physica D 10:81"} year="1984" at="https://doi.org/10.1016/0167-2789(84)90252-5"/> <Footnote of={"Frisch, Hasslacher, Pomeau, \"Lattice-gas automata for the Navier-Stokes equation\", Phys. Rev. Lett. 56:1505"} year="1986" at="https://doi.org/10.1103/PhysRevLett.56.1505"/> <Footnote of={"Fredkin, Toffoli, \"Conservative logic\", Int. J. Theor. Phys. 21:219"} year="1982" at="https://doi.org/10.1007/BF01857727"/></Para>
        <Para>- Pair creation for signed fields: any signed field is created in opposite pairs, so creation stays neutral.</Para>
        <Head>Mass</Head>
        <Para>- Mass is emission: how often a source emits a ray, how often per tick. That a mass is a rate, of turning or of sending. <Footnote of={"Jacobson, Schulman, \"Quantum stochastics: the passage from a relativistic to a non-relativistic path integral\", J. Phys. A 17:375"} year="1984" at="https://doi.org/10.1088/0305-4470/17/2/023"/> <Footnote of={"Hestenes, \"The zitterbewegung interpretation of quantum mechanics\", Found. Phys. 20:1213"} year="1990" at="https://doi.org/10.1007/BF01889466"/> <Footnote of={"D'Ariano, Perinotti, \"Derivation of the Dirac equation from principles of information processing\", Phys. Rev. A 90:062106"} year="2014" at="https://arxiv.org/abs/1306.1934"/> <Footnote of={"Bialynicki-Birula, \"Weyl, Dirac, and Maxwell equations on a lattice as unitary cellular automata\", Phys. Rev. D 49:6920"} year="1994" at="https://doi.org/10.1103/PhysRevD.49.6920"/> In a fully "Everything is propagation" theory, is emission the refracting or turning of a ray?</Para>
        <Para>- Always aggregates: Ordinary bodies are dim: bright-body effects are black-hole predictions; only black holes or the like are perfect emitters.</Para>
        <Para>- Perfect magnets (emitters of a specific polarity) are maximially resitant to creating additional gravitational effects.</Para>
      
        <Para>- GR from the move/emit tradeoff: a body can't emit in the direction it moves, so standing still on a tick lets it emit, and the tradeoff of moving against stopping might give GR.</Para>
        <Para>- A clock is internal motion: there is one global tick; a body's clock is its own internal update rate, and redshift is the emitter's rate against the receiver's. It's an aggregate effect, like the mass/velocity tradeoff. <Footnote of={"Brown, \"Physical Relativity: Space-time structure from a dynamical perspective\", Oxford University Press"} year="2005" at="https://doi.org/10.1093/0199275831.001.0001"/></Para>
       
        <Para>- Rotation curves come from the rayless vacuum: the vacuum without rays on it expands into a body's boundary, and that gives the root. (The boundary expands where it can't: a body's boundary is where the vacuum would expand but doesn't, with the opposite effect, which compounds recursively and might give a recursive term in Newton) <Footnote of={"Rubin, Ford, \"Rotation of the Andromeda Nebula from a Spectroscopic Survey of Emission Regions\", ApJ 159:379"} year="1970" at="https://doi.org/10.1086/150317"/> <Footnote of={"Milgrom, \"A modification of the Newtonian dynamics as a possible alternative to the hidden mass hypothesis\", ApJ 270:365"} year="1983" at="https://doi.org/10.1086/161130"/> <Footnote of={"McGaugh, Lelli, Schombert, \"Radial Acceleration Relation in Rotationally Supported Galaxies\", Phys. Rev. Lett. 117:201101"} year="2016" at="https://arxiv.org/abs/1609.05917"/> <Footnote of={"Toomre, Toomre, \"Galactic Bridges and Tails\", ApJ 178:623"} year="1972" at="https://doi.org/10.1086/151823"/></Para>
        <Row center="xs">
          <Col xs={12}><WideFilm id="galaxy.curves"/></Col>
        </Row>
        <Row center="xs">
          <Col xs={12} md={6}><Film id="video.milkyway"/></Col>
          <Col xs={12} md={6}><Film id="video.andromeda"/></Col>
        </Row>
        <Row center="xs">
          <Col xs={12}><WideFilm id="video.collision"/></Col>
        </Row>
     
        <Para>- Charge is an aggregate imbalance: a charged region is a disproportionate region of one sign of charge.</Para>
        <Para>- Everything is aggregate: the nucleus's total + is its charge, and it can still have − in it.</Para>
        <Para>- Steering is a magnetic field acting on a charge: what an electron or a positron feels, opposite ways round, as a positron turned in the cloud chamber. A dense enough picture steers the way large scale does. <Footnote of={"Anderson, \"The Positive Electron\", Phys. Rev. 43:491"} year="1933" at="https://doi.org/10.1103/PhysRev.43.491"/></Para>
        <Row center="xs">
          <Col xs={12}><WideFilm id="rule.steering"/></Col>
        </Row>
        <Para>- The idea is that an eletroncloud is actually just a polarized region around the nucleus, caused by the nucleus' emission pattern. It is for instance possible to recover the same kinds of shapes for Hydrogen's cloud with a particular kind of emission pattern. <Footnote of={"Fock, \"Zur Theorie des Wasserstoffatoms\", Z. Phys. 98:145"} year="1935" at="https://doi.org/10.1007/BF01336904"/> <Footnote of={"Schrödinger, \"Quantisierung als Eigenwertproblem (Vierte Mitteilung)\", Ann. Phys. 386:109"} year="1926" at="https://doi.org/10.1002/andp.19263861802"/></Para>       
        <Row center="xs">
          <Col xs={12} md={4}><Film id="atom.cloud.210"/></Col>
          <Col xs={12} md={4}><Film id="atom.cloud.321"/></Col>
          <Col xs={12} md={4}><Film id="atom.cloud.310"/></Col>
        </Row>
        <Para>- The nucleus is a small region of non-trivial space: the same rules with no source rules, since there's no source any more. It's very positively charged yet stable - what dynamics yield that?</Para>

        <Para>- Bell and FTL: "mean non-local in a Euclidean sense". With arbitrary spatial connections, local means graph-local. <Footnote of={"Konopka, Markopoulou, Severini, \"Quantum graphity: a model of emergent locality\", Phys. Rev. D 77:104029"} year="2008" at="https://arxiv.org/abs/0801.0861"/> <Footnote of={"Maldacena, Susskind, \"Cool horizons for entangled black holes\", Fortsch. Phys. 61:781"} year="2013" at="https://arxiv.org/abs/1306.0533"/> <Footnote of={"Bombelli, Lee, Meyer, Sorkin, \"Space-time as a causal set\", Phys. Rev. Lett. 59:521"} year="1987" at="https://doi.org/10.1103/PhysRevLett.59.521"/></Para>
        <Para>- Light is an aggregate: it isn't a perfect oscillation. This gives the idea that there's a maximum energy for light: perfect oscillation. And that energy is expressed in how frequent one applies pressure after one another - to penetrate an emission shield before being able to interact with it.</Para>
      </Section>
    </Arc>
    <Arc head={<span className="bp5-text-disabled">202X-XX-XX. G</span>}>
      <Section head={<span className="bp5-text-disabled">G: Gravity</span>}>
              <Section head={<span className="bp5-text-disabled">The Continuous Model</span>}>
          This section will be dedicated to combining all the rules previously mentioned into a single equation, which will be the continuous model of those discrete rules; describing the dynamics of a system. This single equation will be the point from which we'll derive our gravitational laws later (and importantly how the model differs from them). Here it is:

          <Eq theory="G" theorem="vacuum.equation"/>

          <Para>[TODO] Every rule there is a line, and each line reads the same way: <V>ρ</V>(<V>x</V>, <V>d</V>) is how likely the way <V>d</V> out of the place <V>x</V> holds a ray. Nothing in it is chosen by hand. Each line is read off by running its rule in every small neighbourhood it can find itself in, with every draw it can make, and writing down what comes out on average. <span className="bp5-text-muted">(Which is also why it works for any set of rules, not just these: change a rule in the editor and the line changes with it.)</span></Para>

          <Para>[TODO] So, in words. (G/1): a ray survives a tick only if nothing is facing it across its edge, so <V>ρ</V> becomes <V>ρ</V>(1 − <V>ρ̄</V>), <V>ρ̄</V> being the way facing it. (G/c): every ray moves on one step, so what was at <V>x</V> − <V>d</V> is now at <V>x</V>. (G/2): a point lights the rays a step on along a line only if that line is dark where it stands, and both rays it would light are dark too. And the sources just add what they send, and move by what they're pushed.</Para>

          <Para>[TODO] There's one rule in there you haven't seen yet: (G/t) Refraction. A point trades two of its lit ways for two dark ones, as long as the two pairs point the same way on the whole. It's the "refracts on a previously annihilated point" from (G/c), made into its own rule: rays turn, but nothing about how many there are, or where they head on the whole, ever changes.</Para>

          <Head>The vacuum</Head>

          <Para>[TODO] First thing to do with it: leave it alone. Start from a nearly empty space, nothing in it, and let it run. It doesn't run away, nor does it die out. Within a few ticks it settles, at a share of every way lit that depends only on how many ways a point has: about a fifth at the 24 ways used here, .43 at 6, .31 at 12:</Para>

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

          <Para>[TODO] <span className="bp5-text-muted">Note that nobody wrote down 1/<V>R</V><Sup>2</Sup> anywhere. What's written down is that no rule changes the heading, and 1/<V>R</V><Sup>2</Sup> is just what one kept current through ever bigger spheres comes to. What is kept is the sum of the rays' steps (their momentum), and it reaches a body as a pull alike every way only where the ways' fourth moment is alike every way (Σx⁴ = 3Σx²y², which the 24 ways used here have). Where it isn't, the same rules give a pull that depends on direction and falls off differently (700× weaker along a diagonal than an axis on the six face ways).</span></Para>

          <Head>Two bodies</Head>

          <Para>[TODO] Take two bodies that send nothing. They do still do something to each other: each one changes the vacuum around it a bit, so up close they push apart. But only up close, a few steps further and it's gone:</Para>

          <Eq theory="G" theorem="force.short"/>

          <Para>[TODO] Then let both send. What's left once you take out what each does on its own, is what's only there because both send: their rays meeting. And that pulls them together, by the product of what each sends, over the square of their distance, while both are dim: the dimmer body is pulled harder than the brighter by about 2.4 times their difference in brightness, and a body sending nothing is pushed away. That's Newton, in the dim limit. With two things more, both from the rules: the pull takes time to get there, a step a tick, so a body pulls from where it was when it sent, not where it is now. And the bracket at the end, which we'll come to with galaxies:</Para>

          <Eq theory="G" theorem="gravity.newton"/>

          <Row center="xs">
            <Col xs={12} md={9} lg={7}><Film id="gravity.rain"/></Col>
          </Row>
          <Row center="xs">
            <Col xs={12} md={8} lg={6}><Film id="gravity.rest"/></Col>
            <Col xs={12} md={8} lg={6}><Film id="gravity.pass"/></Col>
          </Row>

          <Para>[TODO] <span className="bp5-text-muted">Here <V><Bar>m</Bar></V> is the mass from before: what crosses the shells far out, (1 − <V>ρ</V>)<V>κ</V> of the rays a body sends a tick. And <V><Bar>G</Bar></V> comes out of the rules as a number in ticks; what that is in our units depends on what a tick is, which the rules don't say.</span></Para>

          <Para>[TODO] And there's the equivalence principle, for dim bodies. What a body pulls with, and what keeps it from being pushed, are both the rays it sends. The share of them that does the pulling, (1 − <V>ρ</V>) and <V>κ</V>, is the vacuum's as long as the body is dim, so it's the same for every dim body, and a feather and a hammer fall together to a few percent; what is left is that the source's outflow also pushes on a body's points, which sending nothing still have (about 0.004/b of the fall). Not for a bright one: its own rays keep creation from lighting the lines round it, and at brightness 0.4 it pulls with 1.34 times what it resists with (and a body of many points moves it ±20% more at brightness 0.1 to 1). So the rules as written give the equivalence principle only up to brightness 0.02:</Para>

          <Eq theory="G" theorem="gravity.equivalence"/>

          <Para>[TODO] And a bright body's own rays get in the way of the rays coming in from the other, so it pulls less than Newton says the brighter it gets:</Para>

          <Eq theory="G" theorem="gravity.shadowing"/>

          <Row center="xs">
            <Col xs={12} md={9} lg={7}><Film id="gravity.pull"/></Col>
          </Row>
          <Row center="xs">
            <Col xs={12} md={9} lg={7}><Film id="solar.inner"/></Col>
          </Row>

          <Para>[TODO] <span className="bp5-text-muted">These films are not yet the current rules. gravity.rain, gravity.rest, gravity.pass, gravity.pull, gravity.shadow and solar.inner are the old setup's, kept as they were made on 12-23 (0326f378); run on the rules of 0e7395ee, the two bodies in gravity.pull moved with the open box's walls, not with each other, and Mercury in solar.inner went round nothing. No run of the current rules yet puts one body round another.</span></Para>
        </Section>
        <Section head={<span className="bp5-text-disabled">General relativity</span>}>
          <Para>[TODO] Then there's general relativity. It comes from the same place as the mass/velocity tradeoff: a source moves or it emits, every tick (G/S.1). And a body is rays turning, each one still going a step a tick. So whatever part of that step goes into moving somewhere isn't left for standing where it is, and only standing does it send. Its clock, how often it does anything at all, runs slow the faster it goes.</Para>

          <Eq theory="G" theorem="gravity.clock"/>

          <Para>[TODO] Now take a body that falls in from far away. The pull does work on it the whole way in, and it doesn't matter what it's made of, it's the rays it meets that pull it. So every body passes a given distance at the same speed:</Para>

          <Eq theory="G" theorem="gravity.fall"/>

          <Para>[TODO] A body held still there is passed by the falling one at that speed, and nothing tells the two apart but that speed. So the held one is the one that's moving, against what everything there does, and its clock runs slow by exactly that. A ruler held there is long by the same factor. That would be Schwarzschild's metric, if a held clock and a held ruler read it; the rules themselves give the ruler the clock's factor, not its inverse, so this is not yet derived:</Para>

          <Eq theory="G" theorem="gravity.metric"/>

          <Para>[TODO] Light has no clock of its own, so it reads both: the slow clock and the long ruler. Which would turn a ray passing a body twice as much as Newton would say. On the rules as they stand, refraction (G/t) turns light slightly away from a body, and a pulse spreads rather than goes; the bending is not derived.</Para>

          <Eq theory="G" theorem="gravity.deflection"/>

          <Para>[TODO] And at <V>r</V><Sub>s</Sub> the clock stops. Nothing there can stand, so nothing there sends. Light that passes closer than a little over two and a half <V>r</V><Sub>s</Sub> doesn't come back out, which is the shadow a black hole casts. <span className="bp5-text-muted">(That too rests on the metric above, so it doesn't stand as derived either.)</span></Para>

          <Eq theory="G" theorem="gravity.horizon"/>

          <Para>[TODO] <span className="bp5-text-muted">Both would be general relativity's own numbers, if the metric were Schwarzschild's: so they'd be held to what general relativity is held to. The tightest test of the metric far from a body has it at γ<Sub>PPN</Sub> = 1 + (2.1 ± 2.3)·10<Sup>−5</Sup> <Ref of={'Bertotti, Iess & Tortora, "A test of general relativity using radio links with the Cassini spacecraft", Nature 425:374'} year="2003" at="https://doi.org/10.1038/nature01997" />, where the metric above would say exactly 1 (not yet derived, see above). And close to one, the shadow of Sgr A* comes out within <V>δ</V> = −0.08 ± 0.09 of Schwarzschild's <Ref of={'Event Horizon Telescope Collaboration, "First Sagittarius A* Event Horizon Telescope Results. VI. Testing the Black Hole Metric", ApJL 930:L17'} year="2022" at="https://doi.org/10.3847/2041-8213/ac6756" />, where the metric above would say 0.</span></Para>

          <Para>[TODO] <span className="bp5-text-muted">So the metric, the bending and the horizon are not standing: what the rules give now is a clock that slows with the pull, a ruler that shrinks with it instead of growing (γ = −1), and light turned slightly away. One fix tried was to read a clock not against the vacuum at rest but against the vacuum's own drift in towards a body, as in Gullstrand and Painlevé's river picture of Schwarzschild's metric; but the vacuum round a body drifts out, not in, so there's no river to read it against. Mercury's perihelion and the Shapiro delay would follow from a metric that stands; neither is run off the rules yet.</span></Para>
        </Section>
        <Section head={<span className="bp5-text-disabled">Galaxy rotation curves</span>}>
          <Para>[TODO] So far everything we've done gives us Newton. Something going round a body at a radius needs <V>v</V><Sup>2</Sup> = <V>R</V><V>g</V>, and with a pull falling as 1/<V>R</V><Sup>2</Sup> the speed falls as 1/√<V>R</V> the further out you go. That's what our solar system does. Galaxies don't: their stars keep going round at about the same speed however far out you look. That's the flat rotation curve, and it's usually where dark matter gets added. Let's see what the rules say instead.</Para>

          <Head>The boundary of a source</Head>

          <Para>[TODO] Think of what a body is up against. All around it the vacuum is busy: every tick, rays meet and annihilate (G/1), and empty points expand again (G/2). Wherever it can, the vacuum makes room. Except where a body is. At its boundary, the vacuum tries to expand into it, and it can't: the body is in the way.</Para>

          <Para>[TODO] So where does that go? Remember the freedoms we left a source: (G/S.v) whether and how it moves, and (G/S.2) what happens to the rays which pass through its boundary. Up to now we let a source simply be pushed by whatever arrives. But it doesn't have to let go of that push right away. A source isn't a single ray, it's a whole lot of them together, so it can hold on to what it's pushed by for a while. The rules don't say how; what is run here holds it by √(¼ + a<Sub>0</Sub>m/|h|) − ½, which is the simple interpolation of MOND written in, not derived. So read what follows as that holding's consequences.</Para>

          <Para>[TODO] And it lets what it holds go the only way anything ever goes back to the vacuum: in pairs, since a ray only ever annihilates with one facing it (G/1). Where does it let it go? Right there at its boundary, into the room the vacuum was trying to make there and couldn't. That room is the vacuum's, not the body's, so we don't get to pick how much of it there is. And it pushes back. So a body gets pushed twice: once by what arrives, and once more by letting go of what it held.</Para>

          <Para>[TODO] Now here's the thing. That second push is something it meets too. So it holds that as well, lets that go as well, and gets pushed by it again. Acceleration driving more acceleration. Write the pull down and it shows up inside itself: Newton's pull, times one plus the room at the boundary over the pull itself:</Para>

          <Para>[TODO] <V>g</V> = <V>g</V><Sub>N</Sub> (1 + <V>a</V><Sub>0</Sub> / <V>g</V>)</Para>

          <Para>[TODO] Where a body pulls hard, close to it, the bit of room at its boundary hardly adds anything, and it's just Newton. Where it pulls weakly, far out in a galaxy, that room is most of what there is, and it keeps adding to itself. Work out where that settles, and you get:</Para>

          <Eq theory="G" theorem="rotation.curve"/>

          <Para>[TODO] Which is two things at once. Where what arrives is far above <V>a</V><Sub>0</Sub>, it's just <V>g</V><Sub>N</Sub>: Newton, but not exactly: a residual of a<Sub>0</Sub> stays at every distance, which moves Saturn's perihelion by about 7″ a century, far more than is allowed. Where it's far below, it's √(<V>g</V><Sub>N</Sub> <V>a</V><Sub>0</Sub>), which falls as 1/<V>R</V> instead of 1/<V>R</V><Sup>2</Sup>. Put that in <V>v</V><Sup>2</Sup> = <V>R</V><V>g</V>, and <V>R</V> drops out: <V>v</V><Sup>4</Sup> = <V>G</V><V>M</V><V>a</V><Sub>0</Sub>. The speed stops falling. A flat rotation curve, and one which only depends on the mass of what's actually there.</Para>

          <Para>[TODO] <span className="bp5-text-muted">If that looks familiar: a pull that goes over from <V>g</V><Sub>N</Sub> to √(<V>g</V><Sub>N</Sub> <V>a</V><Sub>0</Sub>) is <Ref of={'Milgrom, "A modification of the Newtonian dynamics as a possible alternative to the hidden mass hypothesis", ApJ 270:365'} year="1983" at="https://doi.org/10.1086/161130" />'s, and of all the ways of going from one end to the other, this one is the "simple" one <Ref of={'Famaey & Binney, "Modified Newtonian dynamics in the Milky Way", MNRAS 363:603'} year="2005" at="https://doi.org/10.1111/j.1365-2966.2005.09474.x" /> picked by hand. Here it isn't picked: it's what a store emptied in pairs comes to.</span></Para>

          <Head>Where <V>a</V><Sub>0</Sub> comes from</Head>

          <Para>[TODO] Then there's <V>a</V><Sub>0</Sub>, the room the vacuum would have made. That's not something we get to choose either: it's what the settled vacuum does. Of all the creation (G/2) it tries, it blocks most of it itself, rays sitting on points stop them from expanding. A body can only keep from growing what the vacuum would actually have made of itself, that share it doesn't block (1 − <V>A</V>). And it keeps it from growing at the rate the vacuum makes room, and nothing takes that room back. That's a fixed acceleration in the rules' own units, steps a tick²:</Para>

          <Eq theory="G" theorem="a0.empty"/>

          <Para>[TODO] That's in a world with nothing else in it. Ours has matter in it. And matter does two things here: it sends rays the vacuum makes room from, so the world as a whole grows faster with it; and it changes the vacuum a body meets, so <V>a</V><Sub>0</Sub> changes with it too. Running the vacuum with matter in it, each point does grow faster, and <V>a</V><Sub>0</Sub> rises with it, but less. What doesn't follow is a number to hold it to: every point grows by the same amount each tick, so as a share of what's already there - which is what a recession measures - the world's growth falls as 1/<V>t</V>, and matter's extra fades with it. That makes <V>a</V><Sub>0</Sub>/<V>c</V><V>H</V> rise with the world's age in ticks, and the rules don't say how long a tick is:</Para>

          <Eq theory="G" theorem="a0.measured"/>

          <Para>[TODO] <span className="bp5-text-muted">Open: so <V>a</V><Sub>0</Sub> ≈ <V>c</V><V>H</V><Sub>0</Sub> is not derived here. These rules make a world that coasts as it grows (<V>L</V> ∝ <V>t</V> in three dimensions, <V>q</V> = 0, one 1/<V>H</V> old), where what's measured accelerates. A world with one <V>H</V> would need a point to create once for every point it stands for, which G/2 doesn't do. The galaxies below use <V>a</V><Sub>0</Sub> = .054 <V>c</V><V>H</V><Sub>0</Sub>, read where the world grows 1/√Ω<Sub>Λ</Sub> faster per point: a pick, not the rules'.</span></Para>

          <Head>Against what's measured</Head>

          <Para>[TODO] So let's check it. Take every galaxy SPARC measured, lay each from its own gas, disc and bulge at their own mass-to-light, and run it on that law. Nothing is fitted but <V>a</V><Sub>0</Sub>. Newton is off by 0.26 dex over the 3166 radii they measured. With <V>a</V><Sub>0</Sub> = .054 <V>c</V><V>H</V><Sub>0</Sub> the law is off by 0.11, every speed about 14% low (Tully-Fisher 0.56 dex off); anywhere in .136-.2 <V>c</V><V>H</V><Sub>0</Sub> it's off by 0.088-0.092. So this tests the form of the law, not where <V>a</V><Sub>0</Sub> comes from:</Para>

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

          <Para>[TODO] It's a local thing, every star held by what it meets, but it is not equal and opposite: each body's holding is its own, and the rules' pull itself balances only between dim bodies. The films below run on it, with each star's mass given by hand. The Milky Way, laid from what's measured of it, goes round flat at about 220 km/s. And Andromeda, at the angle it's measured at, coming at us as measured: under these rules the two are bound. They pass some 35 kpc apart, swing out, and come back together about 2 Gyr later:</Para>

          <Row center="xs">
            <Col xs={12} md={8} lg={6}><Film id="video.milkyway"/></Col>
            <Col xs={12} md={8} lg={6}><Film id="video.andromeda"/></Col>
          </Row>

          <Para>[TODO] <span className="bp5-text-muted">The galaxy films and the two videos move their stars on the law worked out on 12-24 (5dd02e00), with a₀ read as .054 c H₀; the rules as they stand now give a₀ only in steps a tick² and leave a₀/c H₀ open (a0.empty), so these are a reading of the law, not the rules run.</span></Para>
          <Row center="xs">
            <Col xs={12}><WideFilm id="video.collision"/></Col>
          </Row>

          <Para>[TODO] <span className="bp5-text-muted">All of this runs on the continuous model of the rules. Whether a source holding what it meets falls out the same way on the discrete rays themselves, I'll explore in a later section.</span></Para>
        </Section>
        <Section head={<span className="bp5-text-disabled">Survey</span>}>
          <Para>[TODO] Everything above is a handful of settings: a body alone, two bodies, one moving. So let's run the rules in every setting we can think of: bodies of many points, a third body in the way, bodies sending on some ticks only, the vacuum knocked about, a nucleus made of a closed space. Each one goes on the field and, where it can be afforded, on the rays as well, and the rays are the rule: where the two disagree, it's the field that's wrong. Here is what came out. The ones marked proved are theorems, derived like the ones above. Measured ones are run, not derived. Open ones aren't settled. The ones marked fails are what the rules give, and nature doesn't. And the ones marked not useful are paths I tried that didn't lead anywhere, kept here so the score is honest, each with why.</Para>

          <div style={{ textAlign: 'left', width: '100%', fontSize: '0.92em', lineHeight: 1.55 }}>
            {([
              ['measured', 'gravity.newton', 'Two dim bodies pull as 1/R² from R 4 to 20 once the pull has settled: the slope is 2.03 from R 8 to 20, and boxes of 32 and 48 agree (7.23 and 7.20 at R 8). R 6 is 5% high, from what a body does to the vacuum within a few steps. The pull takes longer to settle the further apart they are: nine tenths of it by tick 40 at R 8, 60 at R 12, 140 at R 20. As derived, the theorem only checks that Ḡ at R 6 and R 8 agree, not that it is a pull: a push would pass it too, which is being fixed.'],
              ['measured', 'dim mass reach', 'Read by its heading, what a dim mass sends crosses every shell alike out to the edge of the box: a 1/r² flux, on both creation rules. With creation reading the tick\'s start, the count of rays round it also falls as 1/r, a long-range potential.'],
              ['proved', 'gravity.superposition', 'A line, a sheet and a shell pull as their points do, each by Newton, added up: a sheet pulls the same however far away you are, a line falls as 1/R, and inside a shell there\'s no pull (to 0.07%).'],
              ['proved', 'gravity.shielding', 'A body on the line between two others takes from their pull, about 0.55 of its brightness while it\'s dim (0.52 before the field was run in 64 bits) and 32% at brightness 1. Off the line it takes none. Lunar ranging then bounds the Earth\'s brightness to under 8·10⁻¹⁴ a way, and a step to under about 8 km: the first tie of the rules to real matter.'],
              ['proved', 'gravity.phase', 'Two bodies sending every other tick pull each other only when the second sends R − 1 ticks after the first: at even distances on opposite ticks, at odd ones on the same. The beat is the two bodies\' own sending; the settled vacuum doesn\'t beat (dynamics.attractor).'],
              ['open', 'gravity.waves', 'When a dim source swings its sending smoothly, its pull on average follows, but the swing itself is lost within about a quarter of a period in steps. But a smooth swing is the wrong test: only something as bright as a black hole could send like that, and the sources LIGO hears are black holes. A dim one sends packets with vacuum between them. What the rules do with those, and with a bright source, is still to run.'],
              ['open', 'propagation', 'Light here is an aggregate, as everything is: packets of rays with vacuum between them. Read by what the rules keep, the heading a train carries, nothing of it is lost: it is kept to the last digit over 200 ticks. It spreads, as √t, rather than going straight. A dense beam drifts forward as a whole, at 0.18 of c (0.26 with creation reading the tick\'s start), and a sparse train at about 0.02: the denser, the more penetrating. Only the front goes at c. The spacing smears out as it spreads, so what arrives far away is one smooth pulse. And a dim body\'s sends come on a coin every tick, so its gaps are random: a rate, not a frequency, and no lines yet.'],
              ['fails', 'dynamics.selfpush', 'Scope: this is the held body the engine uses (points with a momentum of their own, moved whole), not yet a body as the user pictures it, and push against pull depends on which mass is used (a mass set by hand, 24 times the brightness, or the vacuum\'s share of that). Made concrete: a body going, alone, gains about 8·10⁻⁴ to 2·10⁻³ of momentum a tick along its motion, per point (the same per unit mass), at any speed from about 0.03 up to where it turns over. It doesn\'t vanish as the body gets dim (a body sending nothing is pushed as hard, by its points sinking into the vacuum\'s folds), it is constant over 1000 ticks, and bodies beside or behind it don\'t change it; a dense background cuts it by about 30%. It is 130 times a like neighbour\'s pull at R 6. Read as pushed only by the folds its own sends take part in (reading A), it shrinks to 29 times, and then it is a steady push hardly depending on speed: about 30 times the pull the body falls by at R 6, and growing as R². For a planet to go round 10⁹ times it would have to be some 10¹¹ times weaker. (An earlier "exactly zero" under A came from an engine without that push, and is withdrawn.) The pull here acts in the folds, which are the space\'s own structure, not a shadow cast on it. But it shares the old trouble of Le Sage\'s gravity, a pull from a medium that is at rest somewhere: the same exchange that pulls also acts on a body for moving. There it was a drag; here, with the kick going towards the folds, it\'s a push. It may still be far too small to matter for bodies as dim as ordinary ones, taken in aggregate; what is measured is its size per brightness, not yet at the brightness of a planet.'],
              ['proved', 'dynamics.attractor', 'From any start between all dark and all lit, both levels come to the same fifth. All dark stays dark and all lit stays all lit (the beat).'],
              ['proved', 'dynamics.wave', 'A swing in how much of the vacuum is lit is made up within one tick on both levels. What\'s left is the heading, which spreads (as k²) rather than travels.'],
              ['proved', 'dynamics.wind', 'A vacuum going one way as a whole keeps every bit of its heading, on both levels, and it\'s lit more than one at rest. So the vacuum at rest is a frame of its own.'],
              ['under review', 'clock', 'Measurement under review: what has been compared is the vacuum\'s own rate of events, not a body\'s internal update. A body\'s clock is its internal update, against the one global tick. Every ray moves at c, so a moving body\'s internal update is the share of its rays\' motion not spent on moving: for a set of rays whose net heading is a fraction v of their number, that is √(1 − v²), exactly time dilation, as an aggregate trade-off and not as slower rules. What is still to measure is whether the rules\' internal events follow that share on a body moving by its own rays; a redshift is an emitter\'s internal rate against the receiver\'s. A whole nucleus doesn\'t change inside at all, so its clock is the global tick. A nucleus with one link parted persists and ticks (about 25 changes a tick), a usable clock. Near a source it shows no shift ordered by brightness or distance, to 0.35%; whenever any source is in the box its rate is up by about 0.5% everywhere, alike. (The rays can\'t make a source brighter than 1: one send a way a tick.) The field version is beyond memory on this engine so far. Round a held dim source the vacuum makes fewer events a tick, by an amount that falls as b/r, the Newtonian potential\'s shape and in proportion to the brightness: slower near mass, as in general relativity, but about 5% of its size (or 1.5%, by the other count of mass).'],
              ['open', 'the ruler', 'The rules give a held ruler the clock\'s factor, not its inverse (γ = −1). But γ is never measured with rulers: Cassini timed radio packets, and the bending is seen in light. As packets, read by their heading: a beam passing a body is turned away from it, by α ∝ 1/b (the form of light bending, with the wrong sign), and slowed (the sign of a Shapiro delay). Until that turns round, gravity.metric, gravity.deflection and gravity.horizon don\'t stand as derived. (Reading the clock against the vacuum\'s drift, Gullstrand and Painlevé\'s river, didn\'t work: see the river, below.)'],
              ['under review', 'light bending', 'Measurement under review: read on the field, which can\'t hold a narrow beam (its pulses are about 8 wide where they pass the source), and with /t as written. The sign is seen in every read; how far it reaches and how it falls with distance can\'t be told there. Does a beam bend towards a mass, as in Einstein\'s gravity? With G\'s rules, past a dim source, it is moved away from it, and a pulse sent past arrives a little early, not late as general relativity has it (Shapiro\'s delay): the region round the source is a fast one for heading. A little less of it arrives the nearer it passes. The pull lives in the folds, the space\'s own structure, and a body is pulled there; what\'s open is that light passing through the same folds isn\'t turned towards the source. Round the source the vacuum\'s room flows in, but as r^(-2.3), not as the inflow at the speed of escape that pictures general relativity as a river. Past an intact closed space, with the rules of charge, the beam turns towards it. A test on single trains of rays, at light\'s speed, is prepared.'],
              ['measured', 'moving pair', 'Two bodies going side by side pull each other 0.27 as hard at β = 0.45, and 0.06 as hard at β = 0.71, as when at rest. Their clocks alone would say 0.8 and 0.5. Measured before creation read the tick\'s start; to re-run.'],
              ['measured', 'plates', 'Two sheets of dim bodies, read by the momentum they take: from a gap of 5 on they attract with a constant force, less the box\'s share, which is just Gauss\'s law for two sheets of mass. Below 5 there\'s a short-range part on top that alternates with the gap: together at 1, apart at 2, together at 3. That alternation is what lattice fields with a doubled mode do (naive lattice fermions\' Casimir energy flips with odd and even sizes); on a space without two sublattices it should go. Not Casimir\'s 1/g⁴.'],
              ['measured', 'switching on', 'When a source lights, its outflow arrives at c (after R − 1 ticks), is half there after about 3R, and nine tenths after about 6.5R.'],
              ['open', 'the cone', 'Shortcuts through the space\'s own joins are allowed, since a join is as close as a neighbour. On ordinary connections news can\'t go further than a ray, a step a tick, if every rule reads the tick as it started. As the passes are run it goes about 3 a tick on EVEN24 and about 1.9 on the 48-way space, faster than light; with creation lighting a point\'s own ways from the tick\'s start it goes exactly 1 on both, with the heading kept and the vacuum at .2015. Under it the pull is 1/R² from R 6 to 16. It is held back until the field agrees with the rays (a point now lights all its lines at once, which the field can\'t hold yet).'],
              ['measured', 'isotropy', 'The pull along an axis, a face diagonal and a body diagonal of the box agrees to ±15%.'],
              ['measured', 'a ball\'s mass', 'A dim ball\'s mass is its points\' (0.066-0.074 a point, from 1 to 343 points). A bright one\'s inside counts about half: 3.4 a point against 4.3 for its shell.'],
              ['measured', 'the ways', 'ρ∞ depends on the number of ways only, not on the dimension. The gap between the rays and the field shrinks as the ways grow (0.08 at 2, 0.04 at 6, 0.01 at 12, 0.0003 at 24).'],
              ['measured', 'reading A', 'If a body is pushed only by the folds its own rays take part in, a dim point falls alike at every brightness (to 2%), Newton holds, and the pull is equal and opposite in the dim limit (off by about 2.4 times the brighter one\'s brightness). It shrinks the self-push fourfold, but doesn\'t remove it, and with the charge package it loses Coulomb\'s force between charges. Not the default.'],
              ['fails', 'a dim body moving', 'Scope: this is the held body the engine uses (points with a momentum of their own, moved whole), not yet a body as the user pictures it, and push against pull depends on which mass is used (a mass set by hand, 24 times the brightness, or the vacuum\'s share of that). Counted in whole rays, a dim body has no slow speeds, and every step kicks it off its own cloud (about 0.011 a step). The kick is real: what the body loses isn\'t kept in its cloud. Letting its points step on their own doesn\'t help: the push along the motion is per point, the same as for a rigid body. All of it so far is read on held bodies at the field level; a free body on the rays is the next check.'],
              ['fails', 'a free body', 'Scope: this is the held body the engine uses (points with a momentum of their own, moved whole), not yet a body as the user pictures it, and push against pull depends on which mass is used (a mass set by hand, 24 times the brightness, or the vacuum\'s share of that). Let a body go on the rays, from rest, and nothing else near: it doesn\'t stay put. Every fold one of its points takes part in kicks its momentum by a whole unit, and nothing takes speed away again, so its momentum random-walks without limit and it runs at 0.8 to 1 c within 300 ticks, at every size and brightness tried. That is Newton\'s first law failing on the rays, apart from the field\'s thrust. And with no drag there\'s no steady spread to read a quantum of action from, as Nelson\'s diffusion would give.'],
              ['fails', 'drag', 'Scope: this is the held body the engine uses (points with a momentum of their own, moved whole), not yet a body as the user pictures it, and push against pull depends on which mass is used (a mass set by hand, 24 times the brightness, or the vacuum\'s share of that). Nothing in the vacuum slows a moving body down. It pushes it forward instead, up to a top speed (about .8 of c as written, .57 when a body is pushed only by its own sends\' folds), and a moving body meets no more ahead than behind that would brake it. The push comes entirely from the folds on the body\'s own edges, and is there even for a body that sends nothing: it\'s the hole the body is. No reading of the rules tried removes it. Two prototypes that add a drag both fail. A body that also meets every ray it crosses on a step gets a drag in proportion to speed, a stable rest and shared energy, but it stops dim orbits within 2-17 ticks and weighs dim bodies most. Meeting crossers only in proportion to what the body sends makes the drag the same for every body (about 0.006 a tick), but that still stops an orbit within a few hundred ticks, about 100 times faster than the planets\' and the Moon\'s orbits allow even at a tick of a Gyr, and below about .2 of c it no longer beats the push, so bodies still run at a top speed.'],
              ['under review', 'a moving closed space', 'Measurement under review: it was run only with /t as written, which moves a ray about 5.6 times a tick at one point; if /t is reworded (one trade a point a tick is the lead candidate), it has to be rerun. Let a body be a closed space, the nucleus\'s 3-sphere, and let it move by moving where it is joined to the rest, a point at a time, with nothing else carried. Then the push forward is gone. Whether it is braked instead depends only on what the points it uncovers behind it are given, which the rules don\'t say: empty, a drag; fresh vacuum, nothing to a slight drag; kept as they were, nothing; fresh vacuum moving along with it, a slight push. So it has no velocity force of its own. But it sends less as it goes, about 4.3 times its speed of its sending at rest, since every move puts fresh points by it that have to settle again. Moving the joins as a front, a few at a time, as a crystal slips by a dislocation rather than all at once, makes that worse, not better: the vacuum has no stiffness for a front to slip against. So its sending falls in proportion to its speed. That is a cost of moving joins from outside, not a test of relativity: its motion is imposed, not carried by its own rays. And when the joins are moved by the rays on them, three ways, none works: moved one by one they wander apart and tear the mouth, since nothing holds it together; moved as a whole, the lattice\'s own uneven pull on its joins makes it run off at light speed by itself. None of them coasts, and none falls towards a source.'],
              ['under review', 'closed spaces pull', 'Measurement under review: the 1/R³ pull is read from R 5, one step off the closed space, in boxes of 24 and 32, and with /t as written; it needs a bigger box and larger R before its slope means anything. Two closed spaces held 8 and 12 apart don\'t feel each other on the rays, to within about 1% of what they send, which is too coarse for gravity here. On the field, with the rules of charge, an intact closed space does pull a held body, as about 1/R³, the same for either polarity: it comes from creation handing back the closed ways\' rays, and with G alone the same closed space pushes the body away. Asked to fall themselves, a 24-point and a 600-point closed space head opposite ways near a source, so the equivalence principle fails at once; nothing in the rules moves a join, and the pull from handing back is gone once the closed space can move.'],
              ['under review', 'the vacuum\'s sound', 'Measurement under review: it was run only with /t as written, which moves a ray about 5.6 times a tick at one point; if /t is reworded (one trade a point a tick is the lead candidate), it has to be rerun. And the cavity is a ring (the engine has no reflecting walls), not a box. Does the vacuum have waves of heading, and a speed below which a body can\'t stir it (as a superfluid has, so that slow bodies go through it without losing anything)? It has a sound, damped: with creation reading the tick\'s start, short waves go at about .93 of a ray\'s speed and ring for a few periods. In a ring the sound rings at the ring\'s allowed wavelengths, lines in proportion to n/L: a box of sound, not the levels of a bound quantum system, and a big ring\'s lowest notes die before they swing. There is no sideways wave at all, so the vacuum is a fluid, not a solid. Long waves slow down and die, so there\'s no speed below which a body can\'t stir it. And the vacuum isn\'t in balance: an annihilation has no reverse among the rules, so it is driven, like a medium being stirred. That is why a hole can be pushed forward by it, which nothing in balance could do (in a driven medium a body\'s friction can be negative, and it then runs at a top speed in either direction, as here).'],
              ['measured', 'energy as frequency', 'Denser is more penetrating: a beam with a ray every tick drifts forward as a whole at 0.18-0.26 of c, a sparse train at about 0.02, and only dense beams get through a body. The most a beam can carry is one ray a way a tick, set by the space. But energy here is the ray count, so a single packet\'s energy doesn\'t depend on spacing, and at a nucleus a gapless beam does no better than a gapped one of the same total. The vacuum itself, as written, gives each wave the same share whatever its frequency (as a classical gas does); with creation reading the tick\'s start, the share grows nearly as the frequency (as ω^0.8). Growing exactly as the frequency is what would make the vacuum look the same to a body at any speed, so that moving through it pushes or brakes nothing. Across four ways of reading creation, a moving body\'s push for each unit of pull falls in step with how much the vacuum\'s share grows with frequency, and extrapolates to about nothing where it grows exactly as the frequency (when the body is pushed only by its own sends\' folds); Newton holds in all four. None of the four gets there, so it rests on extrapolation.'],
              ['measured', 'tunnelling', 'A dense beam through a slab of dim bodies falls off exponentially with the slab\'s width, as tunnelling does. But the rate grows as the slab\'s brightness to the power 1.4-1.5, not as its square root; it hardly depends on the beam\'s energy (how full it is), with no threshold; and the time to get through shrinks with width without saturating. That is an absorbing, scattering medium, not an evanescent wave.'],
              ['fails', 'double slit', 'On the field, two slits give the sum of the two single slits, to 0.2-2.3%. With three slits close enough that their beams overlap, every pattern is one smooth hump with no fringes, but two neighbouring open slits pass up to 13% more than their two singles: beams that overlap help each other through, by changing the vacuum\'s churn between them. That isn\'t interference: the three-slit term is the square of the same small effect (about 10% of the two-slit one), as in any slightly nonlinear classical medium, where quantum mechanics has none at all and photons show less than 1%. On the rays the effect is below the vacuum\'s noise at any affordable number of runs.'],
              ['under review', 'packet spreading', 'Measurement under review: it was run only with /t as written, which moves a ray about 5.6 times a tick at one point; if /t is reworded (one trade a point a tick is the lead candidate), it has to be rerun. Read on the field, where a narrow packet can\'t stay narrow. In quantum mechanics a narrow packet spreads faster than a wide one: that is what the uncertainty principle does to a free particle. Here a packet of heading spreads as plain diffusion, at the same rate whatever its width (widths 1, 2 and 4 within 20%), with no fast early phase. Its centre moves at a quarter to a third of light speed, carried by the vacuum\'s sound rather than by the rays put in. The term that would give quantum spreading (Nelson\'s) isn\'t there.'],
              ['open', 'a phase on each ray', 'A proposal, prototyped in scratch only: each ray carries a sign or phase that turns when it turns, so that two ways of reaching a place can cancel. On the vacuum as written the phase is lost at once, because /t moves a ray about 5.6 times a tick at one point, and a phase sampled over that many turns averages to almost nothing. With one trade a point a tick, which keeps the vacuum and the dim mass\'s 1/R² to within 10-15%, the phase first spreads in a quantum way: a narrow packet spreads faster than a wide one, by 2 times where quantum mechanics would give 16. For more, a ray would have to turn rarely, and meeting would have to stop costing the phase.'],
              ['measured', 'reversibility', 'Is a tick of the rules a one-to-one map, as \'t Hooft\'s reading of quantum mechanics needs (a deterministic, reversible automaton is unitary)? Nearly, once the room space has is counted as part of the state: different states almost never lead to the same next one in small boxes. A start for that route, not a result.'],
              ['open', 'beams', 'A beam sent one way fills the box\'s cross-section within about 12 steps. Its heading is kept all the way; what was read before as the beam fading within 5-9 planes was the share on its one way, which is under a hundredth of what it carries. Whether light goes straight and far is the propagation entry.'],
              ['fails', 'Hubble', 'Counting points, the rules\' world grows at a steady 1.17 steps a tick in three dimensions, as written and with creation reading the tick\'s start alike: L ∝ t, q = 0, a world that coasts. The growth isn\'t only at the edge: once a box is full, room keeps being made everywhere inside it, deep down most of all. But each point makes room at a steady rate, not in proportion to the room it holds, so the world still coasts rather than speeding up as ours does (q ≈ −0.55); with creation reading the tick\'s start the rate even slows. Whether packets losing rays on the way could make far sources look further off, as speeding up would, is open. And H grows with the matter where it\'s measured (a0.measured), so a denser neighbourhood reads a higher H; ours is less dense than average, the wrong way round for the tension.'],
              ['open', 'rotation curves', 'The law the galaxies are run on holds what a body meets by MOND\'s simple interpolation, written in. On G as written, read by heading, a body\'s far response reaches R 15, but nothing at its boundary, near or far, in mean or fluctuation, answers a weak pull as the square root flat curves need: always in direct proportion. The rayless vacuum the user pictured exists, but a dark point lasts about a tick, since about 3.8 vacuum rays land on it each tick from every side. Next: whether creation reading the tick\'s start, which lights a point\'s ways together, makes darkness last.'],
              ['proved', 'em.steer', 'The vacuum\'s polarity noise turns every charge on almost every pass (98% on the rays, 97% on the field), so charges diffuse rather than coast.'],
              ['proved', 'em.keep', 'Refraction keeps a share of where the polarity heads: 0.88, 0.44 and 0.31 at ρ = 0.05, 0.2 and 0.4, derived from one point\'s trades.'],
              ['measured', 'em.cloud', 'A nucleus\'s polarity in the vacuum was fitted as a screened field, e^(−R/ℓ)/R with ℓ ≈ 4-9 steps. That was the open end of a small box bending a 1/r profile, read per point. Read as the flux through each shell, in a bigger box, nothing is screened: the flux is the same through every shell out to r 13, and the polarity goes as 1/r, grounded at the open ends.'],
              ['proved', 'em.pass', 'Every XOR and XOR+XOR rule agrees between the levels for one pass, including the charge-keeping landing (now in the rules), with the field landing every arrival at a way at once as the rays do. The steered /c is off by what the shared-B correlation predicts.'],
              ['measured', 'darkc', 'Where a ray lands on a lit way, it takes a dark way of that point by a coin instead. Polarity is then kept exactly, and the rays and the field agree on every polarity test. It\'s the only landing tried where they do.'],
              ['not useful', 'a sealed charge', 'Under darkc the one charge that\'s kept, a closed nucleus holding +, has no field outside it at all: its rays only ever meet its own. Superseded by charge as a rate of sending, which has a 1/r field. A sealed charge can\'t be seen, as a closed universe can\'t.'],
              ['measured', 'charge as a rate', 'A nucleus that keeps sending +, in a world open at its edges, under darkc: the polarity round it is Laplace\'s 1/r to ±5% from r 2 to 10, in proportion to how much it sends. On the field; the rays are still to check. Between two such senders alike ones push apart, but the force falls as about R⁻³·⁷ (boxes of 29 and 45 agree), not R⁻², which is open.'],
              ['measured', 'charge at a meeting', 'When opposite polarities meet but their charges don\'t cancel, they turn back, as alike ones do. And where rays land on one way, the fewest rays that carry what came stay, the rest going to dark ways of that point. Then charge and polarity are kept exactly by every rule, on the rays and on the field (to 1%), and charge\'s own force has the right sign. It still falls as about R⁻³·⁸, not R⁻², which is open.'],
              ['open', 'charge steering', 'A prototype, not in the rules: a charged ray turns towards the side whose polarity is opposite its charge. On the rays, round a + sender, charge settles as e^(ℓ/r), a Boltzmann atmosphere in a 1/r potential, with the right sign for both charges, and a − cloud is held round a nucleus. Its field form agrees with the rays except for a slow drift in total polarity that the rules\' own movement has on the field too (from the field\'s landing floor; being fixed). But it\'s a classical atmosphere: no levels, no lines. And charge itself is a source of nothing: what steers is the polarity sent. No reading that lets charge be a source gives Gauss\'s law or Coulomb\'s force between charges, and none gives the − rays a growth well near the + (which 1/n² would need). Awaiting the user\'s call.'],
              ['open', 'like and unlike', 'Alike and opposite polarities both attract, as a whole: the part that tells them apart has the right sign, but a common push outweighs it, much of it the box\'s own drift. How it falls is open again. In a box of 52 the part that tells them apart is still growing at R 10 and R 20 after 300 ticks, and slowest at R 20; read there it falls as R^(-2.37), and falling, and could end anywhere between R^(-1) and R^(-2). The earlier R^(-1.93) from R 8 to 12 was read before R 12 had settled, and the older R^(-3.8) came from the earlier landing. Longer runs (R 14 and 20, to 600 and 900 ticks) are under way. In nature charge\'s force is 10³⁶ times gravity\'s; here that ratio is still to measure cleanly.'],
              ['measured', 'field fixes', 'Three places where the field didn\'t follow the rays (a smear of a fine way\'s step, rows the rays share, a tap the rays don\'t have) are fixed: G\'s theorems are unchanged, the EM ones move by 2·10⁻⁶ at most.'],
              ['measured', 'nucleus ladder', 'A nucleus made of a closed 3-sphere of rays, with creation handing back what was taken on its closed ways (hand-back, now in the rules) and a cut link when two opposite ends meet: each electron steps it down a rung, and the rung holds (1440, 1380, 1271, 1054, 710, about 630). The rungs belong to the whole closed space, not to where the electron hit. Carrying the closed space\'s whole loops, the field follows the rays\' ladder.'],
              ['measured', 'atom interactions', 'On the rays, on a 600-cell nucleus: a passing − region knocks it down a rung, most broken loops re-form in 8-12 ticks, and the rung holds. A charged + beam lifts it a little (11.5 loops on average, 30 at best), an uncharged one not at all. The rungs are an even count of whole loops, from 144 down, with no 1/n². What leaves at a step is a smooth trickle with no line. Nothing binds outside it, so nothing is captured; a broken nucleus does make a − halo round itself, from hand-back, in proportion to the loops lost, but it\'s made, not captured, and it isn\'t held to a size. No collision lifts it, and a beam on a whole nucleus sets nothing off. The cut is written in the rules (Edge.part) and passes.'],
              ['measured', 'nucleus as a source', 'Read by flux through whole shells in a box of 52: a whole nucleus sends no polarity at all, its + and charge stay on its closed ways, but it sends a steady outward heading, the same through every shell, a 1/r² field. So to the space round it, it acts as a mass. A broken nucleus, against a twin hit the same way, sends nothing of either sign beyond the noise (an earlier long-range − source came from a twin hit differently). Nothing binds to it.'],
              ['measured', 'twin 3-sphere', 'Two 600-cells, each point joined to its twin, with the poles a little costlier than the equator, fill in Madelung\'s order throughout to 7p: 88 of the 108 ground configurations, every noble gas, and the 20 misses are the known exceptions. That\'s the space\'s shape, with spin\'s 2 put in. But the space\'s own gaps don\'t look like the elements\': the biggest come after the alkaline earths, not the noble gases, and at the exceptions\' boundaries they come out the wrong way round. Gluing the twins at opposite points instead changes no level. On the rays the order within a period comes out reversed. And the two classic tests of energies can\'t be put to it: the shape has no nuclear charge, so inner gaps don\'t grow as (Z−1)², as Moseley found they do; and its two sheets are different shells, so they can\'t also be spin, which leaves nothing for Hund\'s rule (which needs electrons that repel). The shape counts; it doesn\'t weigh.'],
              ['under review', '600-cell levels', 'Measurement under review: the nucleus runs were made with /t off. The nucleus\'s own graph has levels of 1, 4, 9, 16, 25 and 36 states, then 9, 16 and 4: Fock\'s n² for n = 1 to 6 are in the space, and the even-n ones change sign at opposite points, as spinors do. Levels of 4, 9 and 16 come twice, as pairs related by swapping the golden ratio\'s two roots, which would give 8, 18 and 32; but the first level comes once, so helium\'s 2 doesn\'t. A structural hint for spin\'s 2, not a derivation. Lit in the pattern of any level but the first, the nucleus loses it within 10-20 ticks and settles where an unlit one does: the rules keep only the even, whole state, so the levels are the space\'s, not states it holds. Where the collapse ends is ordered by one quantum number: patterns that are even under swapping opposite points keep more of the nucleus whole than odd ones (624 against 536 loops, 11.6σ), and about 40% of that is from being made of opposite pairs alone. No order in n beyond that.'],
              ['under review', 'Bell', 'Measurement under review: past the first 2-3 ticks the harness is a channel (one mouth reads the other\'s setting through the joins), so a Bell test needs a design where no news from one setting can reach the other side before the read. Bell\'s bound is for theories local in ordinary, Euclidean space; here local means local on the space\'s own connections, and a join can connect far points as neighbours. Measured on a nucleus with two mouths, probed at each, 96 runs a setting: the mouths are correlated, by the state they share, but |S| never goes above 1.52, and one mouth reads the other\'s setting, more and more clearly over time (3.1 times the noise by 16 ticks). That is signalling through the joins, which graph-locality allows, and it is what Bell\'s theorem says such rules must do: every point\'s coins are its own, so the rules are a local hidden-variable model on the space\'s own connections. The two mouths are a channel, not an entangled pair. No inconsistency, as the user said; but no violation either.'],
              ['measured', 'electron cloud', 'A free charge next to a held nucleus spends 2 to 3.3 times longer within 3 steps of it than a random wanderer would, whatever its signs, but a recheck didn\'t reproduce that, and with darkc no cloud settles at all (gone in about 15 ticks).'],
              ['open', 'held self-push', 'The S hold multiplies the self-push 12-30 times, and at rest it makes something of the field\'s rounding (3.6·10⁻⁵ a tick).'],
              ['not useful', 'bounce landing', 'Alike rays on one way both turned back, instead of merging: the polarity still decays, the field\'s range only grows to about 12, and like and unlike still both attract.'],
              ['not useful', 'cloud patterns', 'Five readings for the cloud to take the pattern of which loops are whole: the nucleus sending along its whole loops\' planes, hand-back\'s draw starting at the dark loop, the trade only in whole planes (not run), a turn on a loop shedding a ray opposite its motion (or outward, or along it), and the nucleus spread through the lattice. None ties the cloud\'s shape to the loops; shedding floods the nucleus and wipes out the ladder, and a spread nucleus has no rungs.'],
              ['not useful', 'spin as a space', 'The factor 2 for spin, sought in the ways\' directions, the circles\' orientations, the double cover, an SU(2) carried on the links, polarity, charge, a slot per charge, and two copies of the nucleus space glued every way: none gives exactly two kinds on the rays. The 2 stays put in.'],
              ['not useful', 'a space per element', 'A space chosen for each element counts anything, so it explains nothing. One space for all of them was kept.'],
              ['not useful', 'one 3-sphere', 'Fock\'s single 3-sphere counts 2, 8, 18, 32: 27 of the 108 configurations. Opposite points made one (RP³) agrees with the dynamics but counts 2, 18, 50, right only for hydrogen and helium.'],
              ['not useful', 'weighted joins', 'A link counted as several ways puts one 3-sphere\'s levels in the periods\' order, every noble gas with one chosen number, but on the rays no reading gets more than 3 of the 7. Kept only as a fact about the shape.'],
              ['not useful', 'link pairs', 'Carrying a link\'s two ends together, to make the field follow the nucleus: a link\'s next state comes from the links two steps along its circle, not from itself, so a pair can\'t close. The whole sub-cycle can, and does.'],
              ['not useful', 'lifting the nucleus', 'Giving the cut links back, or feeding the nucleus from outside, doesn\'t lift it above hand-back\'s level. A nucleus climbs only from below that level.'],
              ['not useful', 'recoil where it sends', 'Pushing a body back only for the rays it actually sends, or handing the recoil of a send it couldn\'t make to a ray (passed on, turned back, met, put off): every way of doing it that keeps the heading exactly cancels the pull or turns it into a push. G\'s pull is exactly the recoil of sends onto ways already lit. So the recoil stays as written, and /S.1 not keeping momentum there is what makes gravity.'],
              ['not useful', 'the phase class', 'Counting a ray by where it is on its circle plus the tick, two of each, for spin\'s 2: rays of opposite classes on a circle meet and those of one class don\'t, so each circle ends up holding one class only.'],
              ['not useful', 'the river', 'Reading clocks against the vacuum flowing in towards a body, for Schwarzschild\'s metric: the vacuum round a body flows out, as 1/r^2.2, the body\'s own outflow. There is no inflow to read against.'],
              ['not useful', 'reading B', 'Pushed by every fold beside a body: the rays and the field part ways, and in three dimensions the vacuum freezes.'],
              ['not useful', 'density reads', 'Reading a field by its share of lit ways, per point, in small boxes with an open end close by: that is what made light look absorbed within a few steps, a dim mass look to reach nothing past 2-4 steps, and the polarity field look screened. Every one of those was overturned by reading what the rules keep, the heading and the flux through whole shells, in boxes big enough and once settled.'],
              ['not useful', 'Fermi-Dirac', 'One ray per way is exclusion, as fermions have. But the vacuum fills its ways evenly whatever their length, with no energy that orders them, so there is no Fermi-Dirac (or any) distribution to read.'],
              ['not useful', 'zero-point', 'Is the vacuum\'s churn a zero-point field, as stochastic electrodynamics uses (random classical waves with a spectrum rising as ω³, which gives Casimir and van der Waals forces)? Its spectrum is a damped, conserved current of heading and a lit share that relaxes in a tick. There is no ω³ branch.'],
              ['not useful', 'hand-back with charge', 'Giving the rays hand-back lights a charge too: it makes charge where none was, and lets − eat the nucleus.'],
              ['not useful', 'the folded point\'s heading', 'Letting a fold on a body\'s edge hand the body the heading of the rays the folded point had, instead of a whole step towards the fold: the hole no longer pushes a body that sends nothing, but gravity turns into a push apart, 14 times as strong as the pull it replaces. The rays near a source head outwards, and handing their heading on is a light pressure. The kick towards the fold is what makes gravity attract.'],
              ['under review', 'ray patterns', 'Measurement under review: it was run only with /t as written, which moves a ray about 5.6 times a tick at one point; if /t is reworded (one trade a point a tick is the lead candidate), it has to be rerun. And the search was small: 2 to 8 rays, in the dark, with no vacuum and no creation, which may be what binds. Could a body be a pattern made only of rays, moving slower than light, as a glider moves in Conway\'s Life? In the dark, 2800 sets of 2 to 8 rays on the 24-way space and 350 on the 48-way one: none comes back displaced slower than light. Rays go straight, so rays on different ways part, and the trades that would bring them together again are each on their own coin, so no fixed pattern repeats. If the rules have bodies, they are spaces of their own (a closed space), not patterns of rays.'],
              ['under review', 'a vortex ring', 'Measurement under review: it was run only with /t as written, which moves a ray about 5.6 times a tick at one point; if /t is reworded (one trade a point a tick is the lead candidate), it has to be rerun. Could a body be a ring of the vacuum\'s own circulating heading, as Kelvin pictured atoms as vortex rings in the aether? The vacuum is a plain viscous fluid (its sideways heading dies as νk², ν ≈ .15), and a ring of heading is gone in about 7 ticks at every size and strength: since no way can be more than fully lit, the ring can\'t turn fast enough to outlast its own spreading. What little it moves is 30 times less than Kelvin\'s ring would, and the other way.'],
              ['under review', 'bound charged rays', 'Measurement under review: it was run only with /t as written, which moves a ray about 5.6 times a tick at one point; if /t is reworded (one trade a point a tick is the lead candidate), it has to be rerun. Small search, in the dark, as for ray patterns; and half the aimed sets lit nothing (a harness fault, found since). With the rules of charge, which can turn a ray back or steer it towards opposite polarity, does any small set of rays stay together? None of the sets tried in the dark lasts 100 ticks, with either steering. Steering a charged set turns its total heading without pushing anything back, but in the aggregate that is a random turn of its direction, with its size kept and no push along any line: no self-push on average, so no recoil rule is needed for that.'],
              ['not useful', 'dark-keeping', 'Three wordings that keep dark places dark (against a lone stray ray, or not lighting themselves), and Movement or trade readings where a point\'s ways move together: the vacuum and Newton stay, but no dark place lasts beyond a tick, or the lasting voids stand still and end singly. Darkness does cascade, faintly (handed on 1.0-1.2 times its base rate), but not as a root. A hole that travels would need a point\'s rays carried with it, which overlaps news between rays and is ruled out.'],
            ] as [string, string, string][]).map(([status, what, claim], i) => <div key={i} style={{ display: 'flex', gap: '0.8em', padding: '0.15em 0', opacity: status === 'not useful' ? 0.75 : 1 }}>
              <span style={{ minWidth: '1.8em', color: FAINT }}>{i + 1}.</span>
              <span style={{ minWidth: '5.2em', color: status === 'proved' ? '#7fb8d4' : status === 'measured' ? '#c6c9d4' : status === 'open' ? '#e0a878' : status === 'not useful' ? FAINT : status === 'under review' ? '#d8c890' : 'indianred' }}>{status}</span>
              <span style={{ minWidth: '11em', fontFamily: JetBrainsMono.family, fontSize: '0.9em' }}>{what}</span>
              <span>[TODO] {claim}</span>
            </div>)}
          </div>

          <Head>Bodies of many points</Head>

          <Para>[TODO] Take a body that isn't a point: a line through the whole box, a sheet across it, a shell. While every point of it is dim, the pull is linear in each point's brightness, so whatever B is pulled by because one of A's points sends is that point's alone. If the pull is Newton's, a sheet should pull the same however far away you are, a line should fall as 1/R, and inside a shell there should be nothing. In a wrapped box all three get the box's copies on top. So divide each pull by Newton summed over the points, copies and all, and it should come out as one number, whatever the shape:</Para>

          <Eq theory="G" theorem="gravity.superposition"/>

          <Para>[TODO] And it does: 0.074 for a point, a line, a sheet and a shell, to 8.5%. Inside the shell what's left is less than a tenth of a percent of what the same mass would pull at its middle. So a galaxy can be laid as its stars, and Newton's shell theorem is the rules', to 8.5%, on the same 24 ways.</Para>

          <Para>[TODO] Put a third body on the line between two others, and the pull between them drops. It's the rays on their way that it meets (G/1), not the vacuum around B, so off the line it takes nothing:</Para>

          <Eq theory="G" theorem="gravity.shielding"/>

          <Para>[TODO] <span className="bp5-text-muted">That's gravitational shielding, which Majorana looked for in 1920. Lunar ranging bounds it on Earth below 10<Sup>−21</Sup> m²/kg. To hold this to that bound, we first need a step and a tick in metres and seconds, which we don't have yet.</span></Para>

          <Head>When a source sends</Head>

          <Para>[TODO] Now let two bodies send every other tick. Whether they pull each other depends on which ticks: a ray A sends at <V>s</V> is on B's last edge at <V>s</V> + <V>R</V> − 1, and it's only taken there by a ray B sends out that same tick. So the pull is where their two sendings coincide, and the two phases together give exactly half of what sending always gives:</Para>

          <Eq theory="G" theorem="gravity.phase"/>

          <Para>[TODO] That's like the first of the three facts about why there is gravity, but the beat here is the two bodies' own sending: the settled vacuum doesn't beat (dynamics.attractor), only one started all lit does.</Para>

          <Para>[TODO] Then let one source switch on and off at a slower period <V>P</V>. On average its pull follows it, half on, half the pull. But the swing doesn't arrive. A wave going at c would give back at least the swing, and more the faster it goes: that part is what radiates. Here it's the other way round. The swing is lost, the more the further and the faster, within about a quarter of a period's steps:</Para>

          <Eq theory="G" theorem="gravity.waves"/>

          <Para>[TODO] Every ray goes at c, but only the front of the pull does. The rays that carry it are taken and remade on the way (G/1, G/2), and what they carry is only kept as a count made up again, which forgets when. Turn a source on in the vacuum and its outflow arrives at <V>R</V> after <V>R</V> − 1 ticks, but it's only half there after about 3<V>R</V> and nine tenths after about 6.5<V>R</V>.</Para>

          <Para>[TODO] <span className="bp5-text-muted">This is a real problem. LIGO and Virgo see gravitational waves from black holes a billion light years away, and GW170817 arrived within two seconds of its light after 130 million years. Under these rules, as they stand, nothing a source does in time would be sent on as a wave. And since both lengths are in steps, it doesn't help that a tick's length isn't fixed. <span className="bp5-text-muted">(But this swings a dim source smoothly, which isn't how a dim source would send: it sends packets with vacuum between them. The sources LIGO hears are black holes, the one kind that could swing smoothly. So this is open until both are run.)</span></span></Para>

          <Head>A body going</Head>

          <Para>[TODO] Let a body go, with nothing else around and nothing holding it. What it sends, it sends every way alike, so on its own that gives no push. But it's pushed toward the folds its rays take part in (G/1), and going, it sends a step a tick while it moves β of one: it meets more of the vacuum's rays ahead than behind, and those folds push it forward. And it's pushed along, with no speed at which that stops but its own c, so a body let go, alone in an empty vacuum, does not quite coast:</Para>

          <Eq theory="G" theorem="dynamics.selfpush"/>

          <Para>[TODO] On the rays too, and in both directions, so it's not the field's closure. Above β* it pushes itself back instead. So a body at rest stays at rest, but one going is driven toward β*, from below and from above. And it's not something the full vacuum undoes: in the settled vacuum the rays push it along as the field does (0.030 ± 0.011 a tick against 0.035, at brightness 0.1). <span className="bp5-text-muted">(An earlier run had the rays at 4.4 times the field; that came from how the body's mass was put in by hand, and is withdrawn.)</span> And it isn't slow. Measured on its own: a body going gains about 8·10<Sup>−4</Sup> to 2·10<Sup>−3</Sup> of momentum a tick, per point, along its motion, at any speed from about 0.03 up to β*. It doesn't go away as the body gets dimmer: a body that sends nothing is pushed just as hard, by its own points sinking into the vacuum's folds. It doesn't fade over 1000 ticks. Bodies beside it or behind it don't change it, and a background of dim bodies at a fifth of all points only cuts it by about 30%. Against gravity it's 270 times a like neighbour's pull at <V>R</V> 8 at brightness 0.1, and ten to a hundred thousand times at 0.01. If the planets felt that, their orbits would be off by orders of magnitude more than is allowed. <span className="bp5-text-muted">So as written it is a failure. Pushing a body only by the folds its own sends take part in (reading A) shrinks it fourfold, but it stays a thrust along the heading. And a free body on the rays fails the first law on its own account: each fold kicks it a whole unit and nothing slows it, so from rest it runs to near c within a few hundred ticks. G/S.v, the source's freedom, has to say what moving is.</span></Para>

          <Para>[TODO] <span className="bp5-text-muted">Held by S, a pull that small is in the root regime everywhere in the box, so the self-push is held too: 12-30 times larger, and a body at rest picks up the field's own rounding. Worth checking against the galaxy films.</span></Para>

          <Para>[TODO] Two bodies going side by side are another place where going matters more than it should. At β = 0.45 they pull each other 0.27 as hard as when at rest, and at 0.71 only 0.06 as hard. Their clocks alone would give 0.8 and 0.5. Relativity says side by side at the same speed is the same as at rest, so this is the frame the vacuum is at rest in, showing.</Para>

          <Head>The vacuum, knocked about</Head>

          <Para>[TODO] Start the vacuum anywhere between all dark and all lit, and it comes back to the same fifth, on both levels:</Para>

          <Eq theory="G" theorem="dynamics.attractor"/>

          <Para>[TODO] Lay it unevenly, more lit here and less there, and nine tenths of that is gone within one tick at every wavelength, on both levels. What's left is a slow swing the other way, and it dies as <V>k</V><Sup>2</Sup>: it spreads, it doesn't travel. That's the heading. No rule changes it, so it can only move with the rays that carry it, handed on whenever they're taken:</Para>

          <Eq theory="G" theorem="dynamics.wave"/>

          <Para>[TODO] And a whole vacuum going one way keeps going, every bit of its heading kept on both levels. It's also lit a little more than one at rest. So the rules can tell a vacuum at rest from one that's going, and the one at rest is the one with the least lit:</Para>

          <Eq theory="G" theorem="dynamics.wind"/>

          <Para>[TODO] <span className="bp5-text-muted">That's why the moving pair and the self-push see a frame: the vacuum has one. Whatever drift the vacuum started with, it would still have.</span></Para>

          <Head>Measured, not yet proved</Head>

          <Para>[TODO] A clock held near a body. What it sends is ε(1 − ρ) on its ways (G/S.1), so its own rate only changes where the vacuum round the body is lit differently. And that's screened within two steps: at 3 to 8 steps from a body at 0.25 the rate is off by 10<Sup>−5</Sup> to 10<Sup>−7</Sup>, where −Φ is 10<Sup>−4</Sup>. So a held clock doesn't slow by its own sending. Its slowing in gravity.metric comes from the Doppler reading, a held clock against a falling one passing it. Two held clocks counting each other's rays would, as the rules stand, see no shift between them. <span className="bp5-text-muted">But that's not quite what Pound and Rebka did. They compared the spacing of the light that arrived with the receiver's own resonance. In a set-up that doesn't change, whatever lies between, packets sent every <V>P</V> ticks arrive every <V>P</V> ticks. So a shift can only come from a clock that keeps its own time, such as a nucleus's flicker or the vacuum's ring, running slower deep down, and that is what is to be tested. It would need something round a body that falls as 1/<V>r</V>: with creation reading the tick's start, the count of rays round a dim mass does.</span></Para>

          <Para>[TODO] Two sheets that send nothing, a gap apart. They attract at 1, repel at 2, attract at 3, repel at 4, each time about 8 times weaker. It's the vacuum's own period of two, the beat again. Casimir's plates attract as 1/<V>g</V><Sup>4</Sup>, and this isn't that. <span className="bp5-text-muted">Read again by the momentum the sheets take, with sheets of dim bodies: from a gap of 5 on they simply attract with a constant force, as two sheets of mass do by Gauss's law. The alternation stays only below that, and it is what lattice fields with a doubled mode do: the Casimir energy of naive lattice fermions flips between odd and even sizes for the same reason <Ref of={'Ishikawa, Nakayama & Suzuki, "Casimir effect for lattice fermions", Phys. Lett. B 809:135713'} year="2020" at="https://arxiv.org/abs/2005.10758" />. So it belongs to the lattice, and should go on a space without two sublattices.</span></Para>

          <Para>[TODO] A ball's mass. Dim, it's its points' mass, 0.066 to 0.074 a point from 1 point to 343. Bright (0.4), its inside counts about half: 3.4 a point against 4.3 for the shell around it. The pull is the same along an axis, a face diagonal and a body diagonal to ±15% (on 24 ways whose fourth moment is alike every way). The settled vacuum depends only on how many ways a point has, not on how many dimensions, and the rays come closer to the field the more ways there are: 0.08 apart at 2 ways, 0.04 at 6, 0.01 at 12, 0.0003 at 24.</Para>

          <Para>[TODO] <span className="bp5-text-muted">Open: a beam sent one way only fills the box's cross-section within about 12 steps, and on the field its flux falls off along it. If that holds on the rays, light doesn't go straight, and images of distant galaxies wouldn't be sharp. The rays are too noisy to say yet. And the Hubble tension: H grows with the matter where it's measured (a0.measured), so a denser neighbourhood reads a higher H. But ours is measured to be less dense than average (the KBC void), so the sign is the wrong way round.</span></Para>

          <Head>Electromagnetism</Head>

          <Para>[TODO] Give every ray a polarity, + or −, and everything in G still happens, only now it matters which two meet. Opposite ones meet as G's do: both go dark, and the points fold. Alike ones don't: both turn back, and a point is made between them. The vacuum makes rays as before, a line at a time, and the two rays of a line it lights are always opposite: what's made from nothing adds up to nothing. That's G<Sup>XOR</Sup>.</Para>

          <Para>[TODO] Each rule does the same on the rays as on the field, one pass from a start where no way knows of another. That's checked for every rule, on how many rays there are, on the sum of their polarities and charges, and on where the polarity heads:</Para>

          <Eq theory="G" theorem="em.pass"/>

          <Para>[TODO] <span className="bp5-text-muted">Over many passes the two levels part. The field takes every way as independent of every other, which is the molecular-chaos (Boltzmann) level of lattice-gas kinetic theory, and without folds that leaves it about 7% short of the rays' vacuum. The next order, which follows the pairs that meetings correlate, is the ring kinetic equation, derived for automata like these whose rules lack semi-detailed balance <Ref of={'Bussemaker, Ernst & Dufty, "Generalized Boltzmann equation for lattice gas automata", J. Stat. Phys. 78:1521'} year="1995" at="https://doi.org/10.1007/BF02180141" />. Those same automata carry correlations of what they conserve that fall off only as a power of distance <Ref of={'Bussemaker & Ernst, "Microscopic theory for long range spatial correlations in lattice gas automata", Phys. Rev. E 53:5837'} year="1996" at="https://arxiv.org/abs/cond-mat/9603030" />. If the vacuum has such a tail, no layer that follows only near pairs can close the field.</span></Para>

          <Para>[TODO] One thing the field didn't have at first. A trade (G/t) swaps two lit ways for two dark ones with the same heading, and each ray takes its polarity along. Two alike ones traded keep where the polarity heads exactly; only opposite ones move it. So a pass doesn't mix a point's polarity over its ways. It mostly keeps it going where it went:</Para>

          <Eq theory="G" theorem="em.keep"/>

          <Para>[TODO] Then a charge on top of the polarity: G<Sup>XOR+XOR</Sup>. Polarity decides what happens when two rays meet, and charge which way a ray turns in the field of the polarities beside it, one way round, as often as they add up to. Far from anything they add up to nothing on average, but never at one point: about five lit ways beside a ray, each + or −, don't cancel. So a charge is turned on almost every pass, near a body and far from it alike. It doesn't go straight through the vacuum. It's scattered by it every tick:</Para>

          <Eq theory="G" theorem="em.steer"/>

          <Para>[TODO] Now a nucleus: a held body that sends +. The vacuum round it takes on its polarity. Fitted in a small box, the cloud looked cut off after a few steps, as a screened field is, and both levels agree on that fit:</Para>

          <Eq theory="G" theorem="em.cloud"/>

          <Para>[TODO] <span className="bp5-text-muted">But that range was the box. Read as the polarity flowing out through each whole shell, in a box big enough, it's the same through every shell out to the edge: nothing is screened, and the polarity falls as 1/<V>r</V>, bent near the open ends, which is what made it look like a range of a few steps.</span></Para>

          <Para>[TODO] And an electron: a body of one point, free, next to the nucleus. The vacuum's folds knock a body that small about every tick, so it wanders. Over 8 runs of 1500 ticks (hydrogen.electron) it spends 2 to 3.3 times as long within three places of the nucleus as a point drawn at random would, and 6 to 11 times within two, whatever its signs: alike in both it sticks the most (3.3 ± 0.7 within three), opposite in both 2.4 ± 0.7, and the four cases are within their errors of each other. So neither its polarity nor its charge makes a difference the runs can tell. Beyond six places it's everywhere alike. So it sticks to the nucleus's edge. It doesn't make a cloud with a radius of its own. <span className="bp5-text-muted">(A recheck didn't reproduce these numbers, nor the 5-7 times an earlier count had, so read them as: it lingers near the edge, by a factor of a few.)</span></Para>

          <Para>[TODO] <span className="bp5-text-muted">That's not hydrogen yet. An orbital needs a pull that reaches further than the body is knocked about, and here both are a few steps. The pictures of an s, p or d cloud in the editor are the vacuum's charge round a nucleus sending its signs that way: the shape is what the nucleus sends, not something the rules choose. Hydrogen from the rules is still open.</span></Para>

          <Eq theory="G" theorem="em.cloud"/>

          <Head>Where a ray lands</Head>

          <Para>[TODO] One thing the rules leave open is what happens when a ray steps onto a way that's already lit, by a ray of the same sign. Merging the two into one loses polarity every time it happens, and turning both back (a bounce) loses it too. What does keep it is the plainest reading: the ray takes one of that point's dark ways instead, by a coin. Then the polarity is kept exactly, and the rays and the field agree on every polarity test there is. It's the only landing tried where they do, so that's the one kept (darkc).</Para>

          <Para>[TODO] But it shows something else. Under darkc the one charge that really is kept is a nucleus made of a closed space, holding its +, and its rays only ever meet its own. So outside it there's nothing. A charge that's sealed can't be seen. So the other way round: a charge as how much a nucleus sends, in a world open at its edges. And that gives it: round a nucleus that keeps sending +, the polarity is Laplace's 1/<V>r</V>, to 5%, in proportion to how much it sends (on the field so far). The charge is the total +: a nucleus can have − in it too, it's what it adds up to that counts. And the force between two of them, read once it has settled, falls as 1/<V>R</V><Sup>1.93</Sup> from <V>R</V> 8 to 12, near enough Coulomb's (further out is still to confirm). And charge itself has to be kept where rays meet and where they land. Where opposite polarities meet but their charges don't cancel, they now turn back, as alike ones do; where rays land on one way, the fewest rays that carry what came stay there and the rest go to the point's dark ways. With both, charge and polarity are kept exactly by every rule, on the rays and on the field, and charge's own force has the right sign, about a hundred times stronger than before. <span className="bp5-text-muted">(The one-pass check, em.pass, failed where three or more rays land on one way, until the field too landed every arrival at once.)</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r4_polarity_rays.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r4_polarity_field.webm]</span></Para>

          <Head>How far news goes in a tick</Head>

          <Para>[TODO] A ray goes a step a tick, so nothing should get further than that. As the rules are run, it does: the passes go one after another within a tick, so creation already sees what movement did that same tick, and the mean of a change gets about 3 steps a tick. That's the order of the passes, not anything a rule says. Read creation off the tick as it started (was), as the rules say they should be, and it comes to about 1.4, but creation then makes heading: a point lights a pair a step on whose way has had a ray step onto it since, and one ray a way keeps only one of the pair. Have a point light its own two ways along each line that was dark as the tick began and is dark still, and not where a ray a step on was lit, and the news goes exactly a step a tick, on the rays and on the field alike, with the heading kept and the same fifth lit (.2015, the field's closed form to 10<Sup>−8</Sup>). That's the one form of 21 tried that does all three. It isn't the rules yet: without trades the rays and the field part by 10%, and the pull comes out twice as large and no longer the same per point at every distance, so superposition and shielding have to be fixed first. And one thing changes that might matter a lot: a short swing in the vacuum, 4 to 8 steps long, no longer just spreads. It rings, at about c, for up to five and a half swings before it dies, and a pulse's front goes exactly a step a tick. <span className="bp5-text-muted">(Where rays and field part is now known: a point lights all its own lines at once, so its ways are lit together or dark together, and the field reads each on its own.)</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r3_cone.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r4_cone_was.webm]</span></Para>

          <Para>[TODO] <span className="bp5-text-muted">And past the front? A long, smooth swing of the vacuum spreads rather than travels, but that's not how light would be made here. <span className="bp5-text-muted">(What follows was read by the share on one way, and is overturned: see the next paragraph.)</span> Light, like everything else, is an aggregate: packets of rays with vacuum between them. A perfect, smooth oscillation is far too much energy for anything but a black hole. So send trains of packets. With creation reading the tick's start they go at exactly a step a tick, and where a train can still be seen it arrives with exactly the spacing it was sent with. But the packets don't stay packets: within two or three steps they merge into one smooth excess, and that is taken in by the vacuum within about 5 steps, 9 for a full beam. That is far too opaque for light. And a dim body doesn't send regular packets at all: each way lights on its own coin, so the gaps between its packets are random. Its brightness sets a rate, not a frequency, and so there are no lines. A packet's energy is how many rays it has, not its spacing.</span></Para>

          <Para>[TODO] That was the wrong thing to read. A train's rays are on many ways, each leaning forward a little, and the one way it was sent on holds under a hundredth of it. Read by what no rule changes, the heading it carries, nothing is lost: over 200 ticks it is kept to the last digit. It spreads, as the square root of the time, rather than going straight, so its spacing smears out and what arrives far off is one smooth pulse. A dense beam drifts forward as a whole, at about a fifth of c, a sparse train at a fiftieth: the denser, the more penetrating. What isn't there yet is a train that keeps its packets apart, and lines: a dim body's gaps are random.</Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r1_ripple_rays.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r1_ripple_field.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r6_front.webm]</span></Para>

          <Head>The field, made to follow the rays</Head>

          <Para>[TODO] Where the field and the rays disagreed, three times it was the field reading the rules wrong. It smeared a fine way's step over the lattice's taps, where a ray just goes; it treated rows the rays share as if they were apart; and it took a tap the rays don't have. With those fixed, every one of G's theorems is as it was, the EM ones move by 2·10<Sup>−6</Sup> at most, and the shielding comes to 0.55 of a dim body's brightness instead of 0.52.</Para>

          <Head>What moving is</Head>

          <Para>[TODO] A body that's dim has a problem the bright ones don't: counted in whole rays, it has no slow speeds. And each step it takes puts it a whole place off the cloud it made, which kicks it, about 0.011 a step, however many points it has. So no dim body has been run round another yet. That's (G/S.v) again: the rules say a body moves, not what moving is. The picture being tried is that everything is motion. A body is rays going round, every one at a step a tick. At rest they go round and nothing more, which is its clock. Moving, they go one way a bit more than the others, and what of their step goes along isn't left for going round. Then a body's momentum is where its own rays head on the whole, and its mass is how many of them it holds. <span className="bp5-text-muted">(The kick isn't bookkeeping: what a body loses at a step isn't held in the cloud round it, which is back as it was within 40 ticks.)</span></Para>
          <Para>[TODO] Two ways of making that true have now been tried. A pattern made of rays alone doesn't work: in the dark no set of rays comes back displaced slower than light, so whatever a body is, it isn't a glider of rays. A closed space does better. Moved by moving where it is joined to the rest, it isn't pushed forward any more, since the hole no longer lags behind it. Whether it is braked depends on what the points it leaves behind hold, which the rules don't say. But it sends less the faster it goes, by a fixed cost each time it moves, and two of them held apart don't yet show any pull on each other. The underlying difficulty is an old one. A vacuum that is at rest somewhere, as this one is, and that has no speed below which a body can't stir it, acts on a body for moving whenever it acts on it at all. Le Sage's gravity, a pull made by a medium, died of a drag; here the pull acts in the folds, the space's own structure, and the same exchange gives a push.</Para>
          <Para>[TODO] <span className="bp5-text-muted">Since then the closed space has failed too. Moving its joins costs it sending in proportion to its speed, however smoothly they are moved. Letting the rays on the joins move them either tears it apart or sends it off at light speed. Two of them don't fall alike, or towards a source at all. So, as the rules stand, there are two kinds of body, and neither will do. The one that falls is pushed forward by the vacuum it moves through. The one that isn't pushed can't fall.</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r3_dim_field.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r3_orbit_A.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/loop2/pics/r3_orbit_hold_on.webm]</span></Para>

          <Para>[TODO] <span className="bp5-text-muted">Where these ideas come from. A pull made by a medium that is at rest somewhere always comes with a force on a body for moving: that is what ended Fatio's and Le Sage's gravity, as Feynman tells it in <i>The Character of Physical Law</i> (1965). In a medium that is driven rather than in balance, as this vacuum is, the friction on a body can be negative, so that it runs at a top speed in either direction <Ref of={"Pei & Maes, \"The induced friction on a probe moving in a nonequilibrium medium\""} year="2024" at="https://arxiv.org/abs/2407.09989" /><Ref of={"Maes, \"Fluctuating motion in an active environment\", PRL 125:208001"} year="2020" at="https://arxiv.org/abs/2005.13462" />. The one vacuum a body can move through without being pushed or braked is the one whose waves each carry energy in proportion to their frequency <Ref of={"Boyer, \"Derivation of the blackbody radiation spectrum without quantum assumptions\", Phys. Rev. 182:1374"} year="1969" at="https://doi.org/10.1103/PhysRev.182.1374" />. How a held body should trade momentum with a lattice fluid, and what to put in the points it uncovers as it moves, is worked out for suspensions in lattice-Boltzmann fluids <Ref of={"Ladd, \"Numerical simulations of particulate suspensions via a discretized Boltzmann equation. Part 1\", J. Fluid Mech. 271:285"} year="1994" at="https://arxiv.org/abs/comp-gas/9306004" /><Ref of={"Aidun & Clausen, \"Lattice-Boltzmann method for complex flows\", Annu. Rev. Fluid Mech. 42:439"} year="2010" at="https://doi.org/10.1146/annurev-fluid-121108-145519" />. Moving the closed space's joins all at once is Frenkel's rigid slip; moving them as a front is how a crystal really slips, by a dislocation, at the cost of the Peierls-Nabarro barrier <Ref of={"Nabarro, \"Dislocations in a simple cubic lattice\", Proc. Phys. Soc. 59:256"} year="1947" at="https://doi.org/10.1088/0959-5309/59/2/309" />, after Peierls (1940). A body as a ring of the medium's own turning is Kelvin's vortex atom (1867). And if a body's motion here is spoiled only a little, the form it may take without breaking relativity is a slow random walk of its momentum, with no push along its motion: the causal sets' "swerves" <Ref of={"Dowker, Henson & Sorkin, \"Quantum gravity phenomenology, Lorentz invariance and discreteness\", Mod. Phys. Lett. A 19:1829"} year="2004" at="https://arxiv.org/abs/gr-qc/0311055" /><Ref of={"Philpott, Dowker & Sorkin, \"Energy-momentum diffusion from spacetime discreteness\", PRD 79:124047"} year="2009" at="https://arxiv.org/abs/0810.5591" />.</span></Para>
          <Para>[TODO] <span className="bp5-text-muted">For light, the question is how a medium bends it. Light bends towards where a medium carries it more slowly, and is carried along where the medium flows (Gordon's optical metric, 1923; the same holds for sound in a moving fluid, which is how analogue gravity works <Ref of={"Barceló, Liberati & Visser, \"Analogue Gravity\", Living Rev. Relativ. 14:3"} year="2011" at="https://arxiv.org/abs/gr-qc/0505065" />). General relativity round a mass can be pictured as space itself flowing in towards it at the speed of escape, light swimming in the flow <Ref of={"Hamilton & Lisle, \"The river model of black holes\", Am. J. Phys. 76:519"} year="2008" at="https://arxiv.org/abs/gr-qc/0411060" />. Here a source's sends flow outwards, the other way. Or gravity may be the space's connections themselves being rewritten where much happens, so that everything follows them alike <Ref of={"Gorard, \"Some relativistic and gravitational properties of the Wolfram model\", Complex Systems 29(2)"} year="2020" at="https://arxiv.org/abs/2004.14810" />.</span></Para>
          <Para>[TODO] <span className="bp5-text-muted">For quantum mechanics, the tests come from these. Quantum mechanics has interference between pairs of paths and none among three <Ref of={"Sorkin, \"Quantum mechanics as quantum measure theory\", Mod. Phys. Lett. A 9:3119"} year="1994" at="https://arxiv.org/abs/gr-qc/9401003" />, which photons obey to within 1% <Ref of={"Sinha, Couteau, Jennewein, Laflamme & Weihs, \"Ruling out multi-order interference in quantum mechanics\", Science 329:418"} year="2010" at="https://doi.org/10.1126/science.1190545" />. Something that moves at light's speed and turns at random spreads by plain diffusion in the end <Ref of={"Kac, \"A stochastic model related to the telegrapher's equation\", Rocky Mountain J. Math. 4:497"} year="1974" at="https://doi.org/10.1216/RMJ-1974-4-3-497" /><Ref of={"Gaveau, Jacobson, Kac & Schulman, \"Relativistic extension of the analogy between quantum mechanics and Brownian motion\", PRL 53:419"} year="1984" at="https://doi.org/10.1103/PhysRevLett.53.419" />, while the same path with a sign that flips at each turn is the electron (Feynman's checkerboard, in Feynman & Hibbs, 1965; <Ref of={"Jacobson & Schulman, \"Quantum stochastics: the passage from a relativistic to a non-relativistic path integral\", J. Phys. A 17:375"} year="1984" at="https://doi.org/10.1088/0305-4470/17/2/023" />). On a lattice, rules that are local and keep phases give the Weyl and Dirac equations <Ref of={"Bialynicki-Birula, \"Weyl, Dirac, and Maxwell equations on a lattice as unitary cellular automata\", PRD 49:6920"} year="1994" at="https://doi.org/10.1103/PhysRevD.49.6920" /><Ref of={"Meyer, \"From quantum cellular automata to quantum lattice gases\", J. Stat. Phys. 85:551"} year="1996" at="https://arxiv.org/abs/quant-ph/9604003" /><Ref of={"Bisio, D'Ariano & Tosini, \"Quantum field as a quantum cellular automaton: the Dirac free evolution in one dimension\", Ann. Phys. 354:244"} year="2015" at="https://arxiv.org/abs/1212.2839" />, in three dimensions too <Ref of={"Arrighi, Nesme & Forets, \"The Dirac equation as a quantum walk: higher dimensions, observational convergence\", J. Phys. A 47:465302"} year="2014" at="https://arxiv.org/abs/1307.3524" /><Ref of={"Arrighi, Facchini & Forets, \"Discrete Lorentz covariance for quantum walks and quantum cellular automata\", New J. Phys. 16:093007"} year="2014" at="https://arxiv.org/abs/1404.4499" />, and where the turning varies from place to place, they give the same equation in curved spacetime <Ref of={"Di Molfetta, Brachet & Debbasch, \"Quantum walks as massless Dirac fermions in curved space-time\", PRA 88:042301"} year="2013" at="https://arxiv.org/abs/1212.5821" />. A lattice made of links that carry a phase is how the forces of particle physics are put on a lattice <Ref of={"Wilson, \"Confinement of quarks\", PRD 10:2445"} year="1974" at="https://doi.org/10.1103/PhysRevD.10.2445" />. And signed walkers that annihilate in pairs find quantum ground states without any wave being stored <Ref of={"Booth, Thom & Alavi, \"Fermion Monte Carlo without fixed nodes: a game of life, death, and annihilation in Slater determinant space\", J. Chem. Phys. 131:054106"} year="2009" at="https://doi.org/10.1063/1.3193710" />.</span></Para>

          <Head>A phase on each ray</Head>

          <Para>[TODO] What every quantum test here is missing is a phase: something a ray carries so that two ways of reaching the same place can cancel, not only add. The smallest way to give it: each ray carries a ± label that flips every time it turns, and two opposite labels cancel when they meet. That is the user's own idea from August, that mass is polarity made by turning, and what survives the cancelling is what a body weighs. It is the checkerboard's sign that flips at each turn, and the signed walkers' cancelling. In principle it gives interference (paths that reach a place with opposite labels cancel), quantum spreading, and bound levels (only patterns whose turns come back with the same label last). It is a proposal, not a rule, and two things about it are open. Is it XOR's polarity with one new rule (a ray's polarity flips when it turns), or a third label of its own, XOR³? And are two values enough, which is the checkerboard's real, imaginary-time-like form, or are four needed, a cycle 1, i, −1, −i, which is what quantum mechanics's complex numbers come to? Network tests have ruled out quantum theory with real numbers only <Ref of={"Renou et al., \"Quantum theory based on real numbers can be experimentally falsified\", Nature 600:625"} year="2021" at="https://doi.org/10.1038/s41586-021-04160-4" />, which points to four.</Para>

          <Head>A nucleus as a closed space</Head>

          <Para>[TODO] So far a nucleus was a held body that sends. Let it be a space of its own instead: a 3-sphere, the 24 or 600 points of its regular cells, each joined to the next, so that a ray going round it comes back where it started, and its rays only meet its own. Fill it with +. Two more readings come with it: creation gives back what an annihilation took, on the closed ways (hand-back, which is now in the rules), and a link whose two ends meet with opposite signs is cut.</Para>

          <Para>[TODO] Then send it electrons, one at a time. Each one steps it down: 1440, 1380, 1271, 1054, 710, about 630. And between electrons it holds, at each rung. Below about 630 hand-back refills it from beneath, so the ladder has a floor and a ceiling, and every rung between them stays. An electron at one mouth lowers both mouths alike, so a rung belongs to the whole closed space, not to where it was hit. What carries it are the closed space's whole sub-cycles, every other link round each of its great circles, found from the space alone: carry those as well, and the field follows the rays' ladder to within 2-6%.</Para>

          <Para>[TODO] <span className="bp5-text-muted">What it isn't yet is hydrogen. The rungs aren't spaced as 1/<V>n</V><Sup>2</Sup>, and outside the nucleus no electron cloud settles: it's gone in about 15 ticks. Giving the cut links back, or feeding it from outside, doesn't lift it above hand-back's floor. The rungs are an even count of whole loops, 144 and down, with nothing like a Rydberg series. (The cut is now written in the rules, as <V>Edge</V>.part, and passes.)</span></Para>

          <Para>[TODO] Then do to it what's done to an atom. Send − at it from all round, a shell of it at a time: each one breaks a share of its loops at once, most of them close again within 8-12 ticks as the − goes out the other side and the + bounces back onto its own ways, and then it holds, a rung lower, until the next. Send + with a charge instead, and kept on, and it climbs back a little: 11.5 loops on average, 30 at best, about a tenth of a loop a tick. Without a charge, nothing. What leaves it at each step down is a trickle of its own kind of ray over about 15 ticks, not a line. And the rest of what an atom does isn't there: nothing stays round it, so nothing is captured or knocked off; no collision lifts it, the way Franck and Hertz's electrons do; and a beam on a nucleus that's whole sets nothing off.</Para>

          <Para>[TODO] <span className="bp5-text-muted">And the cloud round it changes only one way as it steps down: it deepens, the same every way. No lobe appears where the loops broke, no shell, no m. That's because a nucleus point sends into the space round it through its ordinary ways, and its loops are its joined ways, which never leave it. So all the space round it sees is how much + it lost. For the cloud to take the patterns of the levels, what a point sends would have to depend on which of its loops are whole. Five readings were tried for that, among them a turn on a loop shedding a ray opposite its motion, as something going round would let its surroundings know; none ties the cloud's shape to the loops, and the shedding ones wipe out the ladder. A whole nucleus sends no polarity at all, only a steady outward heading: to the space round it, it's a mass. A broken one, against a twin hit the same way, sends nothing beyond the noise either, and nothing binds to it. With a prototype where charged rays turn towards opposite polarity, a − cloud is held round a nucleus, as a classical atmosphere: Coulomb's sign, but no levels, since the − rays don't grow faster near the + and a drift alone gives no 1/<V>r</V> well.</span></Para>

          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/s3_ladder_form.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/s3_jump_form.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/rays_handback_form.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/rays_darkc_ladder_form.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/worm_two_mouths.webm] (two balls joined as one nucleus: an electron at one mouth dims both)</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/nuc_bombard.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/nuc_letgo.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/nuc_climb.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/hyd/pics/cycles_a.webm (or cycles_b, cycles_c: the user picks)]</span></Para>

          <Head>The elements</Head>

          <Para>[TODO] If a nucleus is a space, the shape of that space says how many states it has. Fock saw that hydrogen's states are a 3-sphere's <Ref of={'Fock, "Zur Theorie des Wasserstoffatoms", Z. Phys. 98:145'} year="1935" at="https://doi.org/10.1007/BF01336904" />: 2, 8, 18, 32 a shell with spin, which gets only 27 of the 108 measured ground states right. Now take two 600-cells, each point joined to its twin by one way, and let the poles cost a little more than the equator (only that sign is put in). Fill its states in order and you get Madelung's order up to 7p: 88 of the 108 ground configurations, every noble gas at 2, 10, 18, 36, 54, 86, and the 20 it misses are exactly the known exceptions, chromium and copper among them.</Para>

          <Para>[TODO] <span className="bp5-text-muted">That's a discrete form of what Rumer and Fet did with the group SO(4,2) times a doublet <Ref of={'Kibler, "On the use of the group SO(4,2) in atomic and molecular physics", Mol. Phys. 102:1221'} year="2004" at="https://arxiv.org/abs/quant-ph/0503039" />, with the doublet made a second 3-sphere. Two things are put in. Spin's 2: every way of getting it from the rays was tried, and none gives exactly two kinds (see the list). And the order: that's the shape's. Run the rays on the same space, and the order within a period comes out reversed. Of every way of reading what the rays do there, only one comes close: how fast each state flickers once it's steady, which gets the shell ends the shape gets.</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/elements/pics/fill_handback_twin.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/elements/pics/steady_smooth_vs_rough.webm]</span></Para>
          <Para><span className="bp5-text-muted">[TODO film: _todo_/loop-2026-12-25/elements/pics/fill_sheet_parity.webm]</span></Para>

          <Para>[TODO] <span className="bp5-text-muted">The order the elements fill in is Madelung's rule, by n + l, lowest first (Madelung, 1936). What the shape doesn't give are the two classic tests of energy: inner levels growing as (Z − 1)², which is how Moseley showed that the nuclear charge orders the table (Phil. Mag. 26:1024, 1913), and Hund's rule that a half-filled shell keeps its electrons' spins alike (Z. Phys. 33:345, 1925). Both need electrons that repel each other in a well, which there isn't yet.</span></Para>

          <Head>Bell</Head>

          <Para>[TODO] Every rule here is local, a point and its ways, and every coin the rules toss is its own. In ordinary space that would make them what Bell called a local hidden-variable theory, and those obey CHSH ≤ 2, where experiment gives 2.42 with the loopholes closed <Ref of={'Hensen et al., "Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres", Nature 526:682'} year="2015" at="https://doi.org/10.1038/nature15759" />. But "local" here means local on the space's own connections, and a space doesn't have to be the plain one. A join can connect two points however far apart they look, and to the rules they are then neighbours. Bell's bound, and the worry about anything faster than light, are about locality in a Euclidean sense, and with joins there's no inconsistency in either.</Para>

          <Para>[TODO] So Bell becomes a test of the joins. Make two ends with a join between them, the way the two-mouth nucleus is one nucleus with two mouths, where an electron at one mouth lowers both. Then measure the two ends apart: does CHSH come out above 2, while what each end sees on its own doesn't depend on what is done at the other? The second half is the hard one: a join that carries rays is a channel, and it mustn't become a telephone. A first, crude run (one probe ray at each end, read by where it heads): the far end does hear the near setting within a step, through the join, but as plain signalling, its mean shifting with the setting, and the correlation stays far inside the bound (|<V>S</V>| ≤ 0.3). No inconsistency, then, but no violation either.</Para>

          <Para>[TODO] <span className="bp5-text-muted">That links between far points could be what entanglement is goes back to Wheeler's wormholes <Ref of={'Misner & Wheeler, "Classical physics as geometry", Ann. Phys. 2:525'} year="1957" at="https://doi.org/10.1016/0003-4916(57)90049-0" />, and now to ER = EPR <Ref of={'Maldacena & Susskind, "Cool horizons for entangled black holes", Fortschr. Phys. 61:781'} year="2013" at="https://arxiv.org/abs/1306.0533" />. On a graph like this one, links between far points are disordered locality <Ref of={'Markopoulou & Smolin, "Disordered locality in loop quantum gravity states", Class. Quant. Grav. 24:3813'} year="2007" at="https://arxiv.org/abs/gr-qc/0702044" />, and they have to be rare enough not to spoil the local physics we see <Ref of={'Prescod-Weinstein & Smolin, "Disordered locality as an explanation for the dark energy", PRD 80:063505'} year="2009" at="https://arxiv.org/abs/0903.5303" />.</span></Para>

          <Para>[TODO] <span className="bp5-text-muted">Bell's inequality <Ref of={"Bell, \"On the Einstein Podolsky Rosen paradox\", Physics 1:195"} year="1964" at="https://doi.org/10.1103/PhysicsPhysiqueFizika.1.195" />, in the form tested, CHSH <Ref of={"Clauser, Horne, Shimony & Holt, \"Proposed experiment to test local hidden-variable theories\", PRL 23:880"} year="1969" at="https://doi.org/10.1103/PhysRevLett.23.880" />, holds for any rules whose coins are each a point's own and whose news travels along the connections, which is what these rules are. Measured on a nucleus with two mouths, the mouths stay within it, and one reads the other's setting through the joins: a channel, not entanglement. The other way out is 't Hooft's, that quantum mechanics is what a deterministic, reversible automaton looks like from inside <Ref of={"'t Hooft, \"The cellular automaton interpretation of quantum mechanics\", Springer"} year="2016" at="https://arxiv.org/abs/1405.1548" />; the rules here are nearly one-to-one once the room space has is counted.</span></Para>

          <Head>Tried, and not useful</Head>

          <Para>[TODO] The list above keeps the paths that didn't lead anywhere, marked not useful, so the score is kept honestly. Most are for spin's 2 and for the elements' order: a space chosen per element (which counts anything, so it explains nothing), one 3-sphere, opposite points made one, weighted joins, two copies glued every way. And for the field: carrying a link's two ends together, which can't close since a link's next state comes from its neighbours two along. And for motion and the metric: keeping momentum exact when a body sends, which every way it was tried cancels the pull or turns it into a push, and the vacuum as a river flowing in (it flows out). That one says something plain: gravity, here, is exactly the momentum that isn't kept when a body's send is blocked by a ray already there. Each is kept with the reason it went nowhere, so nobody has to try it again. <span className="bp5-text-muted">(One earlier verdict is withdrawn rather than marked: that the rules can't pass Bell. That held only for a plain space.)</span></Para>
        </Section>

      <Section head={<span className="bp5-text-disabled">Survey 2</span>}>
        <Para>[TODO] Here is all of physics we could list, set against what it probably is in the rules, for each of the three theories. G has rays of one kind. G<Sup>XOR</Sup> signs every ray + or −. G<Sup>XOR<Sup>2</Sup></Sup> gives it a charge as well. Each row says what the world shows, and for each theory what it would probably be in the dynamics, with that theory's last verdict under it. Where a row is one of the tests the editor runs, the verdict is that test's (hover it for what was found); the rest are ideas, guesses at where to look. "as G" means the theory adds nothing there; a dash means it has nothing to say.</Para>

        <div style={{ textAlign: 'left', width: '100%', overflowX: 'auto', fontSize: '0.8em', lineHeight: 1.4 }}>
          <table className="bp5-html-table bp5-html-table-condensed" style={{ width: '100%' }}>
            <thead>
              <tr><th>physics</th><th>in the world</th><th>G</th><th>G<Sup>XOR</Sup></th><th>G<Sup>XOR<Sup>2</Sup></Sup></th></tr>
            </thead>
            <tbody>
              {MATRIX.map((r, i) => <React.Fragment key={i}>
                {(i === 0 || MATRIX[i - 1].area !== r.area) && <tr><td colSpan={5} style={{ paddingTop: '1em', fontWeight: 600, textTransform: 'capitalize' }}>{r.area}</td></tr>}
                <tr>
                  <td style={{ minWidth: '10em' }}>{r.name}{r.id && <div style={{ fontFamily: JetBrainsMono.family, fontSize: '0.85em', color: FAINT }}>{r.id}</div>}</td>
                  <td style={{ color: FAINT, minWidth: '10em' }}>{r.world}</td>
                  {r.cells.map((c, t) => <td key={t} style={{ minWidth: '12em' }}>
                    {c === '' ? <span style={{ color: FAINT }}>as {t === 1 ? 'G' : <>G<Sup>XOR</Sup></>}</span> : c === '-' ? <span style={{ color: FAINT }}>—</span> : c}
                    {c !== '-' && <div title={r.says[t] || undefined} style={{ fontSize: '0.85em', marginTop: '0.2em', color: MATRIX_STATE[r.state[t]] ?? FAINT }}>{r.state[t]}</div>}
                  </td>)}
                </tr>
              </React.Fragment>)}
            </tbody>
          </table>
        </div>

        <Para>[TODO] <span className="bp5-text-muted">That quantum mechanics could be how a deterministic automaton looks from inside is 't Hooft's <Ref of={"'t Hooft, \"The cellular automaton interpretation of quantum mechanics\", Springer"} year="2016" at="https://arxiv.org/abs/1405.1548" />. His later work splits an automaton's variables into fast ones, which sit in their ground state, the vacuum, and slow ones, which then obey quantum mechanics <Ref of={"'t Hooft, \"Fast vacuum fluctuations and the emergence of quantum mechanics\", Found. Phys. 51:63"} year="2021" at="https://arxiv.org/abs/2010.02019" /> <Ref of={"'t Hooft, \"Ontology in quantum mechanics\""} year="2021" at="https://arxiv.org/abs/2107.14191" />, close to the churning vacuum here. His step that updates the even sites, then the odd ones, each depending only on the other, is the same shape as the two-phase tick here. He gets no gravity out of an automaton, only black holes <Ref of={"'t Hooft, \"Black hole firewalls and quantum mechanics\""} year="2024" at="https://arxiv.org/abs/2401.16890" />.</span></Para>
      </Section>



      <Section head={<span className="bp5-text-disabled">What's next? (magnetism)</span>}>
      

        <Head>Hydrogen</Head>

        <Para>[TODO] Let a nucleus send as it likes, which ways it lights and on which ticks of its period, and with which sign. That's the one thing put in, the way where a body starts is put in. Everything after it is the rules': how what it sends spreads, how the vacuum screens it, and where the signs end up. With the right sending, the vacuum round the nucleus takes every one of hydrogen's twelve lowest states: the s clouds and their shells, the p lobes, the d's four leaves and their cones, the f's eight.</Para>

        <Row center="xs">
          <Col xs={12} md={4}><Film id="atom.cloud.210"/></Col>
          <Col xs={12} md={4}><Film id="atom.cloud.321"/></Col>
          <Col xs={12} md={4}><Film id="atom.cloud.432"/></Col>
        </Row>

        <Para>[TODO] <span className="bp5-text-muted">Not every one is exact: 4s shows two of its three shells (the third would need a bigger box than fits on the card), and the outer shells of 4d and 4f turn once more than hydrogen's do.</span></Para>

        <Para>[TODO] So the rules can hold a hydrogen atom. What they don't say yet is why it's those states. The sending that makes each one was found by asking for that state, so nothing yet says a nucleus sends like that, or that only these twelve hold: why the vacuum round a nucleus keeps a 2p and not anything in between, and what sets their sizes and energies. That's the question now. Why do those sendings, and only those, come out as hydrogen?</Para>

        <Para>[TODO] Start with what the rules do to a sending. Have the nucleus send once and watch it spread. Each tone of its period goes out as one wave that dies as it goes. A slow tone gets further, and how far a tone gets goes as one over the square root of how fast it is. That is spreading, the way heat spreads, with a loss on top that the vacuum takes every tick (two alike rays landing on one way keep one, (G/c)). Written down, it's the same line as the one quantum mechanics uses for a free particle, run in time that only decays instead of turning. The rules give its spreading and its loss. They don't give anything that pulls the cloud in.</Para>

        <Para>[TODO] That already explains the shapes round the nucleus. The rules treat every way alike, so whatever pattern of directions the nucleus sends in, the vacuum carries each Y_lm on as itself, only weaker. Every l keeps to its own, and every m of one l is carried alike. So l is a whole number, and there are 2l + 1 m's to it, from that alone. That part is derived, but it isn't hydrogen's: any rule that treats the ways alike would give it. <span className="bp5-text-muted">(On the 48 ways used here, the m's of one l are carried alike only to within 11–14%, since the ways aren't quite alike every way.)</span></Para>

        <Para>[TODO] The shells are half derived. What the rules can do with a period's sending comes in a ladder: a cloud with no shell, one with one, two, three. Each step down the ladder comes out about three to four times fainter. So the number of shells is a whole number, and that is the rules'. But the shells on that ladder sit about a step apart, evenly. Hydrogen's spread out: 3s has its second node almost four times as far out as its first. That spreading is what a pull falling as 1/r does to a wave, and the vacuum here has no such pull. It's also why the outer shells fade. A wave that spreads like heat loses at least twenty times its size from one node to the next, whatever the nucleus sends.</Para>

        <Para>[TODO] And the sizes and energies aren't derived at all. The size of each cloud was picked so it would fit inside the few steps the vacuum seemed to screen over (a reading since overturned), so 4f comes out about twice the size of 1s, where hydrogen's is sixteen times. The sendings found for each state show nothing of n or l either. They are mostly the period's slowest tone, turning sign two or four times a period. Let the nucleus send back what reaches it, and the sendings that keep themselves going are single tones in Y_lm's, of any period. The strongest is steady and alike every way: a cloud that falls off and turns sign nowhere, which looks like 1s, with a size set by the rules (about 3.4 steps). Nothing in that list stops at certain sizes, or gives two states one energy.</Para>

        <Para>[TODO] So here is what's missing, as one term. Hydrogen is that same spreading line with one thing added: near the nucleus, the vacuum takes a little less each tick, less by 1/r. With that, any sending dies away into the same few shapes, and those are hydrogen's. Each decays more slowly than the vacuum around it, by 1/n². Their sizes grow as n², and their shells spread out as hydrogen's do. Then the timing really would be free, because whatever the nucleus sent, what lasts is hydrogen. But the rules, as they stand, give the opposite: a nucleus that takes rays in is a sink, not a well, and no reading of its sending found so far turns that around.</Para>

        <Para>[TODO] <span className="bp5-text-muted">If that pull comes from the nucleus's own field, that field isn't screened after all: read as flux through whole shells, a sender's polarity falls as 1/<V>r</V> out to the box's edge. So a 1/<V>r</V> pull is there to be had; whether it binds a cloud, and at what size, is to be run again in a box big enough.</span></Para>
      </Section>

      </Section>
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
