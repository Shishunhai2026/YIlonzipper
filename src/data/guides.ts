/**
 * Technical guides.
 *
 * Content is the manufacturer's own published English guide copy, restructured
 * into typed blocks so it can be rendered semantically (real H2/H3, real tables)
 * rather than as pre-formatted text. Wording, figures and test conditions are
 * unchanged; only the markup around them is new.
 *
 * Blocks are a discriminated union so a second locale can supply the same shape.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { type: 'callout'; title: string; text: string };

export type Guide = {
  slug: string;
  title: string;
  subtitle: string;
  /** One-sentence summary used on cards and as the meta description basis. */
  summary: string;
  seoKeyword: string;
  updated: string;
  relatedProductIds: string[];
  relatedApplicationSlugs: string[];
  blocks: Block[];
};

export const guides: Guide[] = [
  {
    slug: 'zipper-selection-guide',
    title: 'Airtight Waterproof Zipper Selection Guide',
    subtitle: 'Four steps to choose rating, size, material and custom specification',
    summary:
      'Choose an airtight waterproof zipper in four steps: waterproof rating, size, material and custom specification. Includes the published IPX6–IPX8, #5/#8/#10 and material comparisons.',
    seoKeyword: 'waterproof zipper selection guide',
    updated: '2026-09-16',
    relatedProductIds: ['1', '2', '4', '5', '6', '8'],
    relatedApplicationSlugs: ['military-equipment', 'waterproof-gear', 'drysuits-underwater'],
    blocks: [
      {
        type: 'p',
        text: 'Selection comes down to four things: waterproof rating (IPX6–IPX8), size (#5/#8/#10), material (TPU/PEVA/silicone/nylon), and customisation (length/width/colour/slider). Identify your application first, then match sealing needs from high to low to narrow down the model.',
      },
      { type: 'h2', text: 'Step 1: Determine the waterproof rating' },
      {
        type: 'table',
        caption: 'Waterproof rating, protection and typical uses',
        head: ['Rating', 'Protection', 'Typical uses', 'YILON products'],
        rows: [
          ['IPX6', 'Powerful water jets', 'Rainwear, dry bags, standard waterproof wear', 'PEVA / TPU waterproof zippers'],
          ['IPX7', 'Temporary immersion (1 m, 30 min)', 'Wading gear, snorkelling, water sports', '#5/#8 TPU watertight zippers'],
          ['IPX8', 'Continuous immersion (>1 m, by agreement)', 'Drysuits, deep-sea workwear, military/medical pressure sealing', '#8/#10 TPU airtight zippers'],
        ],
      },
      { type: 'h2', text: 'Step 2: Choose the size' },
      {
        type: 'table',
        head: ['Size', 'Approx. chain width', 'Applications'],
        rows: [
          ['#5', '~5 mm', 'Lightweight garments, dry bags, general outdoor gear'],
          ['#8', '~8 mm', 'Protective suits, drysuits, inflatable products'],
          ['#10', '~10 mm', 'Heavy industry, military, rapid roller doors, high-pressure sealing'],
        ],
      },
      { type: 'h2', text: 'Step 3: Choose the material' },
      {
        type: 'ul',
        items: [
          'TPU: best all-round performance — elasticity, abrasion and hydrolysis resistance, -30 to 70°C range, first choice for airtight sealing.',
          'PEVA: lightweight and low-cost, for everyday waterproofing.',
          'Silicone rubber: highly flexible and weather-resistant, used for drysuit envelopes.',
          'Nylon: soft, good for watertight uses, but less effective than one-piece TPU for high-pressure airtight sealing.',
        ],
      },
      { type: 'h2', text: 'Step 4: Confirm the 12 customisation parameters' },
      {
        type: 'p',
        text: 'Application, length range, opening length, size/tape width, colour, slider style, end structure, material, waterproof rating, oil-resistance requirement, test conditions, and quantity.',
      },
      {
        type: 'callout',
        title: 'What YILON supports',
        text: 'We support #5/#8/#10, chain width 35–70 mm, length 5 cm–100 m, and full colour customisation; provide IPX6–IPX8 test reports, 60 kPa sealing strength and 3,000+ open/close cycles; with full sample-to-production support.',
      },
    ],
  },
  {
    slug: 'airtight-vs-watertight-vs-waterproof',
    title: 'Airtight vs Watertight vs Waterproof Zippers',
    subtitle: 'A complete comparison of three sealing levels',
    summary:
      'Airtight, watertight and waterproof are three different sealing levels. This guide compares their definitions, ratings, structure and typical uses — and the one question that tells you which you need.',
    seoKeyword: 'airtight vs watertight zipper',
    updated: '2026-09-16',
    relatedProductIds: ['1', '4', '5', '8'],
    relatedApplicationSlugs: ['drysuits-underwater', 'military-equipment', 'rainwear-dry-bags'],
    blocks: [
      {
        type: 'p',
        text: 'These are three levels of sealing: airtight zippers block both air and liquid and handle pressure differentials — the highest grade; watertight zippers block liquid water and handle short immersion but not sustained pressure; waterproof zippers resist splashes and brief rain. The simple test: does your product need to hold pressure?',
      },
      { type: 'h2', text: 'Airtight vs watertight vs waterproof' },
      {
        type: 'table',
        head: ['Type', 'Definition', 'Rating', 'Structure', 'Typical uses'],
        rows: [
          [
            'Airtight',
            'Blocks air & liquid, holds pressure',
            'IPX8 + pressure test',
            'One-piece TPU, sealing lip, minimal seams',
            'Drysuits, military, medical isolation, high-pressure inflatables',
          ],
          [
            'Watertight',
            'Blocks liquid water, short immersion',
            'IPX7',
            'Nylon/TPU composite, tape seal',
            'Wading suits, snorkelling, outdoor dry bags',
          ],
          [
            'Waterproof',
            'Splash and rain resistance',
            'IPX6',
            'Coating or standard tape',
            'Rainwear, general outdoor, everyday items',
          ],
        ],
      },
      { type: 'h2', text: 'Key differences' },
      {
        type: 'ul',
        items: [
          'Pressure: airtight holds pressure differentials; watertight and waterproof do not.',
          'Immersion: IPX7 lasts ~30 min; IPX8 allows continuous immersion.',
          'Structure: airtight zippers use one-piece TPU with fewer seams and lower failure risk.',
          'Material & flexibility: higher grades mean thicker material — balance flexibility against strength.',
        ],
      },
      {
        type: 'callout',
        title: 'Choosing between the three',
        text: 'YILON covers waterproof, watertight and airtight grades. Our engineering team can recommend the right level to avoid over-engineering costs or under-sealing failures.',
      },
    ],
  },
  {
    slug: 'ipx-waterproof-rating-guide',
    title: 'IPX Waterproof Rating Guide: IPX6, IPX7, IPX8',
    subtitle: 'Understand waterproof rating codes on zippers and gear',
    summary:
      'What IPX6, IPX7 and IPX8 actually mean, with the IEC 60529 test conditions behind each rating and the limitations of using IPX alone to specify a sealed zipper.',
    seoKeyword: 'IPX waterproof rating',
    updated: '2026-09-16',
    relatedProductIds: ['1', '2', '4', '5', '9'],
    relatedApplicationSlugs: ['drysuits-underwater', 'waterproof-gear'],
    blocks: [
      {
        type: 'p',
        text: 'IPX is the water-protection code in IEC 60529. The higher the number, the stronger the protection. When buying zippers you will most often see IPX6 / IPX7 / IPX8: IPX6 resists powerful jets, IPX7 handles temporary immersion, IPX8 allows continuous immersion.',
      },
      { type: 'h2', text: 'IPX rating chart' },
      {
        type: 'table',
        head: ['Rating', 'Test conditions', 'Protection', 'Typical uses'],
        rows: [
          ['IPX4', 'Splashing water', 'Everyday splashes', 'Light outdoor, everyday items'],
          ['IPX5', 'Water jets (low pressure)', 'General jets', 'Outdoor sports gear'],
          ['IPX6', 'Powerful jets (12.5 mm nozzle, 100 L/min, 3 m, ≥3 min)', 'Storm-level jets', 'Rainwear, dry bags, fast-dry wear'],
          ['IPX7', 'Immersion 1 m for 30 min', 'Temporary immersion', 'Wading, snorkelling, water sports'],
          ['IPX8', 'Continuous immersion >1 m (depth & duration per agreement)', 'Continuous immersion', 'Drysuits, military, medical pressure-sealed equipment'],
        ],
      },
      { type: 'h2', text: 'Important notes' },
      {
        type: 'ul',
        items: [
          'IPX covers water ingress only — it does not equal airtightness or pressure retention; for that, check sealing-pressure tests such as 60 kPa.',
          'A product can pass multiple ratings; rely on the manufacturer’s test report.',
          'Ask suppliers for third-party or factory test reports for the rating you need.',
        ],
      },
      {
        type: 'callout',
        title: 'YILON testing',
        text: 'YILON offers IPX6–IPX8 full-rating testing; airtight zippers additionally carry a 60 kPa sealing-pressure test, with factory reports included.',
      },
    ],
  },
  {
    slug: 'drysuit-zipper-materials',
    title: 'Drysuit Zipper Materials & Test Standards',
    subtitle: 'Material selection and testing for drysuit envelope zippers',
    summary:
      'Why silicone rubber is used for drysuit envelope zippers, how salt water and deep-sea pressure affect the seal, and what to test before specifying an IPX8 drysuit closure.',
    seoKeyword: 'drysuit zipper',
    updated: '2026-09-16',
    relatedProductIds: ['9', '6'],
    relatedApplicationSlugs: ['drysuits-underwater'],
    blocks: [
      {
        type: 'p',
        text: 'A drysuit envelope is a continuous-immersion closure, not a splash-resistant one. Material choice drives how the seal behaves under pressure, in salt water, and across the thousands of cycles a working drysuit sees.',
      },
      { type: 'h2', text: 'Material comparison for drysuit closures' },
      {
        type: 'table',
        head: ['Material', 'Behaviour', 'Suited to'],
        rows: [
          ['Silicone rubber', 'Highly flexible, weather-resistant, excellent saltwater resistance', 'Drysuit envelopes, deep-sea and underwater rescue work'],
          ['TPU', 'Elasticity, abrasion and hydrolysis resistance, -30 to 70°C', 'Airtight pressure-sealed assemblies'],
          ['Nylon woven + TPU', 'Soft and flexible, good watertight performance', 'Watertight garments where a one-piece TPU build is unnecessary'],
        ],
      },
      { type: 'h2', text: 'Published drysuit envelope specification' },
      {
        type: 'table',
        head: ['Parameter', 'Value'],
        rows: [
          ['Size', '#5 / #8'],
          ['Material', 'Silicone Rubber'],
          ['Waterproof rating', 'IPX8'],
          ['Saltwater resistance', 'Excellent'],
          ['Process', 'HF welding, bonding'],
          ['Environment', 'Deep-sea high pressure'],
        ],
      },
      { type: 'h2', text: 'What to test' },
      {
        type: 'ul',
        items: [
          'Immersion testing to the depth and duration your project requires — IPX8 is defined by agreement, not by a fixed number.',
          'Open/close cycle testing; the published durability figure across the range is 3,000+ cycles.',
          'Salt spray testing where the suit will be used in seawater.',
          'Assembly testing with the finished suit, including the neck and sleeve seals.',
        ],
      },
      {
        type: 'callout',
        title: 'Accessories',
        text: 'Neck seal and sleeve seal accessories are published alongside the YILON drysuit envelope zipper.',
      },
    ],
  },
  {
    slug: 'tpu-zipper-manufacturing',
    title: 'TPU Airtight Zipper Manufacturing Process',
    subtitle: 'How a TPU airtight zipper is built and assembled',
    summary:
      'How TPU airtight zippers are constructed and joined to a host material — high-frequency welding, sewing with tape, and bonding — and what each process means for seal integrity.',
    seoKeyword: 'TPU zipper manufacturing',
    updated: '2026-09-16',
    relatedProductIds: ['1', '2', '3', '8'],
    relatedApplicationSlugs: ['waterproof-gear', 'protective-suits'],
    blocks: [
      {
        type: 'p',
        text: 'TPU is the manufacturer’s first choice for airtight sealing: it combines elasticity with abrasion and hydrolysis resistance across a -30 to 70°C range, and it can be welded rather than only sewn.',
      },
      { type: 'h2', text: 'Published assembly processes' },
      {
        type: 'table',
        head: ['Process', 'Used on', 'Notes'],
        rows: [
          ['HF welding, sewing/tape, bonding', '#10 plastic, #5 plastic, circular airtight zipper', 'Full combination available on the plastic and circular ranges'],
          ['HF welding, tape, bonding', 'Self-healing airtight zipper', 'Sewing is not listed for this product'],
          ['HF welding, sewing', 'PEVA airtight zipper, high-speed roller door zipper', 'Simpler two-process route'],
          ['HF welding, bonding', 'Drysuit envelope zipper', 'Suited to silicone rubber'],
        ],
      },
      { type: 'h2', text: 'Why high-frequency welding matters' },
      {
        type: 'ul',
        items: [
          'Welding fuses the zipper tape to the host material instead of perforating it, so the seal is not interrupted by stitch holes.',
          'It suits TPU and PVC panels — the materials used on dry bags, inflatables and protective coverings.',
          'Where the host material cannot be welded, sewing followed by seam taping is the published alternative.',
        ],
      },
      {
        type: 'callout',
        title: 'Sealing performance',
        text: 'Airtight TPU builds are published with 60 kPa sealing strength (#10 plastic and circular) and 3,000+ open/close cycles.',
      },
    ],
  },
  {
    slug: 'inflatable-gear-sealing',
    title: 'Sealing Solutions for Inflatable Boats, SUPs and Tents',
    subtitle: 'Choosing a closure for inflatable gear',
    summary:
      'What an inflatable closure has to do — hold air pressure, survive folding and resist abrasion — and how airtight zipper specification follows from that.',
    seoKeyword: 'inflatable boat zipper',
    updated: '2026-09-16',
    relatedProductIds: ['3', '1', '8'],
    relatedApplicationSlugs: ['waterproof-gear', 'sealed-bags-luggage'],
    blocks: [
      {
        type: 'p',
        text: 'An inflatable closure is a pressure seal first. It is folded, packed and inflated repeatedly, and it has to hold air as well as keep water out — which puts it in the airtight category rather than the watertight one.',
      },
      { type: 'h2', text: 'What to specify' },
      {
        type: 'ul',
        items: [
          'Sealing strength: airtight builds are published with a 60 kPa sealing pressure test (#10 plastic, circular).',
          'Derail recovery: the self-healing airtight zipper resets automatically after derailing, which matters on inflatables and rescue equipment where failure is not an option.',
          'Closed-loop openings: where the port is not a straight line, the circular airtight zipper gives 360-degree sealing.',
          'Assembly: HF welding suits the TPU and PVC panels used on inflatables.',
        ],
      },
      { type: 'h2', text: 'Published values to check against your project' },
      {
        type: 'table',
        head: ['Parameter', 'Published value'],
        rows: [
          ['Seal strength (#10 plastic, circular)', '60 kPa'],
          ['Seal strength (#5 plastic, self-healing)', '30 kPa'],
          ['Tensile strength (#10 plastic, circular)', '1100 N/5 cm'],
          ['Heat resistance (TPU)', '-30°C ~ 70°C'],
          ['Durability', '3000+ cycles'],
        ],
      },
      {
        type: 'callout',
        title: 'Confirm against your own test',
        text: 'Published values are reference figures. The pressure actually withstood depends on size, material, installation method and end structure — confirm against your project’s test conditions.',
      },
    ],
  },
  {
    slug: 'top-airtight-zipper-manufacturers',
    title: 'Airtight Waterproof Zipper Manufacturers: A Sourcing Guide',
    subtitle: 'How to compare airtight zipper suppliers',
    summary:
      'What to compare when sourcing airtight waterproof zippers — published test values, material capability, process range, customisation envelope and documentation.',
    seoKeyword: 'airtight zipper manufacturer',
    updated: '2026-09-16',
    relatedProductIds: ['1', '2', '5', '6', '9'],
    relatedApplicationSlugs: ['military-equipment', 'drysuits-underwater'],
    blocks: [
      {
        type: 'p',
        text: 'Airtight zippers are not a commodity. Two suppliers can both quote “IPX8 waterproof zipper” and still be producing closures that behave completely differently under pressure. The difference is what they are willing to publish and test.',
      },
      { type: 'h2', text: 'What to compare' },
      {
        type: 'table',
        head: ['Criterion', 'What to ask for'],
        rows: [
          ['Published test values', 'A seal-strength figure (e.g. 60 kPa), a cycle figure (e.g. 3,000+), and the test conditions behind them'],
          ['Rating coverage', 'Whether the supplier tests IPX6, IPX7 and IPX8, and under what nozzle, depth and duration'],
          ['Material range', 'TPU, PEVA, silicone rubber and nylon woven capability rather than a single material'],
          ['Process range', 'HF welding, sewing with tape, and bonding — because the process must match your host material'],
          ['Customisation envelope', 'Length range, tape width, colour, slider and opening style'],
          ['Documentation', 'Test reports for the rating you need, and certification documents on request'],
        ],
      },
      { type: 'h2', text: 'Red flags' },
      {
        type: 'ul',
        items: [
          'A rating quoted without test conditions — IPX8 is defined “by agreement”, so the depth and duration must be stated.',
          'No published seal-strength figure for an airtight product; water rating alone does not describe pressure performance.',
          'A single material offered for every application.',
          'Unwillingness to sample against your own material — the finished assembly is what has to pass, not the zipper alone.',
        ],
      },
      {
        type: 'callout',
        title: 'YILON in context',
        text: 'YILON publishes #5/#8/#10 sizes, 35–70 mm chain width, 5 cm–100 m length, IPX6–IPX8 testing, 60 kPa sealing strength and 3,000+ cycle durability, with certification documents available on request.',
      },
    ],
  },
  {
    slug: 'custom-zipper-procurement-checklist',
    title: 'Custom Airtight Zipper: Procurement Checklist',
    subtitle: 'The parameters and process for a custom order',
    summary:
      'A complete procurement checklist for custom airtight zippers: the parameters to supply, the sample validation steps, and the acceptance criteria to agree before mass production.',
    seoKeyword: 'custom waterproof zipper',
    updated: '2026-09-16',
    relatedProductIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
    relatedApplicationSlugs: ['military-equipment', 'waterproof-gear', 'industrial-fast-doors'],
    blocks: [
      {
        type: 'p',
        text: 'A custom airtight zipper order succeeds or fails on the parameters agreed up front. This checklist covers what to supply at enquiry, what to validate at sample stage, and what to sign off before mass production.',
      },
      { type: 'h2', text: 'Step 1: Supply these parameters with your enquiry' },
      {
        type: 'ul',
        items: [
          'Use case and application',
          'Length range (5 cm to 100 m) and effective opening length',
          'Size or tape width',
          'Colour',
          'Opening style and slider count',
          'Host material to be joined',
          'Target waterproof rating (IPX6 / IPX7 / IPX8)',
          'Oil resistance requirement',
          'Test conditions and acceptance criteria',
          'Sample, trial production and mass production quantities',
        ],
      },
      { type: 'h2', text: 'Step 2: Validate at sample stage' },
      {
        type: 'table',
        head: ['Check', 'What to confirm'],
        rows: [
          ['Model and colour', 'Matches the drawing and the target assembly'],
          ['Length and opening style', 'Effective opening length is correct in the finished assembly'],
          ['Slider and end structure', 'Type, count and end treatment as specified'],
          ['Dimensions and tolerances', 'Measured against the agreed drawing'],
          ['Cycle testing', '3,000+ open/close cycles as published'],
          ['Airtight / watertight testing', 'At the rating and test conditions agreed'],
          ['Assembly test with your material', 'Installed into the real host material, not tested loose'],
          ['Packaging and batch identification', 'Traceability and packing agreed before scale-up'],
        ],
      },
      { type: 'h2', text: 'Step 3: Agree before mass production' },
      {
        type: 'ul',
        items: [
          'Lead time — sampling is a 7–15 day reference and mass production 15–30 days, subject to confirmation',
          'Sampling method and acceptance criteria',
          'Batch identification and traceability',
          'Documentation: test reports for the agreed rating',
        ],
      },
      {
        type: 'callout',
        title: 'MOQ',
        text: 'The minimum order quantity depends on specification and material — there is no single figure. Include your estimated quantity with your enquiry and it will be confirmed against your project.',
      },
    ],
  },
  {
    slug: 'drysuit-zipper-replacement-guide',
    title: 'Drysuit Zipper Replacement: Sizing, Sealing Class & Maintenance',
    subtitle: 'A YILON specification guide for repair technicians and OEM service teams covering dimensional measurement, airtight sealing class selection, installation methods, and maintenance routines.',
    summary: 'Learn how to specify a drysuit zipper replacement without misfit returns. This guide covers chain width, tape width, end-tab allowance, airtight vs. waterproof sealing class, installation do’s and don’ts, and post-installation maintenance. Includes #10 and #5 resin airtight zipper specs and validation steps.',
    seoKeyword: 'drysuit zipper replacement',
    updated: '2025-04-02',
    relatedProductIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
    relatedApplicationSlugs: ['cleanrooms', 'cold-chain', 'drysuits-underwater', 'industrial-fast-doors', 'inflatable-boats', 'military-equipment', 'protective-suits', 'rainwear-dry-bags', 'rescue-equipment', 'sealed-bags-luggage', 'waterproof-gear'],
    blocks: [
      { type: 'p', text: 'Replacing a drysuit zipper is not the same as replacing a standard garment zipper. The closure sits in a safety-critical sealing plane, must hold positive gas pressure, and must survive repeated flexing, saltwater exposure, and heavy slider cycling. This guide from YILON covers the dimensional measurements, sealing class selection, installation rules, and maintenance routines that reduce misfit returns and post-installation leaks. It is written for drysuit repair technicians, OEM service teams, dive shops, and mission-critical diving operations that need to specify a replacement airtight zipper before ordering.' },
      { type: 'h2', text: 'Why sealing class determines drysuit zipper replacement compatibility' },
      { type: 'p', text: 'Because a drysuit must hold internal air pressure, any replacement closure must provide an airtight seal, not just water resistance. Water-resistant and waterproof zippers resist liquid ingress, but they are not necessarily designed to retain gas pressure. In the YILON evidence catalog, the #10 Resin Airtight Zipper is listed as IPX8, the PEVA Airtight Zipper is rated IPX7, the #5 Nylon Woven Waterproof Zipper is rated IPX6, and the Drysuit Envelope Zipper has a waterproof rating of IPX8. For a drysuit closure, only an airtight sealing class is appropriate; specifying a water-resistant zipper creates a safety risk and almost always requires rework.' },
      { type: 'h2', text: 'Measure chain width, tape width, and end-tab allowance before ordering' },
      { type: 'p', text: 'Before ordering, measure the existing zipper’s chain width, tape width, end-tab length, and slider type. The #10 Resin Airtight Zipper has a chain width of 10 mm, a tape width of 45 mm, and an end tab of 20 mm. The #5 Resin Airtight Zipper has a chain width of 5 mm and a tape width of 35 mm. Also record the end-tab length on the installed zipper because the slider must park without over-travel. A dimensional mismatch in any of these three areas will cause installation failure, even if the zipper length is correct.' },
      { type: 'h3', text: 'Chain width and tape width measurement point' },
      { type: 'p', text: 'Measure chain width across the closed teeth at the widest point, not across the tape. Tape width is measured from one outer tape edge to the other across the sealing plane. For the #10 Resin Airtight Zipper these dimensions are 10 mm and 45 mm respectively; for the #5 Resin Airtight Zipper they are 5 mm and 35 mm respectively. Do not measure the slider width and assume it matches the chain size.' },
      { type: 'h3', text: 'End-tab allowance and slider parking geometry' },
      { type: 'p', text: 'The end-tab allowance is the reinforced section beyond the last zipper element where the slider can park fully closed. If the replacement zipper has a shorter end-tab allowance than the original, the slider may not park correctly and can over-travel, damaging the sealing zone. The #10 Resin Airtight Zipper has an end tab of 20 mm, the #5 Resin Airtight Zipper has an end tab of 16 mm, and the Self-Healing Airtight Zipper has an end tab of 20 mm. Record this dimension from the existing suit and specify it explicitly.' },
      { type: 'h2', text: 'Airtight zipper sizing: #10 vs #5 dimensional and performance differences' },
      { type: 'p', text: 'The two most common replacement sizes in the YILON airtight range are #10 and #5. Size #10 provides higher seal strength, tensile strength, and wide tape for heavy drysuits and demanding shoulder or chest entry paths. Size #5 is lighter and more flexible, but still airtight. The table below compares catalog data for these two resin airtight zippers.' },
      { type: 'table', caption: 'Comparison of #10 and #5 Resin Airtight Zippers', head: ['Specification', '#10 Resin Airtight Zipper', '#5 Resin Airtight Zipper'], rows: [['Chain width', '10 mm', '5 mm'], ['Tape width', '45 mm', '35 mm'], ['End tab', '20 mm', '16 mm'], ['Seal strength', '60 kPa', '30 kPa'], ['Tensile strength', '1100 N/5 cm', '800 N/5 cm'], ['Heat resistance', '-30°C ~ 70°C', '-30°C ~ 70°C'], ['Durability', '3000+ cycles', '3000+ cycles'], ['IPX rating', 'IPX8', 'IPX8']] },
      { type: 'p', text: 'For applications where a lighter airtight zipper is preferred, the Self-Healing Airtight Zipper offers a chain width of 5 mm, an end tab of 20 mm, and a seal strength of 30 kPa. If the suit does not need gas retention but only splash protection, the #5 Nylon Woven Waterproof Zipper is rated IPX6, but it is not a drysuit replacement. The Drysuit Envelope Zipper is made from Silicone Rubber and is rated IPX8, suitable for deep-sea high-pressure environments.' },
      { type: 'h2', text: 'Installation methods: bonding, welding, and sealing-zone do\'s and don\'ts' },
      { type: 'p', text: 'Replacement airtight zippers must be installed by bonding or welding the tape to the suit panel. The YILON airtight zipper range supports HF welding, sewing/tape, and bonding processes depending on the product and host material. However, stitching through the sealing zone creates a direct leak path and must be avoided. If the suit uses trilaminate, neoprene, or vulcanized rubber, the selected adhesive or welding process must match the host material and the zipper’s TPU or silicone tape.' },
      { type: 'ul', items: ['Measure the existing zipper end-tab allowance before removing the old closure.', 'Bond or weld the zipper tape to the suit panel; do not sew through the sealing zone.', 'Respect the end-tab allowance and confirm the slider parks fully without over-travel.', 'Test the installed zipper for gas leakage after installation before returning the suit to service.'] },
      { type: 'h2', text: 'Maintenance after replacement: rinse, lubricate, and storage routines' },
      { type: 'p', text: 'After the replacement zipper is installed, maintenance determines how long the seal remains reliable. Rinse the zipper with fresh water after saltwater use, dry it fully open, and apply a silicone or paraffin wax lubricant to the chain periodically. Avoid forcing the slider beyond the end-tab, and remove any sand or debris from the slider track before closing.' },
      { type: 'ul', items: ['Rinse with fresh water immediately after saltwater exposure.', 'Dry the zipper fully open before storage.', 'Lubricate the zipper chain with silicone or paraffin wax.', 'Store the suit with the zipper closed but with the slider parked in the end-tab zone.'] },
      { type: 'h2', text: 'Validation and documentation for airtight replacement drysuit zippers' },
      { type: 'callout', title: 'Airtight replacement requirements', text: 'The manufacturer states: A drysuit must hold air, so the replacement closure must be airtight, not merely water-resistant. Drysuit zipper installation requires bonding or welding the ends; stitching through the sealing zone creates a leak path. After saltwater use, the zipper should be rinsed with fresh water, dried fully open, and lubricated with silicone or paraffin wax. Original documents are available on request.' },
      { type: 'p', text: 'Before committing to a batch, request specifications and a sample to validate fit and sealing performance on your specific suit model. The #10 Resin Airtight Zipper has a seal strength of 60 kPa and a durability of 3000+ cycles according to catalog data. This information supports first-article approval without replacing your own installed-suit validation.' },
      { type: 'h2', text: 'FAQ' },
      { type: 'h3', text: 'How do I determine the correct zipper size for drysuit zipper replacement?' },
      { type: 'p', text: 'Measure the existing zipper’s chain width, tape width, end-tab length, and slider type before ordering. For example, the #10 Resin Airtight Zipper has a 10 mm chain width, 45 mm tape width, and 20 mm end tab; the #5 Resin Airtight Zipper has a 5 mm chain width, 35 mm tape width, and 16 mm end tab.' },
      { type: 'h3', text: 'What sealing class do I need for a drysuit zipper replacement?' },
      { type: 'p', text: 'A drysuit must hold air, so specify an airtight zipper, not a water-resistant one. Airtight zippers are tested for gas pressure retention; the #10 Resin Airtight Zipper is listed as IPX8 in the product catalog.' },
      { type: 'h3', text: 'Can I sew in a replacement drysuit zipper?' },
      { type: 'p', text: 'No. Stitching through the TPU sealing zone creates leak paths. Bond or weld the zipper ends, respect the end-tab allowance, and never sew through the sealing zone.' },
      { type: 'h3', text: 'What maintenance extends the life of a replacement drysuit zipper?' },
      { type: 'p', text: 'Rinse with fresh water after saltwater use, dry fully open, and lubricate with silicone or paraffin wax. Avoid forcing the slider beyond the end-tab.' },
      { type: 'h3', text: 'What documentation supports an airtight replacement drysuit zipper?' },
      { type: 'p', text: 'Request batch-specific test reports for seal strength and IPX rating. The #10 Resin Airtight Zipper has a seal strength of 60 kPa and durability of 3,000+ cycles according to catalog data.' },
    ],
  },
  {
    slug: 'high-speed-door-zipper-length-cycles',
    title: 'High-Speed Door Zipper: Length, Cycle Life & Sealing Specs',
    subtitle: 'How to evaluate industrial sealing zippers for continuous length, full-length cycle evidence, and reliable bonding into high-speed door panels.',
    summary: 'High-speed door zippers must be specified differently from garment zippers. This guide covers continuous length limits, alignment control, cycle-life evidence, bonding into PVC/TPU panels, and maintenance for dust and cold environments. It helps engineers and buyers avoid short-sample durability claims that do not reflect full door conditions.',
    seoKeyword: 'high-speed door zipper',
    updated: '2025-04-08',
    relatedProductIds: ['1', '2'],
    relatedApplicationSlugs: ['industrial-fast-doors', 'cold-chain', 'cleanrooms'],
    blocks: [
      { type: 'h2', text: 'Key Length and Cycle-Life Questions for High-Speed Door Zippers' },
      { type: 'p', text: 'Engineering and procurement teams evaluating industrial sealing zippers need to separate short garment closures from continuous door-chain systems. The High-Speed Roller Door Zipper is applied to industrial fast doors, cold chain doors, and clean room doors. This application range raises the bar for length control, cycle evidence, and reliable integration.' },
      { type: 'p', text: 'The High-Speed Roller Door Zipper length is customizable. For a high-speed door, customization is only the starting point; the more important question is how the manufacturer controls alignment and protects the chain when that custom length is moving quickly.' },
      { type: 'h2', text: 'Continuous Length Limits and Alignment Control' },
      { type: 'p', text: 'Long zipper chains can sag or misalign during rapid operation. A buyer should ask for a full-length drawing and alignment verification before the pilot order. The manufacturer should describe how the tape, teeth, and slider geometry maintain a straight tracking line across the full door height.' },
      { type: 'h3', text: 'Specifying Ten to Fifteen Meter Zipper Chains Without Sag' },
      { type: 'p', text: 'The High-Speed Roller Door Zipper is made from TPU/PVC. This material choice matters because the tape must stay flexible during fast movement while remaining stable enough for high-frequency welding or heat bonding. When specifying a continuous chain of ten to fifteen meters, do not accept a cut-length quote without alignment control details.' },
      { type: 'h3', text: 'End-Stop Retention and Slider Parking Zones' },
      { type: 'p', text: 'The High-Speed Roller Door Zipper is designed for fast open/close door movement. The High-Speed Roller Door Zipper uses HF welding and sewing as installation processes. For fast operation, reinforced end-stops and a defined slider parking zone help prevent chain separation at the extremes of travel.' },
      { type: 'h2', text: 'Cycle-Life Evidence for Industrial Door Speed' },
      { type: 'p', text: 'The High-Speed Roller Door Zipper has published durability of 3000+ cycles. This value is a reference point, not a guarantee of full door performance. A buyer should ask for a test that reflects the customized length and the actual high-speed door operating speed.' },
      { type: 'h3', text: 'Why Garment Zipper Cycle Data Does Not Transfer' },
      { type: 'p', text: 'Short garment zipper tests use small samples and low-tension reciprocating movements. A high-speed door chain may be more than ten meters long and cycles under different tension, acceleration, and impact forces. Published basic cycle values can still be useful for material screening, but they do not replace a full-length door test.' },
      { type: 'p', text: 'For comparison, the #10 Resin Airtight Zipper length is fully customizable. The #10 Resin Airtight Zipper has published durability of 3000+ cycles. These similarities across different zipper series show why a buyer must look beyond a single durability number and request evidence at the intended door length.' },
      { type: 'h2', text: 'Bonding a Long Zipper into PVC/TPU Door Panels' },
      { type: 'p', text: 'For PVC high-speed door fabric, high-frequency welding or heat bonding attaches the zipper tape to the panel without stitching through the sealing zone. The manufacturer\'s guidance is to validate the installed assembly with a pressure-decay or vacuum test, because the bonded seam is often the most likely leak point before the zipper chain itself shows wear.' },
      { type: 'callout', title: 'Documentation Check', text: 'The manufacturer states that the buyer guide distinguishes an industrial series for high-speed doors and requires a full-length test report before accepting cycle-life performance. Original documents are available on request.' },
      { type: 'h2', text: 'Dust, Cold and Maintenance Effects on Sealing' },
      { type: 'p', text: 'Dust and low temperatures influence sealing performance over time. In cold-chain or cleanroom settings, the tape should remain flexible without cracking, and the slider should not bind on contaminants. A maintenance plan that includes regular teeth cleaning, end-stop inspection, and slider lubrication helps preserve the seal on continuous door closures.' },
      { type: 'p', text: 'Airtight closures resist gas pressure while waterproof closures resist water ingress; the two requirements are not interchangeable. For a high-speed door, pressure and dust control often matter more than water submersion, so the sealing target should be written into the specification before the zipper is approved.' },
      { type: 'h2', text: 'FAQ' },
      { type: 'h3', text: 'What is the maximum continuous length you can manufacture for a high-speed door sealing zipper?' },
      { type: 'p', text: 'A qualified industrial zipper supplier should confirm the maximum continuous length, alignment control method, and end-stop retention for your specific door height. Request a full-length drawing and alignment verification before pilot order.' },
      { type: 'h3', text: 'Do you have cycle-life test reports for industrial sealing zippers longer than ten meters at door operating speeds?' },
      { type: 'p', text: 'Ask for a third-party or in-house report that tests the customized long length at high-speed door operating speed, not a short garment reciprocating sample. The report should state length, speed, end-stop condition, and failure point.' },
      { type: 'h3', text: 'Can you supply a fifteen-meter industrial zipper with reinforced end-stops and slider parking zones?' },
      { type: 'p', text: 'Yes, many suppliers customize continuous long chains with reinforced end-stops and define slider parking zones. Confirm the bonding method and end-stop retention force for high-speed impacts.' },
      { type: 'h3', text: 'How do I bond or weld a long industrial zipper into a PVC high-speed door fabric without creating leak points at the joints?' },
      { type: 'p', text: 'Use HF welding or heat bonding with TPU-coated tape and avoid stitching through the sealing zone. Validate seam integrity with a pressure-decay or vacuum test after installation.' },
      { type: 'h3', text: 'What maintenance and lubrication schedule will preserve sealing after extended door cycles?' },
      { type: 'p', text: 'Clean teeth regularly, inspect end-stops, and lubricate the slider according to the supplier\'s interval. In dusty or cold environments, schedule more frequent cleaning and select cold-flexible TPU materials.' },
      { type: 'table', caption: 'Product evidence comparison', head: ['Specification', 'High-Speed Roller Door Zipper', '#10 Resin Airtight Zipper'], rows: [['Material', 'TPU/PVC', 'TPU'], ['Length', 'Customizable', 'Fully customizable'], ['Published durability', '3000+ cycles', '3000+ cycles'], ['Application', 'Industrial fast doors, cold chain doors, clean room doors', 'Military equipment, waterproof equipment, sealed bags and luggage, protective suits'], ['Installation process', 'HF welding, sewing', 'HF welding, sewing/tape, bonding']] },
    ],
  },
  {
    slug: 'zipper-for-hazmat-suit',
    title: 'Zipper for Hazmat Suit: Airtight Closure Selection & Testing',
    subtitle: 'How to qualify airtight gas-tight closures for chemical protective garments without relying on waterproof ratings alone.',
    summary: 'A zipper for hazmat suit must hold gas and liquid pressure, not just water spray. This guide compares airtight TPU closures, supplier batch evidence, welded installation, and trial planning for chemical protective suit programs.',
    seoKeyword: 'zipper for hazmat suit',
    updated: '2025-04-08',
    relatedProductIds: ['1', '2', '3', '4'],
    relatedApplicationSlugs: ['protective-suits', 'military-equipment', 'rescue-equipment'],
    blocks: [
      { type: 'h2', text: 'What is a zipper for hazmat suit sealing class?' },
      { type: 'p', text: 'A zipper for hazmat suit must be matched to the sealing class first. Airtight closures resist gas pressure while waterproof closures resist water ingress; the two requirements are not interchangeable. A chemical protective suit zipper must hold gas pressure for gas-tight garments, while a waterproof closure only resists water ingress.' },
      { type: 'h3', text: 'How do gas-tight and liquid-tight sealing classes differ?' },
      { type: 'p', text: 'For gas-tight suits, the closure must hold gas pressure along the chain, slider, and end tabs. For liquid-tight splash suits, the closure must prevent liquid breakthrough at the same sealing points. A water-resistant coil zipper rated for spray is not a gas-tight closure.' },
      { type: 'h3', text: 'Why is a water-resistant zipper not enough for a Level A or Level B suit?' },
      { type: 'p', text: 'A water-resistant zipper stops water spray but does not claim gas-pressure retention. The woven waterproof zipper listing shows an IPX6 waterproof rating, which does not cover gas or sustained chemical splash under pressure. For a chemical protective suit, the closure must hold both gas and liquid pressure. A gas-tight zipper for chemical protective suit must hold both gas and liquid pressure.' },
      { type: 'h2', text: 'Which zipper for hazmat suit types should you evaluate?' },
      { type: 'p', text: 'The airtight zipper for hazmat suit range for protective suits includes the high-strength resin airtight zipper, the standard resin airtight zipper, the circular airtight zipper, and the self-healing airtight zipper. All use a TPU-coated tape and list protective suits among their applications. The standard resin airtight zipper has a published seal strength of 30 kPa, and the self-healing airtight zipper has a published tensile strength of 160 N/5 cm.' },
      { type: 'h3', text: 'How do high-strength resin and metalproof options compare?' },
      { type: 'p', text: 'The high-strength resin airtight zipper is a strong primary closure for protective suits. Published values include a chain width of 10 mm, a tape width of 45 mm, an end tab length of 20 mm, a seal strength of 60 kPa, a tensile strength of 1100 N/5 cm, a heat resistance of -30°C ~ 70°C, and a durability of 3000+ cycles. The listing includes an IPX8 waterproof rating and lists protective suits as an application. Metalproof options require separate performance documentation because this guide does not include published metalproof values.' },
      { type: 'table', caption: 'Published high-strength resin airtight zipper specification from the product listing.', head: ['Property', 'Published value'], rows: [['Material', 'TPU'], ['Waterproof rating', 'IPX8'], ['Chain width', '10 mm'], ['Tape width', '45 mm'], ['End tab', '20 mm'], ['Seal strength', '60 kPa'], ['Tensile strength', '1100 N/5 cm'], ['Heat resistance', '-30°C ~ 70°C'], ['Durability', '3000+ cycles'], ['Application', 'Military equipment, waterproof equipment, sealed bags and luggage, protective suits']] },
      { type: 'h3', text: 'When should you use a circular airtight zipper for glove and hood ports?' },
      { type: 'p', text: 'A circular airtight zipper suits round glove or hood attachment ports. Published values include a chain width of 10 mm, a tape width of 70 mm, a seal strength of 60 kPa, a tensile strength of 1100 N/5 cm, and a durability of 3000+ cycles.' },
      { type: 'h2', text: 'What supplier evidence do you need for a zipper for hazmat suit batch test?' },
      { type: 'p', text: 'Before approving a drawing, request batch-specific reports and confirm the test conditions with the supplier. The manufacturer states that test reports should identify the production batch and show method, result unit, specimen orientation, and failure location. Original documents are available on request. Drysuit manufacturers evaluate sealing class, zipper length, flexibility and test method before approving replacement closure. A component test report does not automatically qualify the finished suit assembly.' },
      { type: 'ul', items: ['Batch identification and production date', 'Test method and result unit', 'Specimen orientation and failure location', 'Original documents available on request'] },
      { type: 'h3', text: 'Which pressure-decay and hydrostatic test reports should you request?' },
      { type: 'p', text: 'Ask for pressure-decay and hydrostatic reports for the selected zipper. The manufacturer states that batch test reports for airtight zippers are available on request. Original documents are available on request. Pressure decay testing compares pressure loss over time; buyers should confirm test conditions with the supplier. Waterproof and airtight requirements are not interchangeable; airtight closures also hold gas pressure. Do not stitch through the sealing zone; bond or weld ends instead. TPU tape is weldable by high-frequency welding, hot-air, heat press, or TPU-compatible adhesive.' },
      { type: 'h3', text: 'How do you evaluate chemical compatibility and decontamination durability?' },
      { type: 'p', text: 'TPU-laminated tape can be affected by disinfectants and barrier film adhesives. Confirm chemical resistance with the supplier and request compatible bonding guidance before production. A bonded sample with the actual barrier fabric and disinfectant is the most reliable compatibility check.' },
      { type: 'h2', text: 'How do you install a zipper for hazmat suit without needle holes?' },
      { type: 'p', text: 'Do not stitch through the continuous TPU sealing zone. A TPU zipper for hazmat suit must be attached by high-frequency welding or compatible bonding to avoid needle-hole leakage.' },
      { type: 'h3', text: 'Which welding methods work for TPU airtight zipper tape?' },
      { type: 'p', text: 'TPU tape is weldable by high-frequency welding, hot-air, heat press, or TPU-compatible adhesive. The method should match the barrier fabric coating and the production process.' },
      { type: 'h3', text: 'How do you prevent sealed end tab delamination?' },
      { type: 'p', text: 'Verify end tab bonding on sample panels before production. The published end tab length for the high-strength resin airtight zipper is 20 mm. Request bonded end samples and batch inspection to prevent delamination.' },
      { type: 'callout', title: 'Avoid needle holes', text: 'Never stitch through the continuous TPU sealing area. Needle holes create a leak path in a zipper for hazmat suit.' },
      { type: 'h2', text: 'How do you plan a trial order for custom airtight zippers?' },
      { type: 'p', text: 'Confirm custom length, tape width, end sealing, and trial quantity with the supplier. The published product listing states that length is fully customizable for airtight zipper options.' },
      { type: 'h3', text: 'What minimum order quantity and lead time apply to custom airtight zippers?' },
      { type: 'p', text: 'Minimum order quantity and lead time depend on length, tape type, and end sealing. The catalog does not state a fixed minimum order quantity, so request a trial quantity and production lead time from the supplier.' },
      { type: 'h3', text: 'How do you validate a trial assembly before production?' },
      { type: 'p', text: 'Plan assembly-level pressure decay testing on the finished suit, not only on the zipper component. Pressure decay testing compares pressure loss over time; buyers should confirm test conditions with the supplier. This validates the welded seam and sealed end tab under the same conditions as the final garment.' },
      { type: 'h2', text: 'FAQ' },
      { type: 'h3', text: 'For a Level B chemical splash suit, is a water-resistant coil zipper enough?' },
      { type: 'p', text: 'No. Choose an airtight zipper to prevent liquid breakthrough at seams and slider. Waterproof ratings such as the published woven waterproof zipper rating do not cover gas or sustained chemical splash under pressure.' },
      { type: 'h3', text: 'Can you provide batch-specific pressure-decay and hydrostatic test reports for a zipper for hazmat suit before drawing approval?' },
      { type: 'p', text: 'Yes. Request batch-specific reports showing method, result unit, specimen orientation and failure location before approving the drawing. Original documents are available on request.' },
      { type: 'h3', text: 'What minimum order quantity and lead time apply to custom-length airtight zippers with sealed end tabs?' },
      { type: 'p', text: 'Minimum order quantity and lead time depend on length, tape type and end-sealing. Confirm a trial quantity and assembly-level pressure decay testing before production.' },
      { type: 'h3', text: 'Will TPU-laminated tape withstand repeated chemical decontamination showers?' },
      { type: 'p', text: 'Chemical resistance depends on the disinfectant chemistry and barrier film. Confirm compatibility with the supplier and request compatible bonding guidance and batch inspection to prevent delamination.' },
      { type: 'h3', text: 'Does a published airtight zipper rating transfer to a finished chemical protective suit?' },
      { type: 'p', text: 'No. Component ratings do not transfer automatically to the finished suit assembly. Ask the supplier for the specific document and plan assembly-level testing for the whole garment.' },
    ],
  },
];

export const getGuide = (slug: string): Guide | undefined => guides.find((g) => g.slug === slug);

/** Guides are also the site's in-depth article set — see /blog. */
export const guideAsPost = (g: Guide) => ({
  slug: g.slug,
  title: g.title,
  excerpt: g.summary,
  date: g.updated,
  href: `/blog/${g.slug}`,
  keyword: g.seoKeyword,
});
