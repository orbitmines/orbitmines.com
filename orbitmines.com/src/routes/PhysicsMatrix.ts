/** Physics against the three theories (generated from the editor's laws list, session/Laws.ts, plus ideas the list has no test for).
 * cells: what it probably is in G, G^XOR, G^XOR^2 ('' = as the theory before, '-' = nothing there); state: the law's last recorded verdict, or 'idea'. */
export type MatrixRow = { area: string, id: string, name: string, world: string, cells: [string, string, string], state: [string, string, string], says: [string, string, string] }
export const MATRIX: MatrixRow[] = [
 {
  "area": "standard model",
  "id": "",
  "name": "electron",
  "world": "charge −1, mass 0.511 MeV, spin ½",
  "cells": [
   "-",
   "-",
   "The cloud round a nucleus, not a body: charge spread over many closed ways."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "muon",
  "world": "a heavier electron, 105.7 MeV, lives 2.2 μs",
  "cells": [
   "-",
   "-",
   "A heavier sub-cycle of the electron's kind, unwinding to the lighter one."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "tau",
  "world": "the heaviest lepton, 1777 MeV",
  "cells": [
   "-",
   "-",
   "The third such sub-cycle."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "electron neutrino",
  "world": "neutral, nearly massless, left-handed only",
  "cells": [
   "A sub-cycle that hardly turns: almost no mass, no sign.",
   "",
   "Neutral, steered by nothing."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "muon and tau neutrinos",
  "world": "two more neutral flavours",
  "cells": [
   "Two more sub-cycles, turning into each other slowly.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "up quark",
  "world": "charge +2/3, about 2 MeV",
  "cells": [
   "-",
   "-",
   "A share of a closed space's charge, never alone."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "down quark",
  "world": "charge −1/3, about 5 MeV",
  "cells": [
   "-",
   "-",
   "The other share."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "strange, charm, bottom, top",
  "world": "heavier quark copies, the top at 173 GeV",
  "cells": [
   "-",
   "-",
   "Heavier sub-cycles of the two shares."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "photon",
  "world": "massless, spin 1, carries electromagnetism",
  "cells": [
   "A packet of rays at c.",
   "A signed packet.",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "gluon",
  "world": "massless, carries colour, confines quarks",
  "cells": [
   "-",
   "-",
   "Folds held between the shares inside one closed space."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "W and Z bosons",
  "world": "80 and 91 GeV, carry the weak force",
  "cells": [
   "-",
   "-",
   "Probably short-lived regions made when one closed space turns into another."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "Higgs boson",
  "world": "125 GeV, gives the others mass",
  "cells": [
   "The vacuum's settled churn, which every turning region turns against: mass as resistance to the vacuum.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "graviton",
  "world": "spin 2, not seen",
  "cells": [
   "None needed: gravity is held space, not a particle.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "three generations",
  "world": "each family heavier, same charges",
  "cells": [
   "-",
   "-",
   "Three lasting sub-cycles of each kind, and no fourth."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "colour, three charges",
  "world": "quarks carry red, green, blue",
  "cells": [
   "-",
   "-",
   "Probably which of three ways a share sits on in its closed space."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "gauge group SU(3)×SU(2)×U(1)",
  "world": "the symmetries of the forces",
  "cells": [
   "The lattice's ways all alike.",
   "U(1): sign flipped everywhere at once.",
   "The rest from how charge shares rotate inside a closed space."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "electroweak unification",
  "world": "EM and weak are one above ~100 GeV",
  "cells": [
   "-",
   "-",
   "At high churn steering and turning into another kind are one rule."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "spontaneous symmetry breaking",
  "world": "the vacuum picks one state",
  "cells": [
   "The settled vacuum is one of many it could settle to.",
   "A settled sign pattern.",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "CKM mixing",
  "world": "quark kinds mix by fixed angles",
  "cells": [
   "-",
   "-",
   "Sub-cycles of one kind sharing a little of another."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "PMNS mixing",
  "world": "neutrino kinds mix by large angles",
  "cells": [
   "Neutral sub-cycles sharing each other strongly.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "neutrino masses",
  "world": "tiny but not zero",
  "cells": [
   "Sub-cycles that turn very little.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "chirality",
  "world": "the weak force sees only left-handed particles",
  "cells": [
   "-",
   "-",
   "A rule acting on one handedness of sub-cycle only."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "anomaly cancellation",
  "world": "charges in a family sum so the theory is consistent",
  "cells": [
   "-",
   "-",
   "A closed space's shares summing to a whole charge."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "asymptotic freedom",
  "world": "quarks act free at short distance",
  "cells": [
   "-",
   "-",
   "Shares inside a closed space barely folded with each other up close."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "hadrons",
  "world": "protons, neutrons, pions, ...",
  "cells": [
   "-",
   "-",
   "Closed spaces with their shares inside."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "proton",
  "world": "uud, 938 MeV, stable",
  "cells": [
   "-",
   "-",
   "A closed space that never opens, with charge +1."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "neutron",
  "world": "udd, 940 MeV, decays alone in 15 min",
  "cells": [
   "-",
   "-",
   "A neutral closed space, stable only inside a nucleus."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "pion",
  "world": "the lightest meson, carries the nuclear force",
  "cells": [
   "-",
   "-",
   "A fold shared between two closed spaces."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "quark-gluon plasma",
  "world": "free quarks at 2 trillion K",
  "cells": [
   "-",
   "-",
   "Closed spaces melted by churn."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "running couplings",
  "world": "forces change strength with energy",
  "cells": [
   "How much churn a probe sees depends on how close it gets.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "vacuum polarisation",
  "world": "the vacuum screens a charge a little",
  "cells": [
   "-",
   "The vacuum's pairs leaning round a sign.",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "renormalisation",
  "world": "infinities absorbed into measured values",
  "cells": [
   "No infinities: one step, one tick, a few bits a point.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "Feynman diagrams",
  "world": "particles exchanged in lines and vertices",
  "cells": [
   "Rays on lines, meetings at points: the rules are already a diagram.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "pair production by light",
  "world": "a photon near a nucleus makes e⁺e⁻",
  "cells": [
   "Creation lights a line both ways.",
   "One + and one −.",
   "Opposite charges."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "standard model",
  "id": "",
  "name": "annihilation to light",
  "world": "e⁺e⁻ → two photons",
  "cells": [
   "Two rays meeting fold their points.",
   "Opposite signs meeting.",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.spectrum",
  "name": "Three generations of quarks and leptons, gauge bosons and a Higgs…",
  "world": "three generations of quarks and leptons, gauge bosons and a Higgs at 125.20 ± 0.11 GeV; N_ν = 2.9963 ± 0.0074 (PDG 2024; ATLAS and CMS 2012; Janot & Jadach 2020). (PDG 2024; ATLAS and CMS 2012; Janot & Jadach 2020)",
  "cells": [
   "Kinds of lasting turning regions.",
   "With a sign.",
   "With a charge: probably generations as heavier sub-cycles of the same kind."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.mass-ratio",
  "name": "M_p/m_e = 1836.15267343",
  "world": "m_p/m_e = 1836.15267343(11) (CODATA 2018). (CODATA 2018)",
  "cells": [
   "-",
   "-",
   "How much more a nucleus turns than its cloud's charge."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. (no electron body; memory:electron-is-the-cloud)."
  ]
 },
 {
  "area": "particles",
  "id": "particles.charges",
  "name": "Quarks carry 2/3 and −1/3, and leptons −1",
  "world": "quarks carry 2/3 and −1/3, and leptons −1; no free fractional charge is seen (Gell-Mann 1964; Perl, Lee, Loomba 2009). (Gell-Mann 1964; Perl, Lee, Loomba 2009)",
  "cells": [
   "-",
   "-",
   "Charge labels in whole and fractional shares of a region."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.antimatter",
  "name": "Every particle has an antiparticle of equal mass and opposite charge",
  "world": "every particle has an antiparticle of equal mass and opposite charge. Antihydrogen's 1S–2S matches hydrogen to 2×10⁻¹², and p/p̄ charge-to-mass to 16 ppt (Anderson 1933; Ahmadi et al. 2018; Borchert et al. 2022). (Anderson 1933; Ahmadi et al. 2018; Borchert et al. 2022)",
  "cells": [
   "-",
   "Every region with its signs flipped runs the same rules.",
   "Charges flipped too."
  ],
  "state": [
   "not run",
   "unknown",
   "not run"
  ],
  "says": [
   "",
   "not measured as a test. Creation pairs are opposite and em.polarity holds (REPORT §1).",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.antimatter-gravity",
  "name": "Antimatter falls down",
  "world": "antimatter falls down: antihydrogen's acceleration is (0.75 ± 0.13 ± 0.16) g (ALPHA-g, Anderson et al. 2023). (ALPHA-g, Anderson et al. 2023)",
  "cells": [
   "Gravity is blind to sign: antimatter falls.",
   "",
   ""
  ],
  "state": [
   "not run",
   "partial",
   "not run"
  ],
  "says": [
   "",
   "partial. The intact closed space's pull is polarity-blind (hyd §37). Ordinary bodies are not tested.",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.cpt",
  "name": "CPT is exact",
  "world": "CPT is exact: |m(K⁰) − m(K̄⁰)|/m < 6×10⁻¹⁹ (PDG; Lüders 1954; Pauli 1955). (PDG; Lüders 1954; Pauli 1955)",
  "cells": [
   "Mirror, sign flip and running back together.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured. T alone is broken: /1 has no reverse (§10.29).",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.parity-violation",
  "name": "The weak force violates mirror symmetry maximally",
  "world": "the weak force violates mirror symmetry maximally (Lee & Yang 1956; Wu et al. 1957). (Lee & Yang 1956; Wu et al. 1957)",
  "cells": [
   "-",
   "-",
   "A steer that prefers one handedness."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.cp-violation",
  "name": "CP is violated in kaons and B mesons",
  "world": "CP is violated in kaons and B mesons; baryon asymmetry η ≈ 6.1×10⁻¹⁰ (Christenson, Cronin, Fitch, Turlay 1964; Planck 2018). (Christenson, Cronin, Fitch, Turlay 1964; Planck 2018)",
  "cells": [
   "-",
   "-",
   "A steer that isn't the same with signs flipped."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.weak",
  "name": "A weak force with G_F = 1.1663787",
  "world": "a weak force with G_F = 1.1663787(6)×10⁻⁵ GeV⁻², carried by W and Z (Fermi 1934; UA1, Arnison et al. 1983; MuLan 2013). (Fermi 1934; UA1, Arnison et al. 1983; MuLan 2013)",
  "cells": [
   "-",
   "-",
   "A rare rule that turns one kind of closed space into another."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.neutron-lifetime",
  "name": "A free neutron decays with τ = 878.4 ± 0.5 s",
  "world": "a free neutron decays with τ = 878.4 ± 0.5 s (PDG 2024). (PDG 2024)",
  "cells": [
   "-",
   "-",
   "How long a neutral closed space lasts alone."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.neutrino-oscillation",
  "name": "Neutrinos change flavour",
  "world": "neutrinos change flavour: Δm²₂₁ ≈ 7.4×10⁻⁵ eV², |Δm²₃₁| ≈ 2.5×10⁻³ eV², and m_ν < 0.45 eV (Super-Kamiokande, Fukuda et al. 1998; SNO, Ahmad et al. 2002; KATRIN 2025). (Super-Kamiokande, Fukuda et al. 1998; SNO, Ahmad et al. 2002; KATRIN 2025)",
  "cells": [
   "Sub-cycles of one kind slowly turning into another.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.baryon-number",
  "name": "Protons don't decay",
  "world": "protons don't decay: τ(p → e⁺π⁰) > 2.4×10³⁴ yr (Super-Kamiokande 2020). (Super-Kamiokande 2020)",
  "cells": [
   "-",
   "-",
   "Closed spaces never opened by the rules."
  ],
  "state": [
   "not run",
   "not run",
   "holds"
  ],
  "says": [
   "",
   "",
   "holds (intact). An intact nucleus holds jw 1440 in every seed, with and without trades (hyd §45a)."
  ]
 },
 {
  "area": "particles",
  "id": "particles.lepton-number",
  "name": "Lepton number is conserved",
  "world": "lepton number is conserved: 0νββ in ¹³⁶Xe has T½ > 2.3×10²⁶ yr, and μ → eγ < 1.5×10⁻¹³ (KamLAND-Zen 2023; MEG II 2025). (KamLAND-Zen 2023; MEG II 2025)",
  "cells": [
   "-",
   "-",
   "Clouds' charges made and taken in pairs."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.alpha",
  "name": "Α⁻¹ = 137.035999084",
  "world": "α⁻¹ = 137.035999084(21) (CODATA 2018); 137.035999166(15) from g−2 (Fan et al. 2023). (Fan et al. 2023)",
  "cells": [
   "-",
   "A number from the rules: how strongly signs pull against how fast they spread.",
   ""
  ],
  "state": [
   "not run",
   "unknown",
   "not run"
  ],
  "says": [
   "",
   "not measured. Every ratio the rules make is O(1) a tick (`loop2/research.md` \"#13\").",
   ""
  ]
 },
 {
  "area": "particles",
  "id": "particles.confinement",
  "name": "Quarks are never free, and α_s",
  "world": "quarks are never free, and α_s(M_Z) = 0.1180(9) with asymptotic freedom (Gross & Wilczek 1973; Politzer 1973; PDG). (Gross & Wilczek 1973; Politzer 1973; PDG)",
  "cells": [
   "-",
   "-",
   "Charge shares that can only be held inside one closed space."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.binding",
  "name": "Binding per nucleon peaks at ~8.79 MeV near ⁶²Ni/⁵⁶Fe, following…",
  "world": "binding per nucleon peaks at ~8.79 MeV near ⁶²Ni/⁵⁶Fe, following the semi-empirical formula (Weizsäcker 1935; Wang et al. 2021, AME2020). (Weizsäcker 1935; Wang et al. 2021, AME2020)",
  "cells": [
   "-",
   "-",
   "Closed spaces sharing folds: the more shared, the more held."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. (no binding between closed spaces, §10.33)."
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.magic-numbers",
  "name": "Nuclei are extra stable at 2, 8, 20, 28, 50, 82, 126",
  "world": "nuclei are extra stable at 2, 8, 20, 28, 50, 82, 126 (Goeppert Mayer 1949; Haxel, Jensen, Suess 1949). (Goeppert Mayer 1949; Haxel, Jensen, Suess 1949)",
  "cells": [
   "-",
   "-",
   "Closed shells of closed spaces."
  ],
  "state": [
   "not run",
   "not run",
   "unknown"
  ],
  "says": [
   "",
   "",
   "not measured. The twin gives atomic closures (2, 10, 18, 36…), not nuclear ones."
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.valley",
  "name": "Stable nuclei have N ≈ Z when light and N/Z → ~1.5 when heavy",
  "world": "stable nuclei have N ≈ Z when light and N/Z → ~1.5 when heavy (Weizsäcker 1935). (Weizsäcker 1935)",
  "cells": [
   "-",
   "-",
   "How many charged and neutral closed spaces sit together stably."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.range",
  "name": "The strong force is short-range, ~1.4 fm",
  "world": "the strong force is short-range, ~1.4 fm. Nuclei have R = r₀A^{1/3}, with r₀ ≈ 1.2 fm and saturated density .16 fm⁻³ (Yukawa 1935; Hofstadter 1956). (Yukawa 1935; Hofstadter 1956)",
  "cells": [
   "-",
   "-",
   "Folds held only between touching closed spaces."
  ],
  "state": [
   "not run",
   "not run",
   "partial"
  ],
  "says": [
   "",
   "",
   "partial / under review. The pull falls as ~R⁻³ and is polarity-blind on the field (hyd §37). With real trades it is ~12× weaker (hyd §45c). B9 needs R 8–20 in open boxes."
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.decay-law",
  "name": "Decay is exponential and memoryless, with half-lives from 10⁻²² s…",
  "world": "decay is exponential and memoryless, with half-lives from 10⁻²² s to 2×10²⁴ yr (¹²⁸Te) (Rutherford & Soddy 1902; XENON 2019 for ¹²⁴Xe at 1.8×10²² yr). (Rutherford & Soddy 1902; XENON 2019 for ¹²⁴Xe at 1.8×10²² yr)",
  "cells": [
   "A region letting go whenever the churn happens to, with no memory.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "unknown"
  ],
  "says": [
   "",
   "",
   "not measured as a law. Modes fall onto one broken attractor within 10–20 ticks, ordered by parity: 11.6σ, and it survives trades (hyd §41, §45)."
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.decay-types",
  "name": "Nuclei decay by α, β and γ",
  "world": "nuclei decay by α, β and γ (Rutherford 1899; Villard 1900; Fermi 1934). (Rutherford 1899; Villard 1900; Fermi 1934)",
  "cells": [
   "-",
   "-",
   "A nucleus sending a piece, a charge or a packet."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.geiger-nuttall",
  "name": "Α half-life falls steeply with decay energy, log τ ∝ Z/√Q",
  "world": "α half-life falls steeply with decay energy, log τ ∝ Z/√Q (Geiger & Nuttall 1911; Gamow 1928). (Geiger & Nuttall 1911; Gamow 1928)",
  "cells": [
   "-",
   "-",
   "How hard a piece's way out is."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.fission",
  "name": "Heavy nuclei split, releasing ~200 MeV",
  "world": "heavy nuclei split, releasing ~200 MeV (Hahn & Strassmann 1939; Meitner & Frisch 1939). (Hahn & Strassmann 1939; Meitner & Frisch 1939)",
  "cells": [
   "-",
   "-",
   "A large nucleus splitting along a weak fold."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed"
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.fusion",
  "name": "Light nuclei fuse, powering stars by the pp chain and CNO cycle",
  "world": "light nuclei fuse, powering stars by the pp chain and CNO cycle (Bethe 1939). (Bethe 1939)",
  "cells": [
   "-",
   "-",
   "Two nuclei pushed close enough to share folds."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. No rule moves or joins a closed space (`loop2/state.md` 27e)."
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.deuteron",
  "name": "The deuteron is the only bound two-nucleon state, with B = 2.2246 MeV",
  "world": "the deuteron is the only bound two-nucleon state, with B = 2.2246 MeV (Urey 1932; Chadwick & Goldhaber 1934). (Urey 1932; Chadwick & Goldhaber 1934)",
  "cells": [
   "-",
   "-",
   "Two closed spaces sharing one fold."
  ],
  "state": [
   "not run",
   "not run",
   "fails"
  ],
  "says": [
   "",
   "",
   "fails. They feel nothing of each other at 1% (§10.33)."
  ]
 },
 {
  "area": "nuclear",
  "id": "nuclear.isospin",
  "name": "The proton and neutron are nearly one particle",
  "world": "the proton and neutron are nearly one particle: m_n − m_p = 1.293 MeV, and mirror nuclei match (Heisenberg 1932). (Heisenberg 1932)",
  "cells": [
   "-",
   "-",
   "A closed space with and without its charge."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.degeneracy",
  "name": "Hydrogen's n-th level holds n² states, from its hidden SO",
  "world": "hydrogen's n-th level holds n² states, from its hidden SO(4) symmetry (Fock 1935; Bargmann 1936). (Fock 1935; Bargmann 1936)",
  "cells": [
   "-",
   "-",
   "n² states from every way being alike, with one hidden symmetry."
  ],
  "state": [
   "not run",
   "not run",
   "holds"
  ],
  "says": [
   "",
   "",
   "holds (shape). - The 3-sphere gives Fock's n² counting (REPORT §4). - The 600-cell's modes are 1, 4, 9, 16, 25, 36, 9, 16, 4 (`loop2/state.md` 27). - The field follows the rays' ladder with the loop closure (REPORT §4)."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.madelung",
  "name": "Subshells fill in n + l order, then n",
  "world": "subshells fill in n + l order, then n (Madelung 1936; Klechkowski 1962). (Madelung 1936; Klechkowski 1962)",
  "cells": [
   "-",
   "-",
   "The order in which a nucleus's closed ways fill."
  ],
  "state": [
   "not run",
   "not run",
   "holds"
  ],
  "says": [
   "",
   "",
   "holds (shape); partial (dynamics). - The shape gives the Madelung order to 7p with zero fitted numbers (`elements/elements-report.md` §3). - The motion gives 8/8 shell ends with the uniform state read apart, which the user adopted; 6/8 counted as a state (§5). - The order inside an n + l group…"
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.exceptions",
  "name": "20 ground configurations break Madelung",
  "world": "20 ground configurations break Madelung (Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Pa, U, Np, Cm, Lr; NIST ASD, Kramida et al.). (research/catalogue.md)",
  "cells": [
   "-",
   "-",
   "Where two fillings cost nearly the same."
  ],
  "state": [
   "not run",
   "not run",
   "partial"
  ],
  "says": [
   "",
   "",
   "partial. - The 20 misses are exactly the known exceptions (`elements/elements-report.md` §3). - But the largest gaps fall after the alkaline earths, and the exception boundaries are reversed (`loop2/state.md` 27b). - Prediction: 4d/5s and 5f/6d are the fragile boundaries."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.ionization",
  "name": "First ionization energies form a sawtooth that peaks at the noble…",
  "world": "first ionization energies form a sawtooth that peaks at the noble gases (He 24.587 eV, Li 5.392 eV; NIST). (research/catalogue.md)",
  "cells": [
   "-",
   "-",
   "How hard a nucleus holds its outermost closed way."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. No cloud holds on the rules (`elements/elements-report.md` §7.1). Thomas–Fermi from Z alone, not the rules, is 41% low."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.radii",
  "name": "Atoms shrink across a period and jump at each alkali",
  "world": "atoms shrink across a period and jump at each alkali (Slater 1964; Clementi, Raimondi, Reinhardt 1967). (Slater 1964; Clementi, Raimondi, Reinhardt 1967)",
  "cells": [
   "-",
   "-",
   "How far a nucleus's cloud reaches as its charge grows."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. There is no cloud (§7.1). Thomas–Fermi, not the rules, gives inner orbitals within 2% and outer ones 27% large."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.bohr-radius",
  "name": "Hydrogen's size is set by a₀ = 0.529 Å, with ⟨r⟩₁ₛ = 1.5 a₀",
  "world": "hydrogen's size is set by a₀ = 0.529 Å, with ⟨r⟩₁ₛ = 1.5 a₀ (Bohr 1913). (Bohr 1913)",
  "cells": [
   "-",
   "-",
   "The size where the cloud's spreading and the nucleus's pull balance."
  ],
  "state": [
   "not run",
   "not run",
   "fails"
  ],
  "says": [
   "",
   "",
   "fails. The − halo round a broken nucleus is made by hand-back, not captured, and spreads through the box (hyd §29; `loop2/state.md`). The `pulled` prototype gives a classical Boltzmann atmosphere in 1/r (`loop2/state.md` 27)."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.spectral-lines",
  "name": "Atoms emit sharp lines",
  "world": "atoms emit sharp lines (Hα 656.28 nm), with Balmer's ratios (Balmer 1885; NIST ASD). (Balmer 1885; NIST ASD)",
  "cells": [
   "-",
   "-",
   "Packets sent as the cloud changes shape."
  ],
  "state": [
   "not run",
   "not run",
   "fails"
  ],
  "says": [
   "",
   "",
   "fails. A broken nucleus emits no rung-dependent period (hyd §36.1, B3). There are no lines, only a red trickle (`loop2/state.md` round 8). A dim emitter's gaps are random (§10.1)."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.fine-structure",
  "name": "Levels split by α²",
  "world": "levels split by α² (2p₃/₂ − 2p₁/₂ = 10.97 GHz in H) (Sommerfeld 1916; Dirac 1928). (Sommerfeld 1916; Dirac 1928)",
  "cells": [
   "-",
   "-",
   "A cloud's sub-cycle turning with its motion."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.hyperfine",
  "name": "The 21 cm line is 1420.405751768 MHz",
  "world": "the 21 cm line is 1420.405751768 MHz (Hellwig et al. 1970). (Hellwig et al. 1970)",
  "cells": [
   "-",
   "-",
   "The nucleus's sub-cycle and the cloud's turning together."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.selection-rules",
  "name": "Dipole transitions have Δl = ±1, with parity changing",
  "world": "dipole transitions have Δl = ±1, with parity changing (Laporte 1924). (Laporte 1924)",
  "cells": [
   "-",
   "-",
   "A packet takes one step of turning: Δl = ±1."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. (needs levels and lines)."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.lifetimes",
  "name": "Excited states decay spontaneously",
  "world": "excited states decay spontaneously; H 2p → 1s has τ = 1.596 ns (Einstein 1917). (Einstein 1917)",
  "cells": [
   "-",
   "-",
   "How fast a cloud's shape dies into a lower one."
  ],
  "state": [
   "not run",
   "not run",
   "partial"
  ],
  "says": [
   "",
   "",
   "partial. A raised nucleus stays raised (REPORT §4, \"+ on its own ways lifts it higher, and it stays\"), so it has no spontaneous decay. Broken modes fall onto an attractor in 10–20 ticks (hyd §45a)."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.zeeman",
  "name": "A magnetic field splits lines into triplets, ΔE = μ_B B m",
  "world": "a magnetic field splits lines into triplets, ΔE = μ_B B m (Zeeman 1897). (Zeeman 1897)",
  "cells": [
   "-",
   "-",
   "An outside steer splitting each m."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.stark",
  "name": "An electric field splits and shifts levels",
  "world": "an electric field splits and shifts levels; hydrogen n = 2 splits linearly by 3ea₀E (Stark 1913). (Stark 1913)",
  "cells": [
   "-",
   "-",
   "An outside sign surplus tilting the cloud."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. (needs levels)."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.moseley",
  "name": "√ν",
  "world": "√ν(Kα) ∝ Z − 1 (Moseley 1913). (Moseley 1913)",
  "cells": [
   "-",
   "-",
   "Inner closed ways scaling with the nucleus's charge."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. The shape has no Z and no repulsion (`loop2/ideas-ledger.md` B5; `loop2/critic-round11.md` B7)."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.hund",
  "name": "A partly filled subshell takes maximum multiplicity",
  "world": "a partly filled subshell takes maximum multiplicity (Hund 1925). (Hund 1925)",
  "cells": [
   "-",
   "-",
   "Closed ways filling alike sub-cycles first."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. Sheets are shells, not spin, and it is anti-Hund if forced (`loop2/ideas-ledger.md` B5)."
  ]
 },
 {
  "area": "atoms",
  "id": "atoms.helium",
  "name": "Helium's ground state binds 79.005 eV in all, and its first…",
  "world": "helium's ground state binds 79.005 eV in all, and its first ionization is 24.587 eV (Hylleraas 1929; NIST). (Hylleraas 1929; NIST)",
  "cells": [
   "-",
   "-",
   "Two charges sharing one cloud."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. (no cloud holds)."
  ]
 },
 {
  "area": "chemistry",
  "id": "chemistry.h2",
  "name": "Two hydrogen atoms bond",
  "world": "two hydrogen atoms bond: r_e = 0.741 Å, D₀ = 36118.0696 cm⁻¹ (4.478 eV) (Heitler & London 1927; Hölsch et al. 2019). (Heitler & London 1927; Hölsch et al. 2019)",
  "cells": [
   "-",
   "-",
   "Two nuclei's clouds sharing closed ways."
  ],
  "state": [
   "not run",
   "not run",
   "fails"
  ],
  "says": [
   "",
   "",
   "fails so far. Two held closed spaces feel nothing of each other at 1% (§10.33)."
  ]
 },
 {
  "area": "chemistry",
  "id": "chemistry.valence",
  "name": "Atoms bond in fixed numbers",
  "world": "atoms bond in fixed numbers (H 1, O 2, N 3, C 4) (Frankland 1852; Lewis 1916). (Frankland 1852; Lewis 1916)",
  "cells": [
   "-",
   "-",
   "How many closed ways a nucleus has left open."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed"
  ]
 },
 {
  "area": "chemistry",
  "id": "chemistry.bond-angles",
  "name": "H₂O is bent at 104.5°, NH₃ at 106.7°, CH₄ at 109.47°",
  "world": "H₂O is bent at 104.5°, NH₃ at 106.7°, CH₄ at 109.47° (Gillespie & Nyholm 1957). (Gillespie & Nyholm 1957)",
  "cells": [
   "-",
   "-",
   "Open ways set apart as far as the lattice of ways allows."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed"
  ]
 },
 {
  "area": "chemistry",
  "id": "chemistry.ionic",
  "name": "Ions bind in lattices",
  "world": "ions bind in lattices; NaCl's lattice energy is 787 kJ/mol (Born & Landé 1918). (Born & Landé 1918)",
  "cells": [
   "-",
   "-",
   "One nucleus taking another's closed way, then the two charges pulling."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. em.signs fails, since like and unlike both attract."
  ]
 },
 {
  "area": "chemistry",
  "id": "chemistry.van-der-waals",
  "name": "Neutral atoms attract as −C₆/r⁶",
  "world": "neutral atoms attract as −C₆/r⁶ (London 1930). (London 1930)",
  "cells": [
   "-",
   "Two neutral clouds' sign patterns lining up.",
   ""
  ],
  "state": [
   "not run",
   "unknown",
   "not run"
  ],
  "says": [
   "",
   "not measured. The short-range alternation between plates at g ≤ 4 is the nearest result (§10.9).",
   ""
  ]
 },
 {
  "area": "chemistry",
  "id": "chemistry.chirality",
  "name": "Mirror molecules have identical energies",
  "world": "mirror molecules have identical energies (up to tiny weak-force effects), and life uses one hand (Pasteur 1848; van 't Hoff 1874; Le Bel 1874). (Pasteur 1848; van 't Hoff 1874; Le Bel 1874)",
  "cells": [
   "Mirror images of a body run the same rules.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured",
   "",
   ""
  ]
 },
 {
  "area": "chemistry",
  "id": "chemistry.electronegativity",
  "name": "Atoms pull bonding electrons by a periodic scale",
  "world": "atoms pull bonding electrons by a periodic scale (F highest) (Pauling 1932). (Pauling 1932)",
  "cells": [
   "-",
   "-",
   "How strongly a nucleus steers a shared way."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed"
  ]
 },
 {
  "area": "chemistry",
  "id": "chemistry.arrhenius",
  "name": "Reaction rates follow k = A e^{−E_a/kT}",
  "world": "reaction rates follow k = A e^{−E_a/kT} (Arrhenius 1889). (Arrhenius 1889)",
  "cells": [
   "A rearrangement needing enough churn at once.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.coulomb",
  "name": "Coulomb: inverse square between charges",
  "world": "F = k q₁q₂/r²; the photon’s mass < 10⁻⁵⁴ kg (Williams, Faller, Hill 1971)",
  "cells": [
   "-",
   "A sender's surplus of one sign, crossing every shell alike: polarity flux as 1/r².",
   "The same with charge labels: only charged rays count."
  ],
  "state": [
   "not run",
   "partial",
   "partial"
  ],
  "says": [
   "",
   "polarity is an unscreened 1/r on the field",
   "Coulomb’s odd part read on the rays"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.signs",
  "name": "Like charges repel, unlike attract",
  "world": "by sign alone, at every distance (Coulomb 1785)",
  "cells": [
   "-",
   "Opposite rays annihilate and fold (draw together), alike rays turn back (push apart).",
   "Charged rays steer towards opposite charge."
  ],
  "state": [
   "not run",
   "unknown",
   "partial"
  ],
  "says": [
   "",
   "read at R ≤ 8 in box 24, inside the near zone where a pull's sign depends on direction (research/test-audit.md, kit finding 5): not settled (the critic, 2026-12-28)",
   "the field's odd part, (like − unlike)/2, has Coulomb's sign at R 10, 14 and 20 (3.05e-6, 1.97e-6, 1.20e-6), falling as R^−1.35; the even part, 100-300 times it and growing with R in a fixed box, is a box term, and is what read as \"both attract\". Bright bodies (b .1), rays unresolved (the critic's test-accuracy.md W3, the researcher agreeing, 2026-12-28)"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.charge",
  "name": "Charge is conserved",
  "world": "no violation seen: τ(e → νγ) > 6.6×10²⁸ yr (Borexino 2015)",
  "cells": [
   "-",
   "Signs made in opposite pairs and taken in opposite pairs: the total is kept exactly.",
   "Charge is a region's imbalance; polarity is exact and neither sign's count grows."
  ],
  "state": [
   "not run",
   "not run",
   "holds"
  ],
  "says": [
   "",
   "",
   "charge kept by every rule, on the rays exactly"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.polarity",
  "name": "What is made in pairs adds to nothing",
  "world": "pair creation and annihilation keep every charge (Dirac 1931; Anderson 1933)",
  "cells": [
   "-",
   "Creation lights a line as one + and one −.",
   ""
  ],
  "state": [
   "not run",
   "holds",
   "not run"
  ],
  "says": [
   "",
   "polarity conserved exactly on both levels under the coin-flip dark landing",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.light",
  "name": "Light: a transverse wave at c",
  "world": "Maxwell’s equations in vacuum (Maxwell 1865; Hertz 1887)",
  "cells": [
   "A packet of rays with vacuum between, moving at c.",
   "A signed packet: its sign pattern across the line is the transverse part.",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "no propagating mode: the vacuum’s response is damped",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.magnetism",
  "name": "Moving charge makes magnetism",
  "world": "currents attract or repel; F = q v × B (Ampère, Lorentz) (Ampère 1820; Lorentz 1895)",
  "cells": [
   "-",
   "A moving sender's signs arrive tilted along its motion.",
   "Moving charge: charged rays steering as they pass."
  ],
  "state": [
   "not run",
   "not run",
   "unknown"
  ],
  "says": [
   "",
   "",
   "currents not measured (listed missing by critic round 11)"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.quantized",
  "name": "Charge comes in units",
  "world": "every charge is a whole multiple of e (Millikan 1913)",
  "cells": [
   "-",
   "A sign is a whole ray: charge comes in rays.",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "unknown"
  ],
  "says": [
   "",
   "",
   "a ray carries ±1, but what a body holds is not yet read as whole units"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.radiation-pressure",
  "name": "Light pushes",
  "world": "light carries momentum E/c (Lebedev 1901; Nichols, Hull 1903)",
  "cells": [
   "A packet's heading taken by the body it reaches.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.refraction",
  "name": "Refraction (Snell’s law)",
  "world": "n₁ sin θ₁ = n₂ sin θ₂ at a boundary (Snell 1621; Descartes 1637)",
  "cells": [
   "A packet slowed in held space or matter, turning at the boundary.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "/t is refraction at a point; its field forms are approximate (the rays spread headings 1.4× more under one a point)",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.energy-frequency",
  "name": "Light’s energy goes with its frequency (E = hν)",
  "world": "one quantum carries hν (Planck 1900; Einstein 1905)",
  "cells": [
   "A packet's energy as how often its rays come: spacing by energy.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "the self-push per unit pull is ordered by the spectral slope (the dose test)",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.unscreened",
  "name": "The field of a charge reaches without limit",
  "world": "the field of a charge reaches without limit (a massless photon): m_γ < 10⁻¹⁸ eV (PDG; Ryutov 2007). (PDG; Ryutov 2007)",
  "cells": [
   "-",
   "A sender's sign surplus is not taken by the vacuum: opposite pairs cancel, so the surplus is kept.",
   ""
  ],
  "state": [
   "not run",
   "holds",
   "not run"
  ],
  "says": [
   "",
   "holds (polarity). The flux is constant through every shell to r 13, with p ∝ 1/r grounded at the open ends. Screening is withdrawn everywhere (§10.4; `loop2/state.md` Audit). Under merge or bounce landings it is massive (`loop2/state.md`).",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.hierarchy",
  "name": "Electric repulsion between two protons is 1.24×10³⁶ times their…",
  "world": "electric repulsion between two protons is 1.24×10³⁶ times their gravity (CODATA). (research/catalogue.md)",
  "cells": [
   "-",
   "A sign's surplus counts every ray; held space only a share of what turns.",
   ""
  ],
  "state": [
   "not run",
   "unknown",
   "not run"
  ],
  "says": [
   "",
   "unsupported: the ratio ~0.06–0.1 divided the odd part by the even part, which is the box term, not gravity (the critic's test-accuracy.md W3, 2026-12-28). That nothing in the rules sets a 10³⁶ may still stand, but it is not measured: to be read as the odd force over the measured pull between the same two bodies at one R",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.superposition",
  "name": "Electromagnetic fields superpose linearly in vacuum",
  "world": "electromagnetic fields superpose linearly in vacuum. Light-by-light scattering appears only at QED order (ATLAS 2017). (ATLAS 2017)",
  "cells": [
   "Packets cross through each other.",
   "Signs add.",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "partial. On the field the mean is not additive: it is a weak nonlinearity, I₃ ≈ I₂²/P (§10.42).",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.lorentz-force",
  "name": "F = qv × B, which turns a moving charge and does no work",
  "world": "F = qv × B, which turns a moving charge and does no work (Lorentz 1895). (Lorentz 1895)",
  "cells": [
   "-",
   "-",
   "Charged rays steering a moving charge sideways, onto free lines only."
  ],
  "state": [
   "not run",
   "not run",
   "partial"
  ],
  "says": [
   "",
   "",
   "partial. |h| is kept and the rotation averages to zero, with no bias along the charges or the motion (§10.44). Steering breaks Σheading per event (§10.40)."
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.induction",
  "name": "A changing flux induces an opposing EMF",
  "world": "a changing flux induces an opposing EMF (Faraday 1831; Lenz 1834). (Faraday 1831; Lenz 1834)",
  "cells": [
   "-",
   "-",
   "A changing steer round a loop of charged rays."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.nondispersion",
  "name": "Light in vacuum has one speed at every energy",
  "world": "light in vacuum has one speed at every energy: E_QG,1 > 1.2 E_Planck (Fermi GRB 090510, Abdo et al. 2009). (Fermi GRB 090510, Abdo et al. 2009)",
  "cells": [
   "Every packet at one step a tick, whatever its spacing.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails as measured. Dense beams drift at 0.18 c (0.26 under own-ways) and sparse ones at ~0.02 c, so the mean speed depends on energy (`loop2/state.md` Audit, §10.1).",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.vacuum-screening",
  "name": "A charged vacuum does not screen",
  "world": "a plasma screens a charge as e^{−r/λ_D}; the real vacuum only runs α, from 1/137.036 to 1/127.95 at M_Z (Debye & Hückel 1923; Uehling 1935; PDG 2024)",
  "cells": [
   "-",
   "-",
   "Charged vacuum rays annihilating on neutral ones of opposite polarity."
  ],
  "state": [
   "not run",
   "not run",
   "unknown"
  ],
  "says": [
   "",
   "",
   "not measured: §10.4 has polarity unscreened under XOR; charge under XOR+XOR not read"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.radiation",
  "name": "An accelerated charge radiates P = q²a²/",
  "world": "an accelerated charge radiates P = q²a²/(6πε₀c³), with a 1/R far field (Larmor 1897; Hertz 1888). (Larmor 1897; Hertz 1888)",
  "cells": [
   "-",
   "-",
   "A charge whose heading changes sends a packet."
  ],
  "state": [
   "not run",
   "not run",
   "unknown"
  ],
  "says": [
   "",
   "",
   "not measured"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.polarisation",
  "name": "Light is transverse",
  "world": "light is transverse. A polariser passes cos²θ (Malus 1809; Fresnel & Arago 1819). (Malus 1809; Fresnel & Arago 1819)",
  "cells": [
   "-",
   "A packet's sign pattern across its line.",
   ""
  ],
  "state": [
   "not run",
   "not measurable",
   "not run"
  ],
  "says": [
   "",
   "not posed. (needs a rule: a polarisation label ⊥ the way; `loop2/critic-round11.md` A3).",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.reflection",
  "name": "The angle of incidence equals the angle of reflection, with…",
  "world": "the angle of incidence equals the angle of reflection, with Fresnel's coefficients (Fresnel 1823). (Fresnel 1823)",
  "cells": [
   "A packet at a wall of held space turned back by line identity.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.diffraction",
  "name": "Waves bend round edges",
  "world": "waves bend round edges. A single slit gives sinc² fringes, and a disc's shadow has a bright centre (Fresnel 1818; Arago 1818). (Fresnel 1818; Arago 1818)",
  "cells": [
   "A packet's spread round an edge under state-chosen refraction.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "on G's field two slits give exactly the sum of two singles, to 0.2–2.3% (§10.17): intensities add, with no amplitude to cancel, so no interference. The one route in the rules that can cancel is XOR's /M.1 (opposite polarities annihilate), on the rays, with an alternating-polarity train through two slits: untested (the critic's test-accuracy.md W29, 2026-12-28)",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.two-slit",
  "name": "Two slits make fringes",
  "world": "two slits give dark bands where the paths differ by half a wavelength, y_n = (n + ½)λL/d (Young 1804); single particles too (Jönsson 1961; Tonomura et al. 1989) (Young 1804; Jönsson 1961; Tonomura et al. 1989)",
  "cells": [
   "Two packets' paths meeting at a point and adding there.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.aharonov-bohm",
  "name": "An enclosed flux shifts interference with no local field",
  "world": "an enclosed flux shifts interference with no local field (Aharonov & Bohm 1959; Tonomura et al. 1986). (Aharonov & Bohm 1959; Tonomura et al. 1986)",
  "cells": [
   "-",
   "-",
   "A loop of charge round a region changes what paths carry, not what's at them."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed"
  ]
 },
 {
  "area": "electromagnetism",
  "id": "em.monopoles",
  "name": "No magnetic monopoles have been found",
  "world": "no magnetic monopoles have been found (Cabrera 1982 candidate unconfirmed; MoEDAL 2016 onward). (Cabrera 1982 candidate unconfirmed; MoEDAL 2016 onward)",
  "cells": [
   "-",
   "-",
   "Steering has no source of its own, only charge."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed"
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "geometric optics",
  "world": "light goes in straight lines",
  "cells": [
   "A packet keeps its line through hubs.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "lenses",
  "world": "glass focuses light",
  "cells": [
   "A shaped region of held space.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "total internal reflection",
  "world": "light trapped past a critical angle",
  "cells": [
   "A packet unable to cross a boundary of held space.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "dispersion in glass",
  "world": "colours bend differently",
  "cells": [
   "Packets of different spacing slowed differently.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "polarisers, Malus's law",
  "world": "I = I₀cos²θ",
  "cells": [
   "-",
   "A filter passing one sign pattern.",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "lasers",
  "world": "stimulated emission, coherent light",
  "cells": [
   "-",
   "-",
   "Clouds sending in step with a passing packet."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "holograms",
  "world": "interference stored and replayed",
  "cells": [
   "Paths kept in a body's folds.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "Cherenkov radiation",
  "world": "faster than light in a medium",
  "cells": [
   "A charge outrunning packets slowed in matter.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "standing waves, resonance",
  "world": "modes of a cavity",
  "cells": [
   "Packets turned back by walls of held space.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "optics",
  "id": "",
  "name": "beats",
  "world": "two close tones make a slow beat",
  "cells": [
   "Two senders' packets drifting in and out of step.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.rydberg",
  "name": "Hydrogen’s spectrum (Rydberg, 1/n²)",
  "world": "Eₙ = −13.6 eV/n² (Balmer 1885; Bohr 1913)",
  "cells": [
   "-",
   "-",
   "A nucleus's sending held in the vacuum round it: levels as the cloud's slowest-dying shapes, if the vacuum takes less near the nucleus by 1/r."
  ],
  "state": [
   "not run",
   "not run",
   "fails"
  ],
  "says": [
   "",
   "",
   "the nucleus makes a sink, not a well; its rungs are evenly spaced"
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.orbitals",
  "name": "Orbital shapes (l, m)",
  "world": "(l + 1)² states to a shell, shaped as Y_lm (Schrödinger 1926)",
  "cells": [
   "-",
   "Every way treated alike, so the cloud carries each Y_lm on as itself: whole l, 2l + 1 m's.",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "partial"
  ],
  "says": [
   "",
   "",
   "isotropy gives l and m; radial nodes only near the nucleus"
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.interference",
  "name": "Interference: the double slit",
  "world": "fringes at λ = h/p, one particle at a time (Young 1802; Tonomura et al. 1989)",
  "cells": [
   "Refraction chosen by the point's own state, reversible: two paths into one point add or cancel by what they carry.",
   "Signs add and cancel along paths.",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "no interference: nothing travels as a wave",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.uncertainty",
  "name": "The uncertainty relation",
  "world": "σₓ σₚ ≥ ħ/2 (Heisenberg 1927; Kennard 1927)",
  "cells": [
   "A packet that is narrow in place is a mix of many headings; it can't be both.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.dispersion",
  "name": "A free packet spreads as ω ∝ k²",
  "world": "ω = ħk²/2m (Schrödinger) (Schrödinger 1926)",
  "cells": [
   "A packet's spreading under state-chosen refraction, as a quantum walk does: ω ∝ k² at low k.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "damped, not ω ∝ k²",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.bell",
  "name": "Bell: CHSH beyond 2",
  "world": "S up to 2√2; loophole-free violations (Aspect 1982; Hensen et al. 2015)",
  "cells": [
   "Joins between far points that are as local as neighbours; correlations through them.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "can’t exceed 2 on a lattice; across joins (two mouths) still open",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.tsirelson",
  "name": "Correlations across joins stay within 2√2",
  "world": "CHSH |S| ≤ 2√2 (Cirel'son 1980); no signalling alone allows 4 (Popescu, Rohrlich 1994) (Cirel'son 1980; Popescu, Rohrlich 1994; Hensen et al. 2015)",
  "cells": [
   "What a join can carry in a tick bounds the correlation.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.ballistic-spread",
  "name": "A free packet spreads ballistically",
  "world": "σ² = σ₀² + (ħt/2mσ₀)²: linear in t late, faster for narrower packets; lattice quantum walks too (Schrödinger 1926; Aharonov, Davidovich, Zagury 1993)",
  "cells": [
   "State-chosen refraction spreads a packet as t, not √t, like a quantum walk.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.no-signalling",
  "name": "No signalling",
  "world": "what is seen here does not depend on the setting there (Ghirardi, Rimini, Weber 1980)",
  "cells": [
   "Nothing on the graph moves more than one step a tick, joins included.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.bunching",
  "name": "Thermal light bunches (g² = 2)",
  "world": "g²(0) = 2 for thermal light, 1 for a laser (Hanbury Brown, Twiss 1956)",
  "cells": [
   "Many independent senders' packets arrive bunched.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not posed: the stored runs read the vacuum's own churn through one mode, and the vacuum is no thermal light (it is driven, §10.29; in physics the vacuum gives no clicks). To be posed with N independent dim emitters and a detector over one packet spacing (the critic's test-accuracy.md W4, 2026-12-28). The vacuum's .78 is antibunched churn (exclusion), kept under quantum.antibunching",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.exclusion",
  "name": "Exclusion and the periodic table",
  "world": "two to an orbital; noble gases at Z = 2, 10, 18, 36, 54, 86 (Pauli 1925; Madelung 1936)",
  "cells": [
   "One ray to a way: no two rays share one.",
   "",
   "Electrons as closed ways round a nucleus, one charge to a way."
  ],
  "state": [
   "not run",
   "not run",
   "partial"
  ],
  "says": [
   "",
   "",
   "a twin 3-sphere and one sign: 88 of 108 configurations, every noble gas (Rumer–Fet); spin’s 2 is put in"
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.born",
  "name": "The Born rule: no third-order interference",
  "world": "Sorkin’s κ = 0, to 10⁻² (Sorkin 1994; Sinha et al. 2010)",
  "cells": [
   "Probabilities as aggregates over the classes of states that end the same.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "on the rays not resolvable at feasible cost; on the field the mean is not additive, a weak nonlinearity, not interference",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.lines",
  "name": "Atoms jump between levels",
  "world": "discrete lines: an atom absorbs and emits only between its levels (Kirchhoff, Bunsen 1859; Franck, Hertz 1914)",
  "cells": [
   "-",
   "-",
   "The cloud jumping between its slowest-dying shapes, sending the difference as a packet."
  ],
  "state": [
   "not run",
   "not run",
   "partial"
  ],
  "says": [
   "",
   "",
   "each electron steps the nucleus down one rung and the rung holds; hand-back refills; nothing from outside lifts it"
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.spin",
  "name": "Spin ½ and spin-statistics",
  "world": "an electron returns only after 720°; half-integer spins exclude (Stern, Gerlach 1922; Pauli 1940)",
  "cells": [
   "Closed sub-cycles of rays.",
   "Sub-cycles of one sign.",
   "Charged rays steering only onto free lines keep a sub-cycle whole."
  ],
  "state": [
   "not run",
   "not run",
   "fails"
  ],
  "says": [
   "",
   "",
   "spin’s factor 2 is put in, not derived (the user’s call)"
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.tunnelling",
  "name": "Tunnelling",
  "world": "a packet crosses a barrier above its energy, falling off as e^(−2κa) (Gamow 1928; Esaki 1958)",
  "cells": [
   "A packet's spread reaching past a held region it can't cross straight.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.blackbody",
  "name": "Planck’s spectrum",
  "world": "thermal light peaks at ν ∝ T and falls off as e^(−hν/kT) (Planck 1900; COBE 1990)",
  "cells": [
   "The vacuum's own churn as a bath of packets, counted by frequency.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "the vacuum as written is equipartition: the same power in every mode",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.antibunching",
  "name": "One emitter antibunches (g² < 1)",
  "world": "a single atom never gives two clicks at once (Kimble, Dagenais, Mandel 1977)",
  "cells": [
   "One sender sends one packet at a time.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "exclusion antibunches a mode on the rays; the source’s own light not resolved",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.superposition",
  "name": "States add linearly with complex amplitudes, and phases make the…",
  "world": "states add linearly with complex amplitudes, and phases make the interference (Dirac 1930). (Dirac 1930)",
  "cells": [
   "Refraction keeping every path's contribution; signs adding.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.de-broglie",
  "name": "Matter has a wavelength λ = h/p",
  "world": "matter has a wavelength λ = h/p (de Broglie 1924; Davisson & Germer 1927). (de Broglie 1924; Davisson & Germer 1927)",
  "cells": [
   "A moving body's sending spaced by its heading.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.discrete-spectrum",
  "name": "Bound systems have discrete lines set by the binding, not by the box",
  "world": "bound systems have discrete lines set by the binding, not by the box (Bohr 1913; Schrödinger 1926). (Bohr 1913; Schrödinger 1926)",
  "cells": [
   "A held region with only a few ways of turning that last.",
   "",
   "The cloud round a nucleus."
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "partial. A ring cavity rings at its allowed k, ω_n = c_s k_n with c_s ≈ .93 and Q 3–6: a box of sound, linear in n/L, not 1/n² (§10.34). A broken nucleus emits no line (hyd §36.1).",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.zero-point",
  "name": "The ground state keeps ħω/2 a mode, and the vacuum's fluctuation…",
  "world": "the ground state keeps ħω/2 a mode, and the vacuum's fluctuation spectrum is ∝ ω³ (Planck 1912; Casimir 1948). (Planck 1912; Casimir 1948)",
  "cells": [
   "The settled vacuum's churn: never empty.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails. There is no ω³ zero-point branch (§10.23).",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.casimir",
  "name": "Two plates attract with pressure −π²ħc/",
  "world": "two plates attract with pressure −π²ħc/(240 d⁴), measured to 5% (Lamoreaux 1997) and to 15% for parallel plates (Bressi et al. 2002). (Bressi et al. 2002)",
  "cells": [
   "Two sheets of bodies taking the vacuum between them.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails. From g 5 on the attraction is constant (Gauss for planes). At g ≤ 4 it alternates in sign. It is not 1/g⁴ (§10.9).",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.photoelectric",
  "name": "Emission has a threshold in frequency, with E = hν − φ independent…",
  "world": "emission has a threshold in frequency, with E = hν − φ independent of intensity (Einstein 1905; Millikan 1916). (Einstein 1905; Millikan 1916)",
  "cells": [
   "-",
   "-",
   "A packet freeing a charge only if its spacing is close enough."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. It needs bound levels (`loop2/critic-round11.md` A5)."
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.compton",
  "name": "Scattering shifts the wavelength by Δλ =",
  "world": "scattering shifts the wavelength by Δλ = (h/mc)(1 − cos θ) (Compton 1923). (Compton 1923)",
  "cells": [
   "A packet's heading traded with a body it hits.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.hom",
  "name": "Two identical photons on a beam splitter leave together, a…",
  "world": "two identical photons on a beam splitter leave together, a coincidence dip (Hong, Ou, Mandel 1987). (Hong, Ou, Mandel 1987)",
  "cells": [
   "Two packets on one point leave by one way.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.bose-condensation",
  "name": "Bosons below a critical temperature crowd into one state",
  "world": "bosons below a critical temperature crowd into one state (Anderson et al. 1995; Davis et al. 1995). (Anderson et al. 1995; Davis et al. 1995)",
  "cells": [
   "Rays crowding one line.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.fermi-dirac",
  "name": "Fermion occupancy is 1/",
  "world": "fermion occupancy is 1/(e^{(E−μ)/kT} + 1), a degenerate gas (Fermi 1926; DeMarco & Jin 1999). (Fermi 1926; DeMarco & Jin 1999)",
  "cells": [
   "One ray to a way, counted over the vacuum.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails. The occupancy is flat, with no energy ordering (§10.22).",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.contextuality",
  "name": "Outcomes can't be assigned independently of the measurement context",
  "world": "outcomes can't be assigned independently of the measurement context (Kochen & Specker 1967; Kirchmair et al. 2009). (Kochen & Specker 1967; Kirchmair et al. 2009)",
  "cells": [
   "What a reading takes depends on what else is read at the same point.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.measurement",
  "name": "A repeated measurement gives the same result, and outcomes are…",
  "world": "a repeated measurement gives the same result, and outcomes are single events with Born frequencies (von Neumann 1932). (von Neumann 1932)",
  "cells": [
   "A reading is a body that folds with what it meets: it keeps the result.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.decoherence",
  "name": "Coupling to the environment destroys interference, at a rate…",
  "world": "coupling to the environment destroys interference, at a rate rising with the separation (Zurek 1981; Brune et al. 1996). (Zurek 1981; Brune et al. 1996)",
  "cells": [
   "The vacuum's churn takes the phases a packet's paths carry.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.zeno",
  "name": "Frequent measurement freezes a transition",
  "world": "frequent measurement freezes a transition (Misra & Sudarshan 1977; Itano et al. 1990). (Misra & Sudarshan 1977; Itano et al. 1990)",
  "cells": [
   "Folding often with a cloud holds it in its shape.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.unitarity",
  "name": "Evolution is reversible and information is kept",
  "world": "evolution is reversible and information is kept (von Neumann 1932; 't Hooft's deterministic reading). (von Neumann 1932; 't Hooft's deterministic reading)",
  "cells": [
   "State-chosen refraction is one-to-one where it acts; the rest is replay from the start.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "partial. It is nearly injective with room counted (§10.21). /1 has no reverse (§10.29).",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.lamb-shift",
  "name": "Hydrogen's 2S₁/₂ lies 1057.8446",
  "world": "hydrogen's 2S₁/₂ lies 1057.8446(29) MHz above 2P₁/₂ (Lamb & Retherford 1947; Bezginov et al. 2019). (Lamb & Retherford 1947; Bezginov et al. 2019)",
  "cells": [
   "-",
   "-",
   "The vacuum's churn moving a cloud's levels slightly."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed (prediction). If a screened pull ever binds, it puts 2s below 2p, far beyond the Lamb shift (Rogers et al. 1970; `loop2/state.md` predictions)."
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.electron-g2",
  "name": "The electron's magnetic moment is g/2 = 1.00115965218059",
  "world": "the electron's magnetic moment is g/2 = 1.00115965218059(13), to 0.13 ppt (Fan et al. 2023). (Fan et al. 2023)",
  "cells": [
   "-",
   "-",
   "A charge's sub-cycle turned slightly more by the churn."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum",
  "id": "quantum.muon-g2",
  "name": "A_μ = 116 592 070.5",
  "world": "a_μ = 116 592 070.5(14.8)×10⁻¹¹, to 127 ppb (Fermilab Muon g−2, 2025). (Fermilab Muon g−2, 2025)",
  "cells": [
   "-",
   "-",
   "The same for a heavier sub-cycle."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "qubits",
  "world": "a two-state quantum system",
  "cells": [
   "A sub-cycle with two ways.",
   "A sign.",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "no-cloning",
  "world": "an unknown state can't be copied",
  "cells": [
   "A fold can't read a ray without taking it.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "teleportation",
  "world": "a state sent with entanglement plus two bits",
  "cells": [
   "Through a join and an ordinary channel together.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "quantum computing",
  "world": "superposed computation, Shor and Grover",
  "cells": [
   "State-chosen refraction run as a circuit.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "quantum error correction",
  "world": "states protected by redundancy",
  "cells": [
   "A body's held space repairing itself.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "GHZ states",
  "world": "three-way correlations beyond Bell",
  "cells": [
   "Three regions linked by joins.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "delayed choice",
  "world": "what is measured later shapes what was seen",
  "cells": [
   "Replay: the run is one history, read after.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "quantum eraser",
  "world": "interference restored by erasing which-path",
  "cells": [
   "A fold letting go what it took.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "weak measurement",
  "world": "a measurement that barely disturbs",
  "cells": [
   "A fold that takes a share of one ray in many.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "quantum information",
  "id": "",
  "name": "Leggett-Garg",
  "world": "correlations in time beyond classical",
  "cells": [
   "A region's readings through time.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.inverse-square",
  "name": "Inverse-square attraction (Newton)",
  "world": "F = G m₁m₂/r², tested from 50 μm to the planets (Kapner et al. 2007; Adelberger et al. 2003)",
  "cells": [
   "Held folded space plus annihilation round a body, spreading at c; a test body is pushed by the folds it takes part in, more on the side with more held space.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "Newton in the dim limit to 5% out to R 14 on the trade model; R8/R12 as 1/R²; bright bodies drag",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.no-short-push",
  "name": "Masses do not push apart up close",
  "world": "gravity attracts at every range measured: no repulsion, and no Yukawa-like change of 1/r², down to 52 μm (Kapner et al. 2007; Lee et al. 2020)",
  "cells": [
   "Up close, a body's own sending crowds the folds a neighbour can take, so the push must not win over the held space.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.gauss",
  "name": "What a body sends obeys Gauss",
  "world": "the flux of a point source through any closed shell is the same (Gauss 1813)",
  "cells": [
   "A body's net outward heading crosses every shell alike: creation and annihilation make and take rays in pairs, so the flux is kept.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "Gauss’s law and superposition hold for what a body sends",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.wep",
  "name": "Equivalence: all bodies fall alike",
  "world": "η < 10⁻¹⁵ between materials (MICROSCOPE, Touboul et al. 2022)",
  "cells": [
   "Every body is moved by the same folds of the same vacuum, so a fall should not care what the body is made of.",
   "Polarity must not change how a body falls.",
   "Charge must not either."
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "dim bodies fall alike under reading A (not adopted); as written WEP fails",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.bending",
  "name": "Light bends twice Newton’s (γ = 1)",
  "world": "1.75″ at the Sun’s limb; γ − 1 = (2.1 ± 2.3)×10⁻⁵ (Bertotti, Iess, Tortora 2003)",
  "cells": [
   "Light is a packet of rays; folds shorten paths near mass, so a path through held space is shorter: lensing.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "partial"
  ],
  "says": [
   "fails by the measured sign: a heading packet bends away from a held dim source, α ∝ 1/b on the field (§10.3, its sign confirmed with a settled source by the §42 audit); the rules give B = A (γ = −1). The derive's holds rests on the held metric's B = 1/A, found invalid (the critic's test-accuracy.md W2, 2026-12-28)",
   "",
   "past an intact closed space a beam bends toward it"
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.shapiro",
  "name": "Shapiro delay",
  "world": "an echo past the Sun is delayed, up to ~200 μs (Shapiro 1964; Cassini 2003)",
  "cells": [
   "A packet crossing held space takes more or fewer ticks than through bare vacuum, depending on whether held space delays or shortcuts it.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails by the measured sign: an advance on the field, not a delay (γ < 0, as light bending away and B = A); its range and b law not read. The derive's holds rests on the held metric's B = 1/A, found invalid (the critic's test-accuracy.md W2, 2026-12-28)",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.perihelion",
  "name": "Perihelion precession",
  "world": "Mercury’s 43″ a century beyond Newton (Le Verrier 1859; Einstein 1915)",
  "cells": [
   "An orbit is a body steered by a pull that arrives at c and is held for a while: the delay turns the ellipse.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "no orbit: a dim body is kicked off at its first step",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.redshift",
  "name": "Gravitational redshift",
  "world": "Δf/f = gh/c², to 10⁻⁴ (Gravity Probe A) (Pound, Rebka 1960; Vessot 1980)",
  "cells": [
   "A clock is a body's internal update; deep in held space more of its update is spent, so it ticks fewer internal states.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "no redshift on the rays; a clock as the internal share of motion is still to be read by identity",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.ppn-gamma",
  "name": "PPN γ = 1: space curves as much as time",
  "world": "light is deflected (1 + γ)/2 times twice Newton's, γ = 1 to 2×10⁻⁵ (Cassini) (Bertotti, Iess, Tortora 2003 (Cassini); Will 2014)",
  "cells": [
   "Space curves as much as time if rays are held by mass the way clocks are: the length a ray crosses shrinks as its clock does.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "γ is light's deflection over a slow body's in the same pull, less 1; the slow half is read (gravity.inverse-square, Newton in the dim limit), but light's is not: on the rays light is diffusive and no train reads a bend apart from its twin (gravity.bending held, 2026-12-27). The field's metric reading gives B = A, γ = −1, light bending away (memory metric-from-rules; gravity.shapiro), but that is the held metric, not light measured. To pose once light propagates: bending's trains against inverse-square's GM, α_light b / 2GM − 1",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.redshift-fall",
  "name": "The redshift a fall implies",
  "world": "a clock low in a potential runs slow by the potential the fall measures, Δf/f = ΔΦ/c² (the equivalence principle's redshift: Einstein 1907) (Einstein 1907; Pound, Rebka 1960; Vessot 1980)",
  "cells": [
   "A packet climbing out of held space loses as much as a falling body gains.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "the update rate falls as b/r round a held source, GR's sign and shape, at ~5% of the potential (~1.5% with m̄)",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.flat-curves",
  "name": "Flat rotation curves (a₀)",
  "world": "v⁴ = G M a₀ below a₀ ≈ 1.2×10⁻¹⁰ m/s² (McGaugh, Lelli, Schombert 2016 (SPARC))",
  "cells": [
   "The vacuum without rays expanding into the boundary, read as more vacuum near mass, as √M/R².",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "drawing and settling rules give no root; flat only from a typed factor",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.waves",
  "name": "Gravitational waves at c",
  "world": "the speed of gravity is c to 10⁻¹⁵ (LIGO/Virgo GW170817)",
  "cells": [
   "A change in a body's held space, spreading through the vacuum at c.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "a ripple spreads, it does not travel",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.cosmology",
  "name": "Accelerating expansion",
  "world": "q₀ ≈ −0.55, Ω_Λ ≈ 0.69 (Riess et al. 1998; Planck 2018)",
  "cells": [
   "Folded points slowly let go: points are added, so distances grow, faster where there is more held space to release.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "the expansion decelerates",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.superposition",
  "name": "Pulls add",
  "world": "the pull of many bodies is the sum of each one’s (Newton 1687)",
  "cells": [
   "Held space and annihilation from many bodies add where they are dim.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "superposition holds for what a body sends",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.no-shielding",
  "name": "Nothing shields gravity",
  "world": "a body between two others takes nothing from their pull (Majorana: h < 10⁻²¹ m²/kg) (Majorana 1920; Unnikrishnan, Gillies 2000)",
  "cells": [
   "A body between two others takes part of the flux, so some shielding is expected; it must be small for dim bodies.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "a third body on the line takes s ≈ 0.52 b of the pull, 32% when bright",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.shell-theorem",
  "name": "Newton’s shell theorem",
  "world": "outside a round shell it pulls as a point; inside it, not at all (Newton 1687 (Principia I.70–71))",
  "cells": [
   "Inside a shell the flux from every side cancels.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "g inside a shell = 0, from superposition (derived, not measured)",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.horizon",
  "name": "Black holes have horizons",
  "world": "within r = 2GM/c² nothing gets out; seen by the EHT and in mergers (Schwarzschild 1916; EHT 2019)",
  "cells": [
   "A body bright enough that its held space never lets go: what reaches it can't leave.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "bright bodies are the theory’s black-hole limit; not measured",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.masses",
  "name": "Inertial, passive and active gravitational mass are one quantity",
  "world": "inertial, passive and active gravitational mass are one quantity. Active = passive to 4×10⁻¹² (Kreuzer 1968; lunar ranging, Bartlett & van Buren 1986). (Kreuzer 1968; lunar ranging, Bartlett & van Buren 1986)",
  "cells": [
   "The turning that makes a body's held space is the same turning that resists a push.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "inertial against gravitational is not posed: inertia is the lowering's mass (24·b or by hand), so comparing it tests a definition; active = passive (the test) is read at R 8 along one axis, at the edge of the anisotropic near zone, so it is unknown until read along more directions (the critic's test-accuracy.md W9, W10, 2026-12-28). The mass definitions in use disagree: hand-set 2000, natural 24·b, and m̄ = 0.277·24·b (`loop2/critic-round11.md` B4). \"5% of GR\" becomes 1.5% with m̄ (§10.43).",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.strong-equivalence",
  "name": "Self-gravitating bodies fall alike too",
  "world": "self-gravitating bodies fall alike too (Nordtvedt effect). Lunar ranging gives η_N ≈ 10⁻⁴, and the triple pulsar gives Δ < 2.6×10⁻⁶ (Archibald et al. 2018; Voisin et al. 2020). (Archibald et al. 2018; Voisin et al. 2020)",
  "cells": [
   "A body's own held space falls with it.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "prediction (violated). - The fall ratio depends on composition and size, at 1.7–2.4 for radius 1–2.5 (`critic/round6.md` l.43). - WEP breaks above b ≈ .02 (`loop2/state.md` predictions). - Confronting it needs brightness mapped to compactness.",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.kepler",
  "name": "Bound orbits are ellipses, sweep equal areas and have T² ∝ a³",
  "world": "bound orbits are ellipses, sweep equal areas and have T² ∝ a³ (Kepler 1609, 1619). (Kepler 1609, 1619)",
  "cells": [
   "A test body steered round a source by the pull, keeping its heading about it.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not posed. No orbit exists: a dim body is kicked off at its first step, including under reading A with fractional momentum (`loop2/research.md` R3; REPORT §7; round 2 §2.3).",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.aberration",
  "name": "The pull points at the source's present position, not its retarded one",
  "world": "the pull points at the source's present position, not its retarded one. Laplace's bound is c_g > 7×10⁶ c for a retarded Newtonian pull. GR cancels the aberration to O(v²) (Laplace 1805; Carlip 2000). (Laplace 1805; Carlip 2000)",
  "cells": [
   "Held space spreads at c, but a body's own motion carries its held space with it, so the pull can point at where it is now.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured as written: the v3 \"182% of the way to the retarded place\" is withdrawn (research/test-audit.md: c taken as √2, test bodies in the near zone, a calibration larger than the effect); the old field's 2-3.6× (memory gravity-critique-audit) is to be re-read the same way",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.tides",
  "name": "Tidal acceleration is 2GMr/R³, which stretches a body along the…",
  "world": "tidal acceleration is 2GMr/R³, which stretches a body along the line to the source (Newton 1687). (Newton 1687)",
  "cells": [
   "The difference in held space across a body.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured. It follows from 1/R² where that holds (critic-round11 A9: cheap, low information).",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.lensing",
  "name": "Mass lenses the light behind it",
  "world": "mass lenses the light behind it: Einstein rings, multiple images, and weak-lensing mass maps (Walsh, Carswell, Weymann 1979; Clowe et al. 2006). (Walsh, Carswell, Weymann 1979; Clowe et al. 2006)",
  "cells": [
   "Folds shorten paths through held space: light behind is focused.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails by implication. It follows gravity.bending, which bends away on G.",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.frame-dragging",
  "name": "A rotating mass drags inertial frames",
  "world": "a rotating mass drags inertial frames: 37.2 ± 7.2 mas/yr against GR's 39.2 (Gravity Probe B, Everitt et al. 2011; LAGEOS, Ciufolini & Pavlis 2004). (Gravity Probe B, Everitt et al. 2011; LAGEOS, Ciufolini & Pavlis 2004)",
  "cells": [
   "A turning body's held space turns with it, tilting the rays round it.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured. A vortex ring of heading is gone in ~7 ticks (hyd §39), so a rotating source can't yet be held.",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.geodetic",
  "name": "A gyroscope in orbit precesses geodetically",
  "world": "a gyroscope in orbit precesses geodetically: 6601.8 ± 18.3 mas/yr against GR's 6606.1 (Everitt et al. 2011). (Everitt et al. 2011)",
  "cells": [
   "A sub-cycle carried round a body turns with the held space it crosses.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not posed. There is no orbit.",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.wave-emission",
  "name": "Binaries lose energy to quadrupole radiation",
  "world": "binaries lose energy to quadrupole radiation. Hulse–Taylor's orbital decay agrees with GR to 0.9983 ± 0.0016 (Weisberg & Huang 2016). The double pulsar agrees to 1.3×10⁻⁴ (Kramer et al. 2021). Mergers chirp (GW150914, Abbott et al. 2016). (GW150914, Abbott et al. 2016)",
  "cells": [
   "A pair of bodies swinging their held space round sends a change at c.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not posed. There is no orbit.",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.birkhoff",
  "name": "A spherically pulsating mass sends no monopole radiation outside it",
  "world": "a spherically pulsating mass sends no monopole radiation outside it (Birkhoff 1923). (Birkhoff 1923)",
  "cells": [
   "A ball pulsing alike every way keeps the same flux through every shell outside.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured. Since mass is emission here, an outgoing monopole wave at the vacuum's sound speed is expected: a prediction, not a failure (`loop2/critic-round11.md` A5b).",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.hubble",
  "name": "Recession speed is proportional to distance, v = H₀d",
  "world": "recession speed is proportional to distance, v = H₀d. H₀ = 67.4 ± 0.5 (Planck 2018) against 73.0 ± 1.0 km/s/Mpc (Riess et al. 2022). H₀t₀ ≈ 0.95 (Hubble 1929; Lemaître 1927). (Hubble 1929; Lemaître 1927)",
  "cells": [
   "Folded points let go everywhere: the further away, the more points are added between.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "no recession is measured between bodies. The \"coasting\" L ∝ t (§9.5) is a cloud spreading from one point into an empty box: its edge moves with the light front at EVEN24's mean step, 1.17 a tick, which is no Hubble flow. In a filled box (§10.26's bulk phase) room grows by a constant amount a tick; read as volume that is a ∝ t^(1/3), H = 1/3t, q = +2, which decelerates (gravity.cosmology). To be posed: two free dim bodies in a settled wrapped box, their graph distance in hops against t beside the room's growth (the critic's test-accuracy.md W27, 2026-12-28)",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.cmb",
  "name": "The cosmic background is a blackbody at 2.72548 ± 0.00057 K, with…",
  "world": "the cosmic background is a blackbody at 2.72548 ± 0.00057 K, with deviations under 50 ppm and anisotropies with acoustic peaks (Mather et al. 1994; Fixsen 2009; Planck 2018). (Mather et al. 1994; Fixsen 2009; Planck 2018)",
  "cells": [
   "The vacuum's churn, cooled as points are added.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails via quantum.blackbody. The power per mode is flat as written and ω^0.8 under own-ways (§10.37).",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.bbn",
  "name": "Light elements formed in the first minutes",
  "world": "light elements formed in the first minutes: Y_p ≈ 0.245, D/H = (2.527 ± 0.030)×10⁻⁵ (Alpher, Bethe, Gamow 1948; Cooke, Pettini, Steidel 2018). (Alpher, Bethe, Gamow 1948; Cooke, Pettini, Steidel 2018)",
  "cells": [
   "Nuclei of closed spaces forming while the vacuum was dense.",
   "",
   "The same, counting charges."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.structure",
  "name": "Large-scale structure has the baryon acoustic scale of ~150 Mpc",
  "world": "large-scale structure has the baryon acoustic scale of ~150 Mpc (Eisenstein et al. 2005; Cole et al. 2005). (Eisenstein et al. 2005; Cole et al. 2005)",
  "cells": [
   "Held space growing round where bodies first clumped.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.rar",
  "name": "One radial acceleration relation for all galaxies, g_obs = g_bar/",
  "world": "one radial acceleration relation for all galaxies, g_obs = g_bar/(1 − e^{−√(g_bar/a₀)}), with a₀ = 1.20 ± 0.02 ± 0.24×10⁻¹⁰ m/s² and scatter ~0.1 dex (McGaugh, Lelli, Schombert 2016). (McGaugh, Lelli, Schombert 2016)",
  "cells": [
   "One relation of held space to what a body sends, for every body.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails. (as gravity.flat-curves). The hand hold fit SPARC at 0.089 dex, but it is hand-coded and withdrawn (memory:gravity-critique-audit).",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.btfr",
  "name": "Baryonic Tully–Fisher: M_b ∝ v_f⁴",
  "world": "the baryonic mass of a disc galaxy goes as the fourth power of its flat rotation speed, slope 3.85 ± 0.09 (McGaugh et al. 2000; Lelli et al. 2019)",
  "cells": [
   "The rayless vacuum's share falling as √M: v⁴ ∝ M.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not measurable until the rules give flat rotation curves: under G as written a body pulls as Newton in the dim limit with no a₀ (gravity.flat-curves), so there is no flat speed v_f to fit log M against; data/sparc-btfr is ready for the fit once a mechanism gives one",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.efe",
  "name": "The external field effect",
  "world": "in an a₀ theory a system's internal dynamics depend on the uniform external field it falls in (Chae et al. 2020; Chae 2023; Banik et al. 2024)",
  "cells": [
   "A body inside another's held space feels less of the rayless vacuum's extra.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not measurable until the rules give an a₀: with Newton's pull and no flat curves (gravity.flat-curves) there is no low-acceleration regime for an external field to switch off; to pose then, a pair with and without a uniform outside pull",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.a0-cosmic",
  "name": "A₀ ≈ cH₀/2π",
  "world": "a₀ ≈ cH₀/2π (Milgrom 1983). (Milgrom 1983)",
  "cells": [
   "The extra pull set by how fast the vacuum grows: a₀ = v·H.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "withdrawn. - a₀ = .151 cH₀ on the continuous chain rested on the hand-coded hold (memory:holding-on-the-lattice, memory:gravity-critique-audit). - Every rate the rules make is O(1) a tick, so a₀ fixes a tick at ≈ 1.3 Gyr (`loop2/research.md` \"#13\").",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.solar-a0",
  "name": "There is no a₀-sized anomaly inside the Solar System",
  "world": "there is no a₀-sized anomaly inside the Solar System. The bound is ~10⁻³″/cy on Saturn's perihelion (Pitjeva & Pitjev 2013). (Pitjeva & Pitjev 2013)",
  "cells": [
   "Near the Sun its held space swamps the extra.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails for the hand hold:. Saturn ~6.9″/cy (memory:gravity-critique-audit; `loop2/state.md`). Not posed without a root mechanism.",
   "",
   ""
  ]
 },
 {
  "area": "gravity",
  "id": "gravity.bullet-cluster",
  "name": "In colliding clusters the lensing mass is offset from the gas",
  "world": "in colliding clusters the lensing mass is offset from the gas (Clowe et al. 2006). It is a challenge to dark-matter-free laws. (Clowe et al. 2006)",
  "cells": [
   "Held space moving with the bodies, not with the gas between them.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not posed. (needs lensing and flat curves).",
   "",
   ""
  ]
 },
 {
  "area": "cosmology",
  "id": "",
  "name": "Big Bang",
  "world": "a hot dense start 13.8 Gyr ago",
  "cells": [
   "A start with almost everything folded.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "cosmology",
  "id": "",
  "name": "Olbers' paradox",
  "world": "the night sky is dark",
  "cells": [
   "Points added between, so sending thins.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "cosmology",
  "id": "",
  "name": "horizon problem",
  "world": "far regions have the same temperature",
  "cells": [
   "Folds shorten paths: far regions were once a few steps apart.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "cosmology",
  "id": "",
  "name": "flatness",
  "world": "space is flat to 0.4%",
  "cells": [
   "The vacuum settles to one density.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "cosmology",
  "id": "",
  "name": "CMB anisotropy",
  "world": "10⁻⁵ ripples with an acoustic peak",
  "cells": [
   "Swings in held space frozen as points were added.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "cosmology",
  "id": "",
  "name": "reionisation",
  "world": "the first stars lit the gas",
  "cells": [
   "-",
   "-",
   "Packets freeing charges."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "cosmology",
  "id": "",
  "name": "galaxy formation",
  "world": "gas falls into halos and makes stars",
  "cells": [
   "Bodies clumping where held space is.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "cosmology",
  "id": "",
  "name": "Hubble tension",
  "world": "two ways of measuring H₀ disagree",
  "cells": [
   "The vacuum's growth read locally against globally.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "stars",
  "world": "balls of gas held by gravity, burning by fusion",
  "cells": [
   "Bright bodies.",
   "",
   "Nuclei fusing inside."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "white dwarfs",
  "world": "held up by exclusion of electrons",
  "cells": [
   "-",
   "-",
   "One charge to a way, holding against held space."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "neutron stars",
  "world": "held up by neutrons' exclusion, 1.4-2 M☉",
  "cells": [
   "A body bright enough to be nearly all held space.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "Chandrasekhar limit",
  "world": "1.4 M☉ above which a white dwarf collapses",
  "cells": [
   "-",
   "-",
   "When exclusion can't hold against held space."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "pulsars",
  "world": "spinning neutron stars sending beams",
  "cells": [
   "A turning bright body's sending.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "supernovae",
  "world": "stars exploding, standard candles",
  "cells": [
   "A body's held space letting go at once.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "gamma-ray bursts",
  "world": "the brightest flashes known",
  "cells": [
   "-",
   "-",
   "A collapse sending packets."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "quasars",
  "world": "black holes feeding, outshining galaxies",
  "cells": [
   "A bright body taking in and sending.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "event horizon images",
  "world": "the shadow of M87* and Sgr A*",
  "cells": [
   "A bright body's held space ringing light round it.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "gravitational-wave chirps",
  "world": "merging black holes, LIGO 2015",
  "cells": [
   "Two bright bodies' held space swinging faster.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "solar neutrinos",
  "world": "the Sun's fusion seen directly",
  "cells": [
   "Neutral sub-cycles from a body's inside.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "astrophysics",
  "id": "",
  "name": "cosmic rays",
  "world": "particles up to 10²⁰ eV",
  "cells": [
   "Packets with very close spacing.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "dark matter",
  "world": "five times the visible mass, seen only by gravity",
  "cells": [
   "More vacuum near mass, from the rayless vacuum, not a particle.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "dark energy",
  "world": "70% of the universe, accelerating expansion",
  "cells": [
   "Folded points let go, adding space.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "inflation",
  "world": "an early burst of expansion",
  "cells": [
   "A dense start of folded points let go at once.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "baryon asymmetry",
  "world": "more matter than antimatter",
  "cells": [
   "-",
   "A start with more of one sign, or a rule slightly preferring it.",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "strong CP problem",
  "world": "QCD doesn't violate CP, though it could",
  "cells": [
   "-",
   "-",
   "Closed spaces' shares symmetric under mirror and sign flip."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "hierarchy problem",
  "world": "why gravity is so weak",
  "cells": [
   "Held space is a small share of what turns.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "cosmological constant problem",
  "world": "the vacuum's energy is 120 orders too small",
  "cells": [
   "The vacuum's churn is settled: it doesn't pull, only differences in it do.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "proton decay",
  "world": "not seen, τ > 10³⁴ yr",
  "cells": [
   "-",
   "-",
   "No rule opens a closed space."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "magnetic monopole",
  "world": "predicted by grand unification, not seen",
  "cells": [
   "-",
   "-",
   "Steering has no source of its own."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "sterile neutrinos",
  "world": "neutral to everything but gravity",
  "cells": [
   "A sub-cycle with no sign that only holds space.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "axions",
  "world": "a light particle solving strong CP",
  "cells": [
   "-",
   "-",
   "Probably a slow swing in the closed spaces' shares."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "supersymmetry",
  "world": "every boson has a fermion partner, not seen",
  "cells": [
   "Probably nothing: rays and folds are the only two kinds.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "extra dimensions",
  "world": "more space than three",
  "cells": [
   "The graph can have any number of ways; three is what settles.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "quantum gravity",
  "world": "gravity and quantum mechanics together",
  "cells": [
   "Both from one automaton: held space and state-chosen refraction.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "holography",
  "world": "a region's information is on its surface",
  "cells": [
   "Folds: the inside of a held region is one point.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "information paradox",
  "world": "what falls into a black hole is lost?",
  "cells": [
   "A held region lets go its points slowly; nothing is lost while the run is replayable.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "Hawking radiation",
  "world": "black holes glow at T ∝ 1/M",
  "cells": [
   "A bright body's held space letting go at its edge.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "black hole entropy",
  "world": "S = A/4 in Planck units",
  "cells": [
   "Points on a held region's boundary.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "the Planck scale",
  "world": "10⁻³⁵ m, 10⁻⁴³ s",
  "cells": [
   "One step, one tick.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "beyond",
  "id": "",
  "name": "varying constants",
  "world": "α and G the same over cosmic time",
  "cells": [
   "The rules don't change; ratios could drift only as the vacuum ages.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.c",
  "name": "Nothing outruns light",
  "world": "one speed c for every observer, the limit of news (Michelson, Morley 1887)",
  "cells": [
   "One step a tick on the graph; folds shorten paths, so in lattice distance it can be more.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "news crosses about 3 steps a tick against a ray’s 1",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.lorentz",
  "name": "No rest frame (Lorentz invariance)",
  "world": "no preferred frame, to 10⁻¹⁸ (Kostelecký, Russell, Data Tables)",
  "cells": [
   "Only as an aggregate: a moving body spends some of its motion on moving.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "the vacuum has a rest frame",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.dilation",
  "name": "Moving clocks run slow",
  "world": "by √(1 − v²/c²) (Ives, Stilwell 1938; Bailey et al. 1977)",
  "cells": [
   "A clock is internal update; a moving body spends some of c on moving, so it updates less.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "the derive's holds is circular: Kernel.ts `deciding` writes stand = m/√(m² + p²), so √(1 − v²) is the transport's definition, not derived (the critic's test-accuracy.md W1, 2026-12-28). The emergent readings disagree: a packet's turns a tick flat in speed (1.01 against .35, on a nearest-heading tag), and the driven 600-cell's sending falls linearly in β (§10.48). What must show it is relativity.internal-clock",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.mansouri-sexl",
  "name": "Round-trip light is isotropic in a moving frame (Mansouri–Sexl)",
  "world": "an apparatus moving at β through the vacuum sees light's round trip along and across its motion take the same time (α, β, δ of Mansouri–Sexl at their Lorentz values), to 10⁻¹⁰ (Mansouri, Sexl 1977; Michelson, Morley 1887; Herrmann et al. 2009)",
  "cells": [
   "A round trip of a packet in a moving frame of bodies.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not measurable on G as written: there is no apparatus to move (a dim body is kicked off at its first step, gravity.perihelion; a held one cannot move at β), and light has no round trip to time (it is diffusive, gravity.bending held: tags arrive straight at .26-.41 steps a tick, or not at all). The vacuum's rest frame (relativity.lorentz) predicts an anisotropy the size of β² once both exist; to pose then, joins carried at β, round-trip news counts along and across",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.isotropy",
  "name": "Space is the same every way",
  "world": "no preferred direction, to 10⁻¹⁷ (Herrmann et al. 2009)",
  "cells": [
   "Every way of a point treated alike by every rule.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "flux read in cones round axes and diagonals differs by /t reading",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.aberration",
  "name": "Aberration",
  "world": "a moving observer sees light come in tilted forward by v/c (Bradley 1729)",
  "cells": [
   "Packets from a source arrive tilted by the receiver's motion.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.doppler",
  "name": "Doppler shift",
  "world": "f′ = f √((1 + β)/(1 − β)) for a source coming near (Doppler 1842; Ives, Stilwell 1938)",
  "cells": [
   "Packet spacing changed by the sender's and receiver's motion.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.mass-energy",
  "name": "E = mc²: mass trades with motion",
  "world": "what moves gains in mass; a body’s energy is mc² (Einstein 1905)",
  "cells": [
   "Mass is turning; a moving body spends some of its turning on moving.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "withdrawn as circular: the test read a body's stand, which Kernel.ts `deciding` writes as m/√(m² + p²), so inside² + v² = 1 is the definition of v read back (its own calibration says \"exact by the definition\"; the critic's test-accuracy.md W1, 2026-12-28). A body's clock as its internal motion traded against its motion through space (the user's idea) is to emerge: relativity.internal-clock",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.gravitational-dilation",
  "name": "Clocks run slow near mass",
  "world": "dτ/dt = √(1 − 2GM/rc²); GPS corrects 45 μs a day (Hafele, Keating 1972; Chou et al. 2010)",
  "cells": [
   "A clock in held space updates less.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "round a held dim source the update rate falls as b/r, the Newtonian shape, at ~5% of GR’s size",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.source-independence",
  "name": "Light's speed doesn't depend on its source's motion",
  "world": "light's speed doesn't depend on its source's motion. k < 2×10⁻⁹ from binaries, and π⁰ photons at 0.99975 c run at c (de Sitter 1913; Alväger et al. 1964; Brecher 1977). (de Sitter 1913; Alväger et al. 1964; Brecher 1977)",
  "cells": [
   "Every ray at one step a tick whoever sent it.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "partial. /c steps every ray 1 a tick regardless of source, by construction, but a train's mean speed depends on its density (§10.1).",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.momentum",
  "name": "P = γmv, so pushed bodies approach c without reaching it",
  "world": "p = γmv, so pushed bodies approach c without reaching it (Bucherer 1908; Bertozzi 1964). (Bucherer 1908; Bertozzi 1964)",
  "cells": [
   "A body's heading can't exceed its sending at c.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured as such, and p = γmv is the transport's definition (Kernel.ts `deciding`: v = p/√(m² + p²)), so a test on it would read the definition back (the critic's test-accuracy.md W1). There is a terminal speed ≈ .8 under the vacuum's own push, and .57 under A (`loop2/state.md` 27b; §10.19).",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.velocity-addition",
  "name": "Velocities compose relativistically",
  "world": "velocities compose relativistically: Fresnel drag 1 − 1/n² in moving water (Fizeau 1851). (Fizeau 1851)",
  "cells": [
   "A body moving within a moving body still moves at most c on the graph.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not posed. (no medium that moves).",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "relativity.sagnac",
  "name": "Counter-rotating beams round a turning loop differ by 4AΩ/c²",
  "world": "counter-rotating beams round a turning loop differ by 4AΩ/c² (Sagnac 1913). (Sagnac 1913)",
  "cells": [
   "Packets round a turning ring of bodies.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "",
  "name": "twin paradox",
  "world": "the traveller ages less",
  "cells": [
   "The twin that moved spent more of c on moving.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "",
  "name": "length contraction",
  "world": "moving rods shorten",
  "cells": [
   "A moving body's held space carried closer.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "",
  "name": "simultaneity",
  "world": "events simultaneous in one frame aren't in another",
  "cells": [
   "One global tick; only aggregates have frames.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "",
  "name": "Thomas precession",
  "world": "a spinning body accelerated turns",
  "cells": [
   "A sub-cycle turning as its body is pushed.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "",
  "name": "relativistic mass increase",
  "world": "harder to push near c",
  "cells": [
   "More of a body's turning spent on moving.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "",
  "name": "Hafele-Keating",
  "world": "clocks flown round the Earth disagree",
  "cells": [
   "Clocks moving and in held space update less.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "",
  "name": "GPS corrections",
  "world": "satellite clocks gain 38 μs/day",
  "cells": [
   "Less held space up there, more motion.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "relativity",
  "id": "",
  "name": "Unruh effect",
  "world": "an accelerated observer sees heat",
  "cells": [
   "A pushed body sees more churn.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "Newton's second law",
  "world": "F = ma",
  "cells": [
   "A push in whole kicks over a body's turning.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "Newton's third law",
  "world": "action equals reaction",
  "cells": [
   "What a fold pushes, the vacuum takes back.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "Galilean relativity at low speed",
  "world": "slow frames are equivalent",
  "cells": [
   "Only as an aggregate: slow bodies move now and then.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "rigid bodies",
  "world": "points that keep their distances",
  "cells": [
   "A body of many points stepping whole.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "friction",
  "world": "surfaces resist sliding",
  "cells": [
   "-",
   "-",
   "Clouds catching on each other."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "elastic collisions",
  "world": "kinetic energy kept",
  "cells": [
   "Bodies trading headings through the vacuum between.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "rotation and moment of inertia",
  "world": "turning resists change by mr²",
  "cells": [
   "Heading kept about a point.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "gyroscopes",
  "world": "a spinning body keeps its axis",
  "cells": [
   "A sub-cycle keeps its plane.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "orbits and escape velocity",
  "world": "bodies fast enough leave",
  "cells": [
   "A body's heading outrunning the pull.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "Lagrange points",
  "world": "balance points between two bodies",
  "cells": [
   "Where two bodies' held space cancels.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "three-body chaos",
  "world": "three bodies are unpredictable",
  "cells": [
   "Steered bodies on a churning vacuum.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "least action",
  "world": "paths extremise an action",
  "cells": [
   "Probably the path a packet's spread adds up on.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "Noether's theorem",
  "world": "each symmetry keeps a quantity",
  "cells": [
   "Every rule alike at every point keeps heading; alike every tick keeps the count.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "mechanics",
  "id": "",
  "name": "Hamiltonian flow, Liouville",
  "world": "phase space volume is kept",
  "cells": [
   "Refraction one-to-one; folds and creation are not.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.charge-continuity",
  "name": "Charge is kept locally",
  "world": "∂ρ_q/∂t + ∇·J_q = 0 in every volume, not only over the whole (Maxwell 1865; Borexino 2015)",
  "cells": [
   "-",
   "Every sign moves one step a tick along its line, so what leaves a region crosses its boundary.",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.momentum",
  "name": "Momentum: action equals reaction",
  "world": "total momentum kept; Newton’s third law (Newton 1687)",
  "cells": [
   "Heading in whole kicks: what a fold pushes one way the vacuum takes the other.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "the third law under reading A; as written a body drives itself",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.heading",
  "name": "Heading kept exactly, numbers on the mean",
  "world": "what moves keeps its momentum (Noether 1918)",
  "cells": [
   "Every rule keeps the net heading at a point: creation and annihilation are pairs, trades keep the sum.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "Σ heading exact through every trade; the count on the mean only",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.energy",
  "name": "Energy is conserved",
  "world": "no violation seen (Noether 1918)",
  "cells": [
   "Probably the count of rays and folds together: creation and annihilation trade one for the other.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.angular",
  "name": "Angular momentum is conserved",
  "world": "no violation seen (Noether 1918)",
  "cells": [
   "Heading kept about a point, through turns as well as straight on.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "pending the per-pass L ledger: §39 read a vortex ring's circulation on the field, gone in about 7 ticks at every size - a loss of coherence, not of L (viscous spreading would go as R²). A8 has L exact under /t, and under /1 in the open box; /c, /2 and folds unreported (the critic's test-accuracy.md W6, 2026-12-28)",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.second-law",
  "name": "The second law",
  "world": "a closed system’s entropy does not fall (Clausius 1865)",
  "cells": [
   "Annihilation and creation can't be undone; the vacuum settles from any start.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not posed: \"the vacuum settles from any start\" is not entropy non-decrease. To be read: a coarse-grained Shannon entropy over local way patterns, tick by tick from far-off starts, checked for a monotone rise; the near-injective tick map (§10.21) keeps a fine-grained one nearly constant (the critic's test-accuracy.md W31, 2026-12-28)",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "gravity.first-law",
  "name": "A free body coasts",
  "world": "with no force on it a body keeps its speed and heading (Newton 1687 (first law))",
  "cells": [
   "A body keeps its heading when nothing pushes it: it sends and trades places along its line.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "withdrawn (research/test-audit.md): the v1 holds was a hand mass (drag made ~8000 times smaller); the \"momentum rounds to 0 at natural mass\" fail was the harness laying round(m v), not the body; the v3 rays \"0% kept\" was one seed of whole kicks. Re-measured as v4: momentum kept on the field past the switch-on, the rays over 30 seeds",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.time-reversal",
  "name": "Microscopic laws are reversible, up to a tiny T violation",
  "world": "microscopic laws are reversible, up to a tiny T violation (BaBar, Lees et al. 2012). (BaBar, Lees et al. 2012)",
  "cells": [
   "Refraction reversible; annihilation and creation not: the arrow of time.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails (driven). /1 has no reverse and detailed balance fails (§10.29). The tick map is nearly injective (§10.21).",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.constants",
  "name": "The constants don't drift",
  "world": "the constants don't drift: α̇/α = (1.0 ± 1.1)×10⁻¹⁸/yr and Ġ/G = (7.1 ± 7.6)×10⁻¹⁴/yr (Lange et al. 2021; Hofmann & Müller 2018). (Lange et al. 2021; Hofmann & Müller 2018)",
  "cells": [
   "The rules don't change.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "holds by construction. for the rules; any age-dependent reading is excluded by data.",
   "",
   ""
  ]
 },
 {
  "area": "conservation",
  "id": "conservation.homogeneity",
  "name": "Physics is the same everywhere, which keeps momentum",
  "world": "physics is the same everywhere, which keeps momentum; a lattice keeps it only up to umklapp (Noether 1918). (Noether 1918)",
  "cells": [
   "Every point runs the same rules.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured. across sublattices. The pull is isotropic to 0.3% (memory:critic-findings).",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "translation symmetry",
  "world": "every place alike",
  "cells": [
   "Every point runs the same rules.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "rotation symmetry",
  "world": "every direction alike",
  "cells": [
   "Every way of a point alike.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "time translation",
  "world": "every tick alike",
  "cells": [
   "The rules don't change from tick to tick.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "parity",
  "world": "mirror symmetry",
  "cells": [
   "Mirror images run the same rules.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "charge conjugation",
  "world": "particles to antiparticles",
  "cells": [
   "-",
   "Every sign flipped.",
   "Every charge flipped."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "gauge symmetry",
  "world": "local phase changes do nothing",
  "cells": [
   "Probably what refraction carries can be shifted at a point.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "scale invariance",
  "world": "no preferred size",
  "cells": [
   "A step and a tick are the only scale; aggregates may lose it.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "supersymmetry",
  "world": "bosons ↔ fermions",
  "cells": [
   "Rays and folds swapped: probably not a symmetry.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "symmetries",
  "id": "",
  "name": "duality",
  "world": "electric ↔ magnetic",
  "cells": [
   "-",
   "-",
   "Sign and steer swapped."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "conservation.detailed-balance",
  "name": "Equilibrium is time-symmetric",
  "world": "at equilibrium every process is balanced by its reverse (Boltzmann 1872; Onsager 1931)",
  "cells": [
   "In the settled vacuum each process and its reverse run at equal rates.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "the vacuum is not in detailed balance: its cross-correlation is not time-symmetric",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "thermo.zeroth",
  "name": "Systems in equilibrium with a third are in equilibrium with each…",
  "world": "systems in equilibrium with a third are in equilibrium with each other, which defines temperature (Fowler 1939). (Fowler 1939)",
  "cells": [
   "Two vacua in contact settle to one.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "partial. ρ∞ is unique (matter.vacuum), but the vacuum is driven rather than thermal (§10.29).",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "thermo.third-law",
  "name": "Entropy goes to a constant as T → 0",
  "world": "entropy goes to a constant as T → 0 (Nernst 1906). (Nernst 1906)",
  "cells": [
   "A fully settled vacuum has one fine state.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "thermo.equipartition",
  "name": "Each quadratic degree of freedom holds ½kT",
  "world": "each quadratic degree of freedom holds ½kT (Maxwell 1860; Boltzmann 1876). (Maxwell 1860; Boltzmann 1876)",
  "cells": [
   "Every way of a body taking an equal share of the churn.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails as written. There is no relaxation: bodies heat without bound (§10.15). The \"meets what it crosses\" prototype gives drag ∝ β and equipartition, but it kills orbits and is not in the rules (`loop2/state.md` 27b, §10.24).",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "thermo.maxwell-boltzmann",
  "name": "Gas speeds follow the Maxwell–Boltzmann distribution",
  "world": "gas speeds follow the Maxwell–Boltzmann distribution (Maxwell 1860; Miller & Kusch 1955). (Maxwell 1860; Miller & Kusch 1955)",
  "cells": [
   "Bodies' speeds settled by the churn.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured. Bodies run away (§10.15), so it is not expected.",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "thermo.fluctuation-dissipation",
  "name": "Response equals equilibrium fluctuation",
  "world": "response equals equilibrium fluctuation: Johnson noise and the Einstein relation D = μkT (Johnson 1928; Nyquist 1928; Callen & Welton 1951). (Johnson 1928; Nyquist 1928; Callen & Welton 1951)",
  "cells": [
   "The vacuum that knocks a body about is the vacuum that drags it.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "by implication: a body in the vacuum is kicked without bound (§10.15) and feels no drag (§10.19). Noise without dissipation is the relation's violation (an infinite effective temperature), not its absence: Einstein's D = μkT cannot hold with μ = ∞ and D finite (the critic's test-accuracy.md W31, 2026-12-28)",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "thermo.onsager",
  "name": "Cross-transport coefficients are symmetric",
  "world": "cross-transport coefficients are symmetric (Onsager 1931). (Onsager 1931)",
  "cells": [
   "Cross flows of rays and folds symmetric.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "thermo.fluctuation-theorem",
  "name": "Entropy production obeys P",
  "world": "entropy production obeys P(σ)/P(−σ) = e^{σt}, checked on RNA pulling (Evans, Cohen, Morriss 1993; Gallavotti & Cohen 1995; Jarzynski 1997; Crooks 1999; Liphardt et al. 2002; Collin et al. 2005). (Evans, Cohen, Morriss 1993; Gallavotti & Cohen 1995; Jarzynski 1997; Crooks 1999; Liphardt et al. 2002; Collin et al. 2005)",
  "cells": [
   "Running back is less likely by the churn made.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "thermo.landauer",
  "name": "Erasing a bit costs at least kT ln 2",
  "world": "erasing a bit costs at least kT ln 2 (Landauer 1961; Bérut et al. 2012). (Landauer 1961; Bérut et al. 2012)",
  "cells": [
   "A fold forgetting what met costs churn.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "temperature",
  "world": "average energy per degree of freedom",
  "cells": [
   "The vacuum's churn per way.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "entropy",
  "world": "log of the number of microstates",
  "cells": [
   "Fine states of the vacuum that look the same coarse.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "heat engines, Carnot",
  "world": "efficiency ≤ 1 − T_c/T_h",
  "cells": [
   "A body moved by a churn difference.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "Stefan-Boltzmann",
  "world": "radiated power ∝ T⁴",
  "cells": [
   "The vacuum's churn of packets.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "Wien's law",
  "world": "peak wavelength ∝ 1/T",
  "cells": [
   "Packet spacing set by the churn.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "Gibbs paradox",
  "world": "identical particles count once",
  "cells": [
   "Rays have no names.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "Maxwell's demon",
  "world": "sorting costs entropy",
  "cells": [
   "A fold reading a ray costs churn.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "Poincaré recurrence",
  "world": "a closed system returns eventually",
  "cells": [
   "A closed box of rules repeats, after astronomically long.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "thermodynamics",
  "id": "",
  "name": "ergodicity",
  "world": "time averages equal ensemble averages",
  "cells": [
   "The settled vacuum visits its fine states alike.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.anderson",
  "name": "Waves localise on a disordered graph",
  "world": "past a disorder strength a wave's spreading stops (Anderson localisation); light too (Anderson 1958; Wiersma et al. 1997)",
  "cells": [
   "A graph with folds and joins at random: a walk on it localises.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.more-vacuum-near-mass",
  "name": "More vacuum near mass",
  "world": "the user's picture: a body holds more room (vacuum) about it than empty space does, falling off with distance; fitted to SPARC it wanted √M/R² of extra vacuum (the user, 2026-12 (memory more-vacuum-near-mass); McGaugh, Lelli, Schombert 2016 for the curves)",
  "cells": [
   "Held space round a body: points kept folded where its rays sit.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "one seed of gravity.hubble's world read 2284 at r < 2 against 1808 and 1955 further out (the critic's W36); the settled vacuum held extra only within ~5 steps (memory more-vacuum-near-mass)",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.vacuum",
  "name": "Empty space is steady",
  "world": "the vacuum is the same everywhere and always (—)",
  "cells": [
   "One settled vacuum from every uneven start.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "settles from any start, rays and field agreeing",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.stability",
  "name": "Matter is stable",
  "world": "atoms don’t collapse; bulk matter has a floor (Dyson, Lenard 1967; Lieb 1976)",
  "cells": [
   "A body's turning keeps its region alive against the vacuum.",
   "",
   "A nucleus of closed spaces with the cloud round it."
  ],
  "state": [
   "not run",
   "not run",
   "partial"
  ],
  "says": [
   "",
   "",
   "an intact nucleus of closed space holds its level in every seed"
  ]
 },
 {
  "area": "matter",
  "id": "matter.extensivity",
  "name": "Energy and volume grow in proportion to N",
  "world": "energy and volume grow in proportion to N: stability of the second kind (Lieb & Thirring 1975). (Lieb & Thirring 1975)",
  "cells": [
   "Bodies' held space adding, not crowding.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. (no binding between closed spaces, §10.33)."
  ]
 },
 {
  "area": "matter",
  "id": "matter.sound",
  "name": "Media carry sound at c_s = √",
  "world": "media carry sound at c_s = √(K/ρ): 343 m/s in air (Laplace 1816). (Laplace 1816)",
  "cells": [
   "A swing in how many points are folded, passed on through a medium of bodies.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "partial. There is a damped sound branch at c_s ≈ .93 c under own-ways, with Q ≤ 5.5. As written it is overdamped except near the zone edge (§10.28, §10.34). There is no Landau gap.",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.viscosity",
  "name": "Fluids resist shear with a viscosity",
  "world": "fluids resist shear with a viscosity; a gas's viscosity is independent of pressure (Navier 1822; Stokes 1845; Maxwell 1860). (Navier 1822; Stokes 1845; Maxwell 1860)",
  "cells": [
   "Heading passed between neighbouring layers of a moving vacuum.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "holds (as a fluid). - ν ≈ .14–.15 and D ≈ 1, with rays and field within 15% (`loop2/state.md`; `refraction/why.md` §3). - ν moves under /t readings (R1 .26; R3 frozen at .707). - There is no transverse branch, so it is a fluid, not a solid (§10.34).",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.turbulence",
  "name": "At high Reynolds number energy cascades as k^−5/3",
  "world": "at high Reynolds number energy cascades as k^−5/3 (Kolmogorov 1941). (Kolmogorov 1941)",
  "cells": [
   "Heading cascading through ever smaller swirls of the vacuum.",
   "",
   ""
  ],
  "state": [
   "not measurable",
   "not run",
   "not run"
  ],
  "says": [
   "not posed. Re ≈ 7, and the ring is dead in ~7 ticks (hyd §39).",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.brownian",
  "name": "A body in a medium random-walks, ⟨x²⟩ = 2Dt, with D = kT/",
  "world": "a body in a medium random-walks, ⟨x²⟩ = 2Dt, with D = kT/(6πηa) (Einstein 1905; Perrin 1909). (Einstein 1905; Perrin 1909)",
  "cells": [
   "A body knocked about by the vacuum's folds.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails. It heats without bound, reaching 0.8–1 c in 300 ticks with no relaxation (§10.15, §10.19; `loop2/state.md` 27).",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.diffusion",
  "name": "Concentrations relax by Fick's law, J = −D∇n",
  "world": "concentrations relax by Fick's law, J = −D∇n (Fick 1855; Fourier 1822). (Fick 1855; Fourier 1822)",
  "cells": [
   "Rays wandering by refraction.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "holds. Heading diffuses with D ≈ 1 on both levels (`loop2/state.md`; `loop2/research.md` R1).",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.phase-transitions",
  "name": "Matter changes phase sharply, with critical points of universal…",
  "world": "matter changes phase sharply, with critical points of universal exponents; 3D Ising β = 0.3265(3) (Landau 1937; Pelissetto & Vicari 2002). (Landau 1937; Pelissetto & Vicari 2002)",
  "cells": [
   "Hubs percolating or not: the vacuum's two attractors.",
   "",
   ""
  ],
  "state": [
   "unknown",
   "not run",
   "not run"
  ],
  "says": [
   "not measured. The vacuum settles to one value from any start (`loop2/state.md`).",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.crystals",
  "name": "Solids are periodic lattices that diffract X-rays by Bragg's law",
  "world": "solids are periodic lattices that diffract X-rays by Bragg's law (von Laue 1912; Bragg 1913). (von Laue 1912; Bragg 1913)",
  "cells": [
   "-",
   "-",
   "Nuclei lining up where their clouds' open ways meet."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. (no binding between closed spaces, §10.33)."
  ]
 },
 {
  "area": "matter",
  "id": "matter.heat-capacity",
  "name": "Solids have C = 3R at high T and C ∝ T³ at low T",
  "world": "solids have C = 3R at high T and C ∝ T³ at low T (Dulong & Petit 1819; Debye 1912). (Dulong & Petit 1819; Debye 1912)",
  "cells": [
   "A body's internal turning taking up churn.",
   "",
   ""
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.conductors",
  "name": "J = σE",
  "world": "J = σE (Ohm 1827). Metals, insulators and semiconductors differ by band gap, Si 1.12 eV (Drude 1900; Bloch 1928; Wilson 1931). (Drude 1900; Bloch 1928; Wilson 1931)",
  "cells": [
   "-",
   "-",
   "Charges moving through shared clouds."
  ],
  "state": [
   "not run",
   "not run",
   "not measurable"
  ],
  "says": [
   "",
   "",
   "not posed. Charge sources no field (`loop2/state.md` 27), and no mobile charge carriers are defined."
  ]
 },
 {
  "area": "matter",
  "id": "matter.superconductivity",
  "name": "Zero resistance below T_c, field expulsion, and a flux quantum h/2e",
  "world": "zero resistance below T_c, field expulsion, and a flux quantum h/2e (Onnes 1911; Meissner & Ochsenfeld 1933; BCS 1957; Deaver & Fairbank 1961). (Onnes 1911; Meissner & Ochsenfeld 1933; BCS 1957; Deaver & Fairbank 1961)",
  "cells": [
   "-",
   "-",
   "Pairs of charges moving as one sub-cycle."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.superfluidity",
  "name": "He-II flows without viscosity below a critical velocity set by its…",
  "world": "He-II flows without viscosity below a critical velocity set by its roton gap (Kapitsa 1938; Allen & Misener 1938; Landau 1941). (Kapitsa 1938; Allen & Misener 1938; Landau 1941)",
  "cells": [
   "A flow of the vacuum too slow to make churn.",
   "",
   ""
  ],
  "state": [
   "fails",
   "not run",
   "not run"
  ],
  "says": [
   "fails (vacuum). There is no Landau gap (§10.28).",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.quantum-hall",
  "name": "Hall resistance is quantised at h/",
  "world": "Hall resistance is quantised at h/(νe²) (von Klitzing 1980; Tsui, Störmer, Gossard 1982). (von Klitzing 1980; Tsui, Störmer, Gossard 1982)",
  "cells": [
   "-",
   "-",
   "Charges turned by a steer into whole orbits."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "matter.magnetic-materials",
  "name": "Materials are dia-, para- or ferromagnetic, with the Curie law and…",
  "world": "materials are dia-, para- or ferromagnetic, with the Curie law and Curie points (Fe at 1043 K). Classical physics gives none (Curie 1895; Weiss 1907; Heisenberg 1928; Bohr–van Leeuwen 1911/1919). (Curie 1895; Weiss 1907; Heisenberg 1928; Bohr–van Leeuwen 1911/1919)",
  "cells": [
   "-",
   "-",
   "Sub-cycles of many nuclei turning alike or not."
  ],
  "state": [
   "not run",
   "not run",
   "not run"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "semiconductors",
  "world": "a band gap small enough to cross",
  "cells": [
   "-",
   "-",
   "Clouds with a small gap between shared ways."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "band structure",
  "world": "electrons in bands in a crystal",
  "cells": [
   "-",
   "-",
   "Shared ways repeating with the lattice of nuclei."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "phonons",
  "world": "quantised vibrations of a crystal",
  "cells": [
   "A swing in folds passed between nuclei.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "topological insulators",
  "world": "conducting edges, insulating inside",
  "cells": [
   "-",
   "-",
   "Charges that can move only at a region's edge."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "Bose-Einstein condensates in gases",
  "world": "atoms in one state below μK",
  "cells": [
   "Many bodies sharing one sub-cycle.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "plasma",
  "world": "ionised gas",
  "cells": [
   "-",
   "-",
   "Clouds stripped from nuclei."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "glass",
  "world": "a solid with no lattice",
  "cells": [
   "-",
   "-",
   "Nuclei stuck before lining up."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "liquid crystals",
  "world": "order in direction, not place",
  "cells": [
   "-",
   "-",
   "Sub-cycles lined up, bodies not."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "critical exponents, universality",
  "world": "phase transitions alike across systems",
  "cells": [
   "Hubs at the edge of percolating.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "spontaneous magnetisation",
  "world": "a ferromagnet picks a direction",
  "cells": [
   "-",
   "-",
   "Sub-cycles settling alike."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "thermal expansion",
  "world": "solids grow when heated",
  "cells": [
   "-",
   "-",
   "More churn, more room between nuclei."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "surface tension",
  "world": "liquids minimise surface",
  "cells": [
   "-",
   "-",
   "Clouds pulled more from inside than out."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "elasticity, Hooke",
  "world": "stress proportional to strain",
  "cells": [
   "-",
   "-",
   "Shared ways stretched a little."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "Kondo effect",
  "world": "resistance rising at low T near magnetic impurities",
  "cells": [
   "-",
   "-",
   "A sub-cycle catching passing charges."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "matter",
  "id": "",
  "name": "Josephson effect",
  "world": "supercurrent across a gap",
  "cells": [
   "-",
   "-",
   "Pairs' sub-cycle crossing a join."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "constants",
  "id": "",
  "name": "G",
  "world": "6.674×10⁻¹¹ m³/kg s²",
  "cells": [
   "The share of a body's turning that holds space.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "constants",
  "id": "",
  "name": "c",
  "world": "299 792 458 m/s",
  "cells": [
   "One step a tick.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "constants",
  "id": "",
  "name": "ħ",
  "world": "1.055×10⁻³⁴ J s",
  "cells": [
   "The smallest change: one ray.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "constants",
  "id": "",
  "name": "k_B",
  "world": "1.381×10⁻²³ J/K",
  "cells": [
   "The churn per way.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "constants",
  "id": "",
  "name": "e",
  "world": "1.602×10⁻¹⁹ C",
  "cells": [
   "-",
   "One ray's sign.",
   "One charge label."
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "constants",
  "id": "",
  "name": "number of dimensions",
  "world": "three of space, one of time",
  "cells": [
   "The ways at a point: the lattice that settles.",
   "",
   ""
  ],
  "state": [
   "idea",
   "idea",
   "idea"
  ],
  "says": [
   "",
   "",
   ""
  ]
 },
 {
  "area": "consistency",
  "id": "consistency.rays-field",
  "name": "The rays and the field are one dynamics",
  "world": "the continuous form is the rays’ mean, pass by pass (derivations/G.md dynamics.equivalent)",
  "cells": [
   "The field is the rays' dynamics in expectation, nothing left out.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "equal on the mean; under /t one a point the rays spread headings 1.4× more than the field",
   "",
   ""
  ]
 },
 {
  "area": "consistency",
  "id": "consistency.discrete-continuum",
  "name": "The discrete world agrees with the continuum",
  "world": "a reading on the rays agrees with its derivation (memory discrete-move-order-dependence)",
  "cells": [
   "The continuous model is the discrete rules averaged.",
   "",
   ""
  ],
  "state": [
   "partial",
   "not run",
   "not run"
  ],
  "says": [
   "residual 5–8%, a correlation",
   "",
   ""
  ]
 },
 {
  "area": "consistency",
  "id": "consistency.readings-act",
  "name": "Every reading acts",
  "world": "what the rules leave open changes the world when chosen (test/trades.test.ts)",
  "cells": [
   "Every reading the text leaves open changes something, or it is no reading.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "every /t reading changes the hash, all distinct",
   "",
   ""
  ]
 },
 {
  "area": "consistency",
  "id": "consistency.joins-local",
  "name": "Far from joins, the lattice is plain",
  "world": "a join changes only what is near it (test/trades.test.ts)",
  "cells": [
   "Away from joins the graph is the plain lattice.",
   "",
   ""
  ],
  "state": [
   "holds",
   "not run",
   "not run"
  ],
  "says": [
   "far from the joins the field matches a plain space to 4×10⁻⁵ of its spread",
   "",
   ""
  ]
 }
]
