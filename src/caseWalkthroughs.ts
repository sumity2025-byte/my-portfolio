type WalkthroughStep = { title: string; detail: string }

export type Walkthrough = {
  question: string
  steps: readonly [WalkthroughStep, WalkthroughStep, WalkthroughStep]
  outcome: string
}

export const caseWalkthroughs: Partial<Record<string, Walkthrough>> = {
  blinkit: {
    question: 'How do you make the recommended route easy to follow without blocking an order when an item is missing?',
    steps: [
      { title: 'Watch the route break', detail: 'On store visits, I saw pickers jump ahead because the handheld showed the entire order. Sometimes they relied on memory. Other times, a label or stock location in the system did not match what they found on the shelf.' },
      { title: 'Design the next-item flow', detail: 'I prototyped a handheld flow in Figma that revealed one item at a time. A successful pick advanced the list. A timed skip let a picker move on and revisit a missing item later.' },
      { title: 'Test the exception', detail: 'We compared 10-, 15- and 20-second wait times. Fifteen seconds worked best in the pilot I worked on. The prompt made it clear when pickers could move on without abandoning the item.' },
    ],
    outcome: 'Across the wider rollout, pick-path adherence rose from 43% to 92%, pick time per item fell 10%, and throughput rose 7.5%.',
  },
  shopdeck: {
    question: 'When orders looked healthy but profits fell, where was the seller losing money?',
    steps: [
      { title: 'Start with the seller’s P&L', detail: 'I ran weekly reviews with five growth consultants covering more than 80 sellers. We looked for the biggest gap in each seller’s profit and loss, then traced it back through the funnel.' },
      { title: 'Trace the loss to a stage', detail: 'If acquisition costs rose, we separated ad performance from storefront conversion. If orders held up but profits fell, we checked cancellations, undelivered shipments, returns, and the products or campaigns driving those orders.' },
      { title: 'Check margin before scaling', detail: 'We used the decision tree to choose what to fix, then reviewed the effect on delivered orders and margin. We raised spend in steps once the economics held.' },
    ],
    outcome: 'We helped 42 sellers in a portfolio of 80+ reach profitability.',
  },
  accenture: {
    question: 'What should a mining contractor charge for the work in the tender?',
    steps: [
      { title: 'Break the tender into activities', detail: 'I joined tender meetings, read project documents, and reviewed earlier models. Then I split the scope into drilling, loading, and hauling so I could estimate the resources each activity needed.' },
      { title: 'Turn material volume into truck-hours', detail: 'I divided material volume by truck payload to estimate trips. Each trip included loading, the loaded journey, dumping, and the empty return. Total truck-hours helped estimate the fleet and operator shifts required.' },
      { title: 'Compare bids with the benchmark', detail: 'For drilling, I turned required metres into rig-hours and included labour, energy, and wear parts. The team could then compare bid assumptions against the model line by line and focus its negotiation questions.' },
    ],
    outcome: 'The model gave the team a basis for challenging quoted costs and identified a potential 10% budget saving.',
  },
  'x-culture': {
    question: 'What would have to be true for a US cookie maker to enter Europe profitably?',
    steps: [
      { title: 'Compare entry markets', detail: 'I led an international team working on the client’s European market-entry plan. We compared competitors, price points, and how the product and messaging might need to change across markets.' },
      { title: 'Work back from the shelf price', detail: 'We considered retailer and distributor margins, trade discounts, and the variable cost of getting a pack to the customer. That connected the proposed channels to the volume needed to break even.' },
      { title: 'Bring the workstreams together', detail: 'I combined the team’s research, distribution options, and financial assumptions into one recommendation covering the proposed launch sequence and what the client would need to validate.' },
    ],
    outcome: 'We delivered a proposed market-entry plan. The financial estimates were forecasts for the launch.',
  },
  adani: {
    question: 'How do you compare bids when vendors draw the boundaries of their supply differently?',
    steps: [
      { title: 'Define the handoff between packages', detail: 'I owned the technical work for the raw material handling system and steam dryer packages. I reviewed where the handling system delivered material and where the dryer vendor’s responsibilities began.' },
      { title: 'Resolve ambiguities with bidders', detail: 'I coordinated technical reviews and clarification meetings to identify what each vendor supplied, excluded, or expected from another contractor. I took open questions back to the relevant engineers.' },
      { title: 'Rank the technical offers', detail: 'I prepared the technical bid evaluation with a shared matrix of scope, deviations, and equipment requirements. The commercial team used that comparison as an input to its vendor decision.' },
    ],
    outcome: 'The technical evaluation covered two packages valued at ₹235 Cr+ combined.',
  },
  'ups-lakshmi': {
    question: 'How do you grow an industrial account while protecting delivery commitments?',
    steps: [
      { title: 'Check what the plant can deliver', detail: 'I compared open orders and future demand with SAP stock and incoming material. That helped determine which repeat orders we could accept and which materials we needed to procure early.' },
      { title: 'Move new parts through approval', detail: 'I worked with new-parts development on feasibility, costing, and quotes. A successful bid typically moved into a small trial order and inspection before the customer approved regular production.' },
      { title: 'Track the order through dispatch', detail: 'I translated commitments into production plans and followed parts through specialist outside processing, final quality checks, and dispatch.' },
    ],
    outcome: 'Honeywell sales reached ₹80 lakh with over 95% on-time delivery and zero customer rejections.',
  },
}
