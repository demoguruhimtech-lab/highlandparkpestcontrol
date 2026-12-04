export type ServiceContent = {
  intro: string;
  problem: string;
  signs: string[];
  covers: string[];
  whoNeeds: string;
  expect: string;
  disclaimer: string;
  faqs: { q: string; a: string }[];
};

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  'general-pest-control': {
    intro:
      'General pest control addresses the broad range of common household pests that show up in Los Angeles area homes and businesses — ants in the kitchen, spiders in the corners, roaches under the sink, and the seasonal invaders that appear with changing weather.',
    problem:
      'Homes in Highland Park and neighboring communities face year-round pest pressure. The mild Southern California climate means ants, cockroaches, spiders, and other pests remain active in every season, and older homes with crawlspaces, wood framing, and mature landscaping offer plenty of ways in. Left unaddressed, a small pest problem tends to become a larger one.',
    signs: [
      'Live pests spotted in kitchens, bathrooms, or along baseboards',
      'Droppings, shed skins, or egg cases in cabinets and dark corners',
      'Mud tubes, webs, or nests forming around the foundation and eaves',
      'Recurring pest activity despite store-bought sprays or traps',
      'Gaps or cracks around doors, windows, and utility penetrations that could admit pests',
    ],
    covers: [
      'A general pest inspection of the interior and exterior of the property',
      'Identification of the specific pests present and the level of activity',
      'Targeted treatment of the areas where pests live and travel',
      'Exterior treatment to create a barrier against new invaders',
      'Practical prevention recommendations for the property',
    ],
    whoNeeds:
      'General pest control suits homeowners and businesses that want broad protection from the most common pests, anyone noticing repeated activity of multiple pest types, and property owners who want a professional inspection to establish a baseline.',
    expect:
      'When you call, we discuss what you are seeing and schedule the appropriate service. A technician inspects the property, identifies the pests involved, and treats the affected areas. After service, you receive prevention guidance specific to your home and the pests found.',
    disclaimer:
      'Treatment methods and the need for follow-up visits depend on the pests present, the construction of the property, and the severity of activity. We confirm what a general pest control service will include for your specific situation when you call.',
    faqs: [
      {
        q: 'How often should general pest control be done?',
        a: 'It depends on the property, the pests, and the level of activity. Some situations call for a one-time treatment, while others benefit from recurring service. We discuss the appropriate schedule for your property when you call.',
      },
      {
        q: 'Will one treatment get rid of all pests?',
        a: 'A general treatment addresses the pests identified during inspection. Some pests, such as cockroaches or rodents, may require follow-up visits to fully resolve. We explain what to expect before service begins.',
      },
      {
        q: 'Is general pest control safe for pets and children?',
        a: 'We use professional products applied in a targeted way. Before service, we discuss any precautions you should take with pets and children and answer your questions directly.',
      },
    ],
  },
  'ant-control': {
    intro:
      'Ant control targets the colonies and trails behind one of the most common complaints in Los Angeles homes. Argentine ants, carpenter ants, and other species exploit the smallest gaps to reach kitchens, pantries, and wall voids.',
    problem:
      'Ants in Southern California are a year-round problem. Argentine ants form massive colonies with many queens, which is why killing the visible ants does nothing to stop the trail. Carpenter ants can hollow out damp wood around windows and decks. Outdoor colonies move indoors during heat waves and after rain, so ant pressure shifts with the seasons.',
    signs: [
      'Organized ant trails along countertops, baseboards, or exterior walls',
      'Ants emerging from wall outlets, window frames, or door thresholds',
      'Piles of fine wood shavings beneath wooden trim or window sills',
      'Ants around pet food bowls, trash cans, or pantry shelves',
      'Winged ants appearing indoors, especially near windows after rain',
    ],
    covers: [
      'Inspection to locate ant trails, entry points, and likely nesting areas',
      'Identification of the ant species, which determines the treatment approach',
      'Targeted treatment of trails, entry points, and nesting sites',
      'Exterior treatment to address colonies around the foundation',
      'Prevention recommendations for food storage, moisture, and sealing',
    ],
    whoNeeds:
      'Ant control is for any home or business with recurring ant trails, ants contaminating food areas, activity that store-bought baits have not resolved, or carpenter ant signs around damp or damaged wood.',
    expect:
      'Call us and describe where you see ants and how long the activity has continued. We schedule an inspection and treatment, identify the species and the source, and treat accordingly. Because ants often have colonies in several locations, we may discuss follow-up service to confirm the problem is resolved.',
    disclaimer:
      'Ant treatment results depend on the species, colony location, and property conditions. Complete elimination of established colonies can require more than one visit. We confirm details and expectations when you call.',
    faqs: [
      {
        q: 'Why do ants keep coming back after I spray?',
        a: 'Spraying visible ants kills the foragers but not the colony. Most ant species have large colonies, often with multiple queens, so the trail simply regenerates. Effective control targets the colony itself.',
      },
      {
        q: 'Are carpenter ants the same as termites?',
        a: 'No, but they are often confused. Carpenter ants excavate damp wood to nest and push out coarse shavings, while termites consume the wood. Both damage homes, so a professional inspection is worthwhile if you are unsure which you have.',
      },
      {
        q: 'What attracts ants into my kitchen?',
        a: 'Food residues, pet food, trash, and moisture. Even a small amount of syrup or crumbs can sustain a trail. Sealing food and fixing moisture issues supports any ant treatment.',
      },
    ],
  },
  'cockroach-control': {
    intro:
      'Cockroach control addresses one of the most persistent urban pests. German cockroaches breed rapidly inside kitchens and bathrooms, while American and Oriental roaches often enter from outdoors and sewers. Professional treatment focuses on the harborage areas where roaches actually live.',
    problem:
      'Cockroaches thrive in the warm, dense urban environment of the Los Angeles basin. A few German roaches introduced through groceries or packaging can become a major infestation within weeks because each egg case carries dozens of young. Roaches contaminate food surfaces, aggravate allergies, and hide so effectively that daytime sightings usually indicate a significant population.',
    signs: [
      'Droppings that resemble ground pepper or coffee grounds in cabinets and drawers',
      'Egg cases (oothecae) tucked in hidden corners, under appliances, or inside furniture',
      'A persistent musty or oily odor in kitchens and bathrooms',
      'Smear marks and dark spots along wall-floor junctions and cabinet hinges',
      'Seeing roaches scatter when a light is turned on at night',
    ],
    covers: [
      'Inspection of kitchens, bathrooms, and other harborage areas',
      'Identification of the roach species and infestation level',
      'Targeted treatment of cracks, crevices, and harborages where roaches hide',
      'Treatment of appliance voids and cabinet gaps where roaches breed',
      'Sanitation and moisture recommendations that support the treatment',
    ],
    whoNeeds:
      'Cockroach control is essential for anyone seeing roaches in food areas, apartment residents with recurring roach problems, businesses that handle food, and homes where roaches have been spotted in daylight hours.',
    expect:
      'After your call, we schedule an inspection and treatment focused on the harborages identified. Because roach egg cases survive many surface treatments, follow-up visits are often part of an effective plan. We also provide specific sanitation and clutter-reduction guidance to make your property less hospitable.',
    disclaimer:
      'Cockroach elimination typically requires more than one treatment, particularly for established German roach populations. Results depend on sanitation, building conditions, and cooperation with preparation steps. We confirm the plan when you call.',
    faqs: [
      {
        q: 'Why are cockroaches so hard to get rid of?',
        a: 'Roaches hide in tiny cracks, breed rapidly, and their egg cases resist many treatments. Effective control combines professional products placed in harborage areas with sanitation and follow-up visits.',
      },
      {
        q: 'Do cockroaches only mean a dirty home?',
        a: 'No. Roaches move between units in multi-family buildings and enter from outdoors and sewers. Cleanliness matters, but even well-kept homes get roaches in dense urban areas.',
      },
      {
        q: 'How long does cockroach treatment take to work?',
        a: 'Activity usually drops noticeably within days of treatment, but full elimination of a breeding population often takes several weeks and more than one visit. We explain the expected timeline when you call.',
      },
    ],
  },
  'spider-control': {
    intro:
      'Spider control removes webs, treats harborage areas, and deters the spiders that spin them. While most spiders in the Los Angeles area are harmless, their webs are a nuisance, and species like the black widow warrant professional attention.',
    problem:
      'Spiders follow the insects they feed on, so a spider problem often signals a broader pest presence. Eaves, garages, window frames, and cluttered storage areas provide ideal web sites. Black widows favor dark, undisturbed spots near the ground — utility boxes, wood piles, and garage corners — and their bites are a genuine medical concern.',
    signs: [
      'Recurring webs on eaves, windows, porches, and light fixtures',
      'Egg sacs attached to webs, walls, or outdoor furniture',
      'Funnel webs in garage corners, crawlspaces, and foundation gaps',
      'Sightings of black or brown spiders with distinctive markings',
      'An increase in the flying and crawling insects that spiders feed on',
    ],
    covers: [
      'Interior and exterior inspection for spider activity and web sites',
      'Removal of webs and egg sacs from eaves, windows, and entryways',
      'Targeted treatment of harborage areas where spiders hide',
      'Exterior treatment to reduce the insect population spiders feed on',
      'Recommendations for lighting, storage, and vegetation that deter spiders',
    ],
    whoNeeds:
      'Spider control is for homeowners tired of clearing webs every week, anyone who has seen black widows or other concerning species near living areas, and properties with heavy exterior lighting that attracts spider prey.',
    expect:
      'Call us and tell us where you are seeing webs and spiders. We schedule an inspection and treatment of the affected areas, remove existing webs and egg sacs, and address the conditions attracting spiders. Prevention guidance helps keep webs from returning.',
    disclaimer:
      'Spider activity often rebounds from surrounding outdoor areas, and some situations benefit from periodic exterior maintenance. We discuss realistic expectations and the appropriate service frequency when you call.',
    faqs: [
      {
        q: 'Are the spiders in my house dangerous?',
        a: 'Most indoor spiders in the Los Angeles area are harmless, but black widows are common outdoors and can pose a real risk. If you are unsure what you are seeing, a professional inspection can identify the species.',
      },
      {
        q: 'Why do I keep seeing spiders even after cleaning?',
        a: 'Spiders re-enter from outdoor populations and are drawn by the insects they eat. Cleaning removes webs but not the underlying food source or entry conditions, which is what professional treatment addresses.',
      },
      {
        q: 'Does outdoor lighting really affect spiders?',
        a: 'Yes. Lights attract flying insects, which attract spiders. Moving or changing exterior lighting to reduce insect attraction is one of the most effective prevention steps.',
      },
    ],
  },
  'rodent-control': {
    intro:
      'Rodent control deals with the mice and rats that invade attics, walls, kitchens, and crawlspaces. Effective control combines removal of the existing activity with attention to how rodents are getting inside.',
    problem:
      'Roof rats and house mice are well established across the Los Angeles area. Rats climb into attics and palm trees; mice squeeze through gaps the size of a pencil. Rodents gnaw wiring and insulation, contaminate stored food, and multiply quickly — a small mouse problem can become dozens of animals within a couple of months.',
    signs: [
      'Scratching or scurrying sounds in the attic, walls, or ceiling at night',
      'Rodent droppings along baseboards, in cabinets, or in the attic',
      'Gnaw marks on wood, wiring, food packaging, or PVC',
      'Grease marks along walls where rodents travel repeatedly',
      'Nesting material — shredded insulation, paper, or fabric — in hidden areas',
    ],
    covers: [
      'Inspection of the attic, crawl space, kitchen, and exterior for rodent activity',
      'Identification of the rodent species and the scale of the problem',
      'Placement of traps or tamper-resistant stations where activity is found',
      'Identification of entry points and exclusion recommendations',
      'Guidance on sanitation and removing food and harborage sources',
    ],
    whoNeeds:
      'Rodent control is for anyone hearing nighttime attic noise, seeing droppings or gnaw marks, dealing with rodents around pet food or bird feeders, or preparing to seal a home after past rodent activity.',
    expect:
      'Call us and describe the sounds and signs you have noticed. We schedule an inspection to identify the species, the activity level, and the entry points. Treatment follows the findings, and we discuss exclusion steps and any recommended follow-up to confirm the problem is resolved.',
    disclaimer:
      'Rodent control timelines depend on the size of the population and the property\u2019s access points. Structural repairs and sealing work may be recommended separately. We confirm what is included when you call.',
    faqs: [
      {
        q: 'What is the difference between mice and rats?',
        a: 'Mice are smaller, curious, and nest close to food sources. Rats are larger and cautious, often traveling along wires and pipes. Roof rats are the most common rat in the Los Angeles area and are excellent climbers.',
      },
      {
        q: 'How do rodents get into attics?',
        a: 'Through gaps at rooflines, vents, utility penetrations, and tree branches touching the roof. Part of any thorough rodent service is identifying these routes so they can be sealed.',
      },
      {
        q: 'Are rodents a health risk?',
        a: 'Yes. Rodents can spread contamination through droppings and urine, and their gnawing damages wiring, which creates a fire risk. Addressing activity promptly is the safest course.',
      },
    ],
  },
  'termite-control': {
    intro:
      'Termite control starts with a careful inspection. Southern California\u2019s drywood and subterranean termites quietly consume the structural wood of homes, and catching activity early makes an enormous difference in the scope of treatment.',
    problem:
      'Termites are the most damaging wood-destroying pests in the region, and older Highland Park homes with wood framing are exactly what they seek. Drywood termites live entirely inside the wood they eat — attic framing, window sills, eaves — while subterranean termites travel up from soil through mud tubes. Because both work hidden from view, damage often exists long before it becomes visible.',
    signs: [
      'Discarded wings near windowsills, doors, or light fixtures',
      'Mud tubes climbing foundation walls, piers, or crawl space framing',
      'Wood that sounds hollow when tapped, or surfaces that blister or darken',
      'Frass — termite droppings that look like small pellets — beneath wooden areas',
      'Doors or windows that suddenly stick or fit poorly',
    ],
    covers: [
      'A termite inspection of accessible wood elements, attics, and foundations',
      'Documentation of termite activity, damage, and conducive conditions',
      'Targeted treatment of active termite areas based on the species involved',
      'Recommendations for moisture control and wood-to-soil contact issues',
      'Guidance on ongoing monitoring for re-infestation',
    ],
    whoNeeds:
      'Termite control is for homeowners who notice any of the signs of termite activity, buyers and sellers who want a wood-destroying pest inspection during a real estate transaction, and owners of older homes who have never had a termite inspection.',
    expect:
      'Call us and describe what prompted your concern. We schedule a termite inspection, document what we find, and explain the treatment options appropriate to the species and the extent of activity. You receive a clear explanation of what treatment involves before any work begins.',
    disclaimer:
      'We do not claim to provide termite fumigation (tenting) or structural repair services. Depending on findings, treatment may be limited to localized methods, or we may recommend a licensed structural pest control specialist for broader work. All findings and options are confirmed during inspection.',
    faqs: [
      {
        q: 'How often should a home be inspected for termites?',
        a: 'Annual inspections are a common recommendation in Southern California, where termite pressure is high year-round. Older homes and homes with a history of termite activity benefit from consistent monitoring.',
      },
      {
        q: 'What is the difference between drywood and subterranean termites?',
        a: 'Drywood termites live inside the wood they infest and leave pellet-like frass. Subterranean termites nest in soil and build mud tubes to reach wood above ground. The species determines the treatment approach.',
      },
      {
        q: 'Can termites be treated without tenting the house?',
        a: 'Localized treatments address activity in specific areas, and many infestations are caught early enough for targeted methods. The right approach depends on the extent and location of the activity, which the inspection determines.',
      },
    ],
  },
  'bed-bug-control': {
    intro:
      'Bed bug control requires thoroughness. Bed bugs hide in mattress seams, box springs, headboards, and furniture joints, emerging at night to feed. Professional treatment addresses the hiding places that DIY sprays consistently miss.',
    problem:
      'Bed bugs travel easily — in luggage, used furniture, and between units in apartment buildings. They are not a sign of poor housekeeping, and their populations grow quickly: a single fertilized female can seed an infestation that becomes hundreds of bugs within months. Bites, shed skins, and dark spotting on bedding are usually the first clues.',
    signs: [
      'Itchy welts, often in lines or clusters, that appear after sleeping',
      'Small rust-colored or dark spots on sheets, mattresses, or walls',
      'Tiny pale eggs and translucent shed skins in mattress seams and cracks',
      'Live bed bugs — small, flat, brown, and apple-seed sized — in seams and folds',
      'A sweet, musty odor in heavily infested rooms',
    ],
    covers: [
      'A detailed inspection of beds, furniture, baseboards, and nearby hiding places',
      'Confirmation of bed bug presence and assessment of the infestation level',
      'Targeted treatment of mattresses, box springs, furniture, and harborages',
      'Treatment of surrounding areas where bed bugs may have spread',
      'Preparation instructions and follow-up guidance for after service',
    ],
    whoNeeds:
      'Bed bug control is for anyone with bites or signs of bed bugs after sleeping, apartment residents whose neighbors have bed bugs, travelers who suspect they brought bed bugs home, and landlords addressing tenant reports.',
    expect:
      'Call us and describe the signs you have noticed. We schedule an inspection to confirm whether bed bugs are present and how far the activity has spread. If treatment is warranted, we explain the preparation steps you will need to complete, perform the treatment, and discuss the follow-up that effective bed bug control usually requires.',
    disclaimer:
      'Successful bed bug control depends heavily on preparation, treatment of all infested areas, and typically more than one visit. Cluttered conditions and untreated adjacent rooms can prolong the process. We confirm the preparation checklist and plan when you call.',
    faqs: [
      {
        q: 'Can I get rid of bed bugs myself?',
        a: 'Over-the-counter sprays rarely reach the cracks and seams where bed bugs hide, and improper treatment can spread them to other rooms. Professional treatment with proper preparation is far more reliable.',
      },
      {
        q: 'Do I have to throw away my mattress?',
        a: 'Not always. Mattresses can often be treated and encased rather than discarded. Throwing furniture out can actually spread bed bugs through the building. We advise case by case after inspection.',
      },
      {
        q: 'How do bed bugs get into a clean home?',
        a: 'They hitchhike on luggage, clothing, and used furniture, and they move between apartment units through walls and shared spaces. Cleanliness has no bearing on a bed bug introduction.',
      },
    ],
  },
  'flea-tick-control': {
    intro:
      'Flea and tick control treats both the indoor and outdoor sources of these biting pests. Homes with pets, wildlife visitors, or shaded yards face recurring pressure that store-bought foggers rarely resolve.',
    problem:
      'Fleas complete most of their life cycle off the animal — in carpet, pet bedding, floor cracks, and shaded outdoor soil, where pupae can wait months before hatching. Ticks wait on vegetation edges for a passing host. This is why treating the pet alone rarely stops the problem: the environment holds the next generation.',
    signs: [
      'Pets scratching, biting, or grooming excessively',
      'Small dark fleas visible on pet bedding or moving through carpet',
      'Flea bites — small, itchy spots often around ankles and lower legs',
      'Ticks attached to pets or people after time in the yard',
      'Flea dirt (black specks that turn red when wet) in pet resting areas',
    ],
    covers: [
      'Inspection of pet areas, carpets, upholstery, and outdoor resting spots',
      'Indoor treatment of flea and tick harborage areas',
      'Outdoor treatment of shaded areas, kennels, and yard edges where pests wait for hosts',
      'Coordination guidance so pets receive appropriate veterinary treatment',
      'Preparation and follow-up recommendations, including vacuuming schedules',
    ],
    whoNeeds:
      'Flea and tick control is for pet owners seeing flea activity, families with bites despite treating their pets, yards bordered by wildlife habitat, and properties where pets or wildlife frequent shaded outdoor areas.',
    expect:
      'Call us and tell us about your pets, the signs you have seen, and where the activity is concentrated. We schedule an inspection and treatment of the indoor and outdoor areas involved, and we explain the preparation steps — including pet treatment and vacuuming — that make the service effective.',
    disclaimer:
      'Flea and tick control works alongside veterinary treatment of the animals themselves; we do not treat pets. Because flea pupae can hatch after the initial treatment, a follow-up visit is commonly needed. We confirm the plan when you call.',
    faqs: [
      {
        q: 'Why do fleas keep coming back after treatment?',
        a: 'Flea pupae are protected inside cocoons and hatch days or weeks later. A follow-up treatment after the first hatch is a normal part of breaking the flea life cycle.',
      },
      {
        q: 'Do I need to treat the yard if the fleas are on my pet?',
        a: 'Usually yes. Outdoor areas where pets rest are where fleas and ticks wait for hosts. Treating only indoors or only the pet leaves the source active.',
      },
      {
        q: 'What should I do about my pets during service?',
        a: 'Pets should be treated by a veterinarian and kept out of treated areas until they are dry and safe to return. We provide specific timing guidance when you call.',
      },
    ],
  },
  'wasp-bee-control': {
    intro:
      'Wasp and bee control addresses the nests that put families, customers, and pets at risk of stings. Paper wasps, yellowjackets, and hornets build nests on eaves, in wall voids, and in landscaping — and colonies grow through the summer months.',
    problem:
      'A wasp nest on your property grows from a handful of insects in spring to hundreds by late summer. Nests near doorways, play areas, and entryways create real sting risks, and yellowjackets become aggressive around outdoor food in late summer. Disturbing a nest without proper equipment and treatment is the most common way people get stung.',
    signs: [
      'Paper nests hanging from eaves, railings, or tree branches',
      'Wasps entering and leaving a hole in a wall, roofline, or the ground',
      'Increased wasp activity around trash cans, outdoor dining, and fruit trees',
      'Chewed wood shavings from wasps building paper nests',
      'Buzzing sounds inside a wall or ceiling cavity',
    ],
    covers: [
      'Inspection to locate the nest and identify the stinging insect involved',
      'Treatment of wasp and hornet nests using professional equipment and products',
      'Removal of accessible nests after treatment when appropriate',
      'Treatment of wall or ground nest entrances where activity is confirmed',
      'Prevention recommendations for eaves, vents, and previous nest sites',
    ],
    whoNeeds:
      'Wasp control is for any property with a nest near living or working areas, homes with family members allergic to stings, restaurants and businesses with outdoor seating, and properties with recurring nest sites each summer.',
    expect:
      'Call us and describe where you see the activity — if you know where the nest is, keep your distance in the meantime. We schedule treatment, apply professional products to eliminate the colony, and remove the nest when it is safe and accessible. We also advise on deterring future nesting at the same locations.',
    disclaimer:
      'Honey bees are important pollinators and, where possible, we recommend beekeepers or specialized removal for honey bee swarms and colonies. We confirm which stinging insect is involved and the appropriate approach before treatment.',
    faqs: [
      {
        q: 'Should I remove a wasp nest myself?',
        a: 'Self-treatment often provokes the colony and leads to multiple stings, especially with nests in wall voids or high locations. Professional treatment is safer and more complete.',
      },
      {
        q: 'Will wasps return to the same spot?',
        a: 'Wasps frequently rebuild at successful previous sites. Removing the old nest and treating the location reduces the chance of re-nesting in the same area.',
      },
      {
        q: 'Do you remove honey bees?',
        a: 'Honey bees are beneficial pollinators. When honey bees are the insect involved, we discuss the situation on the phone and may recommend a beekeeper or specialized live removal, depending on the circumstances.',
      },
    ],
  },
  'mosquito-control': {
    intro:
      'Mosquito control reduces the populations breeding and resting on your property. In Los Angeles, aggressive day-biting mosquitoes have become a growing nuisance, and even small amounts of standing water can produce hundreds of mosquitoes.',
    problem:
      'Southern California now hosts mosquito species that breed in containers — plant saucers, gutters, buckets, and even bottle caps — and bite during the day. Because mosquitoes rest on shaded foliage before and after feeding, treating resting sites and eliminating breeding sources together is what actually reduces populations.',
    signs: [
      'Mosquito bites during daytime hours in your own yard',
      'Mosquitoes resting on shaded walls, fences, and dense plants',
      'Standing water in plant saucers, clogged gutters, or containers',
      'Mosquito activity that intensifies at dawn and dusk',
      'Larvae (wrigglers) visible in water features, ponds, or held water',
    ],
    covers: [
      'A property inspection to identify breeding sources and resting areas',
      'Application of larvicide to water sources that cannot be drained',
      'Treatment of shaded foliage and resting sites where adult mosquitoes harbor',
      'Recommendations for eliminating standing water around the property',
      'Guidance on timing repeat service during peak mosquito season',
    ],
    whoNeeds:
      'Mosquito control is for homeowners who cannot enjoy their yards without being bitten, properties near greenbelts or with water features, event hosts preparing for outdoor gatherings, and businesses with outdoor dining or seating.',
    expect:
      'Call us and describe when and where the biting is worst. We inspect the property for breeding sources and resting sites, treat what we find, and walk you through the simple changes — draining, covering, or maintaining water sources — that keep populations from rebounding.',
    disclaimer:
      'Mosquito control is a reduction service, not a guarantee of elimination — mosquitoes fly in from surrounding properties, and breeding sources on neighboring land are beyond treatment. Ongoing service during mosquito season is commonly recommended. We discuss expectations when you call.',
    faqs: [
      {
        q: 'Why are mosquitoes biting me during the day?',
        a: 'The invasive Aedes mosquitoes common in Los Angeles are aggressive daytime biters, unlike native species that feed at dawn and dusk. They breed in small containers of water around homes.',
      },
      {
        q: 'How small an amount of water can breed mosquitoes?',
        a: 'A bottle cap of standing water can support larvae. Plant saucers, clogged gutters, and toys left outside are the most common breeding sources we find.',
      },
      {
        q: 'How long does a mosquito treatment last?',
        a: 'Treatments reduce mosquitoes for a period of weeks, but new mosquitoes arrive from nearby and remaining water can hatch new broods. Repeat service during mosquito season maintains control.',
      },
    ],
  },
};
