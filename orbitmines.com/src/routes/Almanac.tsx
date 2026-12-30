import { ETHERS_ALMANAC, ON_ORBITS } from "./references";
import ORGANIZATIONS, {Content, PLATFORMS, Viewed} from "../lib/organizations/ORGANIZATIONS";
import {PROFILES} from "./profiles/profiles";
import React, {HTMLAttributes, ReactNode, useState} from "react";
import Post, {
  Arc, Block,
  BlueprintIcons16,
  BlueprintIcons20, BR, Children, Col, CustomIcon,
  JetBrainsMono,
  PaperProps, Reference,
  renderable, Row, Section, SectionButton,
  Title,
  useCounter
} from "../lib/post/Post";
import {Button, H6, H4} from "@blueprintjs/core";
import {Highlight, Prism as ReactPrism, themes} from "prism-react-renderer";
import "../lib/prism/ray";
import {DownloadButton} from "../@orbitmines/ether/Ether";
import {FEATURES} from "../lib/features";

import Prism from "prismjs";
import "prismjs/components/prism-bash";

ReactPrism.languages.bash = Prism.languages.bash

// Import bash language from prismjs
import "prismjs/components/prism-bash";
import { add, CachedVisualizationCanvas, CanvasContainer, Continuation, Line, Ray, RenderedRay, torus, Vertex } from "./archive/2023.OnOrbits";
import REFERENCES from "./profiles/fadi-shawki/fadi_shawki";
import { _2024_02_ORBITMINES_AS_A_GAME_PROJECT } from "./references";
import { Center, Html, Text } from "@react-three/drei";
import { Para } from "./Physics";



// Keyed on the code: switching pages reuses this component at the same tree
// position, and the editable copy below is only seeded from props once - without
// the key a block would keep showing the code of the page it was first drawn on.
const Highlighted = (props: { code: string, wrap?: boolean }) =>
  <EditableHighlighted key={props.code} {...props}/>

const EditableHighlighted = (props: { code: string, wrap?: boolean }) => {
  const { wrap = true } = props;
  const [code, setCode] = useState(props.code);

  // The textarea (editable, transparent text) and the highlighted <pre> share one
  // grid cell, so both are sized by the code itself in the same font - no JS
  // measuring that can drift out of sync on resize and leave stray scrollbars.
  // Long lines wrap (identically in both layers) instead of scrolling sideways;
  // `wrap={false}` is for tiny inline labels that may overhang their column.
  const layer: React.CSSProperties = {
    gridArea: '1 / 1',
    margin: 0,
    padding: 0,
    border: 'none',
    font: 'inherit',
    lineHeight: 'inherit',
    whiteSpace: wrap ? 'pre-wrap' : 'pre',
    wordBreak: 'normal',
    overflowWrap: wrap ? 'anywhere' : 'normal',
    overflow: 'hidden',
  }

  return <div style={{ fontSize: '1.1rem', lineHeight: 1.4, width: '100%' }}>
    <div style={{ display: 'grid', ...(wrap ? { width: '100%' } : { width: 'max-content', minWidth: '100%' }) }}>
      <Highlight prism={ReactPrism} theme={themes.duotoneDark} code={code} language="ray.txt">
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={className}
            aria-hidden="true"
            style={{
              ...style,
              ...layer,
              pointerEvents: "none",
              background: "transparent",
            }}
          >
          {tokens.map((line, i) => {
            const lp = getLineProps({ line }) as any;
            return (
              <div key={i} className={lp.className} style={lp.style}>
                {line.map((token, ti) => {
                  const tp = getTokenProps({ token }) as any;
                  return <span key={ti} className={tp.className} style={tp.style}>{tp.children}</span>;
                })}
              </div>
            );
          })}
        </pre>
        )}
      </Highlight>

      <textarea
        value={code}
        onChange={e => setCode(e.target.value)}
        spellCheck={false}
        wrap={wrap ? "soft" : "off"}
        rows={1}
        style={{
          ...layer,
          // Stretch over the <pre> (which sets the cell's size) rather than size it:
          // a textarea's default width (its `cols`) would otherwise widen the cell.
          width: 0,
          minWidth: '100%',
          height: '100%',
          minHeight: 0,
          background: "transparent",
          color: "transparent",
          caretColor: "#fff",
          resize: "none",
        }}
      />
    </div>
  </div>
}

const string = (node: ReactNode): string => {
  if (node === null || node === undefined || typeof node === "boolean")
    return ""
  if (typeof node === "string" || typeof node === "number")
    return String(node)
  if (Array.isArray(node))
    return node.map(string).join("");
  if (!React.isValidElement(node))
    return ""
  if (node.type == React.Fragment)
    return string(node.props.children)

  return "\n";
}

const Shell = ({children}: Children) => {
  return <Block style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere'}}>
    <span style={{textAlign: 'left'}}>
      <Highlight prism={ReactPrism} theme={themes.oneDark} code={string(children)} language="bash">
      {({className, style, tokens, getLineProps, getTokenProps}) => (
        <>
          {tokens.map((line, i) => {
            const lp = getLineProps({line}) as any;
            return (
              <div key={i} className={lp.className} style={lp.style}>
                {line.map((token, ti) => {
                  const tp = getTokenProps({token}) as any;
                  return <span key={ti} className={tp.className} style={tp.style}>{tp.children}</span>;
                })}
              </div>
            );
          })}
        </>
      )}
    </Highlight>
    </span>
  </Block>
}

export const CodeBlock = ({children, after, style = {}}: Children & { after?: React.ReactNode } & React.HTMLAttributes<HTMLElement>) => {
  return <Block style={{textAlign: 'left', ...style}}>
    <Highlighted code={string(children)}/>
    {after}
  </Block>;
};

const Almanac = () => {
  const referenceCounter = useCounter();

  const book: Omit<PaperProps, 'children'> = {
    book: true,
    ...ETHERS_ALMANAC.reference,
    title: renderable<React.ReactNode>((ETHERS_ALMANAC.reference.title as any), (value: any) => <>
      <img src="/almanac/almanac.png" alt="Ether's Almanac" style={{maxWidth: '100%', maxHeight: '100%', height: '250px'}}/>
      <Title>Ether's Almanac</Title>
    </>),
    pdf: {
      fonts: [JetBrainsMono, BlueprintIcons20, BlueprintIcons16],
    },
    Reference: (props: {}) => (<></>),
    references: referenceCounter
  }

  return <Post
    {...book}
  >
    <Arc head="Introduction">
      Greetings! This is the Ether's Almanac! Anything OrbitMines-related you may need like using the Ether and the Ray programming language is contained in it. We'll update the almanac regularly, expect larger updates at the end of each year.
      <BR/>
      Ether is a collective name for projects at OrbitMines. OrbitMines' goal is to eventually do research on the gamification of science, engineering and education: literally turning them into a sandbox videogame! But my judgement is that this in practice turns out to be a particularly difficult problem to think about. So instead (for the moment) we turn ourselves to a more practical problem: Programming infrastructure. If it is such a difficult problem to think about, why not advance the very tools with which we do our thinking! In the hopes of stimulating future thought towards this hard problem.
      <BR/>
      Currently, the plan is as follows:
      <span style={{textAlign: 'left'}}>
      <BR/>
      - (1) Develop the Ray programming language, as a placeholder to build out infrastructure for the future.
      <BR/>
      - (2) Build an ecosystem around Ray which will allow us to go beyond what a typical programming language does. A new <SectionButton section="§3.3 Version Control" rightIcon="arrow-right" text="§3.3 Version Control" minimal outlined /> with programmable <SectionButton section="§3.4 Access Permissions" rightIcon="arrow-right" text="§3.4 Access Permissions" minimal outlined />.
      <BR/>
      - (3) Build tools within that interface for analyzing, comparing and cherry-picking features of ALL existing (programming) languages and their libraries: The Ether Library Project.
      <BR/>
      - (4) Do the same for rendering/physics/visual/game engines.
      <BR/>
      - (5a) By the time this is all set in motion, have thought of an idea to get started with gamification.
      <BR/>
      - (5b) Alongside gamification, attack the problem of the adaptive interface: Ether; An interface which interoperates with all applications ever made.
      </span>

      <BR/>
        If you're interesting in following along with these projects, or even contributing!, join <Reference is="reference" simple inline index={referenceCounter()} reference={{
        title: <span><CustomIcon icon={ORGANIZATIONS.discord.key} size={20}/> Our Discord</span>,
        link: "https://discord.orbitmines.com"
      }}/>.
      <BR/>

      <span style={{textAlign: 'left'}}>If you're here to learn more, then let me, without (much) further ado, get you started on <SectionButton section="A. The Ray Programming Language" rightIcon="arrow-right" text="A. The Ray Programming Language" minimal outlined />!</span>

      If it's more ado you're after - and if you want to understand the *why* first - then let me expand on that short introduction with a more general mission statement:
    </Arc>
    <Arc head="Why?: Extended Introduction">

      <span style={{textAlign: 'left', width: '100%'}} className="bp5-text-muted">
        Ok... Ignoring previous attempts <Reference is="footnote" index={referenceCounter()} reference={{ ..._2024_02_ORBITMINES_AS_A_GAME_PROJECT.reference}} /> <Reference is="footnote" index={referenceCounter()} reference={{
        title: "What is OrbitMines?, Implementing Aleks Kissinger's Chyp and maybe looking at Tinygrad",
        draft: false,
        link: 'https://www.youtube.com/watch?v=O6v_gzlI1kY',
        year: "2024",
        date: "2024-01-04",
        organizations: [ORGANIZATIONS.orbitmines_research, ORGANIZATIONS.youtube],
        authors: [{
          ...PROFILES.fadi_shawki,
          external: PROFILES.fadi_shawki.external?.filter((profile) => PLATFORMS.includes(profile.organization.key))
        }],
      }} />. The *why* of OrbitMines, of Ether, of Ray:
      </span>
      <BR/>
      Whenever I account a problem, my tendency seems to be: "But how do I solve the more general problem?". Naturally in the software space, you end up thinking about programming infrastructure and tools themselves. Whether it's their shortcomings, stagnation, fragmentation or inherent complexity. And the burning question becomes:
      <BR/>
      How does one advance the way software is made and interacted with?
      <BR/>
      Over the years, this line of thinking has brought me to two distinct ideas for the future of tool use. These two things are definitely distinct; they don't depend on one another, but they do complement eachother. Eventually I could see the world going in the direction of these two ideas, but I have seen no serious attempts at them. The two ideas are as follows:
      <BR/>
      <span style={{paddingLeft: '30px', textAlign: 'left', width: '100%'}}>
        - (1) Interoperability: An interface which interoperates with all applications ever made. Interactively adapts itself to you. Knows what tools you know, shows only what you've learned so far and combines and equivalences similar applications into one.
        <BR/>
        - (2) Gamification: The gamification of tool use, enabling education and the citizen scientist through a sandbox videogame.
      </span>
      <BR/>
      Starting with interoperability; Let me first divide this into several subproblems:
      <span style={{paddingLeft: '30px', textAlign: 'left', width: '100%'}}>
      - (1a) A high-level (cultural) universal language: A language capable of expression all other programming language's semantics.
      </span>
      You must be able to compare semantics of widly different things. Now when I say universal language, I mean that in the sense that it is always a cultural one. If culturally everything is expressed in that language, it therefore operates as one.
      <BR/>
      And they do in fact already exist. The semantics of pretty much all compilers (still in use) are expressed through a single universal language. Or rather a collection of universal languages which all differ slightly: <Reference is="reference" simple inline index={referenceCounter()} reference={{ title: "Assembly Languages", link: "https://en.wikipedia.org/wiki/Assembly_language" }}/>.
      But what we need is a way of doing what assembly currently is, in a high-level language. A language which can operate as an assembly language, a systems language or even a high-level interpreted language.
      <BR/>
      <span style={{textAlign: 'left', width: '100%'}}>
      This is what <SectionButton section="A. The Ray Programming Language" rightIcon="arrow-right" text="A. The Ray Programming Language" minimal outlined /> is supposed to be.
      </span>
      <span style={{textAlign: 'left', width: '100%'}} className="bp5-text-muted">
      It's worth noting here that due to the nature of the grammar, it being a very minimal <SectionButton section="§6.1 Self-modifying Types" rightIcon="arrow-right" text="§6.1 Self-modifying Type" minimal outlined />. That it is possible that the language will be, if setup properly for a stable release, <Reference is="reference" index={referenceCounter()} reference={{title: "forwards-compatible", link: "https://en.wikipedia.org/wiki/Forward_compatibility"}} simple inline />. Not just merely compatible, but also able to directly support all new features. All that would be required would be partially providing the source of the language definitions you've designed your system against alongside your applications code. This is an unachievable standard for any other way of maintaining a programming language. I'm not yet saying that I'm committing to it being so. But the possibility, especially if you'd want to consider using it as a standard for future web-like technologies <Reference is="footnote" index={referenceCounter()} reference={{ title: "You could also design future systems against a state-machine like WebAssembly, but having it in a high-level language has its own merits." }}/> (since we're talking interoperability), is intruiging. 
      </span>
      <span style={{paddingLeft: '30px', textAlign: 'left', width: '100%'}}>
      - (1b) Compile existing low-level universal languages to this new high-level universal language.
      </span>
      Instead of expecting to create a language, or standard that everyone will use, expecting to make the previous thing obsolete (as if that ever happens in software). Take what they're already using and just work with that: Instead of creating backends to all the compilers in existance, you could (de)compile the backends they are already targeting instead.
      <BR/>
      There are of course challenges to that idea. Compilation is lossy, (de)compilation is hard, especially if we're talking many different compilers. But possible is all we need here.
      <BR/>
      (The actual way this would probably happen is by implementing the assembly inside the new language, where assembly is just valid syntax in the new language. And then we have program equivalences to bring something seemingly low-level up to something higher-level, as long as it's written in this language.)
      <span style={{paddingLeft: '30px', textAlign: 'left', width: '100%'}}>
      - (1c) Language interoperability
      </span>
      All that before is just required infrastructure for the thing we were actually after: interoperability. But interoperability of applications is way too hard a problem to just attack directly. So to make our lives easier, we first make languages themselves interopable.
      <BR/>
      I want to be able to say: Take any compiler, as long as it's written in one of the (universal) assembly languages we already support. And then use that compiler to gain access to the semantics of other programming languages. And compile the compiler into a new version which supports interoperability.
      <BR/>
      There are also challenges to this idea, but you could see a future where you pick and choose features and what to do when you cross language boundaries. (I) Use libraries written in other programming languages without having access to a shared library. (II) Choose a particular language's memory model across language boundaries. (III) Or simply define what it means for shared access to a kind of structure, without having to communicate it over a channel. (IV) Mixed-language code in a single, or across multiple files.
      <BR/>
      (1b) and (1c) are the Ether Library Project.
      <BR/>
      <span style={{paddingLeft: '30px', textAlign: 'left', width: '100%'}}>
      - (1d) The Ether: The adaptive interface; Interoperability of applications.
      </span>
      If this can be achieved, the next frontier would be the interoperability of apps. I foresee a future then, where the idea of platforms dissappears. Instead you have people focussing on infrastructure (servers, networking etc.), optimization (databases, dataformats etc.) and look (representations, UI etc.). And they all interoperate with eachother because they will be forced to by the usefulness of the adaptive interface.
      <BR/>
      But there is again another challenging problem: Their semantics are much more varied and complex than programming languages, overlap less, and act on wildly different kinds of structures for which one would have to find equivalences. But it is a problem we can formulate, and definite steps can be made towards this goal.
      <span style={{paddingLeft: '30px', textAlign: 'left', width: '100%'}}>
      - (2) Gamification
      </span>
      Then there is to me the wilder problem. Though easier to explain, it's hard to properly grasp what it would mean, it just doesn't exist: The gamification of tools and by extension education, science and engineering.
      <BR/>
      It's probably useful to come out of the gate and say that certain problems probably can't or resist being gamified. It's the conflict of the fact that problems, are often open problems, and that games are often very constrained closed environments.
      <BR/>
      This is why this is an open research problem to me, one which I hopefully will properly attack once I've attempted the other one. My current thinking is that perhaps optimization problems might lend themselves to be the kind of problem which might deliver the feedback loops required for a game. But you'd need some form of interpretability of the thing doing the optimization. And it's then a whole different ballgame to make it *fun*.
      <BR/>
      This is why we need an example. We need a working example that shows promise of being fun-to-play. While being an actual practical tool.

      <BR/>
      But first, let us focus on the thing at hand, a language made for solving these problems:
    </Arc>
    <Arc head="A. The Ray Programming Language">
      If you're a beginner and have never looked at a programming language before, no worries, we got you covered! But especially for those who are already familiar with a programming language, let me right out of the gate throw some code at you to look at, without having explained anything yet about the programming language. Perhaps that might already give you quite some information.
      
      <CodeBlock>
        Unicode := class {'{'}<BR/>
        <></>  CodePoint := Hexadecimal{'{'}length == 1..6{'}'}<BR/>
        <></>  Scalar := class: CodePoint {'{'}<BR/>
        <></>    dynamically assert this {'<'} 0x110000 && !(0xD800 {'<'}= this {'<'}= 0xDFFF)<BR/>
        <></>  {'}'}<BR/>
        <></>  UTF-8 := class: TF, sequence: (<BR/>
        <></>    prefix: 1[]{'{'}length == 0..4{'}'},<BR/>
        <></>    U0: Binary{'{'}length == 8 - prefix.length{'}'}{'{'}⊢0{'}'},<BR/>
        <></>    (10₂, U1: Binary⁶) if prefix ⊢11₂<BR/>
        <></>    (10₂, U2: Binary⁶) if prefix ⊢111₂<BR/>
        <></>    (10₂, U3: Binary⁶) if prefix ⊢1111₂<BR/>
        <></>  )[] {'{'}<BR/>
        <></>    as (== CodePoint[]) ={'>'} sequence.map(.U0, .U1, .U2, .U3)<BR/>
        <></>  {'}'}<BR/>
        {'}'}<BR/>
        <BR/>
        U+{'{'}codepoint: Unicode.CodePoint{'}'} ={'>'} codepoint as Unicode.Scalar<BR/>
        <BR/>
        U+1F525 // 🔥
      </CodeBlock>

      <span className="bp5-text-muted" style={{textAlign: 'left'}}>Note that all the codeblocks in this book are executable and editable! Try for instance changing the hexadecimal codepoint to another unicode character!</span>

      <BR/>

      The Ray programming language hopefully should feel somewhat familiar, somewhat alien to anyone with a programming language background. While it has many characteristics of a usual programming language, it deviates from the typical in quite a few ways, as you'll see.

      <BR/>

      <span style={{textAlign: 'left'}}>The hope is that the language is particularly useful for modelling the semantics of other (programming) languages, whether low-level or high-level. One of the main goals of the language is to enable interoperability with other programming languages. With that comes the additional complexity of being able to express everything that they do<span className="bp5-text-muted">, and hopefully better.</span> <Reference is="reference" index={referenceCounter()} reference={{title: "Expressivity", link: "https://en.wikipedia.org/wiki/Expressive_power_(computer_science)"}} simple inline />, is therefore a key driver.</span>

      <BR/>

      Aesthetically, the aim is to minimize verbosity while maximizing clarity. Of course there will be a certain know-how required to feel completely comfortable with a programming language. But especially if you're used to existing programming languages, hopefully working with the Ray programming language feels very freeing.

      <BR/>

      <span style={{textAlign: 'left'}}>Its general nature makes it applicable in pretty much any area of programming. So whether you're interested in developing web applications, compilers<span className="bp5-text-muted">, (future) game programming</span> or formalizing mathematics. This should be for you!</span>

      <Section head="§0. For Beginners">
        <span style={{textAlign: 'left'}}>If you're starting out learning a programming language for the first time, great! This section is for you. If not <SectionButton section={FEATURES.ETHER ? "§1. How to Install" : "§2. Programming Fundamentals"} rightIcon="arrow-right" text={FEATURES.ETHER ? "Skip ahead to §1" : "Skip ahead to §2"} minimal outlined />.</span>

        <BR/>
        Though there are probably better ways to starting out with a programming language for the first time, I did want to attempt at making something for complete beginners. There was this instance where I was explaining programming language concepts to someone, and it struck me how much knowledge I just assumed should be obvious about my writing. It's likely that if you continue to read the rest of this book on the Ray programming language, that you'll get stuck on terminology that I use.
        <BR/>
        I want to be able to give this section of the book to anyone; As long as they're a little curious about programming languages. If you get through this section and are able to create something simple, I'd consider that a win. But you'll likely hit a steeper learning curve after this section. I do approach each problem from the ground up, but there are a lot of throwaway comments which may fly over your head - and that is fine.
        <BR/>
        I'll start off assuming that even the smallest bit of code looks alien to you. I won't even assume knowledge of much mathematics. And see if we can start to build up a vocabulary which will enable you to do this great thing that is programming!
        <Section head="§0.1 Variables">
          A lot of learning about programming languages is getting comfortable with abstract knowledge. This book for instance lists a lot of tools, without really explaining what you could use them for. The fun thing about programming is that it is a sandbox, the complexity of the things you can do come from you, not necessarily from the language. Whether that's a website or something as complicated as a videogame. To me, it helps greatly if I know something I want to build, then it's just a matter of figuring out how I can make that a reality.
          <BR/>

          Where to begin... Perhaps with a temporal and spatial intuition! A program is just a set of steps the computers follows. A long line of things to do essentially. Because programs are typically written in text we read that line from top to bottom. (First we do A, then B, then C.)
          <Row style={{width: '100%'}}>
            <Col md={6} xs={9}>
              <Block style={{width: '100%'}}>
                <Row center="xs" style={{flexDirection: 'row'}}>
                   <Col style={{width: '10px', marginRight: '50px'}}><Highlighted code="A" wrap={false}/></Col>
                   <Col style={{width: '10px'}}><Highlighted code="B" wrap={false}/></Col>
                   <Col style={{width: '10px', marginLeft: '50px'}}><Highlighted code="C" wrap={false}/></Col>
                </Row>
                <CachedVisualizationCanvas alt="graph" context={book} style={{height: '85.6px', marginTop: '-60px'}}>
                  <group scale={1.5}>
                    <RenderedRay reference={Ray.size(1)} position={[40, 0, 0]} scale={1.5} color="orange"/>
                    <RenderedRay reference={Ray.size(1)} position={[0, 0, 0]} scale={1.5} color="orange"/>
                    <RenderedRay reference={Ray.size(1)} position={[-40, 0, 0]} scale={1.5} color="orange"/>
                  </group>
                  
                </CachedVisualizationCanvas>
              </Block>
            </Col>
            <Col md={6} xs={3}>
              <CodeBlock style={{width: '100%'}}>
                A<BR/>
                B<BR/>
                C
              </CodeBlock>
            </Col>
            <Col md={6} xs={9}>
              <Row center="xs"><span className="bp5-text-muted">Graph (read left-to-right)</span></Row>
            </Col>
            <Col md={6} xs={3}>
              <Row center="xs" className="hidden-xs"><span className="bp5-text-muted">Program</span></Row>
            </Col>
          </Row>
          
          Sometimes that road has junctions in it. Sometimes there's a highway and there are many parallel paths.
          <Row style={{width: '100%'}}>
            <Col md={6} xs={12}>
              <Block style={{width: '100%'}}>
                <Row center="xs" style={{flexDirection: 'row'}}>
                   <Col style={{width: '10px', marginRight: '45px', marginTop: '15px'}}><Highlighted code="D" wrap={false}/></Col>
                   <Col style={{width: '25px'}}><Highlighted code="E1" wrap={false}/></Col>
                   <Col style={{width: '10px', marginLeft: '45px', marginTop: '15px'}}><Highlighted code="F" wrap={false}/></Col>
                </Row>
                <CachedVisualizationCanvas alt="graph" context={book} style={{height: '93.6px', marginTop: '-60px'}}>
                  <group scale={1.5}>
                    <Continuation position={[-60, 0, 0]} color="orange"/>
                    <Continuation position={[60, 0, 0]} color="orange"/>
                  </group>
                  <group scale={1.5}><RenderedRay reference={Ray.size(1)} position={[-40, 0, 0]} scale={1.5} renderContinuations={false} color="orange"/></group>
                  <group scale={1.5}>
                    <Continuation position={[-20, 0, 0]} color="orange"/>
                    <Line start={add([-20, 0, 0], [-torus.radius, 0, 0])} end={add([-20, 0, 0], [-20, 0, 0])} scale={1.5}
                          color="orange"/>
                    <Line start={add([-20, 10, 0], [20, 0, 0])} end={add([-20, 0, 0], [0, torus.radius, 0])} scale={1.5}
                          color="orange"/>
                    <Line start={add([-20, -10, 0], [20, 0, 0])} end={add([-20, 0, 0], [0, -torus.radius, 0])} scale={1.5}
                          color="orange"/>
                  </group>
                  
                  <group scale={1.5}>
                    <Continuation position={[20, 0, 0]} color="orange"/>
                    <Line start={add([20, 0, 0], [torus.radius, 0, 0])} end={add([20, 0, 0], [20, 0, 0])} scale={1.5}
                          color="orange"/>
                    <Line start={add([-20, 10, 0], [20, 0, 0])} end={add([20, 0, 0], [0, torus.radius, 0])} scale={1.5}
                          color="orange"/>
                    <Line start={add([-20, -10, 0], [20, 0, 0])} end={add([20, 0, 0], [0, -torus.radius, 0])} scale={1.5}
                          color="orange"/>
                  </group>
                  <group scale={1.5}><RenderedRay reference={Ray.size(1)} position={[40, 0, 0]} scale={1.5} renderContinuations={false} color="orange"/></group>

                  <group scale={1.5}>
                    <Vertex position={[0, 10, 0]} color="orange"/>
                    <Vertex position={[0, -10, 0]} color="orange"/>
                  </group>
                </CachedVisualizationCanvas>
                <Row center="xs" style={{flexDirection: 'row'}}>
                   <Col style={{width: '60px', marginTop: '-5px'}}><Highlighted code="E2" wrap={false}/></Col>
                </Row>
              </Block>
            </Col>
            <Col md={6} xs={12}>
              <Row middle="xs" style={{height: '100%'}}>
                <CodeBlock style={{width: '100%'}}>
                  D<BR/>
                  branch E1<BR/>
                  branch E2<BR/>
                  F
                </CodeBlock>
              </Row>
            </Col>
          </Row>
          
          We call something like that road a graph.
          <BR/>
          The graphs on the left, are simply to give you an intuition on how to read through code. To introduce the fact that there is a flow of the program, and there are things in the program that tell you what happens next. The specifics of what, is something we'll get to.
          <BR/>
          Let's zoom into one of the lines: one of the steps. And see what we can do in one of those steps.
          <BR/>
          The first idea you're always introduced to is the idea of variables <Reference is="footnote" index={referenceCounter()} reference={{title: "Or in a different context they're sometimes called parameters. But we'll get to that later."}} simple inline />. They are essentially names we attach to things, so that we can then use those names to refer to them. It would be difficult if I had to refer to you by describing what you looked like each time, or I could just refer to you by your name.
          <BR/>
          <span style={{textAlign: 'left'}}>So when I want to call something by its name I just type that name! In Ray this can be any bit of text as long as there's no spaces in it. <span className="bp5-text-muted">(In other languages this is often more restrictive.)</span></span>
          <CodeBlock>a</CodeBlock>
          Of course there's the problem that we haven't called anything 'a' yet. Like grammar in our natural languages, there is syntax in a programming language which says how I can interact with a name - variable - like that. In ray that looks like the following:
          <CodeBlock>a := 2</CodeBlock>
          <span style={{textAlign: 'left'}}>We're giving a thing, in this case a number 2, the name 'a'! <span className="bp5-text-muted">(The syntax ':=' essentially says, initialize a new variable with a given value)</span></span>
          <BR/>
          Now whenever we refer to 'a'. We get the number 2 back.
          <CodeBlock>a</CodeBlock>
          We can then do things, since it's a number, like adding:
          <BR/>
          <CodeBlock>a + 5</CodeBlock>
          Or multiply with star:
          <CodeBlock>a * 5</CodeBlock>
          Just like the ':=' syntax, there is all kinds of syntax to interact with a number.
          <BR/>
          You can even use the variable more than once:
          <CodeBlock>a + a</CodeBlock>
          We can also change a variable with a new value in a single line by setting it with '='.
          <CodeBlock>a = a + a</CodeBlock>
          Now anytime I refer to after this line, it's no longer 2, it's 2 + 2, so 4.
          <BR/>
          Now that you know that you'd be suprised what kind of things you can already do! Essentially you now have a (primitive) calculator at your fingertips, just in text form.
        </Section>
        <Section head="§0.2 Data Types">
          Then there are all kinds of different data types, which I'll also cover to a greater extend outside of this section. But for now it's useful to know there are different kinds of data we operate with.

          These should feel pretty natural. Just as we in natural language can refer to things like numbers, whether something is on or off, whether we refer to having the concept of nothing at all!
          <CodeBlock>
            count := 5<BR/>
            on := true<BR/>
            off := false<BR/>
            nothing := None
          </CodeBlock>
          Then of course we also have a way of saying a bit of text. Which are always inside two ("). (This is to separate it from other code!)
          <CodeBlock>
            letter := "A" // a character<BR/>
            name := "Ada" // text, which we refer to as a String
          </CodeBlock>
          Then there also exist structural things. This is necessary for things like "a list of things". Or something like all the pixels in your screen: a 2d grid of pixels! A list, we can create in the following way, just like a string we surround it with two characters, but this time with brackets: ([ ]). And commas between each item, which just notes the end of some item.
          <CodeBlock>
            list := [2, 3, 4]
          </CodeBlock>
          Then taking a particular entry out of this list, we can do using the brackets again, but this time with an index; a position. Which typically start at 0.
          <CodeBlock>
            list[0] // 2<BR/>
            list[2] // 4
          </CodeBlock>
          These "Types" as they are called, we can also force on our variables, our names, beforehand. This is a useful concept languages use to differentiate what kind of information is allowed. <BR/>

          See if you can intuit the meanings here:
          <CodeBlock>
            x: Number = 5<BR/>
            y: String = "hello"<BR/>
            maybe: Number? = None
          </CodeBlock>
          Two new concepts: We split the (:=) into a (:) and (=). Where one says this is the type of this variable, while the other sets the value of it.
          <BR/>
          Then there's the (?) after (Number?), which just says: It might be a number, it might be nothing.

          <BR/>

          Ok. If that makes sense, we can move to the next concept. Which is effectively how we manage and group functionality: functions.
        </Section>
        <Section head="§0.3 Functions">
          Now to actually make useful things happen, and to make it bearable to deal with. We need to hack our program into pieces to manage it properly. And added to that, we need to do more complicated things than just setting variables! We need to do conditional logic: "Do this if that, otherwise do something else." - that sort of thing.

          <BR/>

          First things first, grouping something in a named variable we can later reuse: We denote that in the following way: 
          <CodeBlock>
            double (x) ={'>'} x * 2<BR/>
            double(4) // 8<BR/>
            double 4 // 8
          </CodeBlock>
          See that we used a variable, called (double). Attached to it another name (x), which we then multiple by (2). This is how it's grouped and used. The (={'>'}) notation defines it, like (:=) does for normal values. And we can then use that same structure to use it as shown below. Both use, but don't require parenthesis '()'. They are used to make it make it clearer what belongs to what.

          <BR/>

          Of course that example isn't really worth making a separate function for. It's too simple, some things we'll do will require more than one line, in that case we wrap them in these brackets {'{}'}.

          <CodeBlock>
            area (width: Number, height: Number) ={'>'} {`{`}<BR/>
            <></>  size := width * height<BR/>
            <></>  size<BR/>
            {`}`}<BR/>
            area(2, 3) // 6
          </CodeBlock>

          See here that I reused some concepts from earlier. Now the names inside the function (width/height) have a type associated with them with (:).

          <BR/>

          That should cover the basis for functions. Now let's very briefly go over one more concept you need to know to get started with actually programming something you want.

          <BR/>

          Remember the branching of a graph? Here is where that comes in. Incredibly common in code is that there's a dependence on some variable to do one thing or another. Since it's pretty much natural language this should be intuitive:

          <CodeBlock>
            if count {'>'} 3 {'{'} // greater than<BR/>
            <></>  "many"<BR/>
            {'}'} elsif count {'>'} 0 {'{'}<BR/>
            <></>  "some"<BR/>
            {'}'} else {'{'}<BR/>
            <></>  "none"<BR/>
            {'}'}
          </CodeBlock>

          We use here again the {`{}`} brackets for allowing us to write things on multiple lines. Then with stuff inside on what to do on each possible branch!

          <BR/>

          Then two more concepts are looping: Repeating something constantly. Like writing the pixels on your screen for a videogame!

          <BR/>

          We can do that with a list of things using (for) on a list. This will do everything to the right side for each entry in the list from left to right! First (print(1)) then (print(2)) then (print(3)).

          <CodeBlock>
            [1, 2, 3] for x ={'>'} print(x)
          </CodeBlock>

          We can also do this with some condition in a loop, as we would for rendering your screen for instance:

          <CodeBlock>
            n := 0<BR/>
            while n {'<'} 3 {'{'}<BR/>
            <></>  n = n + 1<BR/>
            {'}'}<BR/>
            n // 3
          </CodeBlock>

          Ok if you were able to decipher all of that, let's get the language on your machine so you can play with it directly! After the installation setup I'll be throwing you into the deep end, but the idea is that you can very slowly introduce yourself to more concepts as you go.
        </Section>
      </Section>
      <Section head={FEATURES.ETHER ? "§1. How to Install" : <span className="bp5-text-disabled">§1. How to Install</span>}>
        There are several ways of installing the Ray programming language:<BR/>

        - (1) You can download Ether, which includes the Ray programming language by following this link:
        <DownloadButton/>
        - (2) or running:
        <Shell>
          curl -fsSL https://ether.orbitmines.com/install.sh | bash
        </Shell>
        - (3) You can otherwise go to the <Reference is="reference" index={referenceCounter()} reference={{title: "GitHub Releases", link: "https://github.com/orbitmines/ray/releases"}} simple inline /> and download the relevant installer of the latest version.<BR/>
        - (4) Or manually clone and build the application<BR/>
        <Shell>
          git clone git@github.com:orbitmines/ray.git<BR/>
          cd ray && ./install.sh --compile
        </Shell>

        <span style={{textAlign: 'left'}} className="bp5-text-muted">Note that there is also a plugin available for <Reference is="reference" simple inline index={referenceCounter()} reference={{title: 'IntelliJ', link: 'https://plugins.jetbrains.com/plugin/29452-ether'}} /> and <Reference is="reference" simple inline index={referenceCounter()} reference={{title: 'VS Code', link: 'https://marketplace.visualstudio.com/items?itemName=orbitmines.ether-ray'}} />, you can find them in their respective marketplaces under the name 'Ether.ray'.</span>
      </Section>
      <Section head="§2. Programming Fundamentals">
        Let's start with a bunch of important things many programming languages cover! And importantly, how the Ray programming language differs from the usual approach. Though plenty should feel familiar regardless of your programming language background. 
          
        <BR/>
        <span style={{textAlign: 'left'}}>The goal of this chapter is to give you the minimal set of tools to get you started with the language. Any other fundamentals, will be handled in <SectionButton section="§4. Extended Fundamentals" rightIcon="arrow-right" text="§4. Extended Fundamentals" minimal outlined />.</span>
        <Section head="§2.1 Superposing Variables">
          One of the cornerstones of most programming languages, even if that isn't often explicit, is their ability to superpose variables. Usually this is done in a language's <Reference is="reference" simple inline index={referenceCounter()} reference={{title: 'type system', link: 'https://en.wikipedia.org/wiki/Type_system'}} /> if it has one. Even if it doesn't, it's almost always the case that the language's compiler does so under the hood, by for instance, the means of <Reference is="reference" simple inline index={referenceCounter()} reference={{ title: "abstract interpretation", link: "https://en.wikipedia.org/wiki/Abstract_interpretation" }}/>; essentially reasoning about what kinds of values a particular variable might hold. (Or sometimes at runtime through something called an <Reference is="reference" simple inline index={referenceCounter()} reference={{ title: "'Ambiguous Operator'", link: "https://rosettacode.org/wiki/Amb" }}/>.)
          <BR/>
          Typically in a language however, there exists a clear boundary between its runtime and its type system, or the runtime and its compiler. When you would have the ability to say something is A or B:
          <CodeBlock>
            "A" | "B"
          </CodeBlock>
          Or similarly that the binary:
          <CodeBlock>
            boolean == false | true
          </CodeBlock>
          It would be the case that this would be restricted to the type system, or the compiler's reasoning about a program. In Ray, this boundary does not exist. And you can create and access, at runtime, the possible values of such a superposed variable. Every variable has the (#) operator defined for this reason, we can for instance iterate over, or count the possible values:
          <CodeBlock>
            boolean#.count // 2
          </CodeBlock>
          In essence we're simply saying that instead of just a single value, every variable can hold any number of values, or rather; an arbitrary graph of values. But we're getting ahead of ourselves. Let's first explore this idea of superposed variables a little further. Semantically for a type system, you typically only have the ability to say its A or B; you're summing possibilities. But this could in principle be any kind of relationship; whether that's a complicated structure, or just another binary relation like 'or'. Take for instance the ability to say it's A and B! At the same time!
          <CodeBlock>
            "A" & "B"
          </CodeBlock>
          <span style={{textAlign: 'left', width: '100%'}} className="bp5-text-muted">
          It's hard to talk about programming language features from the ground up without mentioning functions. And I'll dedicate a whole section to it later, but it's useful to understand what kind of things this allows you to do. Typically in a programming language you could do something like:
          </span>
          <CodeBlock>
            [1, 2].map(+1) // [2, 3]
          </CodeBlock>
          <span style={{textAlign: 'left', width: '100%'}} className="bp5-text-muted">
          Or a little more verbose:
          </span>
          <CodeBlock>
            func (a) ={`>`} a + 1<BR/>
            [1, 2].map(func) // [2, 3]
          </CodeBlock>
          <span style={{textAlign: 'left', width: '100%'}} className="bp5-text-muted">
          With superposed variables in Ray however, you can syntactically get rid of the fact that you're working with an iterable, since every variable is potentially an iterable. And you can do this:
          </span>
          <CodeBlock>
            (1 & 2) + 1 // 2 & 3
          </CodeBlock> 
          <span style={{textAlign: 'left', width: '100%'}} className="bp5-text-muted">
          or you can call functions with it:
          </span>
          <CodeBlock>
            func (a) ={`>`} a + 1<BR/>
            func(1 & 2) // 2 & 3
          </CodeBlock>
          So that's the core of superposed variables, it's a very simple but powerful idea! It originated out of the idea that you can always ask the simple question: "What instead of one, you had many of them?". And typically, at least for software related issues, that tends to be a useful question or feature to have: What if I could have one or more accounts? One or more devices? One or more locations? One or more node-edge-relations? Typically this question leads to generalization, as we'll explore later. For now let's move on to another place you can ask that question: components. 
          <BR/>
          What if instead out of one part, an object was made out of multiple parts? Now of course most programming languages already have this concept in some way, using <Reference is="reference" simple inline index={referenceCounter()} reference={{ title: "inheritance", link: "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)" }}/>. Where there is a hierarchy of parts which make up an object. This kind of 'class component' is also available in Ray as we'll discuss later, but this notion is extended slightly. Before getting to types, I want to introduce this notion first, as a simpler but more general kind of component.
          <BR/>
          I can say I want to combine A and B, and everything from B should override A. That is the simple addition of two objects:
          <CodeBlock>
            A + B
          </CodeBlock>
          If for instance I had the following:
          <CodeBlock>
            "A".next // "B"<BR/>
            true.next // false
          </CodeBlock>
          And I chose to combine these two components into a single object:
          <CodeBlock>
            x = "A" + true<BR/>
            x.next // == false
          </CodeBlock>
          You'd notice that even though the same kind of functionality the (.next) exists on ("A") as well as on (true). We take the one defined on true here, if we did it the other way around, we'd get ("B"), in other words this (+) is non-commutative.
          <BR/>
          Now the thing that you can do with these components, is superpose them and everything in them. With the following operators:
          <CodeBlock>
            A &+ B<BR/>
            A |+ B
          </CodeBlock>
          For the two superposing methods (|) and (&) respectively. Doing that in our example gives the following: 
          <CodeBlock>
            x = true &+ "A"<BR/>
            x.next // == false & "B"
          </CodeBlock>

          One of the ways these components are used, besides <Reference is="reference" simple inline index={referenceCounter()} reference={{ title: "inheritance", link: "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)" }}/>, is by equipping structure on something which might itself also be a structure. I mean for instance, the fact that an iterable string might find itself in some other structure, the iterator itself:
          <CodeBlock>
            ["A", "B", "C"].map(entry ={'>'} entry.index) // [0, 1, 2]<BR/>
            ["A", "B", "C"].map(entry: - Ray ={'>'} entry.index) // [41, 42, 43] (Unicode)
          </CodeBlock>

          But for that we must turn to the next section to unpack what that means. Starting with what this 'equipped structure' called a Ray is.
        </Section>
        <Section head="§2.2 Rays: Arrays, Trees, Graphs">
          <span style={{textAlign: 'left'}}>The Ray programming language is a rather high-level programming language: <span className="bp5-text-muted">though it allows you to define pretty low-level stuff</span>! In its own abstractions it ignores how datastructures are usually encoded in computers and it ignores what is supposedly the 'more efficient' approach when dealing with our current hardware. Instead it relies heavily on its <Reference is="reference" simple inline index={referenceCounter()} reference={{title: "compiler", link: "https://en.wikipedia.org/wiki/Compiler"}} /> to sort out what is appropriate and efficient.</span>

          <BR/>

          <span style={{textAlign: 'left'}}>It uses the most fundamental data structure to the Ray programming language - and with that the only: - the Ray <span className="bp5-text-muted">(; hence the name)</span>. All datastructures are made from it: <span className="bp5-text-muted">Objects <span className="bp5-text-disabled">(; called Nodes in Ray)</span>, Numbers, Types, Arrays, Trees, (Hyper)Graphs, Functions</span>: everything. We'll cover each of them separately, so strap in!</span>

          <BR/>

          <span style={{textAlign: 'left', minWidth: '100%'}}>Let's start with the simplest structure, a single <span
            style={{color: 'orange'}}>point, ..., vertex</span>. When we call it a Ray, is when that node has information on what's in front of it, and behind it. If we visualize that point like this:</span>

          <Block>
            <CanvasContainer style={{height: '20px'}}>
              <canvas
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url('/archive/towards-a-universal-language/images/empty_vertex.png')`,
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </CanvasContainer>
          </Block>

          <span style={{textAlign: 'left', minWidth: '100%'}}>To complete the definition, we need to define boundaries of said structure, in front and behind; an <span
            style={{color: '#FF5555'}}>initial</span> and <span
            style={{color: '#5555FF'}}>terminal</span> boundary:</span>

          <Block>
            <CanvasContainer style={{height: '40px'}}>
              <canvas
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url('/archive/towards-a-universal-language/images/empty_vertex_with_expanded_boundaries.png')`,
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </CanvasContainer>
          </Block>

          This is the simplest structure we can have.

          <span style={{textAlign: 'left', minWidth: '100%'}}>Each boundary then in turn optionally defines other boundaries, together they make an <Reference
            is="reference" simple inline index={referenceCounter()}
            reference={{title: "edge", link: "https://en.wikipedia.org/wiki/Edge_(graph_theory)"}}
            style={{color: '#5555FF'}}/>. (And if there's no additional boundaries defined, it's a <span
            style={{color: '#FF5555'}}>dangling edge</span>; or an actual boundary of the structure.)</span>

          <Block>
            <CanvasContainer style={{height: '40px'}}>
              <canvas
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url('/archive/towards-a-universal-language/images/empty_vertex_with_edge.png')`,
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </CanvasContainer>
          </Block>
          <span style={{textAlign: 'left', minWidth: '100%'}}>Then of course, at that boundary, another <span
            style={{color: 'orange'}}>vertex</span> is defined.</span>


          <Block>
            <CanvasContainer style={{height: '40px'}}>
              <canvas
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url('/archive/towards-a-universal-language/images/2_expanded.png')`,
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </CanvasContainer>
          </Block>

          <span style={{textAlign: 'left', minWidth: '100%'}}>You can keep repeating that and here we have the familiar structure of an Array. Which is simply defined as a
          line (of points). <span className="bp5-text-muted">Note that what I said earlier, we ignore the fact that this is currently potentially a <Reference is="reference" simple inline index={referenceCounter()} reference={{title: "doubly linked list", link: "https://en.wikipedia.org/wiki/Doubly_linked_list"}}/>. We will entrust that the compiler will take care of optimizing that structure if we do not use the facilities of a (.next) or (.previous), and even when we do, to optimize the way in which that happens. In Ray, we don't want to consider the exact way the data is encoded if we can avoid it, we're operating at an abstraction layer after all. Only when we consider <SectionButton section="§4.5 Optimizations" rightIcon="arrow-right" text="§4.5 Optimizations" minimal outlined /> will we be confronted with details.</span></span>

          <BR/>

          Where of course it gets just a little more complicated, is when we take into account what I said earlier: In that every variable is potentially an iterable number of values. You'll see in this case, that instead of an Array, that the ideas of <Reference
          is="reference" simple inline index={referenceCounter()} reference={{
          title: "graphs",
          link: "https://en.wikipedia.org/wiki/Graph_(discrete_mathematics)"
        }}/> and <Reference is="reference" simple inline index={referenceCounter()}
                            reference={{title: "hypergraphs", link: "https://en.wikipedia.org/wiki/Hypergraph"}}/> fall
          naturally out of that definition. There are 4 places where we are defining variables here, namely:

          <BR/>

          <span style={{textAlign: 'left', minWidth: '100%'}}>(1 & 2) Each <span style={{color: 'orange'}}>point</span> has many <span
            style={{color: '#FF5555'}}>initial</span> and <span style={{color: '#5555FF'}}>terminal</span> boundaries. Or in other words, they define many <Reference
            is="reference" simple inline index={referenceCounter()}
            reference={{title: "edges", link: "https://en.wikipedia.org/wiki/Edge_(graph_theory)"}}/>. This upgrades our Array to the definition of a <Reference
            is="reference" simple inline index={referenceCounter()}
            reference={{title: "Graph", link: "https://en.wikipedia.org/wiki/Graph_(discrete_mathematics)"}}/>.</span>

          <Block>
            <CanvasContainer style={{height: '40px'}}>
              <canvas
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url('/archive/towards-a-universal-language/images/empty_vertex_with_many_expanded_boundaries.png')`,
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </CanvasContainer>
          </Block>

          Then the next two, are ways of upgrading our <Reference is="reference" simple inline
                                                                  index={referenceCounter()} reference={{
          title: "Graph",
          link: "https://en.wikipedia.org/wiki/Graph_(discrete_mathematics)"
        }}/> into a <Reference is="reference" simple inline index={referenceCounter()}
                                reference={{title: "Hypergraph", link: "https://en.wikipedia.org/wiki/Hypergraph"}}/>. By
          turning the <Reference is="reference" simple inline index={referenceCounter()} reference={{
          title: "edges",
          link: "https://en.wikipedia.org/wiki/Edge_(graph_theory)"
        }}/> into <Reference is="reference" simple inline index={referenceCounter()}
                              reference={{title: "hyperedges", link: "https://en.wikipedia.org/wiki/Hypergraph"}}/>. Note
          that 'hyper-', might as well stand for 'Many'.

          <BR/>

          <span style={{textAlign: 'left', minWidth: '100%'}}>(3) Each boundary defines <span style={{color: '#5555FF'}}>many other boundaries</span>. (Which is the typical definition of a hyperedge)</span>

          <Block>
            <CanvasContainer style={{height: '50px'}}>
              <canvas
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url('/archive/towards-a-universal-language/images/empty_vertex_with_hyperedge_1.png')`,
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </CanvasContainer>
          </Block>

          <span style={{textAlign: 'left', minWidth: '100%'}}>And (4) each boundary is connected to <span
            style={{color: 'orange'}}>many vertices</span>.</span>

          <Block>
            <CanvasContainer style={{height: '65px'}}>
              <canvas
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url('/archive/towards-a-universal-language/images/empty_vertex_with_hyperedge_2.png')`,
                  backgroundPosition: 'center center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </CanvasContainer>
          </Block>

          Because the only differences between Arrays, Trees, Graphs & Hypergraphs is what kind of edges are defined on
          the boundaries, we get the following property in Ray (without explicitly creating an object
          hierarchy):

          <CodeBlock>
            Array is Tree // true<BR/>
            Array is Graph // true<BR/>
            Array is Hypergraph // true
          </CodeBlock>

          Since we're working in text, we're limited to a rather linear expression of ideas, but for simple structures, it's nice to know it's possible to instantiate a linear version quite easily using the (,) operator.

          <CodeBlock>
            x: Hypergraph = [1, 2, 3]<BR/>
            x: Graph      = [1, 2, 3]<BR/>
            x: Tree       = [1, 2, 3]<BR/>
            x: Array      = [1, 2, 3]
          </CodeBlock>
          I say that (,) is an operator, because it actually is one in Ray! It is essentially the thing that composes (or concatenates) structures. It also potentially accepts closures on what it does based on the previous element. So we can have things like: 
          <CodeBlock>
            1, +2, +3, +4<BR/>
            // 1, 3, 6, 10
          </CodeBlock>
          The (,) operator is always interchangable with (&) and (|). Since those operators are essentially just semantic decorators on what such an edge between nodes mean.
          <CodeBlock>
            1 | +2 | +3 | +4<BR/>
            // 1 | 3 | 6 | 10
          </CodeBlock>

          You can recursively define such a Ray, with arrows (-{'>'} & {'<'}-). They basically say, in this direction keep applying this operation to define a structure. Say for instance a line of characters:

          <CodeBlock>
            -1 {'<'}- x: "A" -{'>'} +1
          </CodeBlock>

          Or a more natural way of thinking about it a numberline:

          <CodeBlock>
            -1 {'<'}- 0 -{'>'} +1
          </CodeBlock>

          Such a structure is effectively equipped on some value. This equipping is done through components. It is just an iterable structure you can access like anything else:

          <CodeBlock>
            (0 -{'>'} +2)[4] // Accessing the element at index 4 here would be 8.
          </CodeBlock>

          Ranges are similarly shortcuts for creating these recursive structures as familiar from other languages:

          <CodeBlock>
            1..5 // 1, 2, 3, 4, 5<BR/>
            1..{'<'}5 // 1, 2, 3, 4<BR/>
            0..10..20 // through 10, relevant for graphs<BR/>
            5.. // 5 -{'>'}<BR/>
            ..5 // {'<'}- 5
          </CodeBlock>

          <span style={{textAlign: 'left'}}>Usually in a programming language, the structure which we're mapping over isn't available to the mapping function, but it is for the Ray programming language. Whenever you map over a structure, each entry also optionally has the equipped Ray alongside it <span className="bp5-text-muted">(it's a component which overrides the original entry (+). This is necessary as certain things, like Numbers, already have structure equipped; a number line for example. As we'll discuss in the following section):</span></span>
          <CodeBlock>
            x: Number = [1, 2, 3]<BR/>
            x.map(entry ={'>'} entry + entry.index) // [1 + 0, 2 + 1, 3 + 2]<BR/>
            <BR/>
            // With '- Ray' .index is the same as the integer value:<BR/>
            x.map(entry: - Ray ={'>'} entry.index) // [1, 2, 3]
          </CodeBlock>
          <span style={{textAlign: 'left'}}>The mapping function can also include a filter which decides which entries should be mapped. <span className="bp5-text-muted">(In <Reference is="reference" index={referenceCounter()} reference={{title: "category theory", link: "https://en.wikipedia.org/wiki/Category_theory"}} simple inline /> I believe this is referred to as a <Reference is="reference" index={referenceCounter()} reference={{title: "lens", link: "https://ncatlab.org/nlab/show/lens+%28in+computer+science%29"}} simple inline />.)</span> This filter is applied just like any type filter, but instead on the mapping function.</span>
          <CodeBlock>
            [1, 2, 3].map{'{'}.index == 2{'}'}(*10) // [1, 2, 30]
          </CodeBlock>

          The initialization of a structure does assume superposed values when OR (|)'ed are on separate branches, like so:

          <CodeBlock>
            x: Graph = [1, "2a" | "2b", 3]
          </CodeBlock>

          It's worth noting that mapping, retains structure. So if we for instance have the following graph.
          <CodeBlock after={

            <CachedVisualizationCanvas alt="graph" context={book} style={{height: '130px'}}>
              <group scale={1.5}>
                <Continuation position={[-60, 0, 0]} color="#5f6b7c"/>
                <Continuation position={[60, 0, 0]} color="#5f6b7c"/>
              </group>
              <group scale={1.5}><RenderedRay reference={Ray.size(1)} position={[-40, 0, 0]} scale={1.5} renderContinuations={false} color="#5f6b7c"/></group>
              <group scale={1.5}>
                <Continuation position={[-20, 0, 0]} color="#5f6b7c"/>
                <Line start={add([-20, 0, 0], [-torus.radius, 0, 0])} end={add([-20, 0, 0], [-20, 0, 0])} scale={1.5}
                      color="#5f6b7c"/>
                <Line start={add([-20, 10, 0], [20, 0, 0])} end={add([-20, 0, 0], [0, torus.radius, 0])} scale={1.5}
                      color="#5f6b7c"/>
                <Line start={add([-20, -10, 0], [20, 0, 0])} end={add([-20, 0, 0], [0, -torus.radius, 0])} scale={1.5}
                      color="#5f6b7c"/>
              </group>
              
              <group scale={1.5}>
                <Continuation position={[20, 0, 0]} color="#5f6b7c"/>
                <Line start={add([20, 0, 0], [torus.radius, 0, 0])} end={add([20, 0, 0], [20, 0, 0])} scale={1.5}
                      color="#5f6b7c"/>
                <Line start={add([-20, 10, 0], [20, 0, 0])} end={add([20, 0, 0], [0, torus.radius, 0])} scale={1.5}
                      color="#5f6b7c"/>
                <Line start={add([-20, -10, 0], [20, 0, 0])} end={add([20, 0, 0], [0, -torus.radius, 0])} scale={1.5}
                      color="#5f6b7c"/>
              </group>
              <group scale={1.5}><RenderedRay reference={Ray.size(1)} position={[40, 0, 0]} scale={1.5} renderContinuations={false} color="#5f6b7c"/></group>

              <group scale={1.5}>
                <Vertex position={[0, 10, 0]} color="#5f6b7c"/>
                <Vertex position={[0, -10, 0]} color="#5f6b7c"/>
              </group>
              
              <group scale={0.5} position={[-60, 0, 0]} rotation={[0, 0, Math.PI / 2.5]}>
                <group scale={1.5} position={[0, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}color="#FF5555"/></group>
                <group scale={1.5} position={[60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5} color="gray"/></group>
              </group>
              <group scale={0.5} position={[60, 0, 0]} rotation={[0, 0, Math.PI / 2.5]}>
                <group scale={1.5} position={[-60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}color="gray"/></group>
                <group scale={1.5}><RenderedRay reference={Ray.size(1)} scale={1.5} color="#5555FF"/></group>
               </group>
              <group scale={0.5} position={[0, -15, 0]} rotation={[0, 0, Math.PI / 2.5]}>
                <group scale={1.5} position={[-60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}color="gray"/></group>
                <group scale={1.5}><RenderedRay reference={Ray.size(1)} scale={1.5} color="#5555FF"/></group>
              </group>
              <group scale={0.5} position={[0, 15, 0]} rotation={[0, 0, Math.PI / 2.5]}>
                <group scale={1.5} position={[0, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}color="#FF5555"/></group>
                <group scale={1.5} position={[60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5} color="gray"/></group>
              </group>

            </CachedVisualizationCanvas>
          }>
            x: Graph = [false, false | true, true]
          </CodeBlock>
          And we map it:
          <CodeBlock>
            x.map(!) // true, true | false, false
          </CodeBlock>
          Structure is retained (see that the underlying graph structure didnt move, only the intersecting lines moved up/down):
          <Block>
            <CachedVisualizationCanvas alt="graph" context={book} style={{height: '100px'}}>
              <group scale={1.5}>
                <Continuation position={[-60, 0, 0]} color="#5f6b7c"/>
                <Continuation position={[60, 0, 0]} color="#5f6b7c"/>
              </group>
              <group scale={1.5}><RenderedRay reference={Ray.size(1)} position={[-40, 0, 0]} scale={1.5} renderContinuations={false} color="#5f6b7c"/></group>
              <group scale={1.5}>
                <Continuation position={[-20, 0, 0]} color="#5f6b7c"/>
                <Line start={add([-20, 0, 0], [-torus.radius, 0, 0])} end={add([-20, 0, 0], [-20, 0, 0])} scale={1.5}
                      color="#5f6b7c"/>
                <Line start={add([-20, 10, 0], [20, 0, 0])} end={add([-20, 0, 0], [0, torus.radius, 0])} scale={1.5}
                      color="#5f6b7c"/>
                <Line start={add([-20, -10, 0], [20, 0, 0])} end={add([-20, 0, 0], [0, -torus.radius, 0])} scale={1.5}
                      color="#5f6b7c"/>
              </group>
              
              <group scale={1.5}>
                <Continuation position={[20, 0, 0]} color="#5f6b7c"/>
                <Line start={add([20, 0, 0], [torus.radius, 0, 0])} end={add([20, 0, 0], [20, 0, 0])} scale={1.5}
                      color="#5f6b7c"/>
                <Line start={add([-20, 10, 0], [20, 0, 0])} end={add([20, 0, 0], [0, torus.radius, 0])} scale={1.5}
                      color="#5f6b7c"/>
                <Line start={add([-20, -10, 0], [20, 0, 0])} end={add([20, 0, 0], [0, -torus.radius, 0])} scale={1.5}
                      color="#5f6b7c"/>
              </group>
              <group scale={1.5}><RenderedRay reference={Ray.size(1)} position={[40, 0, 0]} scale={1.5} renderContinuations={false} color="#5f6b7c"/></group>

              <group scale={1.5}>
                <Vertex position={[0, 10, 0]} color="#5f6b7c"/>
                <Vertex position={[0, -10, 0]} color="#5f6b7c"/>
              </group>
              
              <group scale={0.5} position={[-60, 0, 0]} rotation={[0, 0, Math.PI / 2.5]}>
                <group scale={1.5} position={[-60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}color="#FF5555"/></group>
                <group scale={1.5} position={[0, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5} color="gray"/></group>
              </group>
              <group scale={0.5} position={[60, 0, 0]} rotation={[0, 0, Math.PI / 2.5]}>
                <group scale={1.5} position={[0, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}color="gray"/></group>
                <group scale={1.5} position={[60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5} color="#5555FF"/></group>
               </group>
              <group scale={0.5} position={[0, -15, 0]} rotation={[0, 0, Math.PI / 2.5]}>
                <group scale={1.5} position={[0, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}color="gray"/></group>
                <group scale={1.5} position={[60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5} color="#5555FF"/></group>
              </group>
              <group scale={0.5} position={[0, 15, 0]} rotation={[0, 0, Math.PI / 2.5]}>
                <group scale={1.5} position={[-60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}color="#FF5555"/></group>
                <group scale={1.5} position={[0, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5} color="gray"/></group>
              </group>

            </CachedVisualizationCanvas>
          </Block>

          That however leaves one thing I haven't yet explained about Rays, which is the way booleans and numbers are encoded as Rays.
          <BR/>
          For that we'll turn towards the next section.
        </Section>
        <Section head="§2.3 Numbers">
          <span style={{textAlign: 'left', minWidth: '100%'}}>Numbers, booleans (binary numbers), are simply this visual structure. This would be <span
            style={{color: '#FF5555'}}>00</span>. If the blue colors would be selected it would be <span
            style={{color: '#5555FF'}}>11</span>. Where the yellow structure, is simply our array: A number is an array of selected numbers according to some base. </span> 
          <Block>
            <CachedVisualizationCanvas alt="2_2" context={book} style={{height: '140px'}}>
              <Center>
                <group>
                  <group scale={1.5}><RenderedRay position={[0, -40, 0]} reference={Ray.size(1)} scale={1.5}/></group>
  
                  <group rotation={[0, 0, Math.PI / 2]}>
                    <group scale={1.5} position={[-60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}
                                                                            color="#FF5555"/></group>
                    <group scale={1.5}><RenderedRay reference={Ray.size(1)} scale={1.5} color="#5555FF"/></group>
                    <group scale={1.5}><Continuation position={[-20, 0, 0]} color="#FF55FF"/></group>
                  </group>
                </group>
                <group position={[60, 0, 0]}>
                  <group scale={1.5}><RenderedRay position={[0, -40, 0]} reference={Ray.size(1)} scale={1.5}/></group>
  
                  <group rotation={[0, 0, Math.PI / 2]}>
                    <group scale={1.5} position={[-60, 0, 0]}><RenderedRay reference={Ray.size(1)} scale={1.5}
                                                                            color="#FF5555"/></group>
                    <group scale={1.5}><RenderedRay reference={Ray.size(1)} scale={1.5} color="#5555FF"/></group>
                    <group scale={1.5}><Continuation position={[-20, 0, 0]} color="#FF55FF"/></group>
                  </group>
                </group>
              </Center>
            </CachedVisualizationCanvas>
          </Block>
          
          2 in the case of a binary number. Of course our more familiar decimal numbers would be 10. A number therefore by default is also encoded as a Decimal in this way! This way of structurally thinking about numbers might seem a little alien at first, but it is naturally how our numbers work. And it is how I want you to think about them; structurally.

          <BR/>

          The number library therefore defines number in any kind of base representation. And they can be initialized in their own base:

          <CodeBlock>
            base2: Binary = 10 // Base 10 that means: 2.<BR/>
            base3: Ternary = 10 // Base 10 that means: 3<BR/>
            base10: Decimal = 10 // 10.
          </CodeBlock>

          All the numbers have their Signed variants and Real variants.

          <CodeBlock>
            x: Decimal.Signed = -10<BR/>
            x: Decimal.Real = 5.4<BR/>
            x: Decimal.Real.Signed = -3.2
          </CodeBlock>

          And of course a familiar setup is available for Binary:
          <CodeBlock>
            x: u8 = 11110000<BR/>
            y: i8 = -1110000 // Both a 0/1 or a - gets picked up here.
          </CodeBlock>

          There also explicitely exist these familiar syntax for Hexadecimal and Binary:

          <CodeBlock>
            0x1F // 31<BR/>
            0b101 // 5
          </CodeBlock>

          Numbers can in the Ray language also be infinitely generating programs. In the sense of always having a next value in the fraction. This comes with certain restrictions of course if you want to operate with infinities. But for instance without defining that we're using a floating point number as an approximation the following would yield an unbounded Decimal:

          <CodeBlock>
            1/3 // 0.333, 3[]∞
          </CodeBlock>          

          <BR/>

          There's also support for several mathematical symbols:

          <CodeBlock>
            ∑ [1, 2, 3] // 6<BR/>
            ∏ [1, 2, 3] // 6
          </CodeBlock>

          As do certain obvious infinities settle to a value. Infinite here is an abstract reference to the terminal of an unbounded object. (That is what I envision the abstraction of infinity to actually be.)

          <CodeBlock>
            (0 -{'>'}).count // ∞
          </CodeBlock>

          Unless a specific type is specified, u8 doesn't overflow as expected, it's actually an error if not explicitely mentioned that is expected behavior:          
          <CodeBlock>
            x: u8 = 200<BR/>
            x + 100 // 300<BR/>
            x = x + 100 // error: 300 is not a u8<BR/>
            x = (x + 100).mod // 44
          </CodeBlock>

          Furthermore the platform specific numbers exist through a Compiler setup, we'll get to more later, but it would be defined like this:
          <CodeBlock>
            usize := Binary{'{'}length == &language.word_size{'}'}<BR/>
            program: Program{'{'}O: Compiler.default + Language.x86_64{'}'}
          </CodeBlock>

          Components also allow you to create complex numbers:

          <CodeBlock>
            2 + 3i
          </CodeBlock>

          <BR/>

          Like other languages, there are for loops in the language to iterate over a number of things in some iterable. Although the syntax is slightly different, in Ray it is just treated like any other definition.<BR/>
          In the following example, (~) is just a filter over the iterable. And anything in the following block get's executed for each entry.
          <CodeBlock>
            (0 -{'>'} +1) {'{'}{'<'} 10{'}'} for i ={'>'} /* */
          </CodeBlock>
          Or you can use the following equivalent code, using (-{'>'}), which means an infinitely generating iterable, without any structure/values defined on it. (But you do get access to the structure that is the iterable):
          <CodeBlock>
            (-{'>'}) {'{'}index {'<'} 10{'}'} for ={'>'} /* Use .index here */
          </CodeBlock>
          Another equivalence would be:
          <CodeBlock>
            10.times ={'>'} /* .index is also available here */
          </CodeBlock>

          This bracket syntax for filters is effectively also a type constraint. We'll turn towards the next section for those.
        </Section>
        <Section head="§2.4 Types: Patterns">
          Types are incredibly expressive in the Ray programming language. Allowing you to effectively do arbitrary pattern matching on any kind of structure.

          <BR/>

          For instance, an array of A's:

          <CodeBlock>
            "A"[]
          </CodeBlock>
          <CodeBlock>
            "A", "A", "A"
          </CodeBlock>

          The way nesting works might take some getting used to, that it's effectively flattened one step, but it makes those expressive types possible.

          <CodeBlock>
            "A", "B", "B"     is "A", "B"[]<BR/>
            "A", ["B"], ["B"] is "A", ["B"][]<BR/>
            "A", ["B", "B"]   is "A", ["B"[]]
          </CodeBlock>

          We can also shorten the is to just 'is':

          <CodeBlock>
            "A", "A", "A" is "A"[]
          </CodeBlock>

          In many languages you have a spread operator if you want to pattern match to an array. So typically that would mean:
          <CodeBlock>
            first, middle: String[], last := "A", "B", "C", "D"
          </CodeBlock>
          <span className="bp5-text-muted" style={{textAlign: 'left', width: '100%'}}>The middle here, matching to both "B" and "C".</span>
          Then for convenience, this spread operator is defined:
          <CodeBlock>
            first, ...middle, last := "A", "B", "C", "D"
          </CodeBlock>
          Which is just alternative syntax for defining an array ([]). So any place you have ([]), you can also use the prefix (...)<BR/>
          This for instance would also work:
          <CodeBlock>
            first, middle: ...String, last := "A", "B", "C", "D"
          </CodeBlock>

          Instead of breaking up a structure out of several parts and match to then, we can also compose them into other types. (We can also constrain the types of a variable's methods/properties using the filter we've seen before.)

          <CodeBlock>
            x: Binary{'{'}length == 32{'}'} = Binary{'{'}length == 8{'}'}[]{'{'}length == 4{'}'}
          </CodeBlock>
          Because the length check is quite common, there's a cleaner looking equivalence using superscripts:
          <CodeBlock>
            x: Binary³² = Binary⁸[]⁴
          </CodeBlock>
          Under the hood it uses the (^) operator. So equivalent code is:
          <CodeBlock>
            x: Binary^32 = Binary^8[]^4
          </CodeBlock>
          <span className="bp5-text-muted" style={{textAlign: 'left'}}>Notice that there's a slight ambiguity here, the (^) operator is also in use by a Number (Meaning exponentiation), which would be usually overwritten by the type Binary for instance. But as long as you access the base type like Binary, they prefer to use this interpretation of length of the Number. The moment you alter the base type, they default to exponentiation, for instance:</span>
          <CodeBlock>
            Binary{'{'}== 1..4{'}'}² // == 2 | 4 | 8 | 16, != 1..4[]{'{'}length == 2{'}'}
          </CodeBlock>

          <BR/>

          One of the things you might want to do, since every variable is potentially a large number of superposed variables. Is say: I only want a single instance of that object.
          <CodeBlock>
            x: 1 Number
          </CodeBlock>
          Which under the hood, simply is a type filter:
          <CodeBlock>
            Number{'{'}#.count == 1{'}'}
          </CodeBlock>
          <span style={{textAlign: 'left'}}>Or if you have an object with a finite number of <Reference is="reference" index={referenceCounter()} reference={{title: "permutations", link: "https://en.wikipedia.org/wiki/Permutation"}} simple inline /><span className="bp5-text-disabled">; when there's a finite number of possibilities that can fill that type.</span> (Like a Number of finite length) You can then say: I want a percentage of the possible objects.</span>
          <CodeBlock>
            50% ("A" | "B" | "C" | "D")<BR/>
            1/2 Binary³²<BR/>
            0.5 "A" | "B" // Is the same as 1 ("A" | "B")
          </CodeBlock>
          <span style={{textAlign: 'left', minWidth: '100%'}}>We'll cover that more later in <SectionButton section="§4.6 Probability" rightIcon="arrow-right" text="§4.6 Probability" minimal outlined />.</span>

          We can do incredibly rich things which all this functionality. Like for instance defining an encoding just with this, in a previous example, which you should now be able decode more effectively:

          <CodeBlock>
            <></>  UTF-8 := sequence: (<BR/>
            <></>    prefix: 1[]{'{'}length == 0..4{'}'},<BR/>
            <></>    U0: Binary{'{'}length == 8 - prefix.length{'}'}{'{'}⊢0{'}'},<BR/>
            <></>    (10₂, U1: Binary⁶) if prefix ⊢11₂<BR/>
            <></>    (10₂, U2: Binary⁶) if prefix ⊢111₂<BR/>
            <></>    (10₂, U3: Binary⁶) if prefix ⊢1111₂<BR/>
            <></>  )[]
          </CodeBlock>

          We effectively just define the whole thing as a pattern; a type, which we match to.

          <BR/>

          <Reference is="reference" index={referenceCounter()} reference={{title: "Variadic functions", link: "https://en.wikipedia.org/wiki/Variadic_function"}} simple inline /> (a function with a variable number of arguments) work in effectively the same way, they're just a pattern which we match to. So given the following function:
          <CodeBlock>
            varargs (a: String, b: Number[], c: String[]) ={'>'} b.count
          </CodeBlock>
          <span style={{textAlign: 'left'}}>We actually have, like all functions, only a single argument, it's just that it is described structurally by the variables a, b & c, in sequence. <span className="bp5-text-disabled">In a future version of the language which isn't just text-based, you can imagine that this 'single' argument which is described structurally, doesn't just need to be an Array. It could be some Graph for instance.</span></span><BR/>
          We can call it with a variable number of arguments, whether they originate from other arrays or not.
          <CodeBlock>
            part: String[] = "c1", "c2"<BR/>
            varargs("a", 1, 2, 3, part, "c3")
          </CodeBlock>

          Onwards to how programs (functions) are actually structured in the Ray programming language!
        </Section>
        <Section head="§2.5 Programs/Functions">
          Functions have a pretty straightforward way of being defined:
          <CodeBlock>
            add (a, b) ={'>'} a + b<BR/>
            add(1, 2) // 3
          </CodeBlock>
          Where you can use any string of text as long as it doesn't contain whitespace as the name of a function. The ={'>'} at the end marks it as a function definition.

          <BR/>

          Superposing also works with functions, where it is works as aliases:

          <CodeBlock>
            a | a1 (: boolean) ={'>'} "X"<BR/>
            a | a2 (: Number) ={'>'} "Y"
          </CodeBlock>

          <span style={{textAlign: 'left', width: '100%'}}>Or as <Reference is="reference" simple inline index={referenceCounter()} reference={{title: 'multiple dispatch', link: 'https://en.wikipedia.org/wiki/Multiple_dispatch'}} />:</span>

          <CodeBlock>
            a(boolean) // "X"<BR/>
            a(Number) // "Y"
          </CodeBlock>

          You can also put it on the other side of the function definition, starting a definition with |, marks it as: I have multiple implementations, let the compiler (or specific references) choose which one. For instance the NOT operator on boolean can be implemented in several ways (using NAND, NOR, XOR, ...).

          <CodeBlock>
            !{'{'}x{'}'} ={'>'}<BR/>
            <></>  | x !&& x<BR/>
            <></>  | x !|| x<BR/>
            <></>  | x x|| true
          </CodeBlock>

          Other than superposing values there also exist several other useful library features. For instance recurring the current function in place as in a typical recursive call:

          <CodeBlock>
            countdown (n) ={'>'} (<BR/>
            <></>  return n if n == 0<BR/>
            <></>  recur(n - 1)<BR/>
            )
          </CodeBlock>

          Or full recursion which is useful in certain mathematical equations (which is an infinitely generating program, but in this case limiting):

          <CodeBlock>
            limited (x) ={'>'} x + 1/recur
          </CodeBlock>

          Then like the 'dynamically assert' of types, the opposite of that is 'never', which can also be used as a return value:

          <CodeBlock>
            forever (): never ={'>'} loop {'{'} {'}'}
          </CodeBlock>

          Or to be used match certain program patterns which must never happen in this function:

          <CodeBlock>
            forever () ={'>'} {'{'}<BR/>
            <></>  never return<BR/>
            <></>  loop {'{'}<BR/>
            <></>    return if A // ERROR if A is possible.<BR/>
            <></>  {'}'}<BR/>
            {'}'}
          </CodeBlock>

          It - like dynamically assert - also accepts predicates:

          <CodeBlock>
            x: Number<BR/>
            never x == 0<BR/>
            <BR/>
            x = 0 // ERROR
          </CodeBlock>

          <Para>Then many additional functionalities are optionally available to the runtime (which wouldn't be in most programming languages). Like where in the program this function is possibly referenced. The function's context (whether currently executing or not - more on that in <SectionButton section="§4.8 Concurrency" rightIcon="arrow-right" text="§4.8 Concurrency" minimal outlined />).</Para>

          <CodeBlock>
            var = A + 5<BR/>
            f = var** // function that needs to run to fill var<BR/>
            <BR/>
            f.context.A<BR/>
            f.references<BR/>
            f.injective
          </CodeBlock>
          
          The way all this functionality works brings us to how programs are structured. The only functional primitive which exists is a conditional goto; a conditional edge effectively in graph terms. This is the most foundational thing: Conditional dependence on some state. It is enough to build all familiar programming language concepts. Whether boolean arithmetic, control-flow. Anything.

          <Para><span className="bp5-text-muted">(And goto's themselves are just conditional alterations of the control-flow graph. Which is how they would be implemented was that your base language.)</span></Para>

          <BR/>

          Like most programming languages which allow you to use gotos you can label things in the language. Though in the Ray programming language you can label anywhere, and reference a label anywhere!

          <CodeBlock>
            label1\ x: A (label2\ + B)<BR/>
            line2\ x == 5<BR/>
            <BR/>
            line2 // ref it anywhere
            goto label1
          </CodeBlock>

          It just resolves to a pointer somewhere in the program. Which itself is a nested iterable structure of statements. So things like this would work:

          <CodeBlock>
            label1.next == line2
          </CodeBlock>

          For instance, without any compiler optimizations, this would be (approximately) how a NAND gate would be defined:

          <CodeBlock>
            <></>nand (a, b) ={'>'} {'{'}<BR/>
            <></>  goto second if a<BR/>
            <></>  return true<BR/>
            <></>second\<BR/>
            <></>  goto 0 if b<BR/>
            <></>  return true<BR/>
            <></>0\<BR/>
            <></>  return false<BR/>
            <></>{'}'}
          </CodeBlock>

          To access the current function that is running, you can simple use the context operator (&) inside a function, which is just a pointer to where in the program we're currently at:

          <CodeBlock>
            &<BR/>
            &.context == local<BR/>
            &.next // iterate through the future steps of the program
          </CodeBlock>
        
          <Para>It's also good to note that <Reference is="reference" simple inline index={referenceCounter()} reference={{title: "precedence", link: "https://en.wikipedia.org/wiki/Order_of_operations"}}/>, is the order in which functions are defined. Sometimes it's useful to therefore reference that you want something defined between or after other operators. This is why function names themselves are also treated as labels! And you can reference them in the following way:</Para>

          <CodeBlock>
            Number~+
          </CodeBlock>

          That should about cover most things functions/programs. Except one important feature of the Ray programming language. Comparing functions for their equivalence... And in general how equivalence works!          
        </Section>
        <Section head="§2.6 Equality & Equivalence">
          <span style={{textAlign: 'left', width: '100%'}}>For equality (==), which is automatically implemented for all structures, it is by default a structural check. If two structures are instantiated differently but with equivalent variables, they are still considered the same. <span className="bp5-text-muted">A concept I'll intoduce in <SectionButton section="§3.1 Location & Assignment" rightIcon="arrow-right" text="§3.1 Location & Assignment" minimal outlined />. Will cover a way to say they must be equated using some location identifier. Whether that is memory location, its location in a function or something other.</span></span>
          <CodeBlock>
            Point(x: 0, y: 0) == Point(x: 0, y: 0) // true<BR/>
            "ABC" == ("A", "B", "C") // true
          </CodeBlock>

          A location like that is the only thing that is ignored for equivalence when including the location with (@==).
          <CodeBlock>
            2 == 2 // true<BR/>
            2 @== 2 // false<BR/>
            <BR/>
            x := 2<BR/>
            x @== x // true
          </CodeBlock>

          <span className="bp5-text-muted" style={{textAlign: 'left', width: '100%'}}>("x @== x" also talks about the variable in two different places. But for equality to make any sense, at least that difference is ignored)</span>
          
          You can alter the default equivalence graph by introducing those equivalences by defining (as) on objects. One way of doing that would be:
          <CodeBlock>
            Node{'{'}== 1{'}'} as (=== String) ={'>'} "A"<BR/>
            1 == "A" // true
          </CodeBlock>

          But this equivalence graph is effectively just a bunch of implicit type conversions, you might not always want that. In that case you can use the (===) operator for equivalence of the objects without an equivalence graph.

          <CodeBlock>
            false === 0 // false
          </CodeBlock>

          Which is just an alias for:

          <CodeBlock>
            false =={'<'}in: None{'>'} 0
          </CodeBlock>

          There exist several other types of equivalence checks.

          <BR/>

          There is the idea of isomorphic (same shape) checks. But of course as you now know everything is just a Ray structure. So what that actually means is just that we're ignoring certain structures, while not others. The operator to check for this. So ignoring the intersection values at each nodes in some structure, is the following:

          <CodeBlock>
            [1, 2, 3] ~== [4, 5, 6]
          </CodeBlock>

          There is also the familiar typecheck of languages. Which is a more complicated, but essentially still an equivalence relation.

          <CodeBlock>
            false is boolean<BR/>
            "Hi" is String
          </CodeBlock>

          <span className="bp5-text-muted" style={{textAlign: 'left', width: '100%'}}>Note that all equality operators (or rather functions returning booleans in general) have their inverse defined by prefixing it with a (!). So (!@==) or (!==) or (!is).</span>

          <span style={{textAlign: 'left', width: '100%'}}>One of the types of equality which is often unsupported, for good reasons, is functional equality. There are two versions <Reference is="reference" simple inline index={referenceCounter()} reference={{
            title: "extensional equality",
            link: "https://ncatlab.org/nlab/show/function+extensionality"
          }}/> (equality of input/output relations). And intensional equality (equality of source code effectively).</span>

          <span style={{textAlign: 'left', width: '100%'}}>The problem with function extensionality, is that we might not be able to check for it or it is really complicated to do so. But it can be expressed as the following way, though it is not certain whether it will terminate. (I'll cover this later in <SectionButton section="§4.3 Undecidability & Assumptions" rightIcon="arrow-right" text="§4.3 Undecidability & Assumptions" minimal outlined />). It is checked the following way:</span>

          <CodeBlock>
            f ∀== g
          </CodeBlock>

          <span style={{textAlign: 'left', width: '100%'}}>There is a version in the ray programming language which is the same principle, but only that it has historically yielded that value. Where how far that history goes is something I'll discuss in <SectionButton section="§3.3 Version Control" rightIcon="arrow-right" text="§3.3 Version Control" minimal outlined />. As we'll discover later (%) means a version operator, so here it would be:</span>

          <CodeBlock>
            f %== g
          </CodeBlock>

          <span style={{textAlign: 'left', width: '100%'}}>Then the to me much more interesting one of equality of source code, which the default for functions. This is something we'll discuss further in <SectionButton section="§4.4 Program Types" rightIcon="arrow-right" text="§4.4 Program Types" minimal outlined />. But for now it's good to know that the relevant question to ask is, equivalent source code? According to which frame of reference? By which I mean in which layer of the stack: In your high-level language, in what it compiles to, in its intermediate layers, or in any of the above? This is a complicated equivalence graph, but it will be available to you in the Ray programming language.</span>
          
          <BR/>

          Later we'll go into details of this, but it's important to know we can define such a compiler optimization in our code to say at which level this should apply:

          <BR/>

          <CodeBlock>
            f == g with O = @wasm
          </CodeBlock>

          Then besides these there is partial equivalence/matching, whether used for graph rewriting or whether something starts or ends with certain values. It is expressed the following way: 

          <CodeBlock>
            "12" ~= "0123"<BR/>
            "ABC" ~= ⊢"AB" // at the initial boundary<BR/>
            "ABC" ~= "BC"⊣ // at the terminal boundary
          </CodeBlock>

          As I said you can use it for graph rewriting, you can for instead replace or remove matches too instead of just checking it to a boolean:
          <CodeBlock>
            text := "ABCA"<BR/>
            (text ~= "B").remove<BR/>
            text ~= ⊢"A" = "D"<BR/>
            <BR/>
            text // "DCA"
          </CodeBlock>

        </Section>
        <Section head="§2.7 Classes & Enums">
          Classes are a typical way of grouping a bunch of stuff together in a single entity. (They are not actually primitives in the Ray language like most other languages). Like the if/else functionality and other coroutines, they are defined within the language itself!

          <BR/>

          They are created by binding a function's context and defining some variables on it.

          Unlike other languages, the entire body of the class is the default constructor, so you don't specify one explicitly.<BR/>

          Anything called on static which doesn't depend on an instance's parameters or which wouldn't be effected by getting called multiple times, gets taken out of the constructor if possible. So the following things aren't actually in the constructor:

          <CodeBlock>
            Example := class {`{`}<BR/>
            <></>  static Var := 5<BR/>
            <></><BR/>
            <></>  InnerClass := class {`{}`}<BR/>
            <>{`}`}</>
          </CodeBlock>
          Things like this (+1) would be part of the constructor:
          <CodeBlock>
            Example := class {`{`}<BR/>
            <></>  static Var := 5<BR/>
            <BR/>
            <></>  Var += 1<BR/>
            <>{`}`}</>
          </CodeBlock>

          If you want you can accept any positional argument like a function definition:

          <CodeBlock>
            Example := class (x: String) ={`>`} single_line<BR/>
            Example := class (x: String) {`{`} multi_line{`}`}
          </CodeBlock>
          Any variable defined on the type is automatically also part of the constructor, by passing it named to the constructor:
          <CodeBlock>
            Example := class (x: String) {`{`}<BR/>
            <></>  y: String<BR/>
            <></>  z?: Number<BR/>
            <>{`}`}</><BR/>
            <BR/>
            Example("X", y: "Y")
          </CodeBlock>

          You'll find that you won't need different constructors as often, as you have access to a very expressive syntax for defining different possible types which match the constructor.<BR/>

          If for sake of code clarity you still want to separate the constructors, you can by overriding the static constructor (you can omit (super) in it, in which case it will run before your defined constructor):

          <CodeBlock>
            Example := class {`{`}<BR/>
            <></>  static () ={`>`} this // is available in this context.<BR/>
            <BR/>
            <></>  static (a: String) ={`>`} {`{`}<BR/>
            <></>    super(property: a)<BR/>
            <></>  {`}`}<BR/>
            <>{`}`}</>
          </CodeBlock>


          <CodeBlock>
            ExampleEnum := enum A | B | C(: String)
          </CodeBlock>

          or equivalently:

          <CodeBlock>
            ExampleEnum: A | B | C = class {`{`}<BR/>
            <></>  A := class {`{}`}<BR/>
            <></>  B := class {`{}`}<BR/>
            <></>  C := class (: String) {`{}`}<BR/>
            {`}`}
          </CodeBlock>

          You can also extract stuff out of any object/class by pattern-matching in front of it.

          <CodeBlock>
            {'{'} Rational, Irrational {'}'} = Real<BR/>
            {'{'} false, true {'}'} = boolean
          </CodeBlock>

          Which leaves us at how we get stuff others made our project... You should now have enough knowledge to do very basic things to interact with the language so that you can use it like any other language. If you want to interact with stuff others have made we'll have to turn towards the next chapter, to cover Ecosystem-related functionality.
        </Section>
      </Section>
      <Section head="§3. Ecosystem">
        One of the difficult design decisions, was what to do with the whole 'Call by value vs reference' ordeal. By which I mean, should in the following example, (x) get updated:<BR/>
        <CodeBlock>
          Example := class (field = "A")<BR/>
          x := Example()<BR/>
          <BR/>
          update (var: Example) ={'>'} {'{'}<BR/>
          <></>  var = Example("B")<BR/>
          {'}'}<BR/>
          <BR/>
          update(x)<BR/>
          <BR/>
          x.field // Is it "A" or "B" here?
        </CodeBlock>
        Saying it is always "Call by reference" would mean it is "B" here, saying "Call by value" would mean it's always "A" and that it's impossible to modify an object other than returning a new version.
        <BR/>
        <span style={{textAlign: 'left'}}>In most modern programming languages it is: Assignment, so (=), is actually reassignment of that variable in scope: And shouldn't effect the variable out of scope. But then suddenly other mutations of that object don't qualify under this distinction.<span className="bp5-text-muted"> In the Ray programming language, any mutation is an assignment (=) somewhere in the structure.</span></span><BR/>
        To me it seems kind of arbitrary that one is a more dangerous ground for bugs than the other.<BR/>
        Whatever the reason, there currently exists a certain expectation of what kind of mutation should apply out of scope, and which shouldn't. Going for the option of making everything "Call by reference" would surely lead to many bugs in the language; Another approach is required.
        <BR/>
        <BR/>
        <BR/>
        <BR/>
        <BR/>
        Instead we default to "Always call by value", and in this chapter we introduce the idea of variable versions, and variable locations. As one of its uses you can determine to which version and location the mutation should apply.<BR/>
        Which in the above example would be done with the location (@) operator combined with ({'<'}-) as to indicate that it should be updated in the whole callstack which led to this function and its own context:
        <CodeBlock>
          update (var: Example) ={'>'} {'{'}<BR/>
          <></>  var @ {'<'}- = Example("B")<BR/>
          {'}'}
        </CodeBlock>
        You can also put this on the parameters, with the same effect:
        <CodeBlock>
          update (var @ {'<'}-: Example) ={'>'} {'{'}<BR/>
          <></>  var = Example("B")<BR/>
          {'}'}
        </CodeBlock>
        <span className="bp5-text-disabled" style={{textAlign: 'left'}}>Note that in a concurrent setting, you can also turn that arrow around (-{'>'}) to view & edit the variable in any thread you gave the variable to.</span>
        Or if we want to only update the caller's context.
        <CodeBlock>
          var @ &caller = Example("B")
        </CodeBlock>
        Or, as we'll introduce later in this chapter, we might even want to update it in all locations, whether that is some remote location like a database or mirror of that data. We can use (*) to select all locations:
        <CodeBlock>
          var @ * = Example("B")
        </CodeBlock>

        Let's start by exploring how these locations work.

        <Section head="§3.1 Location & Assignment">
          Locations are written with (@) both accessing them and defining them:
          <CodeBlock>
            x@ // x's location(s)
          </CodeBlock>
          <CodeBlock>
            @https://orbitmines.com<BR/>
            @/etc/hosts<BR/>
            @./lib/logo.png<BR/>
            @../shared/settings.cfg.ray<BR/>
            @C:/Windows/System32<BR/>
            @"With a space"
          </CodeBlock>

          Wildcards can be done in several ways:
          <CodeBlock>
            @./some/path/ *<BR/>
            x: Location = (@./some/path/, String)
          </CodeBlock>
          
          Remotely executing code at some location, is as simple as passing a block to a location,
          <CodeBlock>
            @remote {'{'}<BR/>
            <></>  x = 5 // this block runs at loc<BR/>
            {'}'}
          </CodeBlock>
          but for that we're going to need a model of dealing with access permissions.
        </Section>
        <Section head="§3.2 Player Instances & Networking">
          Characters, are the generalized concept of an instance running code. With permission levels defined as which character has access. The same syntax for referencing a location, is used to reference a character.

          <BR/>

          Top-level (@me) is reserved for whoever is currently running the code. That is why for instance (&caller) answers instead of a parent Program at top-level, the Character running the code.

          <CodeBlock>
            @me == &caller
          </CodeBlock>

          This equivalence check has a lot of moving machinary underneath. Since it will be the entire security model of who can run code where. If I for instance wanted to equate two characters, one my local one, and the other a remote version of my character:

          <CodeBlock>
            @me == @me @ @remote // true<BR/>
            @me @== @me @ @remote // false
          </CodeBlock>

          Then I'd need a way verifying that I am actually that character. That is why there's an actual handshake going on whether to (cryptographically) verify that you are indeed authorized by the owner of that character name to execute code on their behalf.

          <BR/>

          Some names are reserved for standard usecases.
          <CodeBlock>
            @ether ={'>'} @ether.orbitmines.com:37839<BR/>
            @localhost ={'>'} @127.0.0.1
          </CodeBlock>

          You can reserve your character's name by running the following:
          <CodeBlock>
            @ether.@USERNAME = @me
          </CodeBlock>

          Which under the hood does all the handshaking functionality for you. If you then start hosting stuff on the central ether's servers, like your projects as we'll discuss soon, people will be able to refer to your code by your handle.

          <BR/>

          Each character can itself also define characters in its userspace, which others can recursively access as well. An example of how this would work:

          <BR/>

          <CodeBlock>
            @me == @github.@FadiShawki & @x.@_FadiShawki & @youtube.@FadiShawki
          </CodeBlock>

          Then using remote code execution we can do things like effectively proxying:

          <CodeBlock>
            page := @ether {'{'}<BR/>
            <></>  return @https://orbitmines.com<BR/>
            {'}'}
          </CodeBlock>

          Before anything can reach your instance, you'd have to able networking. If you're using the CLI tool (ether) the networking package is automatically put inside the code. If you're using the (ray) CLI tool you'd have to include it explicitely, by just including at the top-level somewhere:

          <CodeBlock>
            @ether/network
          </CodeBlock>

          After that is enabled, you can then start by setting your status, which defines whether your accessible on the network. There are the following features you can enable:

          <CodeBlock>
            // Your character shows up as 'Online'<BR/>
            Online := () ={'>'} @public.read @me/status<BR/>
            // Your character shows up as 'Offline'<BR/>
            Offline := !Online<BR/>
            // Your character shows up as 'Online' to the central @ether server, but offline to everyone else. (We'll handle access permissions soon)<BR/>
            Invisible := @ether Online & @public Offline<BR/>
            // Your instance's IP is publically readable and people can go to your instance directly instead of routing through the central @ether server.<BR/>
            Broadcasting := () ={'>'} @public.read @me/device as IP<BR/>
            // A port is opened on your machine for anyone you gave permission to remotely execute certain kinds of code.<BR/>
            Hosting := (port: Port = 37839) ={'>'} @me |= @"localhost:{'{'}port{'}'}"
          </CodeBlock>

          Then you can combine these as your status:

          <CodeBlock>
            @me/status = Online<BR/>
            @me/status = Invisible<BR/>
            @me/status = Online & Broadcasting<BR/>
            @me/status = Online & Hosting // Hosting, but through the central @ether server<BR/>
            @me/status = Online & Broadcasting & Hosting
          </CodeBlock>
        </Section>
        <Section head="§3.3 Version Control">
          Every variable holds its history. (Or at least, it's available should you want to use it. Keeping and storing every bit of every variable change is of course way too expensive.) You access it with (%):
          <CodeBlock>
            var = (A, B, C) = "ABC"<BR/>
            B = "2" // var == "A2C"<BR/>
            C = "3" // var == "A23"<BR/>
            B% == ("B", \"2"\)<BR/>
            var% == (B%, \C%\)
          </CodeBlock>
          <span className="bp5-text-muted" style={{textAlign: 'left', width: '100%'}}>(\x\) selects where in the Ray you've got something selected.</span>
          
          You can reference different versions of certain concepts in the programming language as follows.
          <CodeBlock>
            Example %0.0.1 // the latest revision of version 3<BR/>
            Example %0.0.1'2 // its second revision<BR/>
            Example %0.1.4-E2027.0A.4<BR/>
            Example %0.1.4-E2027.0A.4'2<BR/>
            beta := Example %[0.1.4-E2027.0A.4..{'<'}1.0.0-E2028.0A.1] // up to version 1.0.0
          </CodeBlock>
          
          [TODO] All the familiar operations, are then just operations on that history:
          <CodeBlock>
            history.squash<BR/>
            history.cherry_pick(commits)<BR/>
            history.from_here<BR/>
            history += other // rebase<BR/>
            history |= other // merge<BR/>
            @me/fork = x
          </CodeBlock>
          
          History is just a program. Which can define arbitrarily how it mutates the data through time. So whether that's a git-based system locally for some files, or something more elaborate.
        </Section>
        <Section head="§3.4 Access Permissions">
          One of the requirements of the language, is to be able to communicate as a database. Whether that is to function as a version control system, a networked file system, or to serve packages, game files or anything else you can think of. Which means that every variable needs access permissions. As I've already hinted at in a previous section.
          <BR/>
          Just like operating systems, you can have different access for reading, writing and executing. Unlike operating systems however, you can be a lot more specific than that. We might for instance only want to expose a +1 operation publicly:
          <CodeBlock>
            @public.read @public.execute API_METHOD<BR/>
            @public.read NUMBER := 0<BR/>
            @public NUMBER.+= (== 1) // only +1 is exposed
          </CodeBlock>
          <span className="bp5-text-muted" style={{textAlign: 'left', width: '100%'}}>Note that (.read)/(.write)/(.execute) on a access permission are just syntax sugar. They are essentially always defined on some location: (=) for write and '()' for execute.</span>
         
          There's a single character associated with a runtime. We might want to say only that character, and only on this local machine, is allowed access. Or anyone on the same machine. Or only this character, but on any machine running it; which would include the central Ether server and any private servers you might have backing up your data. Or the same, but excluding the central server:
          <CodeBlock>
            @none.read secret // no one<BR/>
            @local variable // me, on this machine<BR/>
            @localhost variable // anyone on this machine<BR/>
            @private.managed variable // me, only on my own servers<BR/>
            @private variable // me, anywhere<BR/>
            @public variable
          </CodeBlock>
          <span className="bp5-text-muted" style={{textAlign: 'left', width: '100%'}}>Then there's (@confidential), which follows your default privacy policy, but never goes wider than (@private.managed), whatever that policy says. Anything you haven't given a visibility inherits its parent's, and at the very top, your policy. Which is private until you set it.</span>

          <CodeBlock>
            @confidential ={'>'} @me/policy & @private.managed
          </CodeBlock>
          
          You can colapse a character to a boolean, if that is the current user, so things like this would work:
          <CodeBlock>
            if @public {'{'}<BR/>
            <></>  /* what everyone sees */<BR/>
            {'}'} elsif @me {'{'}<BR/>
            <></>  /* what only I see */<BR/>
            {'}'}
          </CodeBlock>

          <span style={{textAlign: 'left', width: '100%'}}>Then there's also the usual private/protected/public shenanigans of a programming language. In Ray we simply use (internal), which makes something visible only inside the context declaring it:</span>
          <CodeBlock>
            Example := class {'{'}<BR/>
            <></>  internal isolated_value := 5<BR/>
            {'}'}
          </CodeBlock>
        </Section>
      </Section>
      <Section head="§4. Extended Fundamentals">
        <Section head="§4.1 Syntax & Punctuation">
          {/* //Allow returning out of a -- statement., Allow any kind of statement in <>,[],{},() as long as the return is what we're looking for. */}
          {/* Super/subscript automatically converted to expression */}

          The familiar parenthesis () are used to group certain kinds of operations, to prefer a particular interpretation over another. The Ray programming language extends this notion a little further than most programming languages. Where you're allowed to introduce parenthesis pretty much anywhere, and there's a valid interpretation of what that means.

          <BR/>

          So instead of doing the following:
          <CodeBlock>
            condition ? var == 5 : var {'<'}= 5
          </CodeBlock>
          You might do this:
          <CodeBlock>
            var (condition ? == 5 : {'<'}= 5)
          </CodeBlock>
          Or even:
          <CodeBlock>
            var (condition ? == : {'<'}=) 5
          </CodeBlock>

          The same can be done with property getters, so you can have things like:
          <CodeBlock>
            Symbol: Char = Unicode.GeneralCategory.(punctuation | symbol)
          </CodeBlock>
          Which superposes both properties with the (|) operator.
          <BR/>
          <span className="bp5-text-muted" style={{textAlign: 'left'}}>Note that anything within parenthesis is always a <Reference is="reference" simple inline index={referenceCounter()} reference={{title: 'closure', link: 'https://en.wikipedia.org/wiki/Closure_(computer_programming)'}} />. In it, the entire variable you're accessing is loaded in the context. So if it defines a (.next) method, and your scope also has a (.next) method, the .next from the object is used!</span>

          <BR/>
          <BR/>
          <BR/>
          <BR/>

          The Ray programming language is also pretty lenient in it's omittance of parenthesis and allowance for spaces as punctuation.<BR/>

          After a superposed variable, you can omit parenthesis by using a space to go straight to its type or call any other method on it:
          <CodeBlock>
            A | B : String<BR/>
            A | B .method<BR/>
            A | B {'{'}length == 2{'}'}
          </CodeBlock>

          You can omit the use of (.) in favor for a space, as is usually already the case for special character operators, but in Ray you can also do this with any property:

          <CodeBlock>
            "A".lowercase<BR/>
            "A" lowercase
          </CodeBlock>

          With those two things we can choose between these sorts of syntax, whichever one seems clearer to you:
          <CodeBlock>
            (0 -{'>'} +2) {'{'}{'<'} 10{'}'}.for(i ={'>'} /* */)<BR/>
            (0 -{'>'} +2) {'{'}{'<'} 10{'}'}.for i ={'>'} /* */<BR/>
            (0 -{'>'} +2) {'{'}{'<'} 10{'}'} for i ={'>'} /* */
          </CodeBlock>

           There is also the (--) operator which wraps the whole line before it.
          <CodeBlock>
            1, 2 -- .map(+1) // 2, 3
          </CodeBlock>
          Additionally it can also be used after newlines and with if statements which optionally wrap the line.
          <CodeBlock>
            IPv6 := class {'{'}<BR/>
            <></>  as (== String) ={'>'} this<BR/>
            <></>    -- .embed_ipv4 if is "::ffff:0.0.0.0/96"<BR/>
            <></>    -- .embed_ipv4 if is "64:ff9b::/96"<BR/>
            <></>    .compress_zeros<BR/>
            <></>    .lowercase<BR/>
            {'}'}
          </CodeBlock>

          Then there is the (~~) operator, which does the exact same thing, but returns the original thing you call the successive functions on. Which is useful for creating one-liners like:
          <CodeBlock>
            mac_address: Binary₄₈ =<BR/>
            <></>  secure Binary₄₇.random ~~ .[6].push_after(1)
          </CodeBlock>
          Multiple expressions on a single line using (;) as typical.
          <CodeBlock>
            a := 1; b := 2
          </CodeBlock>
          A line can also continue the one above it. Either because it starts with an operator, because the line above ends with one, or because it starts with a (.):
          <CodeBlock>
            value := 5<BR/>
            <></>  + 3<BR/>
            <></>  + 2 // 10<BR/>
            <BR/>
            total := first +<BR/>
            <></>  second<BR/>
            <BR/>
            obj<BR/>
            <></>  .first<BR/>
            <></>  .second
          </CodeBlock>
        </Section>
        <Section head={<span className="bp5-text-disabled">§4.2 Transactions & Reversibility</span>}>
          
        </Section>
        <Section head="§4.3 Undecidability & Assumptions">
        
          <CodeBlock>
            if assume graph.last {'{'}<BR/>
            <></>  A()<BR/>
            {'}'} else assume {'{'}<BR/>
            <></>  B()<BR/>
            {'}'}
          </CodeBlock>
          
        </Section>
        <Section head="§4.4 Program Types">
          
          <CodeBlock>
            Terminating := Program{'{'}∀path is .paths: path.length {'<'} ∞{'}'}<BR/>
            increment: Terminating (x) ={'>'} x + 1
          </CodeBlock>

          <CodeBlock>
            f.effects<BR/>
            Pure := Program{'{'}.effects.empty{'}'}<BR/>
            g: Program{'{'}effects ⊆ @local{'}'}
          </CodeBlock>

          <CodeBlock>
            f(?) // f over every possible input
          </CodeBlock>
          
          <CodeBlock>
            fast: Program{'{'}O: Compiler.default{'}'} = f**<BR/>
            slow: Program{'{'}O: Compiler.none{'}'} = f**
          </CodeBlock>
          
        </Section>
        <Section head={<span className="bp5-text-disabled">§4.5 Optimizations</span>}>
       
        </Section>
        <Section head="§4.6 Probability">
          Since we're working with superposed values already, a natural extension of the concept is to that of probabilities. Where by default, if we'd have some superposed values OR'ed, there's a uniform probability:
          <CodeBlock>
            x = "A" | "B"<BR/>
            x#.random // "A" or "B", 50% each
          </CodeBlock>
          We can assign probabilities in two ways. Where any probabilities which aren't covered default to None, if the variable is optional. (If it isn't optional, all cases need to be covered.)
          <CodeBlock>
            x: String? = 0.2("A") | 0.5("B")<BR/>
            x: String? =<BR/>
            <></>  0.2 ={'>'} "A"<BR/>
            <></>  0.5 ={'>'} "B"
          </CodeBlock>
          Nested probabilities, are of course supported. Note that only OR's are evaluated this way, an AND isn't affected. So the second line here, is two separate probabilities, both evaluated:
          <CodeBlock>
            0.5(0.5("A") | 0.5("B")) | "C"<BR/>
            0.5("A") & 0.5(0.3("B") | 0.7("C"))
          </CodeBlock>
          And calling a function with them, keeps the probabilities around:
          <CodeBlock>
            n (== "A") ={'>'} 1<BR/>
            n (== "B") ={'>'} 2<BR/>
            n 0.3("A") | 0.7("B") // 0.3(1) | 0.7(2)
          </CodeBlock>
        </Section>
        <Section head="§4.7 Choice">
          While randomization is a useful abstraction, sometimes you might want a slightly different concept. Which is where choice comes in. To flag that a required value can be chosen arbitrarily (by the runtime or even the Player).<BR/>

          Unlike a random variable which can't be picked uniformly for infinitely generating structures, choice works just fine: There can be a preference or tendency for a certain kind of object. Choice is simply saying: we don't care about this information.<BR/>

          We can use it in filters:
          <CodeBlock>
            [1, 2, 3].map{'{'}choose 1{'}'}(*10) // [10, 2, 3] | [1, 20, 3] | [1, 2, 30]<BR/>
            <BR/>
            Number{'{'}choose 5{'}'}
          </CodeBlock>
          Call it directly:
          <CodeBlock>
            choose 1 Number<BR/>
            choose 50% ("A" | "B" | "C" | "D")
          </CodeBlock>
          Or pass it to any function which will fill the type automatically (the choice having to disambiguate where necessary).
          <CodeBlock>
            func (a: String, b: Number[], c: String) ={'>'} a<BR/>
            func(choose, choose) // Choose two variables, the second can be a Number[] or a String
          </CodeBlock>

          Note that choose, uses the (@==) operator, so you might expect that if a variable is used more than once, it can only get chosen once. But that is not the default behavior, it does use (@==), but each location the variable finds itself in, is separately equipped with a Ray (forming a new composed variable). Meaning where it is in the structure. And that structure, is not the same in both locations, and thus the two variables are differentiated as separate, and can be chosen separately.

          {/* TODO Should be var @ * to edit it everywhere explicitly? */}

          <CodeBlock>
            var = 2<BR/>
            [1, var, var].map{'{'}choose 1{'}'}(*10) // [10, 2, 2] | [1, 20, 20]<BR/>
            var = 2<BR/>
            [1, var, var].map{'{'}choose 2{'}'}(*10) // [10, 20, 20] | [1, 200, 200]
          </CodeBlock>

          An example of where (choose) is used, is in a function defined on Iterable, the (unordered) function. Which says: I don't care about the order, or even what kind of structure yields the values, I just want it to yield them.
          <CodeBlock>
            Iterable := class {'{'}<BR/>
            <></>  unordered ={'>'} choose Iterable{'{'}.every(this.contains(.)) && .count == count{'}'}<BR/>
            {'}'}
          </CodeBlock>

          Which can be useful because certain compiler optimizations might work when order doesn't matter.<BR/>

          We can also force a player to make that arbitrary choice:
          <CodeBlock>
            @me.choose String
          </CodeBlock>
        </Section>
        <Section head="§4.8 Concurrency">
          
          <CodeBlock>
            x = 0<BR/>
            branch {'{'}<BR/>
            <></>  x = 1<BR/>
            {'}'}<BR/>
            branch {'{'}<BR/>
            <></>  x = 2<BR/>
            {'}'}<BR/>
            x // 1 | 2
          </CodeBlock>
          
          <CodeBlock>
            A\ branch {'{'}<BR/>
            <></>  pending count := graph.count<BR/>
            {'}'}<BR/>
            while A {'{'}<BR/>
            <></>  print(count @ A)<BR/>
            {'}'}
          </CodeBlock>
          <CodeBlock>
            &# // the branches running here
          </CodeBlock>
        
        </Section>
        <Section head="§4.9 Units">
          There's support for all kinds of units in the language:
          <CodeBlock>
            1m + 50cm // 1.5 m<BR/>
            1.5 m<BR/>
            3 GB/s<BR/>
            2/10m<BR/>
            25.years<BR/>
            1k // 1000
          </CodeBlock>
          They can be normalized or structured after one another if of the same type.
          <CodeBlock>
            1d 10h 10m 30s<BR/>
            10000000s as days hours minutes seconds // 115d 17h 46m 40s
          </CodeBlock>
          Some are ambiguous and thus resolved through further type restrictions:
          <CodeBlock>
            8m // 8 meter | 8 minute<BR/>
            d: Quantity.Temporal = 8m // 8 minute
          </CodeBlock>

          We can for instance also get the number type from a particular unit this way:
          <CodeBlock>
            4 B as Binary // Binary₃₂
          </CodeBlock>

          Also there are things for noting time, which are just Time instances with the date as an (unknown) superposition:
          <CodeBlock>
            12:00 == 12 hours<BR/>
            12:00:30 == 12 hours 30 seconds
          </CodeBlock>
          You can access specific calendar years like this
          <CodeBlock>
            February.days with Time.YEAR = 2024 // 29
          </CodeBlock>
        </Section>
      </Section>
      <Section head="§5. Playerfacing">
        <Section head="§5.1 Error Handling">
          
          <CodeBlock>
            ERROR@Path `there is no path from a to b`<BR/>
            FATAL@Disk `the disk is full`<BR/>
            ERROR `something went wrong`
          </CodeBlock>
         
          <BR/>

          <CodeBlock>
            f() $ // pass the error up<BR/>
            f() $ DEFAULT // on error, the call is DEFAULT<BR/>
            f() $ None<BR/>
            f() $ return X // on error, return X from this function<BR/>
            f() $ ERROR[kind] `Failed: {'{'}.{'}'}` // wrap it, and raise it again<BR/>
            f() $? // None on error (and not fatal)<BR/>
            f() $? DEFAULT // the same as: f() $? ?? DEFAULT<BR/>
            f() $! // escalate: any error is fatal<BR/>
            f() $?! // catch even a fatal one
          </CodeBlock>
         
          <CodeBlock>
            f() $ {'{'}<BR/>
            <></>  print(.)<BR/>
            {'}'}
          </CodeBlock>

          <CodeBlock>
            f()<BR/>
            <></>  $specific.error return X<BR/>
            <></>  $a.error | $b.error return Y
          </CodeBlock>

        </Section>
        <Section head={<span className="bp5-text-disabled">§5.2 Syntax Highlighting</span>}>
          
        </Section>
        <Section head={<span className="bp5-text-disabled">§5.3 Theorem Proving</span>}>
          
        </Section>
        <Section head={<span className="bp5-text-disabled">§5.4 Geometry</span>}>

        </Section>
        <Section head={<span className="bp5-text-disabled">§5.5 UI</span>}>
         
        </Section>
      </Section>
      <Section head="§6. The v0 Runtime & Compiler">
        <Section head="§6.1 Self-modifying Types">
          In order to understand the runtime, we must first extend the fundamentals with one more concept; a further generalization of types: self-modifying types.
          <BR/>
          While dependent types are incredibly useful, in both looking ahead or behind in a pattern, there is one thing that they typically can't do. Which is to express a pattern which arbitrarily modifies itself.
          <BR/>
          The idea is simple enough to understand: Something is found in the pattern, which changes the pattern arbitrarily: How should one interpret what happens next?; Should you reinterpret the whole thing? Should you only reinterpret what comes next? That's the question we explore in this section.
          <BR/>
          <span className="bp5-text-muted" style={{textAlign: 'left'}}>
            This concept is pretty general and can be applied to everything (like for instance our self-modifying functions which alter its own control-flow). In the context of languages, this self-modifying behavior is known as an <Reference is="reference" index={referenceCounter()} reference={{title: "Adaptive grammar", link: "https://en.wikipedia.org/wiki/Adaptive_grammar"}} simple inline />. And I'm here equivalencing the meaning of a pattern/type/grammar.
          </span>
          <BR/>
          The Ray programming language uses such an adaptive grammar (or self-modifying type), and usual type matching also supports it!<BR/>
          Throughout the language you might find definitions for additional syntax like:
          <CodeBlock>
            `An example` // Can also be used in front of definitions<BR/>
            <BR/>
            `{'{'}string: String{'}'}` ={'>'} string<BR/>
            <BR/>
            `An example` // Valid syntax
          </CodeBlock>
          Let's get started on the definition of expressions in the language to understand how that works:
         
        </Section>
      </Section>
      <Section head="§7 Examples">
        <Section head="§7.1 Chat through Version Control">
          <CodeBlock>
            Channel := Program + History<BR/>
            Chat := Channel{'{'}Pure & Terminating{'}'}<BR/>
            <BR/>
            room := Chat()<BR/>
            room |= Program(code: {'{'} "hi" {'}'})<BR/>
            room |= Program(code: {'{'} while true {'{'} {'}'} {'}'}) // refused: it doesn't terminate
          </CodeBlock>
        </Section>
        <Section head={<span className="bp5-text-disabled">§7.2 Hot-reloadable HTML website</span>}>

        </Section>

      </Section>
    </Arc>

    <Arc head={<span className="bp5-text-disabled">B. The Ether (Planned for 2027)</span>}>
    </Arc>
    <Arc head={<span className="bp5-text-disabled">C. Ether Library Project (Planned for 2028)</span>}>
    </Arc>
    <Arc head={<span className="bp5-text-disabled">D. Physics & Game Engine (Planned for 2029)</span>}>
    </Arc>
    <Arc head={<span className="bp5-text-disabled">Wrapping up</span>}>
    </Arc>
  </Post>
}

export default Almanac;