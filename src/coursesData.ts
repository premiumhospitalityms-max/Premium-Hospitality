import { Course, Instructor, Chapter, QuizQuestion } from './types';

export const INITIAL_INSTRUCTORS: Instructor[] = [
  {
    id: 'sophia-chen',
    name: 'Director Sophia Chen',
    role: 'Luxury Hotel Operations & Guest Experience Director',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    bio: 'Former Ritz-Carlton Rooms Division Director with 15+ years of experience in 5-star hotel openings across Asia and Europe.',
    online: true,
  },
  {
    id: 'jean-luc',
    name: 'Chef Jean-Luc Laurent',
    role: 'F&B Specialist & Sommelier Master',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80',
    bio: 'Michelin-starred F&B executive and certified Master Sommelier. Passionate about culinary engineering and silver service design.',
    online: true,
  },
  {
    id: 'marcus-vance',
    name: 'Dr. Marcus Vance',
    role: 'Eco-Tourism Specialist & Travel Researcher',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bio: 'Adviser to the Global Sustainable Tourism Council (GSTC) with extensive research on remote ecolodge development and cultural heritage preservation.',
    online: false,
  }
];

const rawCourses: Course[] = [
  {
    id: 'hfh-301',
    code: 'HFH-301',
    title: 'Luxury Front-of-House Operations',
    description: 'Master the art of 5-star guest services, front office mechanics, and handling complex VIP guest disputes with grace.',
    category: 'Hotel',
    level: 'Beginner',
    duration: '8 Hours',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'hfh-301-c1',
        title: 'VIP Greeting Protocol & Arrival Chemistry',
        duration: '45 mins',
        content: `In the 5-star hospitality industry, the guest's first 10 minutes determine their overall satisfaction score. This is known as "Arrival Chemistry."
VIP Greeting Protocols include:
1. **Name Recognition**: Greet guests by name at least three times within the arrival sequence without sounding repetitive or mechanical.
2. **Body Language Excellence**: Maintain an open stance, head tilted slightly, with a professional posture (the "hospitality salute").
3. **Escorted Registration**: In ultra-luxury properties, registration is conducted privately in-room or in the executive lounge, bypassing the lobby desk completely.`,
        quiz: {
          question: 'What is the primary objective of "Arrival Chemistry" in luxury properties?',
          options: [
            'To charge the guest for additional upgrade options immediately.',
            'To establish an immediate positive emotional connection during the first 10 minutes.',
            'To complete the credit card authorization as fast as possible.',
            'To cross-examine the guest regarding their travel history.'
          ],
          correctAnswer: 1,
          explanation: 'Arrival Chemistry refers to the critical initial moments of check-in where warm, personalized, and seamless service establishes an emotional bond that elevates the entire stay experience.'
        }
      },
      {
        id: 'hfh-301-c2',
        title: 'Modern PMS Integration & Room Inventory Management',
        duration: '1 hour',
        content: `Property Management Systems (PMS) like Opera, Sabre, or cloud solutions serve as the central nervous system of hotel operations.
Key inventory rules:
1. **Out of Order (OOO) vs. Out of Service (OOS)**: OOO rooms are deducted from total sellable inventory due to major repairs. OOS rooms have minor issues and are kept in sellable inventory.
2. **Overbooking Margin**: Experienced managers maintain a 2-5% overbooking buffer to compensate for historical no-shows and last-minute cancellations.
3. **Room Status Synchronization**: Ensuring immediate coordination between PMS, housekeeping updates, and front desk assignments to prevent double bookings.`,
        quiz: {
          question: 'Which status should a room receive if it has a severe water leak requiring 3 days of plumbing work?',
          options: [
            'Out of Service (OOS)',
            'Clean Vacant (CV)',
            'Out of Order (OOO)',
            'Dirty Occupied (DO)'
          ],
          correctAnswer: 2,
          explanation: 'Out of Order (OOO) removes the room from the hotel\'s active sellable inventory, which is necessary for multi-day, severe maintenance situations.'
        }
      },
      {
        id: 'hfh-301-c3',
        title: 'The LAST Method: Resolving High-Pressure Guest Disputes',
        duration: '1 hour',
        content: `When service breakdowns occur, Front Desk teams use the LAST framework to restore goodwill:
- **L - Listen**: Allow the guest to explain the issue fully without interruption. Maintain solid eye contact.
- **A - Apologize**: Offer a sincere, empathetic apology highlighting the inconvenience caused, without making operational excuses.
- **S - Solve**: Present a clear, direct, and immediate solution. (e.g., prior room updates, complimentary lounge access).
- **T - Thank**: Thank the guest for sharing the feedback, enabling the property to log the issue and prevent recurrences.`,
        quiz: {
          question: 'In the LAST method, what is the correct behavior during the "L - Listen" stage?',
          options: [
            'Immediately explain the hotel policy and why the problem occurred.',
            'Interrupt the guest to offer a free meal voucher as compensation.',
            'Maintain active eye contact and let the guest express their issue fully without defensive interruptions.',
            'Call security to monitor the guest\'s vocal tone.'
          ],
          correctAnswer: 2,
          explanation: 'Listening actively without interrupting allows the guest to release their frustration, which is the foundational starting point for genuine service recovery.'
        }
      },
      {
        id: 'hfh-301-c4',
        title: 'Forbes Travel Guide Service Standards',
        duration: '1 hour',
        content: `Forbes Travel Guide provides the ultimate luxury standard checklist, consisting of over 800 standards.
Crucial standards include:
- **Verbal Etiquette**: Staff must avoid slang (e.g., "OK", "Sure") and use luxury phrases (e.g., "My pleasure", "Certainly").
- **Efficiency Metrics**: Telephone calls must be answered within 3 rings, and room service orders delivered within the promised time window +/- 5 minutes.
- **Thoughtful Anticipation**: Guests should have their needs anticipated (e.g., providing a bookmark with a turned-down book, or extra water after noticing workout gear).`,
        quiz: {
          question: 'Which verbal phrase aligns with the luxury service standards defined by Forbes Travel Guide?',
          options: [
            '"No problem, I can do that."',
            '"Sure, wait a second."',
            '"Certainly, it would be my absolute pleasure."',
            '"Yeah, OK."'
          ],
          correctAnswer: 2,
          explanation: 'Luxury service requires formal, respectful, and warm phrasing. "Certainly, it would be my absolute pleasure" elevates the hospitality exchange.'
        }
      },
      {
        id: 'hfh-301-c5',
        title: 'Executive Club Lounge Management',
        duration: '1 hour',
        content: `The Executive Lounge is an exclusive haven within premium hotels. Management of this space requires:
- **Consistent F&B Rotation**: Transitioning seamlessly from morning high tea, afternoon snacks, to evening hors d'oeuvres and cocktails.
- **Privacy & Security**: Verifying guest credentials discreetly while avoiding intrusive check-ins.
- **Bespoke Business Services**: Offering high-touch administrative support, boardroom bookings, and personalized local itineraries.`,
        quiz: {
          question: 'How should Executive Lounge attendants handle F&B service transitions?',
          options: [
            'Leave all breakfast items out until dinner to minimize kitchen prep.',
            'Transition cleanly and promptly between set menus, ensuring presentation standards remain pristine.',
            'Close the lounge for 3 hours between each meal to allow staff to rest.',
            'Charge guests for every single item they take during the afternoon cocktail hour.'
          ],
          correctAnswer: 1,
          explanation: 'Lounge F&B service transitions must be seamless, tidy, and punctual, maintaining the luxury presentation standards of an elite sanctuary.'
        }
      },
      {
        id: 'hfh-301-c6',
        title: 'Front Office Night Audit Protocols',
        duration: '1 hour',
        content: `The Night Audit bridges daily financial activities and balances hotel books:
- **Rollover of System Date**: Running the end-of-day sequence to transition PMS business date to the next calendar date.
- **Reconciliation**: Comparing PMS postings against credit card machine logs, cash deposits, and F&B POS summaries.
- **Discrepancy Reporting**: Creating reports on room rate variances, complimentary rooms, and unusual audit logs.`,
        quiz: {
          question: 'What is the primary financial function of the Night Audit?',
          options: [
            'To clean the front desk area during the quiet hours of the night.',
            'To reconcile all daily room charges, retail sales, and F&B POS postings against payments received.',
            'To book incoming reservations for the next calendar year.',
            'To shut down all hotel computers and servers to save electricity.'
          ],
          correctAnswer: 1,
          explanation: 'The night audit is primarily a financial reconciliation process that ensures daily transactions balance across the PMS, POS, and external payment processors.'
        }
      },
      {
        id: 'hfh-301-c7',
        title: 'Cross-Departmental Communication (FO & Housekeeping)',
        duration: '1 hour',
        content: `Seamless service depends on coordination between the Front Desk and Housekeeping:
- **Priority Clean Requests**: Communicating early arrival VIP guest names so rooms are cleaned first.
- **Maintenance Escalation**: Logging issues immediately so engineering can repair them before the next check-in.
- **Room Status Discrepancies**: Resolving "Sleep-outs" (PMS says occupied, housekeeper finds bed unused) or "Skippers" (PMS says occupied, guest has departed without paying).`,
        quiz: {
          question: 'What is a "Skipper" in hotel rooms terminology?',
          options: [
            'A guest who keeps jumping from one room to another.',
            'An occupant who checks in but never uses the bed.',
            'A guest who leaves the hotel without settling their account, leaving a registered room empty.',
            'A housekeeper who cleans rooms faster than scheduled.'
          ],
          correctAnswer: 2,
          explanation: 'A skipper is a guest who slips out of the property without checking out or paying their final folio balance, requiring immediate cross-departmental investigations.'
        }
      },
      {
        id: 'hfh-301-c8',
        title: 'Post-Stay Guest Relationship Management',
        duration: '45 mins',
        content: `Guest loyalty is built after they walk out of the lobby doors:
- **Feedback Loop**: Sending personalized, timely post-departure surveys and reviewing scores on platforms.
- **CRM Profile Updates**: Saving preferences discovered during the stay (e.g., preferred pillows, room temperature, mineral water brands) to their central profile.
- **Service Recovery Follow-up**: Sending personal letters or gift acknowledgements if a major dispute was managed during their stay.`,
        quiz: {
          question: 'What should be logged in a guest\'s CRM profile after departure?',
          options: [
            'The guest\'s credit card security code (CVV).',
            'Specific preferences like "prefers extra hypoallergenic pillows and sparkling water" noted during their stay.',
            'Detailed private conversations had between the guest and their family.',
            'Nothing; profiles must be completely deleted upon guest departure.'
          ],
          correctAnswer: 1,
          explanation: 'Saving non-sensitive preferences (like room location, pillow choice, or water preference) enables custom personalization on future bookings, creating high client retention.'
        }
      }
    ],
    quizzes: [
      {
        id: 'hfh-301-q1',
        question: 'A VIP guest arrives at 11 PM and complains that their pre-assigned room is next to an elevator, demanding an immediate room change. The hotel is at 100% occupancy. What is your correct primary action under standard 5-star guidelines?',
        options: [
          'Politely tell the guest that the hotel is fully booked and suggest they use earplugs.',
          'Identify rooms assigned to lower-priority, non-arrival reservations, perform a strategic room swap in the PMS, and upgrade the VIP if possible.',
          'Offer them a complimentary breakfast voucher but insist they stay in their current room for the night.',
          'Ask the night manager to refund their room charge and recommend they seek accommodation at a competitor.'
        ],
        correctAnswer: 1,
        explanation: 'In luxury hospitality, "no" is never the first answer. An experienced front office agent will execute a strategic room swap in the PMS by reassignment of a non-arrived, lower-priority room or utilizing executive/suite blocks set aside for contingencies.'
      },
      {
        id: 'hfh-301-q2',
        question: 'What is the operational difference between marking a room as Out of Order (OOO) and Out of Service (OOS) in a modern Property Management System?',
        options: [
          'OOO decreases available hotel sellable inventory and takes the room out of the market, while OOS keeps the room in the inventory and is used for minor, temporary issues.',
          'OOO is only used for VIP departures, whereas OOS is used for standard rooms.',
          'OOO stands for "Out of Options" and is a financial term, while OOS stands for "Out of Stock" used in retail shops.',
          'There is no difference; they are interchangeable terms depending on the hotel software used.'
        ],
        correctAnswer: 0,
        explanation: 'Out of Order (OOO) reduces the physical inventory count because the room cannot be sold due to severe maintenance issues. Out of Service (OOS) is used for minor issues and does not deduct from total sellable inventory.'
      }
    ]
  },
  {
    id: 'trm-402',
    code: 'TRM-402',
    title: 'Eco-Tourism & Resort Development',
    description: 'Learn sustainable travel designs, eco-certification requirements (GSTC), and green hospitality experience marketing.',
    category: 'Tourism',
    level: 'Beginner',
    duration: '8 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'trm-402-c1',
        title: 'GSTC Criteria & Eco-Certification Foundations',
        duration: '1 hour',
        content: `The Global Sustainable Tourism Council (GSTC) sets the global standard for sustainable travel and tourism.
Four pillars of the GSTC Criteria:
1. **Sustainable Management**: Long-term strategic planning, staff engagement, and customer satisfaction metrics.
2. **Social & Economic Benefits**: Prioritizing local employment and local purchasing to distribute tourism income fairly.
3. **Cultural Heritage Preservation**: Respecting traditional customs, architectural styles, and community rights.
4. **Environmental Conservation**: Minimizing pollution, reducing waste, and protecting local wildlife.`,
        quiz: {
          question: 'What are the four core pillars of the GSTC criteria?',
          options: [
            'Staffing, Marketing, Revenue, and Dynamic Pricing',
            'Sustainable Management, Social/Economic Benefits, Cultural Heritage, and Environmental Conservation',
            'Beach Development, Tax Offsetting, Luxury Branding, and Staff Uniforms',
            'Aviation, Shipping, Rail Systems, and Hotel Room Rates'
          ],
          correctAnswer: 1,
          explanation: 'The Global Sustainable Tourism Council structures its universal green metrics around these four comprehensive pillars.'
        }
      },
      {
        id: 'trm-402-c2',
        title: 'Zero-Waste Ecolodge Architecture & Energy Audits',
        duration: '1 hour',
        content: `Ecolodge design emphasizes natural materials and minimizing infrastructure footprints:
- **Passive Climate Design**: Using natural airflow corridors, native roof thatch, and high-ceilings instead of standard AC units.
- **On-Site Graywater Management**: Washing machine and sink water is passed through reed beds to naturally irrigate gardens.
- **Renewable Off-Grid Networks**: Harnessing solar, wind, and battery backup systems to supply 100% of the ecolodge power.`,
        quiz: {
          question: 'What is "Passive Climate Design" in ecolodge architecture?',
          options: [
            'Installing high-efficiency air conditioning units in all guest suites.',
            'Utilizing natural shade, wind corridors, local materials, and thermal mass to cool the building naturally.',
            'Relying solely on external power grids to supply heating systems.',
            'Leaving all windows and doors open regardless of local weather conditions.'
          ],
          correctAnswer: 1,
          explanation: 'Passive design leverages nature (shading, ventilation, materials) to regulate temperatures with little to no electricity.'
        }
      },
      {
        id: 'trm-402-c3',
        title: 'Designing Cultural Immersion & Low-Impact Tours',
        duration: '1 hour',
        content: `Low-impact tour design protects delicate local ecosystems and communities:
- **Group Size Restrictions**: Restricting fragile site tours (e.g. coral reefs or ancient temples) to small groups (8-10 people).
- **Incorporate Certified Local Guides**: Employing and paying local experts, guaranteeing traditional knowledge is respected and rewarded.
- **Pre-Departure Ecological Briefing**: Informing travelers of behavioral boundaries (e.g. strict waste removal, appropriate dress, no animal contact).`,
        quiz: {
          question: 'Why should tour operators limit group sizes in ecologically sensitive sites?',
          options: [
            'To charge higher premium tickets for smaller, exclusive private tours.',
            'To reduce physical foot traffic damage, local wildlife disturbance, and maintain cultural respect.',
            'Because tour buses can only hold up to 10 people at a time.',
            'To prevent guests from socializing with each other.'
          ],
          correctAnswer: 1,
          explanation: 'Restricting group sizes reduces ecological and physical impacts on fragile areas, ensuring long-term conservation.'
        }
      },
      {
        id: 'trm-402-c4',
        title: 'Wildlife Disturbance Prevention Guidelines',
        duration: '1 hour',
        content: `Eco-tourism must never turn wildlife viewing into an invasive or harmful experience:
- **Buffer Distances**: Maintaining a minimum distance of 50-100 meters when observing terrestrial or marine animals.
- **No Feeding Policies**: Feeding disrupts natural hunting habits and creates dangerous dependency loops.
- **Sensory Control**: Utilizing silent engines, disabling flash photography, and avoiding high-pitch calling sounds.`,
        quiz: {
          question: 'Why is feeding wildlife strictly prohibited under international eco-tourism guidelines?',
          options: [
            'Because animal food is too expensive for local operators.',
            'It disrupts natural diets, alters animal behavior, and creates an unhealthy dependency on tourists.',
            'It makes the animals grow too large for photo opportunities.',
            'Feeding is allowed if the tourists buy the food directly from the resort lobby.'
          ],
          correctAnswer: 1,
          explanation: 'Feeding changes animal instincts, ruins balanced diets, and fosters dangerous interactions between humans and wild animals.'
        }
      },
      {
        id: 'trm-402-c5',
        title: 'Carbon Offsetting in Luxury Travel Packages',
        duration: '1 hour',
        content: `Travel providers must calculate and mitigate carbon emissions:
- **Direct Calculations**: Tracking flights, ground transfers, and hotel energy use per guest.
- **Gold Standard Offset Projects**: Funding verified re-forestation, clean cookstove initiatives, or community solar projects.
- **Transparent Communication**: Clearly showing guests where offset funds are sent, preventing accusations of greenwashing.`,
        quiz: {
          question: 'What constitutes a credible carbon offset project for eco-resorts?',
          options: [
            'Any project that prints green labels on resort menus.',
            'A verified, third-party audited initiative (like Gold Standard) that absorbs carbon or prevents emissions.',
            'Buying land near the resort for future hotel expansions.',
            'Sponsoring local sports clubs with logos on uniforms.'
          ],
          correctAnswer: 1,
          explanation: 'Credible offsets require independent, transparent certification (such as Gold Standard or VCS) to verify actual carbon reduction.'
        }
      },
      {
        id: 'trm-402-c6',
        title: 'Native Flora Restoration & Edible Landscaping',
        duration: '1 hour',
        content: `Resort grounds can actively contribute to local biodiversity:
- **Eradication of Invasives**: Removing non-native plants that consume excessive water and displace local species.
- **Edible Gardens**: Growing fresh organic herbs, fruits, and vegetables for the kitchen, reducing F&B delivery miles.
- **Habitat Reconstruction**: Landscaping with host plants that attract local birds, bees, and vital pollinating insects.`,
        quiz: {
          question: 'What is the ecological benefit of native flora landscaping over manicured exotic gardens?',
          options: [
            'Exotic gardens require no watering, whereas native plants require high chemical irrigation.',
            'Native plants adapt naturally, reduce water consumption, and support local bird and insect biodiversity.',
            'Native flora makes the resort look less developed, which saves money.',
            'Exotic gardens are completely banned by law in all sovereign states.'
          ],
          correctAnswer: 1,
          explanation: 'Native plants are adapted to local soils and rainfall, eliminating water waste and pesticide use while rebuilding native habitats.'
        }
      },
      {
        id: 'trm-402-c7',
        title: 'Local Staff Capacity Building & Fair Wages',
        duration: '1 hour',
        content: `Sustainable resorts must invest heavily in human capital:
- **Local First Hiring**: Prioritizing hiring from local communities for all levels of management, not just entry-level jobs.
- **Fair Living Wages**: Providing compensation that exceeds statutory minimums to support sustainable local livelihoods.
- **Educational Development**: Providing certifications, hospitality training courses, and language workshops on company time.`,
        quiz: {
          question: 'What is the sustainable outcome of prioritizing local residents for resort management roles?',
          options: [
            'It saves the hotel money because local labor is always cheaper.',
            'It builds long-term community trust, retains regional wealth, and creates authentic cultural service.',
            'It limits the resort from hiring qualified international staff.',
            'It eliminates the need to provide professional training programs.'
          ],
          correctAnswer: 1,
          explanation: 'Hiring local managers fosters community pride, prevents local brain-drain, and ensures authentic local leadership inside resort operations.'
        }
      },
      {
        id: 'trm-402-c8',
        title: 'Marine Protected Area Visitor Quotas',
        duration: '1 hour',
        content: `Eco-resorts operating near fragile marine systems must respect ecological limits:
- **Carrying Capacity**: Limiting the maximum daily count of divers or snorkelers sent to delicate reef walls.
- **Mooring Buoys**: Installing permanent mooring systems to prevent boats from throwing anchors onto coral structures.
- **Reef-Safe Sunscreen Policy**: Providing and requiring biodegradable mineral-based sunscreens to protect coral health.`,
        quiz: {
          question: 'Why are anchoring systems banned in eco-resort marine excursions?',
          options: [
            'Because anchors are too heavy and expensive to carry on small boats.',
            'Anchors crush coral reef ecosystems on impact, leading to long-term marine devastation.',
            'They attract sharks and predatory species to the diving sites.',
            'Anchors are only allowed for cruise liners, not small excursion boats.'
          ],
          correctAnswer: 1,
          explanation: 'Dropping anchors onto live coral instantly breaks structures that took decades to grow. Eco-resorts use permanent, floating mooring buoys instead.'
        }
      }
    ],
    quizzes: [
      {
        id: 'trm-402-q1',
        question: 'When designing a luxury beach resort in a high-biodiversity area, which strategy aligns best with the Environmental Conservation pillar of the GSTC?',
        options: [
          'Importing exotic tropical palms to create a manicured artificial garden walk.',
          'Building concrete seawalls along the beach to completely stop natural sand shifts.',
          'Utilizing local native flora for zero-irrigation landscaping and setting building setbacks at least 100 meters behind the natural dune line.',
          'Installing high-intensity floodlighting along the beach to spot nocturnal marine life.'
        ],
        correctAnswer: 2,
        explanation: 'Native landscaping avoids unnecessary water waste, and setbacks protect coastal ecosystems from human erosion, preserving sea turtle nesting grounds and natural sand dynamics.'
      },
      {
        id: 'trm-402-q2',
        question: 'What is the most effective way for an ecolodge to combat "Greenwashing" accusations from critical modern travelers?',
        options: [
          'Hanging signs in the bathroom asking guests to reuse towels.',
          'Achieving third-party certified credentials audited against Global Sustainable Tourism Council (GSTC) standards, and publishing an annual transparent impact report.',
          'Printing brochures using recycled green paper with photos of local wildlife.',
          'Offering organic cocktails in plastic cups at the pool bar.'
        ],
        correctAnswer: 1,
        explanation: 'True environmental credibility requires transparent, third-party audits against verified, global frameworks (like GSTC) rather than self-declared, surface-level green policies.'
      }
    ]
  },
  {
    id: 'fb-205',
    code: 'F&B-205',
    title: 'Michelin Beverage Standards & Table Service',
    description: 'Learn vintage wine pairings, sommelier etiquette, table setups, and the operational standards of elite fine dining restaurants.',
    category: 'Hospitality',
    level: 'Beginner',
    duration: '8 Hours',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'fb-205-c1',
        title: 'Sommelier Etiquette & Five-Step Wine Service',
        duration: '1 hour',
        content: `Sommelier service in Michelin-starred environments requires extreme precision.
The 5-Step Wine Service sequence:
1. **Presentation**: Present the unopened bottle from the right of the host. State the producer, vintage, and varietal.
2. **Cutting the Foil**: Cut cleanly just below the second lip of the bottle neck to prevent any contact with metal when pouring.
3. **Cork Extraction**: Gently remove the cork without creating a loud "pop" sound. Place it on a small silver coaster.
4. **Host Tasting**: Pour a 1-oz sample for the host to check for cork-taint or oxidation.
5. **Polished Pouring**: Pour clockwise around the table, ladies first, gentlemen second, host last.`,
        quiz: {
          question: 'Where should the cork be placed after extraction in high-end wine service?',
          options: [
            'In the server\'s apron pocket to keep the table clean.',
            'On a small silver coaster or saucer next to the host\'s wine glass.',
            'Directly into the guest\'s ice bucket.',
            'Left on top of the bottle mouth throughout dinner.'
          ],
          correctAnswer: 1,
          explanation: 'The cork is presented on a clean silver saucer or coaster next to the host so they can inspect it for corkiness or leakage.'
        }
      },
      {
        id: 'fb-205-c2',
        title: 'Classical French Silver Service vs. Contemporary Plated Service',
        duration: '1 hour',
        content: `Table service systems vary in difficulty and history:
- **French Service (Service à la française)**: Food is brought on large silver platters. The server presents the platter to the guest from their left side, and the guest serves themselves or the server clips and serves.
- **Contemporary Plated Service (Service à l'américaine)**: Food is portioned and plated artistically in the kitchen, then served from the guest's right side.
- **Synchronized Table Placement**: In elite fine dining, all plates for a course are set down at the exact same moment by multiple coordinated servers.`,
        quiz: {
          question: 'Under standard guidelines, from which side is plated food served in Contemporary Plated Service?',
          options: [
            'Always served from the left side of the guest.',
            'Always served from the right side of the guest.',
            'Directly over the guest\'s head.',
            'Served from whichever side has more physical room in the dining room.'
          ],
          correctAnswer: 1,
          explanation: 'Standard contemporary plated food is served from the guest\'s right side using the server\'s right hand.'
        }
      },
      {
        id: 'fb-205-c3',
        title: 'Allergen Protocol & Culinary Communication',
        duration: '1 hour',
        content: `Allergen management in Michelin restaurants is zero-mistake operations.
Elite protocols include:
1. **The Allergen Query**: At the initial order taking, the waiter must ask: "Are there any food allergies or dietary restrictions we should note tonight?"
2. **Immediate POS Tagging**: Flagging allergies in RED in the ticketing system.
3. **Sterilized Hand-off**: Preparing plates in a separate kitchen zone using sanitized dedicated utensils, and having a manager hand-deliver the plate.`,
        quiz: {
          question: 'What is the correct protocol when a guest informs you of a severe peanut allergy at a fine-dining table?',
          options: [
            'Tell them to avoid any dishes that look brown.',
            'Tag the POS with a RED alert, verbally notify the Head Chef, verify all ingredients, use separate sanitized utensils, and have a manager hand-carry the plate.',
            'Assume cooking heat destroys all peanut allergens.',
            'Politely ask the guest to leave and dine elsewhere.'
          ],
          correctAnswer: 1,
          explanation: 'Severe allergens require a multi-level check: tagging the POS, direct verbal communication with the chef, using completely sanitized/separate workspace equipment, and a final double-check by the service manager during table delivery.'
        }
      },
      {
        id: 'fb-205-c4',
        title: 'Temperature Controls for Vintage Wines',
        duration: '1 hour',
        content: `Temperature dictates how wine aromas and compounds unfold:
- **Vintage Champagne & Crisp Whites**: Serve chilled at 6°C to 9°C (43°F - 48°F).
- **Full-Bodied Whites & Rosés**: Serve at 10°C to 12°C (50°F - 54°F).
- **Elegant Light Reds (Pinot Noir)**: Serve at 13°C to 15°C (55°F - 59°F).
- **Bold Aged Reds (Cabernet, Syrah)**: Serve at 16°C to 18°C (60°F - 64°F) - slightly below modern room temperature.`,
        quiz: {
          question: 'At what temperature range should a bold, vintage Cabernet Sauvignon be served?',
          options: [
            'Chilled deeply in ice water at 4°C (39°F)',
            'Slightly below modern room temperature at 16°C to 18°C (60°F - 64°F)',
            'At hot kitchen temperature around 25°C (77°F)',
            'Exactly at freezing point 0°C (32°F)'
          ],
          correctAnswer: 1,
          explanation: 'Bold red wines should be served slightly cool (16°C to 18°C) to keep the alcohol heat balanced and allow rich tannins and dark fruit aromas to express properly.'
        }
      },
      {
        id: 'fb-205-c5',
        title: 'Decanting Chemistry for Aged Reds',
        duration: '1 hour',
        content: `Decanting serves two main chemical and physical functions:
- **Separation of Sediment**: Aged red wines naturally throw heavy tannins and pigments as solid crust. Pouring slowly over a candle or light source allows you to stop when sediment reaches the bottle neck.
- **Oxygenation (Breathing)**: Exposing young, highly tannic wines to air softens harsh compounds and releases volatile aroma esters.`,
        quiz: {
          question: 'What is the purpose of holding a candle or light beneath the bottle neck during decanting?',
          options: [
            'To warm the wine to room temperature.',
            'To see and stop pouring the moment solid sediment reaches the bottle neck.',
            'To check the color clarity for the guest\'s entertainment.',
            'To sterilize the bottle lip before serving.'
          ],
          correctAnswer: 1,
          explanation: 'A light source positioned behind the bottle neck reveals the dark sediment flowing forward, signaling when to stop pouring to keep the decanter crystal clear.'
        }
      },
      {
        id: 'fb-205-c6',
        title: 'Sake & Traditional Asian Spirits Service',
        duration: '1 hour',
        content: `Serving traditional Asian spirits requires regional cultural competence:
- **Sake Classifications**: Informing guests on polished rice ratios (Junmai, Ginjo, Daiginjo). Highly polished Daiginjo is served cold; earthy Junmai can be served warm.
- **Vessel Etiquette**: Pouring for others, never for yourself. Using two hands when holding the Tokkuri (flask) and Ochoko (cup) as a sign of deep hospitality respect.`,
        quiz: {
          question: 'Which Sake classification represents a rice-polishing ratio where at least 50% of the outer grain has been polished away, served chilled?',
          options: [
            'Earthy Junmai',
            'Daiginjo',
            'Warm Shochu',
            'Unfiltered Nigori'
          ],
          correctAnswer: 1,
          explanation: 'Daiginjo represents super premium sake polished to 50% or less, preserving delicate floral and fruity notes that are best appreciated chilled.'
        }
      },
      {
        id: 'fb-205-c7',
        title: 'Modern Non-Alcoholic Pairing Pairing Designs',
        duration: '1 hour',
        content: `Fine dining now expects premium non-alcoholic menus:
- **Acid & Tannin Structure**: Crafting juices, cold-brewed single-origin teas, or fermented kombuchas that mimic wine characteristics to cut through rich food fats.
- **Flavor Extraction**: Utilizing cold-pressed botanicals, herbs, and spices (e.g., green apple with woodruff, toasted barley tea with pear) to create multi-dimensional food harmonies.`,
        quiz: {
          question: 'What is a core design principle when matching a non-alcoholic beverage with a rich, fatty main course?',
          options: [
            'Serving a highly sugary, carbonated soda to coat the tongue.',
            'Using natural acids (e.g., verjuice, kombucha) or tannins (tea) to cleanse the palate and balance fats.',
            'Serving warm plain tap water to dilute the meal.',
            'Mixing heavy dairy creams with fruit purees.'
          ],
          correctAnswer: 1,
          explanation: 'Just like wine, non-alcoholic pairings require structured acidity or mild astringency (tannins) to balance rich, heavy fats in culinary dishes.'
        }
      },
      {
        id: 'fb-205-c8',
        title: 'Fine Glassware Polishing & Presentation Etiquette',
        duration: '1 hour',
        content: `Crystal stems must be physically and visually flawless:
- **Steam Method**: Holding glasses upside down over hot, pure distilled steam before polishing.
- **Two-Cloth Technique**: Using two lint-free microfiber or linen cloths. Polish the bowl gently without twisting the foot in the opposite direction, which can break delicate hand-blown stems.
- **Discreet Carrying**: Carrying polished glasses on a lined silver tray; never touching the bowl with bare skin.`,
        quiz: {
          question: 'What is a critical safety rule when polishing high-end hand-blown crystal wine glasses?',
          options: [
            'Twisting the base of the glass in the opposite direction of the bowl with heavy pressure.',
            'Holding the glass by the delicate stem and turning with high force.',
            'Using two soft lint-free cloths and gently polishing the bowl without creating opposing torque on the base and stem.',
            'Using commercial abrasive wire pads to scrub out stains.'
          ],
          correctAnswer: 2,
          explanation: 'Opposing twisting force between the bowl and the foot is the most common cause of stem breakage. Polishing should be gentle, supporting the part being wiped.'
        }
      }
    ],
    quizzes: [
      {
        id: 'fb-205-q1',
        question: 'When performing high-end sommelier wine service, from which side of the guest should the wine bottle be presented and poured under standard classical guidelines?',
        options: [
          'Presented from the left, poured from the left.',
          'Presented from the right, and poured from the right of the guest.',
          'Presented from the left, poured from the right.',
          'It does not matter, as long as the waiter does not spill any drops on the table.'
        ],
        correctAnswer: 1,
        explanation: 'According to international service guidelines, all beverages (including wine and water) are presented, served, and poured from the guest\'s right side.'
      },
      {
        id: 'fb-205-q2',
        question: 'What is the correct protocol when a guest informs you of a severe peanut allergy at a fine-dining table?',
        options: [
          'Tell them to avoid any dishes that look brown or have nuts on them.',
          'Enter a RED ALERT tag in the POS system, verbally notify the Head Chef, verify every ingredient in the guest\'s selected dishes, and have the plate hand-carried to the table by a manager after using sterilized dedicated utensils.',
          'Assume that cooking at high temperatures destroys all allergens, so no major action is needed in the kitchen.',
          'Politely ask the guest to leave and dine at a salad bar instead.'
        ],
        correctAnswer: 1,
        explanation: 'Severe allergens require a multi-level check: tagging the POS, direct verbal communication with the chef, using completely sanitized/separate workspace equipment, and a final double-check by the service manager during table delivery.'
      }
    ]
  },
  {
    id: 'hsk-104',
    code: 'HSK-104',
    title: 'Sustainable Housekeeping & Green Auditing',
    description: 'Understand eco-friendly laundry chemistry, 5-star room preparation checklists, ergonomics, and waste-auditing protocols.',
    category: 'Hotel',
    level: 'Beginner',
    duration: '6 Hours',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'hsk-104-c1',
        title: 'Eco-Friendly Chemical-Free Cleaning Agents',
        duration: '45 mins',
        content: `Traditional hotel cleaning chemicals release volatile organic compounds (VOCs) and degrade regional water quality.
Sustainable Housekeeping protocols mandate:
1. **Bio-based Surfactants**: Using cleaning agents derived from natural coconut oil, corn sugars, and citric acids.
2. **Ozonated Water Systems**: Using on-site generators that turn tap water into liquefied ozone, acting as a powerful sanitizer before safely reverting to pure water.
3. **Microfiber Standards**: Employing color-coded microfibers that capture 99.9% of bacteria mechanically, reducing chemical needs by 80%.`,
        quiz: {
          question: 'What is the benefit of utilizing on-site Ozonated Water Systems in housekeeping?',
          options: [
            'It dyes the guest sheets a bright green color.',
            'It creates a highly stable chemical residue that stays on desks for weeks.',
            'It acts as an effective disinfectant during use, then reverts back to pure water and oxygen without chemical residue.',
            'It is cheaper because it is imported directly from chemical plants.'
          ],
          correctAnswer: 2,
          explanation: 'Ozonated water is a highly effective, natural disinfectant that sanitizes surfaces and naturally decays back into pure water, protecting air and water quality.'
        }
      },
      {
        id: 'hsk-104-c2',
        title: 'Water Conservation in Commercial Laundries',
        duration: '45 mins',
        content: `Commercial washing operations consume millions of gallons of fresh water daily.
Sustainable laundry technology features:
- **Water Recycling loops**: Reclaiming rinse water from towels to run initial wash cycles for the next batch.
- **Polymer Bead Cleaning**: Replacing 80% of water volume with tiny, recyclable nylon beads that absorb stains from linen directly.
- **Low-Temp Detergents**: Using enzymes that activate at 35°C (95°F), slashing boilers energy use.`,
        quiz: {
          question: 'How do modern water recycling loops reduce consumption in hotel laundry facilities?',
          options: [
            'They bypass wash cycles completely and only steam linens.',
            'They filter and redirect clean rinse water from previous loads to serve as initial wash water for subsequent cycles.',
            'They mandate that guests wash their own towels in-suite.',
            'They utilize saltwater from the ocean without any purification.'
          ],
          correctAnswer: 1,
          explanation: 'Reusing relatively clean rinse water for the initial wash of the next load dramatically decreases overall fresh water and heating demand.'
        }
      },
      {
        id: 'hsk-104-c3',
        title: 'Waste Auditing: Landfill Diversion Protocols',
        duration: '1 hour',
        content: `Hotels produce heavy paper, plastic, and food waste streams.
A comprehensive Green Audit includes:
- **Triple-Stream In-Room Sorting**: Providing clearly labeled recycling bins for organic compost, recyclables (cans, bottles), and landfill waste.
- **Amenity Replacement**: Phasing out single-use plastic bottles with wall-mounted ceramic dispensers or glass refill systems.
- **Bailing & Compacting**: Sorting and bailing cardboard and plastic stretch wraps behind the hotel for direct transport to specialized recyclers.`,
        quiz: {
          question: 'What is the primary target of a hotel\'s landfill diversion protocol?',
          options: [
            'To throw all room waste into one large local landfill.',
            'To systematically sort, recycle, and compost guest waste to minimize trash sent to public landfills.',
            'To burn all hotel trash in basement incinerators.',
            'To charge guests extra taxes for every item they throw away.'
          ],
          correctAnswer: 1,
          explanation: 'Landfill diversion aims to route recyclable and compostable waste streams away from city dump sites into sustainable regeneration loops.'
        }
      },
      {
        id: 'hsk-104-c4',
        title: 'Room Inspection Checklist for 5-Star Cleanliness',
        duration: '1 hour',
        content: `Elite room inspections require meticulous eyes before releasing rooms in the PMS:
- **The "White Glove" Spots**: Inspecting dust-gathering areas like top frames of art, TV backs, and air vents.
- **The Hair-Free Standard**: Examining toilet basins and floor tiles under white LED torches to guarantee total hair exclusion.
- **Odor Neutrality**: Ensuring rooms smell completely fresh and clean, without heavy artificial chemical sprays which can trigger guest allergies.`,
        quiz: {
          question: 'How should a 5-star room inspector verify the cleanliness of dust-prone areas like high shelves?',
          options: [
            'Spray a heavy lavender scent and assume the room is clean.',
            'Perform physical checks of high-dust zones like frame tops, and inspect the room under proper lighting.',
            'Ask the guest to check it themselves during arrival.',
            'Inspect the room from the doorway without stepping inside.'
          ],
          correctAnswer: 1,
          explanation: 'Physical verification of high-dust surfaces (high shelves, mirror tops, light fixtures) ensures the room meets luxury visual and sanitary standards.'
        }
      },
      {
        id: 'hsk-104-c5',
        title: 'Ergonomic & Safe Working Practices for Housekeepers',
        duration: '45 mins',
        content: `Housekeeping is highly physical work. Proper body mechanics prevent injury:
- **The Bed-Making Squat**: Bending at the knees rather than curving the spine when tucking heavy sheets.
- **Long-Reach Tools**: Using telescoping dusters and scrapers to avoid over-stretching shoulder joints.
- **Dolly Mechanics**: Pushing heavy laundry cages and utility carts with leg strength instead of pulling from the back.`,
        quiz: {
          question: 'What is the correct ergonomic method for tucking heavy linens under a mattress?',
          options: [
            'Keep legs locked straight and bend completely from the lower back.',
            'Lower your center of gravity by bending at the knees and squatting, keeping a straight spine.',
            'Pull the mattress with one hand while twisting your neck.',
            'Ask the guest to assist in lifting the mattress.'
          ],
          correctAnswer: 1,
          explanation: 'Bending the knees and keeping the spine straight transfers mattress weight safely to leg muscles, preventing lower back strains.'
        }
      },
      {
        id: 'hsk-104-c6',
        title: 'Managing Lost & Found with Chain of Custody',
        duration: '45 mins',
        content: `Guests leave valuable personal belongings behind. A secure log prevents theft and lawsuits:
- **Secure Bagging**: Items must be bagged, tagged, and witnessed by a second employee immediately.
- **Double Entry Logging**: Recording item, location found, finder's name, and time in a secure database.
- **Value Category Storage**: Standard items kept in locked lockers; high-value jewelry and devices kept in the main hotel safe under manager custody.`,
        quiz: {
          question: 'Where should a high-value item, such as a diamond ring, be stored after being logged?',
          options: [
            'In the finder\'s personal locker until the guest calls.',
            'On the open front desk counter for easy retrieval.',
            'In the main secure hotel safe under the direct custody of the general manager or security chief.',
            'Maids are allowed to keep high-value items if the guest doesn\'t call in 24 hours.'
          ],
          correctAnswer: 2,
          explanation: 'High-value items must be held under maximum security (hotel safe/manager vault) to maintain chain of custody and prevent internal shrinkage.'
        }
      },
      {
        id: 'hsk-104-c7',
        title: 'Turn-down Service Rituals & Guest Customization',
        duration: '45 mins',
        content: `Turn-down service prepares the room for sleep:
- **Bed Preparation**: Folding back the duvet at a precise 45-degree angle, and placing a clean foot-mat next to the bed.
- **Ambience Control**: Drawing heavy blackout curtains, adjusting dim lights, and setting ambient music.
- **Anticipatory Tidying**: Aligning shoes, wrapping loose computer cords with branded velcro ties, and refreshing bedside water.`,
        quiz: {
          question: 'Which detail is part of a standard 5-star evening turn-down service?',
          options: [
            'Leaving all bed sheets unmade for the guest to settle.',
            'Drawing blackout curtains, dimming lights, placing bedside slippers, and replenishing water.',
            'Knocking on the door and asking the guest to clean the bathroom.',
            'Turning on all loud television sets to provide background noise.'
          ],
          correctAnswer: 1,
          explanation: 'Turn-down prepares the guest for sleep by adjusting room climate/ambience, offering water/slippers, and cleaning minor clutter.'
        }
      },
      {
        id: 'hsk-104-c8',
        title: 'Linen Reuse Programs and Guest Psychology',
        duration: '45 mins',
        content: `Encouraging guests to reuse towels reduces chemical and water loads:
- **Positive Reinforcement**: Using clear, descriptive signage detailing actual carbon/water savings instead of generic warnings.
- **Placement Conventions**: Setting towels on racks means "I will reuse," while towels on the floor mean "Please replace."
- **Consistent Execution**: Ensuring maids do not replace towels hanging neatly, respecting the guest's ecological choice.`,
        quiz: {
          question: 'What is the internationally accepted towel placement cue for a guest requesting replacement?',
          options: [
            'Hanging the towel neatly on the bathroom towel rack.',
            'Placing the towel inside the in-room wardrobe.',
            'Leaving the towel on the floor or in the bathtub basin.',
            'Hanging the towel on the outdoor balcony.'
          ],
          correctAnswer: 2,
          explanation: 'Placing a towel on the floor or in the tub is the universal, clear signal indicating a guest desires fresh linen.'
        }
      }
    ],
    quizzes: [
      {
        id: 'hsk-104-q1',
        question: 'Which of the following is a key component of zero-waste housekeeping audits?',
        options: [
          'Burning all plastic waste in back of house yards.',
          'Triple-stream in-room waste sorting, amenity phase-out, and compacting recyclables.',
          'Using extra chemicals to dissolve garbage in sinks.',
          'Shifting all laundry services to regional waterways.'
        ],
        correctAnswer: 1,
        explanation: 'Sustainable properties focus on dividing trash at source, eliminating single-use materials, and compressing cardboard/plastics to divert waste from municipal landfills.'
      },
      {
        id: 'hsk-104-q2',
        question: 'How should a luxury housekeeper avoid physical strain during repetitive bed-making tasks?',
        options: [
          'Working as quickly as possible without pausing.',
          'Bending at the knees and squatting with a straight spine when tucking sheets, avoiding twisting under strain.',
          'Always standing on one leg to balance body weight.',
          'Asking the guest to lift up the mattress.'
        ],
        correctAnswer: 1,
        explanation: 'Utilizing leg power by bending the knees keeps the spine aligned, protecting the worker from lumbar disc compression and strain.'
      }
    ]
  },
  {
    id: 'trm-101',
    code: 'TRM-101',
    title: 'Destination Marketing & Tourism Economics',
    description: 'Explore the dynamics of regional tourism development, pull factors, carry-capacity formulas, and destination brand positioning.',
    category: 'Tourism',
    level: 'Beginner',
    duration: '7 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'trm-101-c1',
        title: 'Push & Pull Factors in Destination Selection',
        duration: '1 hour',
        content: `Traveler motivations are divided into Push (psychological drivers) and Pull (destination attributes) factors:
- **Push Factors**: Escape from cold climates, desire for prestige, family bonding, stress relief, or learning.
- **Pull Factors**: Sunny white sand beaches, cultural heritage sites, Michelin culinary scenes, low crime rates, or high accessibility.
- **Marketing Synthesis**: Strategic Destination Marketing Organizations (DMOs) map regional pull assets directly to target demographics' psychological push profiles.`,
        quiz: {
          question: 'Which of the following is considered a "Pull Factor" in destination economics?',
          options: [
            'A traveler\'s inner psychological desire to escape urban noise.',
            'A region\'s ancient historical temples, clean infrastructure, and sandy coastlines.',
            'Burnout from working 60 hours a week.',
            'A citizen\'s domestic taxation bracket.'
          ],
          correctAnswer: 1,
          explanation: 'Pull factors are the tangible, external features and attractions of a specific destination that draw travelers to choose that location.'
        }
      },
      {
        id: 'trm-101-c2',
        title: 'Digital Footprint Optimization for DMOs',
        duration: '1 hour',
        content: `Destination Marketing Organizations (DMOs) must master digital ecosystems:
- **Social Listening Tools**: Monitoring hashtags and review volumes to identify tourist behavior and travel bottlenecks.
- **User-Generated Content (UGC)**: Curating and displaying authentic photos taken by travelers rather than heavily polished corporate stock shots.
- **Unified Booking Engines**: Partnering with regional hotels and transport lines to create seamless packages directly on the DMO landing page.`,
        quiz: {
          question: 'Why is User-Generated Content (UGC) highly valuable for modern destination campaigns?',
          options: [
            'Because UGC is entirely free and doesn\'t require licensing agreements.',
            'It is perceived as authentic and trustworthy by modern travelers, generating higher booking conversions.',
            'It is always shot in ultra-high cinematic 8K resolution.',
            'It completely eliminates the need for any regional marketing budget.'
          ],
          correctAnswer: 1,
          explanation: 'Peer-to-peer authentic images provide social proof and credibility, which contemporary travelers trust significantly more than corporate ads.'
        }
      },
      {
        id: 'trm-101-c3',
        title: 'Dynamic Pricing & Revenue Management',
        duration: '1 hour',
        content: `Tourism inventory is highly perishable (an unsold hotel room or empty flight seat is lost revenue forever).
Dynamic pricing tools implement:
- **Demand Forecasting**: Utilizing historic booking tempos, national holidays, and major regional events to adjust prices.
- **Dynamic Yielding**: Increasing rates automatically as inventory counts drop to maximize revenue from late bookers.
- **Minimum Stay Hurdles**: Requiring 2-3 night minimum reservations during high-demand festival periods to prevent booking gaps.`,
        quiz: {
          question: 'Why is tourism inventory considered "highly perishable" in economics?',
          options: [
            'Because hotel bed linens decay if not washed frequently.',
            'Once an empty flight departs or a hotel night passes, that unsold inventory can never be resold, resulting in permanent revenue loss.',
            'Food in resort restaurants spoils quickly.',
            'Tourists only book rooms during cold winter months.'
          ],
          correctAnswer: 1,
          explanation: 'Perishability in tourism economics means services/capacity cannot be stored or inventoried for future sale; empty capacity represents lost opportunity.'
        }
      },
      {
        id: 'trm-101-c4',
        title: 'Overtourism Mitigation & Dispersal Strategies',
        duration: '1 hour',
        content: `Overtourism destroys local quality of life and degrades environmental assets. DMOs counter this with:
- **Spatial Dispersal**: Promoting hidden secondary and tertiary towns instead of the capital city.
- **Temporal Dispersal**: Offering off-season discounts and winter festivals to spread visitor volume across twelve months.
- **Dynamic Access Fees**: Charging entry fees during peak hours to encourage visitors to book during early mornings or weekdays.`,
        quiz: {
          question: 'Which strategy represents a "Temporal Dispersal" technique to fight overtourism?',
          options: [
            'Promoting small agricultural villages in the countryside.',
            'Configuring dynamic off-season rates and creating winter culinary festivals to shift visitor demand to slower months.',
            'Banning all international flights into the capital.',
            'Charging double fees for tourists traveling on weekends.'
          ],
          correctAnswer: 1,
          explanation: 'Temporal dispersal focuses on shifting visitor arrivals across different times (seasons, months, days) to avoid extreme peak crowding.'
        }
      },
      {
        id: 'trm-101-c5',
        title: 'Measuring Destination Carrying Capacity',
        duration: '1 hour',
        content: `Carrying capacity limits prevent irreversible destination degradation:
- **Physical Capacity**: The maximum number of bodies that can physically fit inside a space (e.g., a museum or narrow island).
- **Ecological Capacity**: The threshold where visitor pollution starts damaging local water tables or coral health.
- **Social Capacity**: The point where local residents start developing hostility towards tourists due to traffic, rent inflation, and noise.`,
        quiz: {
          question: 'What is "Social Carrying Capacity" in tourism studies?',
          options: [
            'The number of social media followers a DMO account can support.',
            'The threshold where local residents experience negative impacts and feel resentment toward high tourism volumes.',
            'The physical maximum volume of people a tourist bus can seat safely.',
            'The size of a resort\'s ballroom used for community networking events.'
          ],
          correctAnswer: 1,
          explanation: 'Social carrying capacity refers to the limit of tolerance that local populations have for tourism activities before negative friction and resentment occur.'
        }
      },
      {
        id: 'trm-101-c6',
        title: 'Culinary Tourism as an Economic Driver',
        duration: '1 hour',
        content: `Culinary tourists spend significantly more on average than standard leisure travelers.
DMOs leverage gastronomy by:
- **Farm-to-Fork Trails**: Linking local dairies, cheese makers, orchards, and vineyards into cohesive self-drive itineraries.
- **Gastronomic Branding**: Positioning regional foods as protected geographic indicators (e.g., Parmigiano-Reggiano, Champagne).
- **Culinary Festivals**: Hosting annual truffle, olive, or wine harvests during the shoulder seasons to attract premium spenders.`,
        quiz: {
          question: 'Why is culinary tourism highly valued by regional economic planners?',
          options: [
            'It requires hotels to buy imported food, which stimulates international trade.',
            'Culinary tourists tend to spend more, stay longer, and directly support local farmers, producers, and rural food artisans.',
            'It is easier to market than beaches because food never spoils.',
            'It is the only form of tourism that does not generate carbon emissions.'
          ],
          correctAnswer: 1,
          explanation: 'Gastronomy tourism distributes wealth directly to local supply chains, linking urban tourists to rural crop growers, brewers, and food crafters.'
        }
      },
      {
        id: 'trm-101-c7',
        title: 'Crisis Communication for Tourism Boards',
        duration: '1 hour',
        content: `Natural disasters, disease outbreaks, or civil unrest require fast, empathetic communication:
- **Single Source of Truth**: Funneling all media communications through a dedicated, verified updates portal.
- **Safety First Messaging**: Highlighting clear evacuation maps, emergency contacts, and active rescue centers.
- **Recovery Promotion**: Pivoting back to tourism by showing real-time, live camera feeds of cleared streets and reopened hotels once safe.`,
        quiz: {
          question: 'What is a critical rule for a DMO during the initial stage of a destination crisis?',
          options: [
            'Hide all safety reports to prevent cancellations and protect hotel stocks.',
            'Establish a transparent single source of truth, prioritize safety first messaging, and supply clear emergency instructions.',
            'Temporarily blame rival destinations to redirect incoming traffic.',
            'Stop all communications and shut down the tourist information website.'
          ],
          correctAnswer: 1,
          explanation: 'Trust is preserved by providing direct, honest, and centralized safety information, ensuring traveler security above short-term revenue goals.'
        }
      },
      {
        id: 'trm-101-c8',
        title: 'Public-Private Partnerships in Infrastructure',
        duration: '1 hour',
        content: `Successful destinations require heavy infrastructure (airports, sanitation, roads).
Public-Private Partnerships (PPP) leverage strengths:
- **Public Domain**: Land zoning, regulatory permits, safety supervision, and public transport links.
- **Private Domain**: Funding, fast construction, hotel operations, technology, and customer marketing.
- **Concession Models**: Handing over airport or toll road management to private consortiums for fixed decades to pay off building debts.`,
        quiz: {
          question: 'What is a typical benefit of a Public-Private Partnership (PPP) in regional tourism development?',
          options: [
            'The government carries 100% of the operational risk, while private companies take all the profit.',
            'It combines public land/permits with private investment, high-speed construction, and expert operational efficiencies.',
            'It fully nationalizes all private hotels and airlines in the country.',
            'PPP guarantees that tourism will have zero environmental impact.'
          ],
          correctAnswer: 1,
          explanation: 'PPPs combine government backing and community zoning with the operational speed, tech expertise, and capital of private hospitality corporations.'
        }
      }
    ],
    quizzes: [
      {
        id: 'trm-101-q1',
        question: 'A destination experiences high congestion and local anger because house rental rates have doubled due to tourist apartments. Which carrying capacity has been breached?',
        options: [
          'Physical Carrying Capacity',
          'Social Carrying Capacity',
          'Economic Perishability Limit',
          'Ecological Waste Threshold'
        ],
        correctAnswer: 1,
        explanation: 'Social carrying capacity measures local community tolerance. When housing becomes unaffordable due to tourism encroachment, local friction increases, indicating social thresholds are breached.'
      },
      {
        id: 'trm-101-q2',
        question: 'How should dynamic pricing software respond to an upcoming international summit occurring in a hotel\'s city?',
        options: [
          'Decrease all room rates to attract more budget leisure tourists.',
          'Automatically raise rates and set minimum stay length boundaries to optimize yield during peak demand.',
          'Keep rooms locked in the PMS and refuse to sell them.',
          'Turn off the PMS and let the front desk negotiate rates on arrival.'
        ],
        correctAnswer: 1,
        explanation: 'High demand events enable hotels to maximize yield by lifting Average Daily Rates (ADR) and establishing minimum stay restrictions to avoid vacant nights around the event.'
      }
    ]
  },
  {
    id: 'fb-110',
    code: 'FB-110',
    title: 'F&B Cost Control & Culinary Operations',
    description: 'Learn menu engineering matrices, food safety (HACCP), purchasing mechanics, labor formulas, and kitchen cost control.',
    category: 'Hospitality',
    level: 'Beginner',
    duration: '6 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'fb-110-c1',
        title: 'Menu Engineering: Stars, Plowhorses, Puzzles, Dogs',
        duration: '45 mins',
        content: `Menu engineering analyzes profitability and popularity:
- **Stars**: High margin, high popularity. (Action: Keep prominent, maintain high quality).
- **Plowhorses**: Low margin, high popularity. (Action: Raise prices slightly, or redesign recipes to reduce cost).
- **Puzzles**: High margin, low popularity. (Action: Redesign title, promote on social media, or have staff recommend).
- **Dogs**: Low margin, low popularity. (Action: Remove from menu immediately).`,
        quiz: {
          question: 'In menu engineering, what action is recommended for a "Plowhorse" dish (high popularity, low margin)?',
          options: [
            'Remove it from the menu immediately.',
            'Increase its prominence on the menu and lower the price.',
            'Subtly reduce ingredient costs, adjust portions, or raise the price slightly to improve margin.',
            'Hide the dish and only serve it if a guest explicitly begs for it.'
          ],
          correctAnswer: 2,
          explanation: 'Plowhorses are beloved by guests but yield poor profits. The goal is to optimize their food cost or slightly adjust pricing without destroying their popularity.'
        }
      },
      {
        id: 'fb-110-c2',
        title: 'Recipe Standardization & Portion Control',
        duration: '45 mins',
        content: `Inconsistent dishes ruin food cost equations and guest satisfaction:
- **Standardized Recipe Sheets**: Outlining exact gram weights, cooking temperatures, and step-by-step plating steps.
- **Portion Tools**: Utilizing precise scoops, ladles, and digital scales at prep lines to prevent over-portioning.
- **Yield Testing**: Calculating raw vs. cooked weight (e.g. beef ribeye loses 20% weight in cooking; cost must be calculated on cooked yield).`,
        quiz: {
          question: 'Why is yield testing critical when calculating raw ingredient costs?',
          options: [
            'To make the kitchen staff cook faster.',
            'To account for shrinkage, trimming, and cooking weight loss, ensuring the final portion cost is accurately priced.',
            'To satisfy local commercial tax auditors.',
            'To ensure that raw food is never stored in freezers.'
          ],
          correctAnswer: 1,
          explanation: 'Trim loss (fat/bone removal) and shrinkage during cooking mean raw purchased weight does not equal final served portions. Cost calculations must reflect the net usable yield.'
        }
      },
      {
        id: 'fb-110-c3',
        title: 'Vendor Negotiation & FIFO Inventory Audits',
        duration: '45 mins',
        content: `Purchasing is the first step in cost management:
- **First In, First Out (FIFO)**: Rotating stock so older products are used first, minimizing food spoilage.
- **Bid Sheets**: Sourcing quotes from multiple purveyors weekly to lock in the lowest ingredient rates.
- **Receiving Logs**: Verifying that invoice weights match delivered boxes, and checking fresh meat temperatures.`,
        quiz: {
          question: 'What is the primary operational rule of First In, First Out (FIFO)?',
          options: [
            'The first customer who orders must be served first.',
            'Store newly received deliveries in front of older items.',
            'Rotate inventory so older received stock is placed at the front to be used first, preventing expiration waste.',
            'Always negotiate with vendors before accepting any boxes.'
          ],
          correctAnswer: 2,
          explanation: 'FIFO guarantees that older products are consumed before expiration, keeping inventory rotated and reducing cost write-offs from spoiled food.'
        }
      },
      {
        id: 'fb-110-c4',
        title: 'Kitchen Waste Management & Food Salvage',
        duration: '45 mins',
        content: `A kitchen that throws out prep trimmings is throwing away profit:
- **Byproduct Re-utilization**: Using vegetable peelings and beef bones to simmer stocks; turning day-old bread into croutons.
- **Waste Logs**: Requiring cooks to record all spoiled, dropped, or over-prepped food before throwing it in the bin.
- **Composting Loops**: Separating kitchen organic waste to supply local farms or resort landscaping.`,
        quiz: {
          question: 'How does a daily kitchen waste log help F&B managers reduce food costs?',
          options: [
            'It forces cooks to work without using any trash cans.',
            'It identifies patterns in food spoilage, over-prepping, and poor handling, allowing managers to adjust purchasing and prep levels.',
            'It allows the hotel to charge employees for food they drop.',
            'It is sent directly to guests so they feel guilty about leaving food on plates.'
          ],
          correctAnswer: 1,
          explanation: 'Tracking waste highlights where cost leaks occur, helping managers adjust prep sheets and purchasing volumes.'
        }
      },
      {
        id: 'fb-110-c5',
        title: 'HACCP Food Safety & Critical Control Points',
        duration: '1 hour',
        content: `Hazard Analysis Critical Control Point (HACCP) prevents foodborne outbreaks:
- **Temperature Danger Zone**: Keeping foods out of the 4°C to 60°C (40°F - 140°F) zone where bacteria double every 20 minutes.
- **CCP Monitoring**: Logging internal cooking temperatures (e.g. poultry cooked to 74°C / 165°F) and refrigeration logs.
- **Cross-Contamination Prevention**: Separating boards for raw meat (red), poultry (yellow), and vegetables (green).`,
        quiz: {
          question: 'What is the temperature "Danger Zone" where bacteria multiply rapidly in food?',
          options: [
            'Below freezing point 0°C (32°F)',
            '4°C to 60°C (40°F to 140°F)',
            'Above boiling point 100°C (212°F)',
            'Exactly at room temperature 20°C (68°F)'
          ],
          correctAnswer: 1,
          explanation: 'The danger zone lies between 4°C and 60°C, where foodborne pathogens grow exponentially. Foods must be kept colder or hotter than this range.'
        }
      },
      {
        id: 'fb-110-c6',
        title: 'Beverage Cost Calculations and Pour Control',
        duration: '45 mins',
        content: `Beverage sales have high margins, but theft and over-pouring can ruin profits:
- **Jigger Standards**: Mandating that bartenders use measured metal jiggers rather than free-pouring.
- **Draft Line Audits**: Comparing ounces sold in POS to actual ounces drained from keg lines.
- **Lock-and-Key Inventory**: Restricting access to high-value vintage cognacs and locked wine rooms to managers only.`,
        quiz: {
          question: 'Why do premium bars enforce the use of jiggers instead of free-pouring?',
          options: [
            'To make the bar look old-fashioned and traditional.',
            'To guarantee consistent drink quality for guests and maintain precise, audit-friendly beverage cost controls.',
            'To slow down bartenders when the bar gets too busy.',
            'To prevent ice from melting too fast in the glass.'
          ],
          correctAnswer: 1,
          explanation: 'Jiggers ensure every cocktail receives the exact specified recipe volume, preserving consistency and preventing cost bleed from over-pouring.'
        }
      },
      {
        id: 'fb-110-c7',
        title: 'Labor Scheduling Based on Covers Projection',
        duration: '45 mins',
        content: `Labor is the second heaviest cost category in F&B operations:
- **Covers Forecast**: Estimating daily diner numbers using hotel occupancy, reservation logs, and local weather forecasts.
- **Cross-Training**: Training dishwashers to handle basic prep, and servers to run host desks, enabling lean scheduling.
- **Staggered Shifts**: Scheduling prep staff early, line cooks just before service, and cleaners toward the end, avoiding dead hours.`,
        quiz: {
          question: 'What is the primary benefit of cross-training F&B employees?',
          options: [
            'It allows the resort to pay employees lower wages.',
            'It creates scheduling flexibility, letting staff shift to busy departments as customer volumes fluctuate.',
            'It stops employees from resigning from their jobs.',
            'It eliminates the need to hire managers.'
          ],
          correctAnswer: 1,
          explanation: 'Cross-trained staff can adapt to dynamic operations—e.g., a server assisting with host duties during peak check-ins, optimizing labor costs.'
        }
      },
      {
        id: 'fb-110-c8',
        title: 'Procurement Ethics & Sustainable Sourcing',
        duration: '45 mins',
        content: `Ethical procurement builds brand reputation and supports native biodiversity:
- **Hyper-Local Sourcing**: Purchasing ingredients from within a 100-mile radius to support local farmers and reduce transport carbon.
- **Fair Trade & Seafood Watch**: Sourcing certified chocolate, coffee, and wild-caught seafood that isn't overfished.
- **No Kickback Policies**: Enforcing clear rules that prevent chefs from receiving personal gifts from food vendors.`,
        quiz: {
          question: 'What is the ethical risk associated with vendor relations in culinary procurement?',
          options: [
            'Buying too many vegetables from local farms.',
            'Accepting personal kickbacks or gifts in exchange for purchasing low-quality, overpriced ingredients from a vendor.',
            'Negotiating for lower shipping rates on bulk dry goods.',
            'Sourcing certified sustainable fair-trade coffee.'
          ],
          correctAnswer: 1,
          explanation: 'Procurement ethics prevent kickback schemes, ensuring the restaurant always buys high-quality, sustainably sourced ingredients at authentic market prices.'
        }
      }
    ],
    quizzes: [
      {
        id: 'fb-110-q1',
        question: 'A menu item has high profitability (margin) but very low popularity (volume). In menu engineering, what classification is this and what is the primary recommendation?',
        options: [
          'It is a Star; keep it unchanged.',
          'It is a Plowhorse; increase its cost immediately.',
          'It is a Puzzle; adjust its menu position, rename it attractively, or have staff actively recommend it.',
          'It is a Dog; delete it immediately.'
        ],
        correctAnswer: 2,
        explanation: 'High-margin, low-popularity dishes are "Puzzles." They are profitable, so we should use marketing, renaming, or verbal sales cues to increase their sales volume.'
      },
      {
        id: 'fb-110-q2',
        question: 'What is the correct protocol if a chef receives a shipment of raw chicken breasts arriving at an internal temperature of 12°C (54°F)?',
        options: [
          'Accept the delivery and put the chicken in the deep freezer immediately to chill it down.',
          'Reject the shipment completely, as the chicken has traveled inside the Danger Zone, raising food poisoning risks.',
          'Wash the chicken with cold tap water and cook it immediately.',
          'Accept it but ask the vendor for a 50% discount on the invoice.'
        ],
        correctAnswer: 1,
        explanation: 'Under HACCP guidelines, raw poultry arriving above 4°C has spent dangerous time in the temperature danger zone, allowing high bacterial growth. It must be rejected.'
      }
    ]
  },
  {
    id: 'bgh-201',
    code: 'BGH-201',
    title: 'Boutique Guesthouse & Homestay Management',
    description: 'Master hyper-local hospitality, direct-booking channel managers, sensory styling, and community tourism partnership integration.',
    category: 'Hotel',
    level: 'Beginner',
    duration: '6 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'bgh-201-c1',
        title: 'Hyper-Local Breakfast & Culinary Curations',
        duration: '45 mins',
        content: `Boutique guesthouses stand out through experiential breakfast programs:
- **Zero-mile Sourcing**: Sourcing fresh artisan breads, honey, and cheeses directly from local village bakeries and backyard beekeepers.
- **Narrative Service**: Explaining the origin of ingredients to guests as breakfast is served, turning food into a storytelling opportunity.
- **Customized Dietary Flexibility**: Proactively adapting daily menus to accommodate vegan or gluten-free guests without fuss.`,
        quiz: {
          question: 'How does a hyper-local breakfast serve as a competitive marketing tool for boutique guesthouses?',
          options: [
            'It is cheaper because local farmers always give away food for free.',
            'It offers a unique, authentic culinary experience that chain hotels cannot replicate, turning breakfast into positive guest reviews.',
            'It replaces the need to hire a professional front office manager.',
            'It allows the guesthouse to completely bypass local food health codes.'
          ],
          correctAnswer: 1,
          explanation: 'Boutique hospitality thrives on authentic, local, and storytelling-driven experiences. Highlighting regional food crafts builds memorable emotional value.'
        }
      },
      {
        id: 'bgh-201-c2',
        title: 'Setting the Tone: Sensory Interior Designs',
        duration: '45 mins',
        content: `Small hotels require distinct, warm sensory identities:
- **Olfactory Branding**: Diffusing soft, natural oils (like cedarwood, citrus, or local lavender) rather than commercial chemical aerosols.
- **Tactile Comforts**: Layering textured wool throws, natural linen bedding, and handmade pottery mugs.
- **Local Art Integration**: Decorating walls with paintings and crafts created by regional artists, with price tags so guests can purchase them directly.`,
        quiz: {
          question: 'What is a core design principle for boutique guesthouse interior styling?',
          options: [
            'Using generic, mass-produced hotel furniture to look standardized.',
            'Creating a distinct, localized sensory experience using authentic materials, regional art, and soft natural fragrances.',
            'Painting all walls bright fluorescent colors to attract social media influencers.',
            'Eliminating all lighting to save on operational utility costs.'
          ],
          correctAnswer: 1,
          explanation: 'Sensory authenticity and localized design separate boutique properties from sterile, generic corporate hotel lines, appealing to premium travelers.'
        }
      },
      {
        id: 'bgh-201-c3',
        title: 'Direct Booking Strategies & Channel Managers',
        duration: '45 mins',
        content: `Online Travel Agencies (OTAs) charge boutique guesthouses high commissions (15-25%).
Direct booking strategies include:
- **Channel Managers**: Using software (like Cloudbeds or SiteMinder) to sync room rates and availability across OTAs in real-time, preventing overbookings.
- **Direct Perks**: Offering a complimentary local bottle of cider, early check-in, or free breakfast ONLY if the guest books directly through the hotel website.
- **Loyalty CRM**: Keeping in touch with past guests via seasonal newsletters and private booking discounts.`,
        quiz: {
          question: 'What is the function of a Channel Manager in boutique hotel operations?',
          options: [
            'To train lobby staff on how to speak politely on phone calls.',
            'To synchronize room rates and calendar availability across multiple OTAs and the hotel website in real-time, preventing double-bookings.',
            'To manage television channel selections in guest bedrooms.',
            'To handle payroll transactions for housekeeping departments.'
          ],
          correctAnswer: 1,
          explanation: 'A channel manager automates distribution, updating all third-party platforms instantly whenever a room is sold or rates change.'
        }
      },
      {
        id: 'bgh-201-c4',
        title: 'Personal Host Etiquette vs. Professional Boundaries',
        duration: '45 mins',
        content: `Homestay hosting is an intimate form of service that requires a delicate balance:
- **Warm Intimacy**: Engaging in evening fireside chats, sharing family histories, and greeting guests like old friends.
- **Professional Boundaries**: Respecting guest privacy, avoiding overly familiar political or financial discussions, and maintaining clean rooms.
- **Discreet Presence**: Being available when requested, but allowing guests quiet, unmonitored space to enjoy their holiday.`,
        quiz: {
          question: 'What is the correct boundary for a homestay host during a guest\'s stay?',
          options: [
            'Join the guests for all their private outings without being invited.',
            'Be warm, helpful, and open to storytelling, but strictly respect guest personal space and avoid intrusive conversations.',
            'Enter the guest room at night to check if they are sleeping comfortably.',
            'Make the guests cook their own meals to save on labor.'
          ],
          correctAnswer: 1,
          explanation: 'A great host is welcoming and supportive, yet recognizes the threshold of privacy guests require to feel relaxed in a guesthouse environment.'
        }
      },
      {
        id: 'bgh-201-c5',
        title: 'Community-Based Activities Partnerships',
        duration: '45 mins',
        content: `Homestays grow by creating economic benefits for neighbors:
- **Artisan Workshops**: Partnering with local weavers or ceramicists to offer private craft lessons to guests.
- **Guided Hikes**: Contracting local community guides to lead nature hikes through village forests.
- **Local Transport**: Exclusively hiring community taxi drivers, distributing tourism cash across the local neighborhood.`,
        quiz: {
          question: 'How do community partnerships enhance the boutique hospitality business?',
          options: [
            'They allow the hotel to get free services from local residents.',
            'They enrich the guest experience with exclusive cultural activities and distribute economic benefits to local neighbors.',
            'They increase the commissions paid to large online travel agencies.',
            'They eliminate the need to pay property taxes.'
          ],
          correctAnswer: 1,
          explanation: 'By working with neighborhood guides and artisans, the guesthouse offers highly memorable guest experiences while securing strong community support.'
        }
      },
      {
        id: 'bgh-201-c6',
        title: 'Maintenance Scheduling for Historic Properties',
        duration: '45 mins',
        content: `Many boutique properties are housed in fragile, historic buildings:
- **Preventative Rotations**: Performing structural wood, slate, and piping checks monthly to prevent catastrophic failures.
- **Historical Integrity**: Repairing features using traditional regional methods and materials (e.g., lime plaster, hand-cut stone).
- **Discreet Operations**: Scheduling loud structural works during off-season closures, ensuring active guests never hear drilling.`,
        quiz: {
          question: 'When should structural repairs be scheduled in a historic boutique guesthouse?',
          options: [
            'During peak summer occupancy in the middle of the afternoon.',
            'During planned off-season closures or slower mid-week blocks, ensuring zero disturbance to paying guests.',
            'Only after a historic wall collapses completely.',
            'Never; historic buildings are banned from being repaired.'
          ],
          correctAnswer: 1,
          explanation: 'Historical properties require ongoing preventative maintenance, which must be executed during slower blocks to protect guest serenity.'
        }
      },
      {
        id: 'bgh-201-c7',
        title: 'Unique Arrival Gifts & Hand-written Touchpoints',
        duration: '45 mins',
        content: `Bespoke details make guests feel highly valued:
- **The Welcome Letter**: A hand-written greeting card from the host mentioning the guest\'s name and wish for their stay.
- **Regional Specialties**: Providing small welcome treats (e.g., homemade jams, regional honey candies, or fresh orchard apples) in-room.
- **Curated Guides**: Offering a hand-drawn map detailing the host\'s personal favorite cafes, walks, and hidden lookouts.`,
        quiz: {
          question: 'What is the purpose of placing a hand-written welcome note in the guest suite?',
          options: [
            'To list out the resort\'s laundry fees and hotel rules.',
            'To convey genuine, highly personalized hospitality that establishes an immediate warm emotional connection.',
            'To avoid having to check in the guest verbally.',
            'To ask the guest for a cash tip immediately on arrival.'
          ],
          correctAnswer: 1,
          explanation: 'A hand-written welcome note shows a high level of care and deliberate effort, creating a memorable personalized touchpoint.'
        }
      },
      {
        id: 'bgh-201-c8',
        title: 'Handling Non-Standard Guest Requests',
        duration: '45 mins',
        content: `Unlike chain hotels with rigid SOPs, guesthouses shine through flexible solutions:
- **Empathetic Flexibility**: Helping guests with unusual requests (e.g. drying muddy hiking boots, packaging fragile antique souvenirs, or preparing early breakfast boxes).
- **Resourcefulness**: Leveraging local neighborhood contacts to quickly source off-menu ingredients or rent unique equipment.
- **Safety Boundaries**: Remaining flexible while ensuring safety, security, and building preservation rules are never compromised.`,
        quiz: {
          question: 'How should a boutique host respond to an unusual guest request, like an early 5:00 AM breakfast box?',
          options: [
            'Refuse, stating that breakfast is strictly served from 8:00 AM only.',
            'Proactively prepare a convenient, delicious cold breakfast box (fruit, pastry, yogurt) the night before and place it in their suite fridge.',
            'Tell the guest to buy snacks from a gas station.',
            'Charge a heavy 100-dollar penalty fee for early dining.'
          ],
          correctAnswer: 1,
          explanation: 'Boutique hospitality thrives on fluid, personalized service. Preparing a custom grab-and-go box satisfies the guest request with ease.'
        }
      }
    ],
    quizzes: [
      {
        id: 'bgh-201-q1',
        question: 'A guesthouse wants to reduce OTA commissions. Which strategy is most effective at driving direct bookings?',
        options: [
          'Increasing OTA prices by 50% and stopping all online advertising.',
          'Offering explicit perks (like free breakfast or local welcome gifts) exclusively to guests booking directly on the guesthouse website.',
          'Closing the website and only accepting telephone calls.',
          'Removing all photos of the property from the internet.'
        ],
        correctAnswer: 1,
        explanation: 'Providing unique, tangible value (breakfast, early check-in, gifts) on the direct channel gives travelers a logical reason to bypass OTAs and book directly.'
      },
      {
        id: 'bgh-201-q2',
        question: 'What is the primary sensory benefit of utilizing natural local essential oils over synthetic aerosols in boutique hotels?',
        options: [
          'Essential oils are completely odorless.',
          'They avoid chemical VOC triggers, feel fresh, and subtly reinforce the authentic, localized identity of the property.',
          'They kill insect populations in the lobby automatically.',
          'Essential oils are required by fire safety regulations.'
        ],
        correctAnswer: 1,
        explanation: 'Synthetic perfumes can feel artificial and trigger respiratory allergies. Natural regional oils establish a pleasant, authentic, and safe aromatic branding.'
      }
    ]
  },
  {
    id: 'cms-302',
    code: 'CMS-302',
    title: 'Crisis Management & Guest Safety in Hotels',
    description: 'Establish standard operational protocols for fire evacuations, medical emergencies, cyber data security, and media management.',
    category: 'Hospitality',
    level: 'Beginner',
    duration: '8 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'cms-302-c1',
        title: 'Active Fire Alarm Protocols and Evacuation Drills',
        duration: '1 hour',
        content: `When a fire alarm sounds, every second dictates guest lives.
Front Desk and Security standard actions:
1. **Locate the Zone**: Check the Fire Indicator Panel (FIP) to find the triggered smoke sensor immediately.
2. **Dispatch Verification**: Send security or the nearest staff member to check for actual fire (within 3 minutes).
3. **Trigger Evacuation**: If fire is confirmed or sensor continues to alarm, trigger the public announcement system and guide guests to assembly areas via designated emergency stairs.`,
        quiz: {
          question: 'What is the first action a front desk agent must take when the main fire panel alarms?',
          options: [
            'Immediately call the fire department without checking anything.',
            'Locate the triggered sensor zone on the Fire Indicator Panel (FIP) and dispatch nearby staff to verify.',
            'Turn off the alarm buzzer and go back to check-in.',
            'Post an emergency warning on the hotel\'s social media accounts.'
          ],
          correctAnswer: 1,
          explanation: 'Locating the zone first allows staff to check if it is a false alarm (e.g. steam from a shower) or a real emergency requiring immediate evacuations.'
        }
      },
      {
        id: 'cms-302-c2',
        title: 'Guest Medical Emergency First Response Procedures',
        duration: '1 hour',
        content: `When a guest collapses, staff must act within the "Golden Hour" of medical treatment:
- **Secure the Scene**: Check for surrounding dangers (broken glass, electrical wires).
- **Assess and Call**: Check breathing, have another staff member call paramedics, and dispatch the hotel First Aider with an Automated External Defibrillator (AED).
- **Lobby Clearance**: Station a staff member at the hotel driveway to guide emergency medics straight to the guest room, saving precious minutes.`,
        quiz: {
          question: 'What is the duty of the lobby team during a guest medical emergency?',
          options: [
            'Call the guest\'s relatives immediately to ask for insurance details.',
            'Station an employee at the entrance/driveway to clear traffic and guide paramedics directly to the guest\'s location.',
            'Ask all other hotel guests to leave the lobby.',
            'Perform emergency surgery on the lobby floor.'
          ],
          correctAnswer: 1,
          explanation: 'Driveway guides prevent ambulance crews from losing valuable time navigating parking zones, elevator locks, and corridors.'
        }
      },
      {
        id: 'cms-302-c3',
        title: 'Foodborne Illness Reporting and Investigation Flow',
        duration: '1 hour',
        content: `An allegation of food poisoning can close a kitchen. Immediate protocols include:
- **Empathetic Intake**: Take the guest\'s report with deep empathy, without admitting legal liability or blaming kitchen staff.
- **Detailed History Log**: Record everything the guest ate inside and outside the hotel over the past 72 hours.
- **Retain Samples**: Inform the Executive Chef to retrieve and freeze retention samples from F&B batches served on the alleged dining day for health inspectors.`,
        quiz: {
          question: 'What should the kitchen do with food retention samples when a guest alleges food poisoning?',
          options: [
            'Throw them away immediately to destroy evidence.',
            'Retrieve, label, and freeze batch retention samples for potential health department lab testing.',
            'Serve them to other guests to see if they get sick too.',
            'Cook them again at higher temperatures.'
          ],
          correctAnswer: 1,
          explanation: 'Freezing food samples from F&B batches protects the hotel and health agencies, allowing scientific verification of alleged contamination.'
        }
      },
      {
        id: 'cms-302-c4',
        title: 'Natural Disaster Preparedness: Floods & Earthquakes',
        duration: '1 hour',
        content: `Disasters require high-density coordination:
- **Emergency Inventory**: Maintaining a secure cage stocked with fresh bottled water, non-perishable food, thermal blankets, and high-intensity flashlights for 3 days of peak occupancy.
- **Shelter in Place**: Directing guests away from windows to structurally reinforced interior hallways or basement zones during earthquakes.
- **Back-up Power**: Monthly load testing of diesel backup generators to ensure emergency corridors remain fully lit.`,
        quiz: {
          question: 'How should hotel corridors be secured during an earthquake?',
          options: [
            'Guide guests out onto balconies to get fresh air.',
            'Instruct guests to shelter in place away from glass windows, utilizing structurally reinforced interior walls or corridors.',
            'Mandate that all guests run toward the swimming pool area.',
            'Tell guests to use elevators to escape the building quickly.'
          ],
          correctAnswer: 1,
          explanation: 'Glass window failures pose heavy laceration risks. Structural inner walls and designated hallways provide the safest shelter in place.'
        }
      },
      {
        id: 'cms-302-c5',
        title: 'Cyber Security: Protecting Guest PCI Card Data',
        duration: '1 hour',
        content: `Hotels are prime targets for cyber criminals due to credit card volumes:
- **PCI-DSS Compliance**: Never writing down credit card numbers or CVVs on paper sheets.
- **Secure PMS Terminal Access**: Enforcing unique staff login passwords and automatic terminal logouts after 2 minutes of idle time.
- **Phishing Awareness**: Training front office staff to recognize fake emails claiming to be Booking.com requesting direct invoice links.`,
        quiz: {
          question: 'Which action constitutes a breach of PCI-DSS compliance in hotels?',
          options: [
            'Scanning a passport into a secure encryption server.',
            'Writing down a guest\'s credit card number and CVV on a paper notebook in the front desk drawer.',
            'Using an authorized chip-and-pin card reader terminal.',
            'Encrypting the PMS customer database.'
          ],
          correctAnswer: 1,
          explanation: 'Keeping credit card details on unencrypted paper is a severe security vulnerability, which breaches PCI-DSS guidelines.'
        }
      },
      {
        id: 'cms-302-c6',
        title: 'Conflict De-Escalation with Intoxicated Guests',
        duration: '1 hour',
        content: `Alcohol-driven conflicts require calm, professional handling:
- **The "Low and Slow" Voice**: Speaking in a quiet, slow, and non-threatening tone to encourage the guest to lower their own volume.
- **Strategic Relocation**: Moving the loud guest away from busy lobby zones to a quiet back office or elevator lobby to protect the environment.
- **The "Two-Staff" Rule**: Always handling highly agitated guests with a second employee present as a witness and safety partner.`,
        quiz: {
          question: 'What is the "Low and Slow" technique in conflict resolution?',
          options: [
            'Shouting loudly at the guest to make them stop talking.',
            'Speaking in a quiet, measured, and calm voice to encourage the agitated guest to mirror your calm state.',
            'Whispering secrets to the guest to make them laugh.',
            'Responding to the guest slowly after a 10-minute delay.'
          ],
          correctAnswer: 1,
          explanation: 'Vocal mirroring is a powerful psychological tool. Speaking in a calm, lowered voice prompts the upset guest to de-escalate their own tone.'
        }
      },
      {
        id: 'cms-302-c7',
        title: 'Elevator Entrapment Response Guidelines',
        duration: '1 hour',
        content: `When an elevator fails with occupants inside, avoid panic:
- **Establish Intercom Contact**: Reassure the trapped guests that they are safe, the cabin is structurally secure, and technicians are being dispatched.
- **Call Certified Technicians**: Contact the hotel elevator maintenance company. Staff must NEVER attempt to pry open doors or release cabins manually, as this poses fatal falling risks.
- **On-Site Comfort**: Station a staff member near the elevator doors on the trapped floor to talk to guests and update them on technician arrival.`,
        quiz: {
          question: 'What should hotel staff never attempt during an elevator entrapment?',
          options: [
            'Talk to the guests through the intercom system.',
            'Try to manually pry open the outer elevator doors or pull the cabin up themselves.',
            'Contact the certified elevator maintenance technician.',
            'Offer bottled water to guests once they are safely evacuated.'
          ],
          correctAnswer: 1,
          explanation: 'Prying doors or moving cabins without certification is highly dangerous and can result in sudden cabin drops or fatal falls down open shafts.'
        }
      },
      {
        id: 'cms-302-c8',
        title: 'Press Handling and Media Statement Guidelines',
        duration: '1 hour',
        content: `During a major accident or incident, rumors can ruin hotel brands:
- **The Media Blackout**: Staff are strictly forbidden from sharing details, opinions, or photos with reporters or posting on personal social media.
- **Redirect to Spokesperson**: Politely redirecting all press inquiries to the hotel\'s designated PR Manager or General Manager.
- **Empathetic Written Drafts**: Supplying only verified facts through structured, pre-approved written press releases.`,
        quiz: {
          question: 'How should a front desk agent respond if a journalist approaches them asking for details about an in-house accident?',
          options: [
            'Explain everything they saw, including their personal opinions on who is to blame.',
            'Decline to comment personally and politely refer the journalist to the hotel\'s designated Public Relations or General Manager.',
            'Refuse to speak and call hotel security to physically remove the journalist.',
            'Post a photo of the accident on their personal social media page.'
          ],
          correctAnswer: 1,
          explanation: 'Centralizing media responses ensures that only accurate, verified, and legally sound statements are released, protecting guest privacy and corporate liabilities.'
        }
      }
    ],
    quizzes: [
      {
        id: 'cms-302-q1',
        question: 'An alarm sounds and you confirm smoke in the 4th-floor laundry room. What is the correct immediate evacuation path guiding protocol?',
        options: [
          'Instruct guests to take the elevators down as quickly as possible.',
          'Trigger the fire alarm system, make a calm announcement, and guide guests down the designated emergency stairwells, avoiding elevator use.',
          'Tell guests to lock themselves inside their rooms and wait.',
          'Instruct guests to run up to the roof to wait for helicopters.'
        ],
        correctAnswer: 1,
        explanation: 'During structural fires, elevator shafts act as smoke chimneys, and electrical systems can fail. Guests must always descend via fire-isolated emergency stairs.'
      },
      {
        id: 'cms-302-q2',
        question: 'A guest collapses in the restaurant. Paramedics have been called. What is the priority task for the lobby staff?',
        options: [
          'Continue checking in standard arrivals.',
          'Station an employee at the hotel entrance driveway to meet, guide, and escort paramedics directly to the restaurant without any navigation delays.',
          'Offer the restaurant diners a 20% discount on their food bills.',
          'Take photographs of the collapsed guest for the logbook.'
        ],
        correctAnswer: 1,
        explanation: 'Driveway guiding saves critical minutes during life-threatening events, facilitating direct, unobstructed access for emergency medical crews.'
      }
    ]
  },
  {
    id: 'trm-202',
    code: 'TRM-202',
    title: 'Heritage & Cultural Tourism Design',
    description: 'Learn sacred site visitor ethics, UNESCO conservation standards, and artisan enterprise partnership frameworks.',
    category: 'Tourism',
    level: 'Beginner',
    duration: '8 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'trm-202-c1',
        title: 'Sacred Site Etiquette and Tourist Briefings',
        duration: '1 hour',
        content: `Touring ancient temples, shrines, and sacred indigenous sites requires strict behavioral limits:
- **Pre-Arrival Dress Code Review**: Informing guests of requirements to cover shoulders and knees, or remove footwear before entering.
- **Voice and Movement Decorum**: Enforcing a silent or whispered environment; banning running, jumping, or climbing on sacred ruins.
- **Photography Boundaries**: Placing clear signage in zones where snapping photos of religious ceremonies or sacred icons is prohibited.`,
        quiz: {
          question: 'What is a critical preparatory step before leading travelers into a sacred heritage site?',
          options: [
            'Telling guests to buy expensive souvenirs at the gate.',
            'Conducting a thorough behavioral briefing regarding dress codes, vocal decorum, and photographic restrictions.',
            'Encouraging guests to take selfies with religious relics.',
            'Bypassing all rules to keep the tour fast and fun.'
          ],
          correctAnswer: 1,
          explanation: 'Advance briefings prepare tourists to behave with respect, protecting cultural values and avoiding local community friction.'
        }
      },
      {
        id: 'trm-202-c2',
        title: 'Living Museums: Respecting Intangible Traditions',
        duration: '1 hour',
        content: `Cultural tourism must protect living communities from becoming "human zoos":
- **Collaborative Storytelling**: Having community elders draft and approve the tour commentary scripts, ensuring stories are shared accurately.
- **Financial Benefit-Sharing**: Distributing ticket sales directly to community funds, supporting heritage schools and local health.
- **Tourist Boundaries**: Setting clear physical limits where tourists cannot enter private residential zones or photograph children.`,
        quiz: {
          question: 'How can tour operators avoid treating living cultural villages like "human zoos"?',
          options: [
            'By taking photos of residents without their knowledge.',
            'By co-designing the tour with local elders, ensuring respectful boundaries, and sharing revenue directly into community funds.',
            'By forcing local residents to wear traditional costumes at all times.',
            'By keeping tourists inside closed luxury tour buses.'
          ],
          correctAnswer: 1,
          explanation: 'Genuine cultural tourism empowers the host community to define their own boundaries, ensuring travelers learn through respectful, mutually beneficial exchanges.'
        }
      },
      {
        id: 'trm-202-c3',
        title: 'UNESCO World Heritage Site Conservation Rules',
        duration: '1 hour',
        content: `UNESCO properties have outstanding universal value and require extreme conservation metrics:
- **Vibration Control**: Banning high-volume tour speakers and heavy bus traffic near fragile historic masonry.
- **Visitor Footpath Segregation**: Erecting elevated wooden walkways to prevent soil compaction and physical wearing of historic steps.
- **Daily Capacity Caps**: Limiting tourist counts to match scientific preservation thresholds, preventing over-commercialization.`,
        quiz: {
          question: 'What conservation measure protects fragile stone carvings at UNESCO ruins from wearing down?',
          options: [
            'Erecting elevated walkways and protective railings to prevent physical visitor contact.',
            'Washing the stone carvings with chemical detergents daily.',
            'Letting guests touch the carvings to feel the history.',
            'Painting the carvings with protective green varnish.'
          ],
          correctAnswer: 0,
          explanation: 'Physical contact from thousands of hands transfers corrosive skin oils and accelerates erosion. Elevated walks maintain safe distance.'
        }
      },
      {
        id: 'trm-202-c4',
        title: 'Traditional Craft Revitalization Partnerships',
        duration: '1 hour',
        content: `Tourism can breathe new life into dying traditional crafts:
- **Direct Cooperatives**: Creating partnerships with local weaving or pottery cooperatives, bypassing middle-men to pay artisans directly.
- **Authentic Demonstrations**: Hosting interactive workshops where tourists can try the craft themselves under artisan supervision.
- **Pricing Integrity**: Charging fair prices that reflect the hours of manual skill, refusing to negotiate craft values down to mass-market rates.`,
        quiz: {
          question: 'Why should eco-resorts buy local artisan crafts at premium, non-negotiated fair prices?',
          options: [
            'Because the resort is legally required to spend all its profit on crafts.',
            'To support native artisans, preserve dying traditional crafts, and keep regional cultural skills alive.',
            'To resell the crafts to OTAs for high profits.',
            'Artisan crafts are lower quality, so paying high prices is a form of charity.'
          ],
          correctAnswer: 1,
          explanation: 'Paying fair wages for manual craft ensures younger generations see craftsmanship as a viable career, preventing ancient traditions from disappearing.'
        }
      },
      {
        id: 'trm-202-c5',
        title: 'Authenticity vs. Stage-Managed Cultural Performance',
        duration: '1 hour',
        content: `Stage-managed performances can simplify and distort cultural meaning. Designers should:
- **Contextual Explanations**: Explaining the sacred context and history of dances or songs before they are performed.
- **Community Consent**: Letting local groups choose which rituals are appropriate to share publicly, and which are too sacred for tourists.
- **Artistic Respect**: Refusing to alter traditional movements or musical instruments simply to make them shorter or louder for entertainment.`,
        quiz: {
          question: 'What is a key principle of respectful cultural performance design in tourism?',
          options: [
            'Modifying traditional dances to make them look more modern and exciting.',
            'Explaining the sacred history and context of the art form, and letting the community perform with artistic integrity.',
            'Forcing performers to dance for 8 hours without breaks.',
            'Using recorded pop music instead of traditional instruments.'
          ],
          correctAnswer: 1,
          explanation: 'Respectful representation preserves the authentic character and cultural meaning of the performance, educating travelers without distorting traditions.'
        }
      },
      {
        id: 'trm-202-c6',
        title: 'Interpretation Design: Storytelling and Guide Training',
        duration: '1 hour',
        content: `Great heritage tourism is built on deep, structured storytelling:
- **The Tilden Principles**: Interpretation must relate to the visitor\'s personal life, reveal deeper truths, and inspire active conservation.
- **Historical Accuracy**: Training guides through accredited local university history departments, preventing historical myth-making.
- **Interactive Props**: Utilizing tactile archaeological models or historical maps to enrich understanding.`,
        quiz: {
          question: 'What is the goal of "Heritage Interpretation" on a guided tour?',
          options: [
            'To translate foreign languages into English for the guests.',
            'To connect historical facts to the visitor\'s personal experience, revealing deeper meanings and inspiring conservation.',
            'To memorize and repeat long lists of historical dates.',
            'To guide tourists directly to the hotel\'s retail shop.'
          ],
          correctAnswer: 1,
          explanation: 'Interpretation goes beyond presenting facts; it creates a deeper connection and understanding of the heritage asset, inspiring long-term preservation.'
        }
      },
      {
        id: 'trm-202-c7',
        title: 'Fair Trade Souvenir Shops & Artisan Cooperatives',
        duration: '1 hour',
        content: `Most tourist souvenir shops sell mass-produced, imported trinkets.
Fair Trade shops ensure:
- **100% Local Provenance**: Guaranteeing every single item sold was made within the local community or state.
- **Transparent Pricing Labels**: Showing the name, photo, and bio of the specific artisan who hand-crafted the item.
- **Direct Pay Systems**: Routing a majority of the sales price directly to the artisan cooperative bank account weekly.`,
        quiz: {
          question: 'What is a feature of a genuine Fair Trade souvenir shop in heritage tourism?',
          options: [
            'Importing mass-produced trinkets from international factories.',
            'Displaying the artisan\'s name/photo and routing a major portion of sales directly to the local cooperative.',
            'Selling items at cheap, heavily negotiated flea-market prices.',
            'Requiring tourists to pay in foreign currency only.'
          ],
          correctAnswer: 1,
          explanation: 'Fair Trade emphasizes transparent local sourcing and direct, fair compensation for the individual creator, preventing commercial exploitation.'
        }
      },
      {
        id: 'trm-202-c8',
        title: 'Collaborative Planning with Indigenous Elders',
        duration: '1 hour',
        content: `Long-term cultural preservation requires community leadership:
- **The Free, Prior, and Informed Consent (FPIC) Protocol**: Securing explicit written approval from elders before launching new tours.
- **Elders Advisory Councils**: Meeting monthly to review guest behaviors, feedback, and tour impact on youth.
- **Sacred Calendar Respect**: Pausing all tour operations during local community funeral rituals or annual private festivals.`,
        quiz: {
          question: 'What is the "Free, Prior, and Informed Consent" (FPIC) protocol?',
          options: [
            'Giving tourists free tickets to local shows.',
            'Securing the community\'s uncoerced, early, and clear permission before any tourism activity begins on their land.',
            'Allowing tourists to enter any private home without knocking.',
            'Permitting tour buses to park on sacred community grounds.'
          ],
          correctAnswer: 1,
          explanation: 'FPIC is a fundamental right that allows indigenous communities to approve, modify, or reject developmental/tourism projects affecting their ancestral lands.'
        }
      }
    ],
    quizzes: [
      {
        id: 'trm-202-q1',
        question: 'Which action violates UNESCO conservation principles for historic stone ruins?',
        options: [
          'Limiting daily visitor volumes through scheduled ticketing.',
          'Allowing tour buses to park directly against ancient masonry and play high-volume music.',
          'Building raised wooden boardwalks to keep visitors off fragile stone floor tiles.',
          'Training guides to prevent guests from touching historical carvings.'
        ],
        correctAnswer: 1,
        explanation: 'Heavy vehicle vibrations and high sound volumes accelerate the structural cracking and decay of ancient masonry. Bus parks must be set back.'
      },
      {
        id: 'trm-202-q2',
        question: 'How can cultural tourism operators ensure living traditions are shared respectfully?',
        options: [
          'By scripting all stories without talking to local residents.',
          'By collaborating directly with community elders, securing FPIC, and respecting local calendars and boundaries.',
          'By advertising sacred, private ceremonies to drive tourist volume.',
          'By importing professional actors to play local community members.'
        ],
        correctAnswer: 1,
        explanation: 'True cultural respect stems from collaboration, giving the community authority over what is shared and keeping sacred, private traditions protected.'
      }
    ]
  },
  {
    id: 'ebc-401',
    code: 'EBC-401',
    title: 'Elite Butler & Concierge Services',
    description: 'Master the art of garment care, VIP profile compilation, luxury reservations, bath butler rituals, and maximum service discretion.',
    category: 'Hospitality',
    level: 'Beginner',
    duration: '8 Hours',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&auto=format&fit=crop&q=80',
    isPremium: false,
    chapters: [
      {
        id: 'ebc-401-c1',
        title: 'The Art of Wardrobe Packing and Garment Care',
        duration: '1 hour',
        content: `Luxury butler service begins with wardrobe care:
- **The "Tissue Paper Layering" Method**: Placing soft tissue sheets between silk, lace, and linen garments when packing to prevent friction and wrinkles.
- **Premium Hanger Standards**: Hanging luxury suits on curved cedarwood hangers to maintain shoulder structures; never using wire hangers.
- **Garment Inspecting**: Checking all guest clothes for loose buttons, light stains, or undone stitching, and coordinating immediate repairs with housekeeping tailors.`,
        quiz: {
          question: 'Why is tissue paper used when packing luxury garments inside a guest\'s luggage?',
          options: [
            'To absorb moisture and make the suitcase smell like perfume.',
            'To create a physical barrier between delicate fabrics, preventing sliding friction, crushing, and wrinkles.',
            'To hide the garments from customs officers.',
            'To wrap up guest shoes so they do not touch the leather.'
          ],
          correctAnswer: 1,
          explanation: 'Tissue paper reduces friction and allows fabrics to slide gently during transit, preventing deep crease formations in luxury garments.'
        }
      },
      {
        id: 'ebc-401-c2',
        title: 'VIP Profile Creation and Preference Mapping',
        duration: '1 hour',
        content: `Elite service is anticipatory, driven by detailed preference tracking:
- **Indirect Observation**: Recording preferences without asking directly (e.g. noticing they only drink sparkling lime water, or prefer reading historical biographies).
- **The Pre-Arrival Dossier**: Researching incoming VIPs (business sectors, dietary rules, past stays) to customize in-room welcome features.
- **Strict Profile Secrecy**: Storing guest profiles in highly secure, encrypted servers, never sharing data with competitors.`,
        quiz: {
          question: 'What is the correct way to discover a VIP guest\'s beverage preference?',
          options: [
            'Interrogate the guest directly with a long 20-question survey on arrival.',
            'Observe what they order or consume from the room minibar, note it discreetly, and update their profile for future stays.',
            'Call their corporate office and ask their secretary to send their bank details.',
            'Guess their preference based on their country of origin.'
          ],
          correctAnswer: 1,
          explanation: 'Discreet, non-intrusive observation is the hallmark of elite butler service. It delivers personalization without demanding guest effort.'
        }
      },
      {
        id: 'ebc-401-c3',
        title: 'Securing Hard-to-Get Table Reservations',
        duration: '1 hour',
        content: `A top-tier concierge has deep regional networks:
- **The Golden Keys (Les Clefs d\'Or)**: Maintaining membership in international professional concierge networks to share resources.
- **Restaurant Relationship Management**: Maintaining close, professional contact with restaurant Maître D\'s, providing mutual support.
- **Contingency Dining Maps**: Having high-quality secondary reservation options ready if a Michelin restaurant is completely booked.`,
        quiz: {
          question: 'What is "Les Clefs d\'Or" in luxury hospitality?',
          options: [
            'The golden key that unlocks the hotel\'s safe deposit vault.',
            'An international elite professional association of hotel concierges, recognized by the crossed golden keys on their lapels.',
            'A special cocktail recipe served in French resorts.',
            'The name of a luxury room category.'
          ],
          correctAnswer: 1,
          explanation: 'Les Clefs d\'Or is the prestigious global concierge association. Members help each other secure impossible tickets and reservations for guests.'
        }
      },
      {
        id: 'ebc-401-c4',
        title: 'Luxury Bathroom Setup and Bath Butler Rituals',
        duration: '1 hour',
        content: `The master bathroom must be styled as a private spa:
- **The Perfect Bath**: Drawing water at precisely 38°C to 40°C (100°F - 104°F) - the therapeutic temperature standard.
- **Aromatherapy Selection**: Presenting organic bath salts, customized essential oils, and premium bath milks based on guest energy (calming vs. energizing).
- **Finishing Touchpoints**: Placing a chilled rolled towel on a wooden headrest, warm slippers, and a fresh glass of detox water nearby.`,
        quiz: {
          question: 'What is the therapeutic standard temperature for drawing a luxury guest bath?',
          options: [
            'Boiling hot at 50°C (122°F) to sanitize the skin.',
            'Precisely 38°C to 40°C (100°F to 104°F), matching body chemistry and encouraging relaxation.',
            'Cold at 10°C (50°F) to improve blood circulation.',
            'The temperature does not matter as long as the tub is filled with bubbles.'
          ],
          correctAnswer: 1,
          explanation: 'A range of 38°C to 40°C relaxes muscle tissue and lowers stress without overheating or placing strain on the guest\'s cardiovascular system.'
        }
      },
      {
        id: 'ebc-401-c5',
        title: 'Invisible Service: The Art of Discretion',
        duration: '1 hour',
        content: `Great butlers are felt, not seen:
- **Discreet Presence**: Standing in an open, relaxed posture nearby, ready to assist but never hovering over conversations.
- **Silent Service Entry**: Entering suites quietly, checking fireplace logs and tidying trash bins while guests are focused.
- **Absolute Secrecy**: Maintaining strict silence regarding guest family dynamics, business deals, or visiting friends.`,
        quiz: {
          question: 'What does "Invisible Service" mean in luxury hospitality?',
          options: [
            'Operating without wearing any clean uniforms.',
            'Anticipating and completing service tasks seamlessly with absolute discretion, without disrupting the guest\'s peace.',
            'Avoiding all verbal interactions with guests.',
            'Performing housekeeping tasks only after the guest has checked out.'
          ],
          correctAnswer: 1,
          explanation: 'Invisible service ensures that rooms stay tidy, amenities stay full, and requests are met without guests experiencing noise or intrusion.'
        }
      },
      {
        id: 'ebc-401-c6',
        title: 'Shoe Care and Premium Leather Polishing',
        duration: '1 hour',
        content: `Polishing leather requires expert knowledge of materials:
- **Dust Removal**: Brushing off surface dust using a soft horsehair brush before applying any creams.
- **Nourishing Cream**: Massaging deep beeswax-based nourishing cream to keep leather supple and prevent cracking.
- **Mirrored Spit-Shine**: Utilizing tiny droplets of water and high-grade hard wax, polishing in tight circular motions to create a mirror-like shine on shoe toes.`,
        quiz: {
          question: 'What is the first step before applying any color cream or wax to luxury leather shoes?',
          options: [
            'Soaking the shoes in hot soap water.',
            'Using a soft horsehair brush to completely remove surface dust and dirt particles.',
            'Applying heavy coats of hard wax immediately.',
            'Scrubbing the leather with sandpaper.'
          ],
          correctAnswer: 1,
          explanation: 'Applying cream over dust traps abrasive particles against the leather, scratching the grain. Brushing first is mandatory.'
        }
      },
      {
        id: 'ebc-401-c7',
        title: 'Private Jet & Helicopter Transfer Logistics',
        duration: '1 hour',
        content: `Coordinating high-net-worth travel requires meticulous detail:
- **Direct Terminal Access (FBO)**: Coordinating with Fixed-Base Operators to arrange tarmac vehicle boarding passes for VIP cars.
- **Luggage Pre-Clearance**: Syncing suitcase weight tallies with flight crews and tagging luggage for direct in-suite delivery.
- **In-Flight Catering Curation**: Collaborating with flight attendants to source and deliver the guest\'s preferred vintage champagnes and dietary meals.`,
        quiz: {
          question: 'What is an "FBO" in luxury travel logistics?',
          options: [
            'A commercial flight booking office.',
            'Fixed-Base Operator; a private terminal at airports servicing charter flights and private aviation.',
            'Food and Beverage Officer in charge of flight menus.',
            'Frequent Boarding Operator for airport luggage tags.'
          ],
          correctAnswer: 1,
          explanation: 'FBOs are dedicated terminals that handle private jets, allowing VIPs to bypass busy commercial lines and enjoy private check-ins.'
        }
      },
      {
        id: 'ebc-401-c8',
        title: 'Special Celebrations: Curating Tailored Surprises',
        duration: '1 hour',
        content: `Elite concierges turn standard milestones into lifetime memories:
- **Discovering Milestones**: Noting wedding anniversaries or birthdays discreetly during booking stages.
- **Tailored Personalization**: Designing surprises that match their passions (e.g. creating a treasure hunt for a child who loves maps, or placing a vintage book for a literary guest).
- **Collaboration**: Coordinating with culinary and floral teams to deliver surprises at the perfect emotional moment during their stay.`,
        quiz: {
          question: 'What is a key principle of creating memorable surprises for luxury guests?',
          options: [
            'Giving every celebrating guest the exact same standard chocolate cake.',
            'Curating highly tailored, personal touchpoints that match their specific hobbies, interests, or background.',
            'Charging them on their room folio for the surprise without asking.',
            'Interrupting their sleep at midnight to sing loudly.'
          ],
          correctAnswer: 1,
          explanation: 'True hospitality lies in custom personalization. A surprise that aligns with a guest\'s personal story or hobby is far more impactful than a generic corporate gift.'
        }
      }
    ],
    quizzes: [
      {
        id: 'ebc-401-q1',
        question: 'A butler is unpacking a guest\'s suitcase. What hanger should be selected to hang their bespoke structured wool dinner jacket?',
        options: [
          'A thin wire hanger from the local dry cleaner.',
          'A curved, wide-shouldered cedarwood hanger to support the jacket\'s structure.',
          'A plastic hanger with clips.',
          'No hanger; wool jackets must be folded tightly in drawers.'
        ],
        correctAnswer: 1,
        explanation: 'Bespoke wool jackets require contoured, wide hangers to prevent shoulder collapsing. Cedarwood also absorbs minor humidity and deters moths.'
      },
      {
        id: 'ebc-401-q2',
        question: 'What is the correct response when a VIP guest asks you to keep a visiting friend\'s name completely confidential?',
        options: [
          'Tell other guests about the visit to generate gossip.',
          'Agree immediately and maintain strict operational discretion, ensuring their privacy and security are fully protected.',
          'Inform local journalists to get publicity for the hotel.',
          'Explain that hotel rules require you to report all guests to social media.'
        ],
        correctAnswer: 1,
        explanation: 'Absolute discretion and respect for privacy are core requirements of premium service. Guest companion details are never shared.'
      }
    ]
  },
  {
    id: 'fpp-101',
    code: 'FPP-101',
    title: 'Food Production & Preparation Mastery',
    description: 'Master commercial kitchen preparation, classical cutting techniques, HACCP thermal regulations, and high-volume operations.',
    category: 'Hospitality',
    level: 'Intermediate',
    duration: '8 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80',
    isPremium: true,
    learningObjectives: [
      "Implement critical HACCP controls and hazard analysis in industrial kitchens",
      "Demonstrate professional accuracy on classical French cuts (Julienne, Brunoise, Batonnet)",
      "Govern high-volume production schedules while maintaining sanitation benchmarks"
    ],
    notes: "Kitchen Operations Cheatsheet:\n1. Poultry critical internal temp: 74°C (165°F).\n2. Ground meats: 71°C (160°F).\n3. Keep raw meats physically separated from ready-to-eat stations.",
    chapters: [
      {
        id: 'fpp-101-c1',
        title: 'HACCP Safety Thresholds & Temperature Verification',
        duration: '1 hour',
        content: `Hazard Analysis Critical Control Point (HACCP) is the foundation of food safety in production.
Critical limits must be monitored:
1. **Poultry**: Must reach 74°C (165°F) for at least 15 seconds.
2. **Ground Meats**: Must reach 71°C (160°F) to ensure elimination of E. coli.
3. **The Danger Zone**: Keep foods out of the 4°C to 60°C (40°F - 140°F) temperature range to stop rapid pathogen replication.
4. **Active Verification**: Log thermometer readings on shift rosters twice daily.`,
        quiz: {
          question: 'What is the critical safe internal temperature for cooking raw chicken under HACCP?',
          options: [
            '60°C (140°F)',
            '63°C (145°F)',
            '71°C (160°F)',
            '74°C (165°F)'
          ],
          correctAnswer: 3,
          explanation: 'Poultry requires cooking to at least 74°C (165°F) to guarantee the complete elimination of Salmonella and other pathogens.'
        }
      },
      {
        id: 'fpp-101-c2',
        title: 'Classical French Knife Cuts & Station Layout',
        duration: '1 hour',
        content: `In high-volume operations, precise cutting ensures even cooking rates and high-quality presentation.
Key cuts include:
- **Julienne**: Matchsticks measuring 2mm x 2mm x 4cm.
- **Brunoise**: Micro-dice measuring 2mm cubed, usually derived by dicing julienne strips.
- **Batonnet**: Baton shapes measuring 6mm x 6mm x 5cm.
- **Mise en Place**: Arranging prepped ingredients in separate bowls prior to firing stoves ensures flawless service timing.`,
        quiz: {
          question: 'Which knife cut represents a matchstick measuring 2mm x 2mm x 4cm?',
          options: [
            'Brunoise',
            'Julienne',
            'Batonnet',
            'Macedoine'
          ],
          correctAnswer: 1,
          explanation: 'A Julienne cut is a standard fine matchstick of 2mm x 2mm x 4cm. Dicing a julienne yields a Brunoise.'
        }
      }
    ],
    quizzes: [
      {
        id: 'fpp-101-q1',
        question: 'A prep cook uses the same chopping board to slice cooked roast beef immediately after prepping raw chicken. What risk has occurred?',
        options: [
          'Under-seasoning due to board residue',
          'Cross-contamination of pathogens from raw poultry to ready-to-eat meat',
          'Poor portion consistency',
          'Inaccurate French cut geometry'
        ],
        correctAnswer: 1,
        explanation: 'Using unwashed boards or knives between raw poultry and ready-to-eat foods transfers dangerous bacteria directly, causing foodborne illnesses.'
      }
    ]
  },
  {
    id: 'cat-202',
    code: 'CAT-202',
    title: 'Professional Catering & Banquet Management',
    description: 'Master bulk food preparation, cost-per-head formulas, buffet safety, mobile kitchen logistics, and banquet service coordination.',
    category: 'Hospitality',
    level: 'Intermediate',
    duration: '8 Hours',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=600&auto=format&fit=crop&q=80',
    isPremium: true,
    learningObjectives: [
      "Formulate precise food cost percentages for large-scale banquets",
      "Monitor buffet holding temperatures to completely neutralize safety hazards",
      "Synchronize multi-course service delivery for massive group counts"
    ],
    notes: "Catering Standards:\n1. Maintain buffet chafing dishes above 60°C (140°F).\n2. Factor a 5% buffer into overall bulk ingredients orders.\n3. Replace buffet pans completely rather than replenishing in-place.",
    chapters: [
      {
        id: 'cat-202-c1',
        title: 'Banqueting Math & Food Cost Ratios',
        duration: '1 hour',
        content: `Bulk catering relies on rigorous financial controls.
Food Cost % = (Total Cost of Ingredients / Menu Selling Price) x 100.
For commercial operations, target food cost sits strictly between 28% and 32%.
Scaling recipes requires multiplying by a Yield Factor (Desired Yield / Current Yield) and adjusting for prep shrinkage.`,
        quiz: {
          question: 'If ingredient costs for a 200-head banquet total $3,000, and the client is billed $10,000, what is the Food Cost Percentage?',
          options: [
            '20%',
            '30%',
            '33%',
            '40%'
          ],
          correctAnswer: 1,
          explanation: 'Food Cost % is ($3,000 / $10,000) * 100 = 30%. This is an excellent, highly profitable margin for event operations.'
        }
      },
      {
        id: 'cat-202-c2',
        title: 'Buffet Temperature Safety & Replenishment',
        duration: '1 hour',
        content: `Buffet setups expose food to room temperature for extended periods, risking contamination.
Core protocols:
- **Hot Holding**: Ensure chafing dishes and Sterno fuels keep food above 60°C (140°F).
- **Cold Holding**: Keep bowls nested in shaved ice maintaining temperatures below 4°C (40°F).
- **The 4-Hour Rule**: Any food resting in the danger zone for more than 4 hours must be safely discarded.
- **Pan Replacements**: Never pour fresh food on top of old food. Replace the entire pan.`,
        quiz: {
          question: 'What is the correct protocol when replenishing a popular dish on an active buffet line?',
          options: [
            'Pour the hot fresh food directly over the old food in the current pan.',
            'Wait until the pan is completely empty and scrub it at the buffet table.',
            'Remove the old pan entirely and replace it with a fresh, clean pan containing fresh hot food.',
            'Turn down the heater to allow the food to cool.'
          ],
          correctAnswer: 2,
          explanation: 'To prevent cross-contamination and aesthetic degradation, staff must always replace the entire pan with a fresh one prepped in the kitchen.'
        }
      }
    ],
    quizzes: [
      {
        id: 'cat-202-q1',
        question: 'Under standard sanitation guidelines, what is the maximum duration food can rest in the temperature danger zone before being discarded?',
        options: [
          '1 hour',
          '2 hours',
          '4 hours',
          '8 hours'
        ],
        correctAnswer: 2,
        explanation: 'Pathogens double rapidly in the danger zone. After 4 hours, the bacterial count poses severe risks, making food discard mandatory.'
      }
    ]
  },
  {
    id: 'evm-303',
    code: 'EVM-303',
    title: 'Global Event Management & Venue Planning',
    description: 'Master high-end corporate events, weddings, run-of-sheet timelines, safety permits, carrying capacity calculations, and vendor negotiation.',
    category: 'Hospitality',
    level: 'Advanced',
    duration: '9 Hours',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&auto=format&fit=crop&q=80',
    isPremium: true,
    learningObjectives: [
      "Draft comprehensive, minute-by-minute event timelines (Run-of-Sheets)",
      "Calculate venue carrying capacity based on local fire and safety regulations",
      "Formulate robust 'Plan B' weather and logistical emergency guidelines"
    ],
    notes: "Event Management Guide:\n1. Seated dinner: Allow 1.2 to 1.5 square meters per person.\n2. Standing reception: Allow 0.5 to 0.75 square meters per person.\n3. Fire exits must stay 100% clear and illuminated throughout.",
    chapters: [
      {
        id: 'evm-303-c1',
        title: 'Run-of-Sheet Architecture & Logistics Coordination',
        duration: '1 hour',
        content: `A Run-of-Sheet is a master document detailing every second of an event.
It governs:
- **Load-In Schedule**: Staggered arrival windows for audio-visual, decor, and floral vendors to avoid loading dock traffic jams.
- **A/V Cues**: Synchronizing lighting fades with speaker introductions.
- **Service Coordination**: Stating exactly when main courses are cleared relative to speeches to avoid clinking cutlery noise during keynotes.`,
        quiz: {
          question: 'What is the primary operational benefit of a Run-of-Sheet?',
          options: [
            'It serves as a receipt for local tax authorities.',
            'It acts as a chronologically synchronized master guide coordinating all tech, catering, and speakers.',
            'It lists the names of all attendees for badge printing.',
            'It designs the room seating layout.'
          ],
          correctAnswer: 1,
          explanation: 'The Run-of-Sheet provides a clear timeline of cues and transitions so separate production teams act as a cohesive unit.'
        }
      },
      {
        id: 'evm-303-c2',
        title: 'Venue Capacity Calculations & Fire Safety',
        duration: '1 hour',
        content: `Overcrowding causes catastrophic risk and violates local laws.
Key spatial formulas:
- **Standing Cocktail Mixers**: Allocation of 0.5 - 0.75 sq. meters per guest.
- **Seated Gala Dinners**: Allocation of 1.2 - 1.5 sq. meters per guest, ensuring adequate room for table diameter, chairs, and waiter pathways.
- **Exit Verification**: All double-doors must be unlocked, unblocked, and have illuminated green exit signs clearly visible from all angles.`,
        quiz: {
          question: 'What is the standard space allocation per person for a seated banquet dinner?',
          options: [
            '0.2 square meters',
            '0.6 square meters',
            '1.2 to 1.5 square meters',
            '3.0 square meters'
          ],
          correctAnswer: 2,
          explanation: 'A seated dinner requires 1.2 to 1.5 square meters per guest to fit table rounds, chair pull-outs, and waiter pathways safely.'
        }
      }
    ],
    quizzes: [
      {
        id: 'evm-303-q1',
        question: 'An outdoor wedding faces a severe thunderstorm warning. What planning action should a professional event manager have already secured?',
        options: [
          'Politely ask the guests to wait in their cars until the rain stops.',
          'Secure a pre-contracted weather contingency holding space or tent setup (Plan B).',
          'Ignore the weather and proceed with outdoor seating.',
          'Cancel the event entirely without offering alternative rooms.'
        ],
        correctAnswer: 1,
        explanation: 'Premium event planners always establish a contractual "Plan B" weather protocol with venue managers, enabling a seamless transition to indoor facilities.'
      }
    ]
  },
  {
    id: 'bar-102',
    code: 'BAR-102',
    title: 'Contemporary Bar Operations & Mixology',
    description: 'Master pour cost calculations, speed-rail layouts, inventory control, portion consistency, and responsible beverage service.',
    category: 'Hospitality',
    level: 'Intermediate',
    duration: '8 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop&q=80',
    isPremium: true,
    learningObjectives: [
      "Calculate exact pour cost percentages to protect profit margins",
      "Optimize physical speed-rail layouts for maximum service volume",
      "Exercise strict responsible service to protect guest safety and licensing"
    ],
    notes: "Bar Operations Guidelines:\n1. Target pour cost for liquors: 18% to 22%.\n2. Always use jiggers instead of free-pouring to maintain standards.\n3. Well-rail lineup: Vodka, Gin, Rum, Tequila, Whiskey, Triple Sec.",
    chapters: [
      {
        id: 'bar-102-c1',
        title: 'Pour Cost Formulas & Portion Controls',
        duration: '1 hour',
        content: `Pour Cost determines a bar's financial health:
Pour Cost % = (Ingredient Cost / Menu Price) x 100.
To maintain margins, bartenders must:
1. **Utilize Jiggers**: Free-pouring leads to "portion creep" (e.g., pouring 1.5 oz instead of a standard 1 oz), raising costs.
2. **Standardize Ice Volume**: Proper glass packing reduces liquid volume while maintaining aesthetic satisfaction.
3. **Log Spillage**: Track broken glass and over-pours on daily sheets to reconcile inventory shrinkage.`,
        quiz: {
          question: 'If a craft cocktail uses $2.20 of liquor and juice, and sells for $11.00, what is the pour cost percentage?',
          options: [
            '10%',
            '15%',
            '20%',
            '25%'
          ],
          correctAnswer: 2,
          explanation: 'Pour cost is ($2.20 / $11.00) * 100 = 20%. This aligns perfectly with the standard bar target of 18-22%.'
        }
      },
      {
        id: 'bar-102-c2',
        title: 'Speed Rail Ergonomics & Well Design',
        duration: '1 hour',
        content: `Ergonomic bar layout saves vital seconds during peak traffic.
The **Speed Rail** is a metal shelf holding well spirits at waist height:
1. **Standard Lineup**: Vodka, Gin, Rum, Tequila, Whiskey, Triple Sec.
2. **Ice Bin Placement**: Directly in the center of the workstation.
3. **Garnish Prep**: Cut fresh citrus wedges, peel twists, and mint sprigs prior to opening. Keep prepped garnish trays on ice.`,
        quiz: {
          question: 'What is the primary function of a speed rail?',
          options: [
            'To store expensive, rare cognac bottles on display.',
            'To keep frequently ordered wells spirits at waist-level for fast, high-volume preparation.',
            'To collect empty glasses from customers.',
            'To dry towels during service.'
          ],
          correctAnswer: 1,
          explanation: 'The speed rail places the most commonly used spirits directly at the bartender\'s waist, preventing bending or walking during busy service.'
        }
      }
    ],
    quizzes: [
      {
        id: 'bar-102-q1',
        question: 'A customer slurs their speech and stumbles when walking, yet demands another double shot. What is your correct responsible service response?',
        options: [
          'Serve the drink but charge them extra to discourage them.',
          'Politely refuse alcohol service, offer water or a mocktail, and assist in arranging safe transportation.',
          'Serve a single shot instead of a double.',
          'Ignore them and continue serving others.'
        ],
        correctAnswer: 1,
        explanation: 'Responsible service of alcohol (RSA) laws mandate refusing service to visibly intoxicated guests to protect their safety and preserve the venue\'s operating license.'
      }
    ]
  }
];

// Enrich all courses with learningObjectives and notes if missing
const COURSE_ENRICHMENTS: Record<string, { learningObjectives: string[]; notes: string }> = {
  'hfh-301': {
    learningObjectives: [
      "Master high-touch VIP arrival procedures & name recognition standards",
      "Reconcile daily transactions and execute front desk Night Audit rolls",
      "De-escalate high-pressure guest disputes using the LAST methodology"
    ],
    notes: `### LUXURY FRONT-OF-HOUSE OPERATIONS

#### KEY CONCEPTS:
1. **Arrival Chemistry**: The initial 10-minute check-in window that sets the psychological tone of the stay. High-touch hotels focus on removing physical barriers (like standard reception desks) and replacing them with in-room tablet registration.
2. **Night Audit Reconciliation**: The daily financial roll-over process. It involves balancing all departmental guest ledger charges, resolving credit card processing issues, and generating key financial indicators (ADR, RevPAR) to start a clean operational day.

#### KEY PRINCIPLES:
- **The Name Recognition Rule**: Standardize natural guest-name usage. Associates must greet the guest by name at least three times during the check-in interaction without sounding mechanical or repetitive.
- **Dispute Resolution (The LAST Method)**:
  - **L - Listen**: Active listening, maintaining eye contact, and showing understanding without immediate defense.
  - **A - Apologize**: Delivering an empathetic, sincere apology addressing the inconvenience rather than making excuses.
  - **S - Solve**: Proposing clear, practical solutions (room updates, amenity cards) and executing them immediately.
  - **T - Thank**: Thanking the guest for their feedback to ensure service-delivery loops are adjusted for future stays.`
  },
  'trm-402': {
    learningObjectives: [
      "Analyze tourism operations against GSTC criteria",
      "Evaluate passive climate design and green building setback models",
      "Design sustainable carbon offset portfolios for luxury guest tours"
    ],
    notes: `### SUSTAINABLE ECO-RESORT DESIGN & OPS

#### KEY CONCEPTS:
1. **Carrying Capacity**: The maximum number of visitors an ecosystem can sustain before suffering irreversible environmental or cultural degradation.
2. **Circular Utility Infrastructure**: Design networks where waste from one process becomes fuel for another. This includes constructed wetland reed beds for blackwater filtration, composting systems, and biogas generation.

#### KEY PRINCIPLES:
- **The 100-Meter Setback Standard**: To protect sensitive beach shorelines and prevent littoral dune erosion, all primary lodging structures must be constructed at least 100 meters behind the high-tide line.
- **Indigenous Economic Sovereignty**: Sustainable operators prioritize hiring local guides and establish a 50%+ revenue-split directed to indigenous community councils and water preservation projects.`
  },
  'fb-205': {
    learningObjectives: [
      "Deliver precise 5-step Sommelier wine service under pressure",
      "Coordinate synchronized table placement in Michelin environments",
      "Enforce absolute cross-check protocols for critical allergen safety"
    ],
    notes: `### FINE DINING & SOMMELIER STANDARDS

#### KEY CONCEPTS:
1. **Mise en Place Floor Mapping**: Setting up dining room equipment, polished glassware, aligned tables, and backup side-stations. Perfect setup minimizes movement during live service.
2. **Pour Cost Optimization**: The percentage ratio of liquid ingredient cost to drink sales price. Target pour cost for wines/spirits is 18% to 22% to maintain high operating margins.

#### KEY PRINCIPLES:
- **The Right-Hand Service Rule**: Always present menus, place silverware, pour water, and serve dishes from the guest's right side, walking clockwise around the table.
- **Double-Verify Allergen Protocol**: When an allergy is declared:
  1. Input allergy in bright RED in POS.
  2. The Floor Manager must verbally alert the Head Chef.
  3. The Chef personally inspects the prep board to guarantee zero cross-contact.`
  },
  'hsk-104': {
    learningObjectives: [
      "Evaluate eco-friendly chemical substitutions such as ozonated water",
      "Maximize laundry water conservation through closed recycling loops",
      "Perform multi-point 5-star white-glove cleanliness audits"
    ],
    notes: `### PROFESSIONAL HOUSEKEEPING & SANITATION

#### KEY CONCEPTS:
1. **Ozonated Water Disinfection**: Dissolving ozone into water to create a powerful, natural sanitizer that replaces heavy chlorine-based chemicals, leaving zero chemical residue or synthetic odors in the guest room.
2. **Color-Coded Microfiber Towels**: Using strict color standards (e.g., Red for toilets, Blue for glass, Yellow for dusting) to prevent transferring pathogens across room surfaces.

#### KEY PRINCIPLES:
- **The White-Glove Audit Standard**: Cleaners must audit often-neglected areas on every turn: air vent grates, tops of picture frames, and television backs.
- **Cross-Contamination Prevention**: Cleaners must change gloves and wash hands between room turns to prevent moving airborne pathogens from checked-out rooms to clean rooms.`
  },
  'trm-101': {
    learningObjectives: [
      "Synthesize Push & Pull motivators in luxury destination marketing",
      "Formulate carry-capacity metrics to prevent regional tourism strain",
      "Coordinate high-impact digital campaigns with regional DMO guidelines"
    ],
    notes: `### INTRODUCTION TO GLOBAL TOURISM

#### KEY CONCEPTS:
1. **Push & Pull Motivator Framework**: 
  - *Push Factors*: Emotional and psychological needs (e.g., stress-relief, status, social bonding) that drive a guest to travel.
  - *Pull Factors*: Core physical assets of a destination (e.g., pristine beaches, historical monuments, world-class gastronomy).
2. **Destination Marketing Organizations (DMOs)**: Public-private organizations responsible for marketing a region, coordinating local vendors, and protecting regional infrastructure.

#### KEY PRINCIPLES:
- **Low-Impact Tourism Growth**: Focus on maximizing visitor spend per head through high-value experiences rather than chasing sheer volume, preventing regional strain.
- **Authentic Representation**: Prioritize indigenous cultural narratives and accurate historical presentations over staged, manufactured commercial spectacles.`
  },
  'fb-110': {
    learningObjectives: [
      "Understand foundational F&B mechanics and table setup geometry",
      "Reconcile inventory, handle POS, and design classic menu structures",
      "Manage host stand wait times and floor layout optimization"
    ],
    notes: `### FOOD & BEVERAGE SERVICE MECHANICS

#### KEY CONCEPTS:
1. **POS Financial Reconciliation**: Balancing the cash drawer, credit card terminal logs, and system ledger reports at shift close to ensure no transaction leakage.
2. **Menu Engineering & Layout Geometry**: Positioning high-margin dishes in the 'Golden Triangle' (center, top-right, top-left of the menu) where the guest's eyes naturally land first.

#### KEY PRINCIPLES:
- **Symmetry Template Alignment**: All tables must be aligned using symmetrical sightlines, with cutlery polished using hot lemon-water and spaced exactly 1 inch from the table's edge.
- **Base-Plate Handling**: Food handlers must never place fingers on the eating surface of plates. Hold dishes from the foot or outer rim base at all times.`
  },
  'bgh-201': {
    learningObjectives: [
      "Manage small-scale boutique guest house financials and ops",
      "Deliver hyper-personalized guest stays based on CRM records",
      "Coordinate high-margin local partnerships and experiences"
    ],
    notes: `### BOUTIQUE GUEST HOUSE OPERATIONS

#### KEY CONCEPTS:
1. **Hyper-Personalization CRM Integration**: Capturing and archiving subtle preference clues during conversations (e.g., favorite room temperature, preferred morning tea) and pre-arranging them for their next stay.
2. **Local Supplier Alliances**: Partnering with local bakeries, farms, and tour guides to create bespoke, authentic packages that larger hotels cannot easily replicate.

#### KEY PRINCIPLES:
- **Frontline Service Empowerment**: Give associates the autonomy to spend up to $100 per incident to solve guest complaints immediately, without supervisor approval.
- **Zero-Friction Welcome**: Complete registration in a relaxed seating area with a welcome beverage, avoiding stiff reception lines.`
  },
  'cms-302': {
    learningObjectives: [
      "Manage cruise safety, muster drills, and emergency procedures",
      "Optimize shipboard food supply logistics and waste treatment",
      "Coordinate multi-cultural entertainment schedules and excursions"
    ],
    notes: `### LUXURY CRUISE SHIP OPERATIONS

#### KEY CONCEPTS:
1. **Muster Compliance**: Mandated emergency drill protocols governed by maritime law (SOLAS). 100% of passengers and crew must check in at their assigned muster stations and receive safety briefings before departure.
2. **Shipboard Food & Beverge Logistics**: Managing huge cold-chain food storage facilities on-board, minimizing waste through tight production schedules, and planning replenishments around port stops.

#### KEY PRINCIPLES:
- **The MARPOL Marine Preservation Standard**: Strict observance of international marine pollution laws. Solid, liquid, and plastic waste must be segregated, treated, and stored for legal harbor offloading.
- **Demographic Program Design**: Scheduling entertainment, dining, and shore excursions based on passenger profiles (e.g., family groups, retirees) to maximize shipboard satisfaction.`
  },
  'trm-202': {
    learningObjectives: [
      "Analyze historical preservation policies and community tourism",
      "Curate sustainable cultural heritage tours with local guides",
      "Manage tourist flows around sensitive archeological monuments"
    ],
    notes: `### CULTURAL HERITAGE TOURISM

#### KEY CONCEPTS:
1. **Heritage Preservation Policy**: Safeguarding physical monuments, historic structures, and intangible traditions while providing sustainable public access.
2. **Curated Historical Storytelling**: Partnering with certified historians and local heritage guides to deliver accurate, non-romanticized historical narratives.

#### KEY PRINCIPLES:
- **Monument Structural Protection**: Restricting visitor foot traffic through timed-entry schedules and banning high-intensity flash photography inside sensitive mural chambers.
- **Community-Led Heritage Initiatives**: Ensuring local heritage groups maintain oversight of sacred sites, with a direct percentage of ticket revenues split with local preservation trusts.`
  },
  'ebc-401': {
    learningObjectives: [
      "Deliver bespoke elite butler services, unpacking, and packing",
      "Maintain absolute discretion regarding guest lists and travel lists",
      "Coordinate luxury private jet and VIP tarmac arrivals"
    ],
    notes: `### THE ELITE BUTLER CODE

#### KEY CONCEPTS:
1. **Unpacking & Packing Artistry**: Steaming garments, using premium hangers, and packing using tissue-paper layering to prevent folding creases.
2. **VIP Tarmac Coordination**: Interfacing directly with private jet terminals (FBOs) to sync flight arrivals, custom controls, and limousine luggage transfers.

#### KEY PRINCIPLES:
- **Absolute Discretion**: Never disclosing passenger names, itineraries, or private room details. Guarding information is the foundation of luxury trust.
- **Anticipatory Room Management**: Placing room slippers, chargers, night-caps, and towels based on the guest's observed circadian schedule.`
  },
  'fpp-101': {
    learningObjectives: [
      "Implement critical HACCP controls and hazard analysis in industrial kitchens",
      "Demonstrate professional accuracy on classical French cuts (Julienne, Brunoise, Batonnet)",
      "Govern high-volume production schedules while maintaining sanitation benchmarks"
    ],
    notes: `### FOOD PRODUCTION & PREPARATION

#### KEY CONCEPTS:
1. **HACCP safety standards**: Hazard Analysis Critical Control Point. Systematic monitoring of critical limits (e.g. food temps, storage records) to completely eliminate food-borne pathogens.
2. **The Temperature Danger Zone**: The range between 4°C and 60°C (40°F - 140°F) where bacteria replicate most rapidly. Foods must not remain in this zone for more than 4 hours.

#### KEY PRINCIPLES:
- **French Knife Accuracy**: Ensuring vegetable cuts are precise (e.g., Julienne 2mm x 2mm x 4cm) to guarantee uniform cooking speeds and elegant plating.
- **Absolute Cross-Contact Prevention**: Maintaining separate preparation areas, color-coded cutting boards, and dedicated knives for raw proteins vs ready-to-eat foods.`
  },
  'cat-202': {
    learningObjectives: [
      "Formulate precise food cost percentages for large-scale banquets",
      "Monitor buffet holding temperatures to completely neutralize safety hazards",
      "Synchronize multi-course service delivery for massive group counts"
    ],
    notes: `### CATERING & BANQUET OPERATIONS

#### KEY CONCEPTS:
1. **Bulk Recipe Scaling**: Using precise yield factors (Desired Yield / Current Yield) adjusted for preparation shrinkages to calculate bulk purchasing orders.
2. **Buffet Holding Safety**: Keeping hot buffet selections above 60°C (140°F) and cold items nested in ice beds below 4°C (40°F).

#### KEY PRINCIPLES:
- **The Pan Replacement Standard**: When replenishing dishes on a buffet line, never pour fresh food on top of old food. Replace the entire pan with a fresh container prepped in the kitchen.
- **The 5% Food Prep Buffer**: Factor a 5% ingredient buffer into large catering contracts to accommodate unexpected menu swaps or guest expansions.`
  },
  'evm-303': {
    learningObjectives: [
      "Draft comprehensive, minute-by-minute event timelines (Run-of-Sheets)",
      "Calculate venue carrying capacity based on local fire and safety regulations",
      "Formulate robust 'Plan B' weather and logistical emergency guidelines"
    ],
    notes: `### ADVANCED EVENT & VENUE MANAGEMENT

#### KEY CONCEPTS:
1. **Run-of-Sheet Architecture**: Minute-by-minute schedules that synchronize catering transitions, speaker cues, and audio-visual transitions.
2. **Venue Carrying Capacity**: Physical occupant limits determined by fire codes, exit availability, and spatial formulas (e.g., 1.2 sqm/person for seated dinners, 0.5 sqm/person for standing receptions).

#### KEY PRINCIPLES:
- **Contractual Plan B Contingency**: Every outdoor event must have a pre-contracted indoor space or weather-proof structure ready for seamless transition if forecasts shift.
- **Unobstructed Exit Clearances**: Fire exits, illuminated signs, and safety corridors must remain 100% clear of event equipment, chairs, and cables.`
  },
  'bar-102': {
    learningObjectives: [
      "Calculate exact pour cost percentages to protect profit margins",
      "Optimize physical speed-rail layouts for maximum service volume",
      "Exercise strict responsible service to protect guest safety and licensing"
    ],
    notes: `### CONTEMPORARY BAR OPERATIONS

#### KEY CONCEPTS:
1. **Pour Cost Metrics**: Measuring total beverage sales value divided by bottle cost. Well-managed bars target an overall pour cost of 18% to 22%.
2. **Responsible Service of Alcohol (RSA)**: Legal requirements to identify visible intoxication, refuse service, and prevent drink-driving liability.

#### KEY PRINCIPLES:
- **Speed-Rail Ergonomics**: Arrange speed rails logically (Vodka, Gin, Rum, Tequila, Triple Sec) to support rapid, non-looking pours.
- **Strict Portion Control**: Employing standardized jiggers or calibrated pour sprouts to prevent over-pouring, protecting profit margins.`
  }
};

const COURSE_ADDITIONS: Record<string, { chapters: Chapter[]; quizzes: QuizQuestion[] }> = {
  'hfh-301': {
    chapters: [
      {
        id: 'hfh-301-c9',
        title: 'Smart Hotel Technologies & IoT Integrations',
        duration: '1 hour',
        content: `Modern front office systems leverage Internet of Things (IoT) integrations to personalize guest stays:
- **Pre-Arrival Room Temperature Control**: Activating smart thermostat systems to 21°C (70°F) the moment VIP airport transit departs.
- **RFID and Digital Key Management**: Creating secure backup keys on mobile devices and physical wooden RFID cards.
- **PMS Real-Time Syncing**: Integrating in-room tablet requests directly into Housekeeping queues to minimize service lag.`,
        quiz: {
          question: 'What is a primary advantage of integrated IoT systems in modern front office suites?',
          options: [
            'Allowing guests to change their own room rates.',
            'Syncing guest room preferences and pre-adjusting ambient temperature before arrival.',
            'Automating the removal of staff.',
            'Exposing personal credit card logs to the public.'
          ],
          correctAnswer: 1,
          explanation: 'IoT integrations connect the Property Management System (PMS) to in-room facilities, enabling automated settings that improve guest comfort and save energy.'
        }
      },
      {
        id: 'hfh-301-c10',
        title: 'Post-Stay Loyalty Loop & Guest Feedback Strategy',
        duration: '1 hour',
        content: `The guest journey continues long after check-out. High-touch hotels implement a structured loyalty loop:
- **Thank-You Communications**: Sending highly personalized, handwritten emails or physical cards within 24 hours of checkout.
- **Preference Storage**: Archiving specific requests (e.g. particular pillows, dietary needs) in the CRM for future visits.
- **Handling Critiques**: Responding to public or private negative reviews using the HEAR method: Hear, Empathize, Apologize, Resolve.`,
        quiz: {
          question: 'What is the most effective way to handle critical feedback after a guest’s departure?',
          options: [
            'Ignoring the feedback and blocking the guest.',
            'Apologizing publicly and offering a generic discount.',
            'Acknowledging their experience using the HEAR method, storing preferences in CRM, and resolving the core issue.',
            'Publishing guest logs to prove they were wrong.'
          ],
          correctAnswer: 2,
          explanation: 'Using the HEAR method and capturing feedback in the CRM ensures future stays are perfect, restoring the loyalty loop.'
        }
      }
    ],
    quizzes: [
      {
        id: 'hfh-301-q3',
        question: 'What is the correct protocol under the LAST method when a guest complains about room noise?',
        options: [
          'Tell them they should have chosen a premium room.',
          'Listen, Apologize, Solve (reassign room/offer amenity), and Thank them for bringing it to your attention.',
          'Ignore the complaint until the shift ends.',
          'Tell them to call the police themselves.'
        ],
        correctAnswer: 1,
        explanation: 'LAST stands for Listen, Apologize, Solve, Thank. It is the gold standard for guest dispute de-escalation.'
      },
      {
        id: 'hfh-301-q4',
        question: 'During a Night Audit roll, what is the primary reconciliation objective?',
        options: [
          'To clean the lobby floors.',
          'To verify and balance all credit card, cash, and room charges from the active day against the Property Management System.',
          'To interview prospective employees.',
          'To schedule next month\'s events.'
        ],
        correctAnswer: 1,
        explanation: 'The Night Audit balances all guest ledgers, room charges, and payment transactions to start a clean financial day.'
      },
      {
        id: 'hfh-301-q5',
        question: 'How should a front desk agent handle a guest arriving with a confirmed reservation when the hotel is completely overbooked?',
        options: [
          'Tell the guest to find another hotel down the street.',
          'Execute a "Walk" protocol: secure a comparable room at a nearby competitor, arrange free transport, and cover the cost of the first night.',
          'Pretend the reservation does not exist in the computer.',
          'Suggest they sleep in the lobby.'
        ],
        correctAnswer: 1,
        explanation: 'The "Walk" protocol ensures the hotel accepts responsibility for the overbooking, protecting guest trust and brand reputation.'
      }
    ]
  },
  'trm-402': {
    chapters: [
      {
        id: 'trm-402-c9',
        title: 'Waste-to-Energy Systems & Water Recycling Protocols',
        duration: '1 hour',
        content: `High-performance eco-lodges integrate circular utility systems to protect remote environments:
- **Blackwater Treatment**: Utilizing constructed wetlands and reed beds to naturally filter blackwater into reusable irrigation water.
- **Composting & Biogas**: Directing kitchen organic waste into anaerobic digesters to produce clean cooking gas for staff kitchens.
- **Rainwater Harvesting**: Capturing roof runoff, storing it in food-safe cisterns, and filtering it for laundry use.`,
        quiz: {
          question: 'What is the purpose of a reed bed treatment system in an eco-resort?',
          options: [
            'To serve as a decorative garden.',
            'To filter and purify wastewater naturally through biological processes.',
            'To cultivate reeds for construction.',
            'To store rainwater.'
          ],
          correctAnswer: 1,
          explanation: 'Reed beds use natural microbes and gravel layers to clean gray and black water, turning it into reusable irrigation water.'
        }
      },
      {
        id: 'trm-402-c10',
        title: 'Eco-Accreditation Auditing & Green Certifications',
        duration: '1 hour',
        content: `Validating sustainability requires third-party verification to avoid "greenwashing":
- **GSTC Alignment**: Matching operations with Global Sustainable Tourism Council standards.
- **On-Site Auditing**: Documenting utility bills, fuel purchases, and labor contracts for external auditors.
- **Staff Education**: Ensuring 100% of the team is certified in basic chemical management and regional wildlife guidelines.`,
        quiz: {
          question: 'What is the risk of greenwashing in tourism marketing?',
          options: [
            'Using too much eco-friendly cleaning spray.',
            'Falsely claiming environmental credentials without verifiable third-party certification.',
            'Employing too many local workers.',
            'Charging less for green rooms.'
          ],
          correctAnswer: 1,
          explanation: 'Greenwashing erodes brand credibility and violates advertising regulations by making empty environmental claims.'
        }
      }
    ],
    quizzes: [
      {
        id: 'trm-402-q3',
        question: 'Under GSTC standards, what is the recommended minimum setback for building permanent guest villas near sensitive coastlines?',
        options: [
          '5 meters',
          '20 meters',
          '50 meters',
          '100 meters'
        ],
        correctAnswer: 3,
        explanation: 'A minimum 100m shoreline setback prevents coastal erosion, protects turtle nesting grounds, and mitigates storm surges.'
      },
      {
        id: 'trm-402-q4',
        question: 'Which design method is an example of passive climate cooling for tropical eco-villas?',
        options: [
          'Running large commercial air conditioning systems 24/7.',
          'Utilizing cross-ventilation, shaded overhangs, and high-density thermal mass.',
          'Painting the walls deep black.',
          'Sealing all windows and doors.'
        ],
        correctAnswer: 1,
        explanation: 'Passive design leverages wind direction, shading, and natural cooling to keep guests comfortable with zero energy.'
      },
      {
        id: 'trm-402-q5',
        question: 'What is the target ratio of native flora vs. exotic ornamental plants in sustainable resort landscaping?',
        options: [
          '0% native, 100% exotic',
          '20% native, 80% exotic',
          '50% native, 50% exotic',
          'At least 90% native to eliminate artificial irrigation and fertilizer needs.'
        ],
        correctAnswer: 3,
        explanation: 'Native plants are adapted to local climates and soils, needing virtually no artificial irrigation or chemical pesticides.'
      }
    ]
  },
  'fb-205': {
    chapters: [
      {
        id: 'fb-205-c9',
        title: 'Michelin Guide Inspections & Service Under Pressure',
        duration: '1 hour',
        content: `Excellence in fine dining requires a state of perpetual readiness for Michelin inspections:
- **Anonymity Preparedness**: Treating every solo dinner guest arriving during off-peak times as a potential Michelin inspector.
- **Service Consistency**: Demanding absolute perfection in plate alignment, temperature consistency, and menu explanation across every cover.
- **De-escalation**: Solving minor hiccups immediately without breaking the serene flow of the dining room.`,
        quiz: {
          question: 'What is a core rule of Michelin Guide inspection awareness for dining room staff?',
          options: [
            'Only offering excellent service to guests wearing suits.',
            'Treating all solo diners with high-level professional service, as inspectors travel anonymously.',
            'Asking guests directly if they are inspecting the restaurant.',
            'Providing extra free items to local food bloggers.'
          ],
          correctAnswer: 1,
          explanation: 'Michelin inspectors operate under strict anonymity. Consistent, flawless service must be provided to every guest without exception.'
        }
      },
      {
        id: 'fb-205-c10',
        title: 'Cellar Aging Strategies & Fine Wine Inventory Management',
        duration: '1 hour',
        content: `Sommeliers must protect and manage the restaurant\'s liquid capital:
- **Storage Climate Rules**: Maintaining cellars at a constant 12°C - 14°C (53°F - 57°F) with 60% - 70% humidity.
- **Horizontal Bottle Placement**: Storing corked wines flat to keep corks moist and expanded, preventing oxidation.
- **FIFO Rotations**: Practicing First-In, First-Out for ready-to-drink wines, while mapping long-term vintages to their peak maturation years.`,
        quiz: {
          question: 'Why are corked wine bottles stored horizontally in cellars?',
          options: [
            'To make the labels easier to read from the floor.',
            'To keep the wine in contact with the cork, preventing it from drying out and causing oxidation.',
            'To maximize physical rack space.',
            'To prevent sediment from settling.'
          ],
          correctAnswer: 1,
          explanation: 'Horizontal storage keeps the cork wet, maintaining a tight seal that prevents air from entering and spoiling the wine.'
        }
      }
    ],
    quizzes: [
      {
        id: 'fb-205-q3',
        question: 'What is the correct temperature range for storing fine wines for long-term aging?',
        options: [
          '0°C to 4°C (32°F to 39°F)',
          '12°C to 14°C (53°F to 57°F)',
          '20°C to 24°C (68°F to 75°F)',
          'Any temperature is acceptable as long as it is dark.'
        ],
        correctAnswer: 1,
        explanation: 'Temperatures between 12°C and 14°C allow complex chemical reactions to proceed slowly and evenly without damaging the wine.'
      },
      {
        id: 'fb-205-q4',
        question: 'When presenting a bottle of wine to a host, what details must the sommelier explicitly read from the label?',
        options: [
          'The alcohol content and barcode.',
          'The producer name, grape variety or appellation, and vintage (year).',
          'The price and import details.',
          'The shipping weight and box dimensions.'
        ],
        correctAnswer: 1,
        explanation: 'Verbally confirming the producer, variety/region, and vintage ensures the guest receives the exact bottle they ordered before the cork is pulled.'
      },
      {
        id: 'fb-205-q5',
        question: 'How should a server handle a table when a guest informs them of a severe peanut allergy?',
        options: [
          'Verbally reassure them that the food is probably fine.',
          'Write a warning note on a scrap paper and leave it on the counter.',
          'Immediately alert the kitchen chef, place a high-priority RED allergy alert on the POS ticket, and cross-check every single sauce and garnish.',
          'Ask the guest to choose a different restaurant.'
        ],
        correctAnswer: 2,
        explanation: 'Severe allergies require absolute verification and communication across the F&B pipeline to prevent anaphylactic incidents.'
      }
    ]
  },
  'hsk-104': {
    chapters: [
      {
        id: 'hsk-104-c9',
        title: 'Ergonomics & Team Injury Prevention in High-Volume Servicing',
        duration: '1 hour',
        content: `Housekeeping is a highly physical profession. Managing team welfare prevents costly turn-overs:
- **Ergonomic Bed Making**: Instructing staff to bend at the knees rather than the back, and utilizing a squat posture when tucking sheets.
- **Rotational Scheduling**: Swapping heavy deep-cleaning shifts with lighter public area sweeps.
- **Safety Gear Audits**: Ensuring non-slip shoes and lightweight utility belts are utilized to reduce repetitive strain injuries.`,
        quiz: {
          question: 'What is the correct physical posture for tucking heavy bed linen under a mattress?',
          options: [
            'Bending deeply at the waist with straight legs.',
            'Squatting with knees bent and back straight to transfer weight to core muscles.',
            'Pulling hard from a twisting angle.',
            'Leaning over with one hand.'
          ],
          correctAnswer: 1,
          explanation: 'Squatting transfers load to the legs and glutes, drastically reducing lower-back injuries during bed prep.'
        }
      },
      {
        id: 'hsk-104-c10',
        title: 'Smart Housekeeping Software & Sensor-Driven Room Turnarounds',
        duration: '1 hour',
        content: `Modern housekeeping leverages live data to optimize operations:
- **Presence Sensors**: Using infrared motion sensors to check if a guest has stepped out, avoiding awkward knocks.
- **Digital Job Queues**: Allocating cleaning tasks dynamically on tablets based on immediate guest check-outs.
- **Minibar Automation**: Smart sensors in fridge racks reporting consumption directly to the billing folio when items are lifted.`,
        quiz: {
          question: 'How do presence sensors improve housekeeping efficiency?',
          options: [
            'They lock the guest out of the room.',
            'They alert staff when a room is vacant, enabling seamless turnarounds without guest intrusion.',
            'They automatically clean the floors.',
            'They measure guest weight.'
          ],
          correctAnswer: 1,
          explanation: 'Vacant-status data saves staff time walking to occupied rooms, maximizing productivity and guest privacy.'
        }
      }
    ],
    quizzes: [
      {
        id: 'hsk-104-q3',
        question: 'What is the purpose of color-coding microfiber cloths in professional housekeeping?',
        options: [
          'To match the hotel\'s design theme.',
          'To prevent cross-contamination by designating specific colors for specific areas (e.g., Red for toilets, Blue for glass).',
          'To indicate which staff cleaned the room.',
          'To make laundry sorting faster.'
        ],
        correctAnswer: 1,
        explanation: 'Color-coding ensures that a cloth used to clean high-bacteria toilet zones is never accidentally used to polish drinking glasses or vanities.'
      },
      {
        id: 'hsk-104-q4',
        question: 'Under standard housekeeping audits, what is the "white glove test" specifically testing for?',
        options: [
          'Checking if the cleaning staff are wearing gloves.',
          'Checking for fine dust in hard-to-see areas like TV tops, door frames, and air vent grates.',
          'Testing the quality of the bedding fabrics.',
          'Inspecting the hotel lobby lights.'
        ],
        correctAnswer: 1,
        explanation: 'A white glove test highlights any lingering fine dust on high horizontal surfaces that are easily overlooked during basic cleans.'
      },
      {
        id: 'hsk-104-q5',
        question: 'What does "Ozonated Water" represent in modern eco-friendly housekeeping operations?',
        options: [
          'A scented toilet cleaner.',
          'A chemical-free sanitizing solution created by dissolving ozone gas in water, which kills pathogens and degrades back to pure water.',
          'A carbonated drinking water offered to guests.',
          'An industrial pool disinfectant.'
        ],
        correctAnswer: 1,
        explanation: 'Ozonated water is a powerful natural sanitizer. It eliminates the need for aggressive synthetic chemicals, leaving zero residues or toxic smells.'
      }
    ]
  },
  'trm-101': {
    chapters: [
      {
        id: 'trm-101-c9',
        title: 'Crisis Response and Tourism Resilience Systems',
        duration: '1 hour',
        content: `Tourism is highly vulnerable to natural disasters, pandemics, and civil unrest.
Resilience planning includes:
- **Comprehensive Evacuation Routes**: Creating clear, multi-lingual emergency instructions for all regional hotels.
- **Crisis Communication Protocols**: Disseminating clear, verified statements from unified destination sources to counter media panic.
- **Financial Emergency Reserves**: Setting up sovereign or private regional trust funds to support independent hospitality staff during sudden shutdowns.`,
        quiz: {
          question: 'What is the primary goal of crisis communication in tourism management?',
          options: [
            'To cover up incidents to avoid criticism.',
            'To provide clear, transparent, and accurate information to guests and media to restore confidence and safety.',
            'To blame competitors for regional issues.',
            'To encourage more tourism during a severe disaster.'
          ],
          correctAnswer: 1,
          explanation: 'Transparent, accurate communications prevent rumors, secure guest safety, and accelerate regional recovery after crisis events.'
        }
      },
      {
        id: 'trm-101-c10',
        title: 'Destination Re-Branding and Local Community Wealth Building',
        duration: '1 hour',
        content: `To build long-term sustainability, tourism destinations must pivot towards local wealth retention:
- **Sourcing Local First**: Ensuring hotels buy produce, crafts, and construction services from native communities.
- **DMO Cooperative Marketing**: Allowing local cooperatives to list experiences directly on municipal tourism platforms.
- **Capping Corporate Leakage**: Structuring tax policies so a higher percentage of resort profits stays inside the regional economy.`,
        quiz: {
          question: 'What does "economic leakage" mean in regional tourism economics?',
          options: [
            'Water running out of resort swimming pools.',
            'Money spent by tourists that flows out of the local economy to foreign-owned hotel chains and booking agencies.',
            'The loss of physical cash from hotel registers.',
            'Undercharging guests for regional tours.'
          ],
          correctAnswer: 1,
          explanation: 'Economic leakage occurs when foreign ownership or import dependencies divert tourism revenues away from local communities.'
        }
      }
    ],
    quizzes: [
      {
        id: 'trm-101-q3',
        question: 'Which of the following represents a "Pull Factor" in travel motivation theories?',
        options: [
          'Escaping from freezing winter temperatures at home.',
          'A world-renowned culinary scene with Michelin-starred dining in a destination.',
          'Experiencing general work-related burnout and stress.',
          'A desire to feel prestigious among one\'s peer group.'
        ],
        correctAnswer: 1,
        explanation: 'Pull factors are specific, attractive characteristics of a destination (like beaches, cuisine, or events) that draw tourists to go there.'
      },
      {
        id: 'trm-101-q4',
        question: 'What is the purpose of calculating "carrying capacity" for a tourist destination?',
        options: [
          'To determine how much weight a tour bus can physically hold.',
          'To establish the maximum number of visitors a site can support without environmental degradation or community strain.',
          'To count the total suitcases coming through airport customs.',
          'To measure the hotel room sizes.'
        ],
        correctAnswer: 1,
        explanation: 'Carrying capacity balances visitor volume with ecological and social thresholds to prevent destructive overtourism.'
      },
      {
        id: 'trm-101-q5',
        question: 'Which entity is primarily responsible for marketing a region as a unified travel destination?',
        options: [
          'A single independent hotel.',
          'The Destination Marketing Organization (DMO).',
          'The airport customs department.',
          'An international airline.'
        ],
        correctAnswer: 1,
        explanation: 'DMOs unify regional hotels, restaurants, and tours into a singular brand, driving coordinated marketing and policy development.'
      }
    ]
  },
  'fb-110': {
    chapters: [
      {
        id: 'fb-110-c9',
        title: 'Supply Chain Procurement and Seasonal Menu Costing',
        duration: '1 hour',
        content: `Efficient F&B managers maintain strict controls over incoming food assets:
- **Vendor Auditing**: Double-checking weight slips, temperatures, and expiration dates during delivery check-ins.
- **Seasonal Adjustments**: Redesigning menu components during winter months to substitute expensive imports with high-quality local root crops.
- **Yield Testing**: Calculating the raw-to-cooked shrinkage ratio of meats to adjust individual plate portions.`,
        quiz: {
          question: 'Why should F&B managers check food temperature upon delivery from vendors?',
          options: [
            'To see if the delivery truck is clean.',
            'To ensure cold chain integrity was maintained, keeping perishable items out of the danger zone.',
            'To calculate cooking times.',
            'To verify the weight of the boxes.'
          ],
          correctAnswer: 1,
          explanation: 'Checking temperatures on delivery ensures food hasn\'t entered the danger zone, protecting safety before storage.'
        }
      },
      {
        id: 'fb-110-c10',
        title: 'Point-of-Sale (POS) System Integration and Shift Settlement Auditing',
        duration: '1 hour',
        content: `Reconciling cash and card flows at shift end prevents operational shrinkage:
- **Blind Drop Protocol**: Requiring bartenders to count cash drawers without looking at the POS terminal total first.
- **Comp and Void Auditing**: Restricting void privileges to supervisors and logging reasons for every removed item.
- **Tips Reconciliation**: Automating tips allocation based on server hours using standard digital algorithms.`,
        quiz: {
          question: 'What is the benefit of a "blind drop" cash counting protocol at shift settlement?',
          options: [
            'It saves staff time counting coins.',
            'It prevents employees from adjusting cash tallies to match POS readings, highlighting real cash discrepancies.',
            'It allows staff to keep extra change.',
            'It automatically prints a tax invoice.'
          ],
          correctAnswer: 1,
          explanation: 'Blind drops require staff to log actual physical cash, making sure differences in POS registers are immediately visible.'
        }
      }
    ],
    quizzes: [
      {
        id: 'fb-110-q3',
        question: 'Which layout element is crucial for establishing table geometry in fine casual dining rooms?',
        options: [
          'Placing condiments in the center of the floor.',
          'Aligning base plates, napkins, and silverware symmetrically 1 inch from the table edge.',
          'Using different chairs for every table.',
          'Piling plates in the corner of the table.'
        ],
        correctAnswer: 1,
        explanation: 'A 1-inch border alignment provides an organized, visually clean dining room layout before service starts.'
      },
      {
        id: 'fb-110-q4',
        question: 'What does "Mise en Place" literally translate to in culinary terms?',
        options: [
          'Making a menu.',
          'Putting in place (having all ingredients prepped and ready before cooking begins).',
          'Slicing vegetables fast.',
          'Cleaning the kitchen floors.'
        ],
        correctAnswer: 1,
        explanation: 'Mise en place is the fundamental practice of prepping items, utensils, and pans beforehand, enabling smooth, fast service.'
      },
      {
        id: 'fb-110-q5',
        question: 'What is a "menu engineering" matrix primarily analyzing to optimize restaurant profitability?',
        options: [
          'The color contrast of the printed paper.',
          'The popularity (volume sold) and profitability (contribution margin) of individual dishes.',
          'The delivery speed of kitchen lines.',
          'The spelling of culinary terms.'
        ],
        correctAnswer: 1,
        explanation: 'Menu engineering categorizes dishes into Stars (popular, profitable), Plowhorses (popular, low profit), Puzzles (unpopular, high profit), and Dogs (unpopular, low profit).'
      }
    ]
  },
  'bgh-201': {
    chapters: [
      {
        id: 'bgh-201-c9',
        title: 'Boutique Experience Curation and Immersive Off-Site Excursions',
        duration: '1 hour',
        content: `Boutique hotels compete with large chains by offering localized authenticity:
- **Curated Guides**: Designing proprietary, handwritten neighborhood maps showing hidden bakeries and galleries.
- **Exclusive Partnerships**: Collaborating with local historians to offer private after-hours museum access for hotel guests.
- **Welcome Rituals**: Greeting arrivals with local tea infusions and regional delicacies instead of standard corporate water bottles.`,
        quiz: {
          question: 'How can boutique guest houses differentiate themselves from high-volume international hotels?',
          options: [
            'By mimicking large hotel protocols exactly.',
            'By offering highly personalized services, authentic local partnerships, and curated neighborhood experiences.',
            'By undercharging on all rooms.',
            'By avoiding online marketing.'
          ],
          correctAnswer: 1,
          explanation: 'Hyper-local storytelling and bespoke touchpoints create emotional value that standard corporate hotels cannot match.'
        }
      },
      {
        id: 'bgh-201-c10',
        title: 'Dynamic Direct-Booking Campaigns and OTA Commission Mitigation',
        duration: '1 hour',
        content: `Online Travel Agencies (OTAs) charge 15%-25% commission. Boutique operators must drive direct channels:
- **Best Rate Guarantees**: Promising free breakfast or late checkouts exclusively for bookings completed directly on the hotel website.
- **CRM Email Funnels**: Sending tailored returning-guest offers based on past stay logs.
- **Google Hotels Optimization**: Managing active pricing pins directly in mapping systems.`,
        quiz: {
          question: 'Why are direct bookings highly preferred over Online Travel Agency (OTA) bookings?',
          options: [
            'OTA bookings do not record the guest name.',
            'OTAs charge heavy commissions (15-25%), which eats into the boutique hotel\'s operating margins.',
            'OTAs do not support credit cards.',
            'Direct bookings are faster to clean.'
          ],
          correctAnswer: 1,
          explanation: 'Direct bookings eliminate third-party commission fees, preserving cash flow and establishing direct customer relationships.'
        }
      }
    ],
    quizzes: [
      {
        id: 'bgh-201-q3',
        question: 'What is a core component of boutique-level CRM profiling?',
        options: [
          'Tracking generic guest ages only.',
          'Recording highly specific guest preferences, hobbies, favorite drinks, allergies, and past interaction feedback.',
          'Publishing guest names to social media.',
          'Selling guest lists to local retailers.'
        ],
        correctAnswer: 1,
        explanation: 'Deep preference logs enable staff to surprise guests with personalized setups, cementing loyalty and drive referrals.'
      },
      {
        id: 'bgh-201-q4',
        question: 'Which marketing tool is highly effective for showing guest houses to digital travelers?',
        options: [
          'High-contrast professional photography, active Google Maps pins, and authentic guest review management.',
          'Using black-and-white drawings only.',
          'Listing rooms on radio shows.',
          'Stopping people on the street.'
        ],
        correctAnswer: 0,
        explanation: 'Visual quality on Google Maps and OTAs is the first impression for travelers looking for bespoke accommodation.'
      },
      {
        id: 'bgh-201-q5',
        question: 'Under boutique financial controls, what is the best strategy to handle low seasonal occupancy?',
        options: [
          'Dropping prices to rock-bottom, which harms brand prestige.',
          'Creating curated experience packages (e.g., wine tasting weekends, wellness retreats) to drive regional demand without devaluing the room rate.',
          'Closing the hotel for several months without notice.',
          'Stopping all property maintenance.'
        ],
        correctAnswer: 1,
        explanation: 'Value-add packaging attracts premium buyers during low season while protecting the hotel\'s long-term price positioning.'
      }
    ]
  },
  'cms-302': {
    chapters: [
      {
        id: 'cms-302-c9',
        title: 'Maritime Labor Convention (MLC) and Crew Welfare Standards',
        duration: '1 hour',
        content: `A cruise ship is a isolated floating city. Sustaining staff morale determines service outcomes:
- **MLC Compliance**: Monitoring strict work-to-rest hours (minimum 10 hours of rest in any 24-hour period).
- **Multi-Cultural Dining**: Providing diverse crew messes that cater to the culinary backgrounds of international crew members.
- **Mental Health & Recreation**: Operating active crew gyms, social clubs, and internet systems to bridge shore communication.`,
        quiz: {
          question: 'What is the minimum rest period required for cruise ship crew members under the Maritime Labor Convention (MLC)?',
          options: [
            '4 hours of rest per day.',
            '6 hours of rest per day.',
            '10 hours of rest in any 24-hour period.',
            'Rest is only required at ports of call.'
          ],
          correctAnswer: 2,
          explanation: 'The MLC mandates at least 10 hours of rest in 24 hours to prevent fatigue-related marine and service accidents.'
        }
      },
      {
        id: 'cms-302-c10',
        title: 'Off-Shore Expedition Planning and Port-of-Call Guest Excursion Safety',
        duration: '1 hour',
        content: `Coordinating port excursions requires seamless logistics and strict safety standards:
- **Tender Boat Management**: Safely ferrying guests from deep anchorage to small municipal docks using high-integrity tenders.
- **All-Aboard Cues**: Communicating strict depart times to guests and managing backup transport for stranded travelers.
- **Local Vendor Vetting**: Verifying insurance, safety gear, and vehicle certificates of shore tour operators.`,
        quiz: {
          question: 'What is the primary objective when vetting local shore excursion operators?',
          options: [
            'Finding the operator with the cheapest price.',
            'Verifying robust liability insurance, strict equipment safety checks, and emergency response capabilities.',
            'Selecting companies that do not speak English.',
            'Ensuring the tour lasts over 12 hours.'
          ],
          correctAnswer: 1,
          explanation: 'The cruise line must guarantee guest safety on land. Vetting prevents legal liability and protects guest well-being.'
        }
      }
    ],
    quizzes: [
      {
        id: 'cms-302-q3',
        question: 'When must the mandatory passenger safety Muster Drill be conducted on a cruise ship?',
        options: [
          'Within 48 hours of sailing.',
          'Prior to the vessel departing the initial port of embarkation.',
          'At the first port of call.',
          'Only during rough sea conditions.'
        ],
        correctAnswer: 1,
        explanation: 'International maritime law (SOLAS) requires safety briefings before departure so all passengers know their emergency muster stations.'
      },
      {
        id: 'cms-302-q4',
        question: 'Under cruise sanitation standards, what is the primary protocol to stop the spread of norovirus onboard?',
        options: [
          'Spray rooms with perfume.',
          'Enforce strict passenger hand-sanitizer stations, isolate symptomatic guests in cabins, and perform deep sanitization of handrails using hospital-grade disinfectants.',
          'Serve only cold salads.',
          'Ask passengers to wear masks at all times.'
        ],
        correctAnswer: 1,
        explanation: 'Norovirus is highly contagious in closed environments. Active hand hygiene and isolation stop viral outbreaks.'
      },
      {
        id: 'cms-302-q5',
        question: 'What does "Tendering" mean in cruise ship operations?',
        options: [
          'Cooking meats until they are tender.',
          'The process of using small boats to transport passengers from a ship anchored in deep water to the shore.',
          'Negotiating contracts with local port authorities.',
          'Refunding tickets to unsatisfied guests.'
        ],
        correctAnswer: 1,
        explanation: 'When ports lack deep docks, tender boats ferry guests back and forth from the ship\'s anchor spot.'
      }
    ]
  },
  'trm-202': {
    chapters: [
      {
        id: 'trm-202-c9',
        title: 'Intangible Cultural Heritage Preservation and Folk Art Support',
        duration: '1 hour',
        content: `True heritage tourism preserves living human traditions alongside physical ruins:
- **Supporting Living Artists**: Creating dedicated workshops in resorts where local weavers and potters sell direct without middleman cuts.
- **Ethical Performance Curation**: Staging cultural dances that respect traditional protocols, ensuring appropriate payment is made to tribal elders.
- **Interactive Storytelling**: Training guides to communicate oral histories and linguistic terms rather than simple dates.`,
        quiz: {
          question: 'What is an example of "Intangible Cultural Heritage" in sustainable tourism?',
          options: [
            'A physical stone cathedral.',
            'An archeological pot.',
            'Traditional songs, oral storytelling, dances, and artisanal craft-making techniques.',
            'A hotel room layout.'
          ],
          correctAnswer: 2,
          explanation: 'Intangible heritage comprises living traditions and practices passed down generations, representing the spirit of the community.'
        }
      },
      {
        id: 'trm-202-c10',
        title: 'UNESCO Site Compliance and Carrying Capacity Flow Management',
        duration: '1 hour',
        content: `Operating tours at World Heritage Sites requires compliance with global conservation bodies:
- **Boardwalk Infrastructure**: Restricting tourists to elevated wooden boardwalks to prevent soil compaction and root damage.
- **Time-Slotted Entry**: Capping daily visitor numbers and using staggered entry slots to distribute crowd density evenly.
- **Low-Impact Lighting**: Utilizing cool-spectrum LED lamps in cave sites to stop moss growth on ancient fresco paintings.`,
        quiz: {
          question: 'Why do heritage managers use time-slotted ticket entries for sensitive ancient ruins?',
          options: [
            'To charge higher prices during busy times.',
            'To control visitor flow density, preventing structural strain, and ensuring a calm, high-quality viewing experience.',
            'To close the site earlier.',
            'To make ticketing paperwork more complicated.'
          ],
          correctAnswer: 1,
          explanation: 'Staggered entries limit the physical volume of people in fragile historical sites, preserving the monument and improving guest appreciation.'
        }
      }
    ],
    quizzes: [
      {
        id: 'trm-202-q3',
        question: 'How should tourism operators handle revenue splits when running cultural tours inside indigenous territories?',
        options: [
          'Keep 100% of profits for the corporate office.',
          'Ensure a fair, contractually agreed percentage of direct revenue goes to local councils and community development projects.',
          'Pay local communities with imported corporate t-shirts.',
          'Avoid paying taxes by using cash.'
        ],
        correctAnswer: 1,
        explanation: 'Ethical heritage tourism requires that local hosts benefit financially, supporting cultural preservation and community self-determination.'
      },
      {
        id: 'trm-202-q4',
        question: 'Why is camera flash photography banned in many ancient tombs and art galleries?',
        options: [
          'It distracts the security guards.',
          'Intense light energy over time degrades historic pigments, fading irreplaceable artwork and frescoes.',
          'It uses too much electricity.',
          'It is considered impolite to the paintings.'
        ],
        correctAnswer: 1,
        explanation: 'UV and visible light from flashes trigger photochemical reactions that fade delicate dyes and paint bindings.'
      },
      {
        id: 'trm-202-q5',
        question: 'Which of the following is a primary threat of overtourism at delicate historical monuments?',
        options: [
          'Fewer souvenir sales.',
          'Soil compaction, structural wear from physical touch, vandalism, and loss of local spiritual significance.',
          'An increase in nearby hotel ratings.',
          'Faster local transportation.'
        ],
        correctAnswer: 1,
        explanation: 'Unregulated crowds physically degrade fragile stone surfaces, compact protective soils, and alienate local residents.'
      }
    ]
  },
  'ebc-401': {
    chapters: [
      {
        id: 'ebc-401-c9',
        title: 'Elite Closet Inventory Systems and Haute Couture Label Care',
        duration: '1 hour',
        content: `Managing a VIP wardrobe requires extreme care and material expertise:
- **Fabric Identification**: Knowing specific washing constraints of delicate fabrics (e.g. Mulberry Silk, Vicuña wool, Cashmere, and Linen).
- **Digital Cataloging**: photographing wardrobe items and organizing outfits in custom inventory software for the guest's iPad review.
- **Packing Excellence**: Wrapping button rows in acid-free tissue paper and packing bespoke suits flat in breathable fabric bags.`,
        quiz: {
          question: 'What is a critical precaution when packing vicuña or high-grade cashmere wool knitwear?',
          options: [
            'Hanging them tightly on wire hangers.',
            'Folding them carefully using acid-free tissue paper sheets to prevent fiber friction and piling, and avoiding heavy weight on top.',
            'Washing them in standard washing machines.',
            'Ironing them on maximum heat.'
          ],
          correctAnswer: 1,
          explanation: 'Fine knitwear collapses and stretches on hangers. Folding with tissue preserves the delicate fibers and shape.'
        }
      },
      {
        id: 'ebc-401-c10',
        title: 'Mediation and Conflict Resolution in Multi-National Staff Environments',
        duration: '1 hour',
        content: `Butlers often act as chief coordinators between different private staff members:
- **Neutral Ground Mediation**: Settling operational friction between private security details, yacht crews, and estate chefs.
- **Role Boundary Reinforcement**: Writing clear daily duty charts to eliminate task confusion.
- **Calm Leadership**: Maintaining a quiet, composed demeanor in high-pressure environments, setting the standard for the entire household.`,
        quiz: {
          question: 'What is the correct butler approach to resolving friction between the kitchen staff and private estate security?',
          options: [
            'Taking a side immediately to establish dominance.',
            'Convening a private meeting to review operational roles, aligning schedule demands, and reinforcing the shared goal of VIP satisfaction.',
            'Reporting the security team to the police.',
            'Ignoring the dispute and letting them fight.'
          ],
          correctAnswer: 1,
          explanation: 'A professional butler acts as a neutral coordinator, solving staff friction behind the scenes to keep the residence running smoothly.'
        }
      }
    ],
    quizzes: [
      {
        id: 'ebc-401-q3',
        question: 'What type of hanger is recommended for keeping structured wool suit coats in pristine shape?',
        options: [
          'A thin wire hanger from dry cleaners.',
          'A wide, contoured wooden hanger that supports the natural shoulder shape of the jacket.',
          'A plastic hanger with clips.',
          'Wool jackets should never be placed on hangers.'
        ],
        correctAnswer: 1,
        explanation: 'Wide, contoured wooden hangers support the padded shoulders of a coat, maintaining its structure and drape.'
      },
      {
        id: 'ebc-401-q4',
        question: 'What is a critical rule when handling a guest\'s personal passport or luxury jewelry pouch during packing?',
        options: [
          'Placing them in the main suitcase under heavy items.',
          'Placing them directly in the room safe or handing them to the guest immediately, never packing them in checked luggage without explicit instruction.',
          'Letting the luggage carriers transport them separately.',
          'Leaving them on the desk.'
        ],
        correctAnswer: 1,
        explanation: 'High-value items, cash, passports, and essential travel documents must stay under direct guest control or secured safes, never packed in standard checked bags.'
      },
      {
        id: 'ebc-401-q5',
        question: 'Which term describes a private airport terminal serving VIP and charter aviation?',
        options: [
          'DMO',
          'FBO (Fixed-Base Operator)',
          'ATC',
          'VBO'
        ],
        correctAnswer: 1,
        explanation: 'Fixed-Base Operators (FBOs) are private terminals that offer private check-ins, tarmac security access, and flight crew coordination.'
      }
    ]
  },
  'fpp-101': {
    chapters: [
      {
        id: 'fpp-101-c3',
        title: 'Industrial Kitchen Flow & Hazard Prevention',
        duration: '1 hour',
        content: `Commercial kitchens require efficient physical layouts to prevent accidents:
- **Workstations Separation**: Keeping raw meats, pastries, and plating lines completely separated to avoid cross-contamination.
- **Proper Storage Layout (FIFO)**: Placing seafood on bottom shelves to prevent juices dripping onto pastry preps.
- **Slippery Floor Hazards**: Using heavy-duty grease mats and logging cleaning sweeps every hour.`,
        quiz: {
          question: 'Where should raw seafood be stored in a commercial walk-in refrigerator?',
          options: [
            'On the very top shelf above ready-to-eat pastries.',
            'On the bottom shelf below ready-to-eat foods to prevent juices from dripping and contaminating other products.',
            'Directly next to fresh salads.',
            'In open bowls on any shelf.'
          ],
          correctAnswer: 1,
          explanation: 'Raw seafood and poultry must be kept on bottom shelves so any accidental drips cannot land on items that will not be cooked.'
        }
      },
      {
        id: 'fpp-101-c4',
        title: 'Stock and Sauce Foundations: Saucier Mastery',
        duration: '1 hour',
        content: `Stocks are the foundations of classical cuisine. Saucier mastery requires precision:
- **The Five Mother Sauces**: Béchamel, Velouté, Espagnole, Tomato, and Hollandaise.
- **Roux Ratios**: Mixing equal parts flour and butter by weight, cooked to white, blond, or brown stages.
- **Simmering Protocols**: Never boiling stocks, as violent boiling emulsifies fats into the liquid, turning it muddy.`,
        quiz: {
          question: 'Which of the following is NOT one of the five French classical Mother Sauces?',
          options: [
            'Béchamel',
            'Hollandaise',
            'Bolognese',
            'Espagnole'
          ],
          correctAnswer: 2,
          explanation: 'Bolognese is a rich meat sauce, not one of the five classical French mother sauces from which secondary sauces are derived.'
        }
      },
      {
        id: 'fpp-101-c5',
        title: 'Meat & Poultry Fabrication and Portion Standards',
        duration: '1 hour',
        content: `Fabricating meats in-house cuts ingredient costs drastically:
- **Silver Skin Removal**: Trimming tough, fibrous connective tissue off beef tenderloins.
- **Poultry Deboning**: Scraping bones cleanly to isolate breast and thigh meat with zero wastage.
- **Portion Scales**: Weight-testing every steak to ensure exactly 200g portion cuts, maintaining food cost controls.`,
        quiz: {
          question: 'What is silver skin on meats, and how is it handled during prep?',
          options: [
            'A type of edible spice.',
            'A tough, silvery connective tissue that must be completely trimmed off because it does not tenderize when cooked.',
            'A marinade used to preserve steak.',
            'A silver foil wrap.'
          ],
          correctAnswer: 1,
          explanation: 'Silver skin is composed of elastin, a protein that stays tough and chewy even when cooked. It must be sliced off with a sharp knife.'
        }
      },
      {
        id: 'fpp-101-c6',
        title: 'Seafood Sourcing, Cleaning, and Storage',
        duration: '1 hour',
        content: `Fresh seafood spoils rapidly. Proper sourcing and handling are critical:
- **Freshness Indicators**: Clear, bulging eyes, bright red gills, firm flesh that springs back, and a mild ocean smell.
- **Ice Storage**: Laying whole fish flat on a bed of crushed ice with drainage holes underneath.
- **Shellfish Safety**: Storing live mussels and oysters in breathable mesh bags, discarding any that remain open when tapped.`,
        quiz: {
          question: 'What is the correct indicator that a whole fresh fish is high quality?',
          options: [
            'Sunken, cloudy eyes and soft flesh.',
            'Clear, bulging eyes, bright red gills, and firm, springy flesh.',
            'A strong sour smell.',
            'Grey gills and bruised skin.'
          ],
          correctAnswer: 1,
          explanation: 'Bulging clear eyes and red gills are signs of fresh fish. Cloudiness indicates age and bacterial decay.'
        }
      },
      {
        id: 'fpp-101-c7',
        title: 'Vegetable Cookery & Retention of Nutrients',
        duration: '1 hour',
        content: `Preserving texture and color in vegetables requires exact thermal timing:
- **Blanching**: Cooking green vegetables in boiling salted water for 1-2 minutes, then shocking them in ice water to stop cooking and lock in chlorophyll.
- **Acid Reaction**: Adding lemon juice or vinegar to red cabbage (anthocyanin) turns it bright magenta; adding baking soda turns green vegetables mushy.
- **Roasting**: Using high heat (200°C) to caramelize natural sugars, creating sweet, charred notes.`,
        quiz: {
          question: 'Why are green vegetables plunged into ice water immediately after boiling?',
          options: [
            'To clean off any remaining dirt.',
            'To shock them, stopping the cooking process instantly and preserving their bright green color and crisp texture.',
            'To make them taste salty.',
            'To reduce their weight.'
          ],
          correctAnswer: 1,
          explanation: 'Shocking in ice water sets the chlorophyll, keeping the vegetables bright green and preventing them from turning mushy.'
        }
      },
      {
        id: 'fpp-101-c8',
        title: 'Baking and Pastry Basics: The Pastry Station',
        duration: '1 hour',
        content: `Baking is a science of precise weight ratios, not visual estimates:
- **Flour Gluten**: Using high-protein bread flour for structure and low-protein cake flour for delicate crumbs.
- **Yeast Activation**: Keeping liquids below 43°C (110°F) to avoid killing active yeast cells.
- **Creaming Method**: Whipping softened butter and sugar to incorporate air pockets, ensuring fluffy cake batters.`,
        quiz: {
          question: 'What occurs if yeast is mixed into water heated to 60°C (140°F)?',
          options: [
            'The yeast multiplies twice as fast.',
            'The yeast cells die, preventing fermentation and leaving the dough dense and flat.',
            'The dough turns bright green.',
            'The flour cooks immediately.'
          ],
          correctAnswer: 1,
          explanation: 'Yeast is a living fungus. Temperatures above 50°C destroy yeast cells, stopping any leavening action.'
        }
      },
      {
        id: 'fpp-101-c9',
        title: 'Plating Architecture & Visual Design Rules',
        duration: '1 hour',
        content: `Visual style sets expectations before the first bite:
- **The Clock Method**: Placing proteins at 6 o'clock, starches at 10 o'clock, and vegetables at 2 o'clock on traditional plates.
- **Focal Points**: Creating height by layering sliced meat over purees.
- **Rhythm & Color**: Balancing white space, contrasting colors, and avoiding inedible garnishes (e.g. raw parsley sprigs).`,
        quiz: {
          question: 'What is a key guideline of modern culinary plate presentation?',
          options: [
            'Piling as much food as possible in a flat layer.',
            'Ensuring every garnish on the plate is fully edible and serves to balance the dish\'s flavors and textures.',
            'Placing inedible plastic toys on the meat.',
            'Covering the plate completely in sauce.'
          ],
          correctAnswer: 1,
          explanation: 'Modern fine dining bans useless, inedible garnishes. Everything on the plate must be delicious and add to the dish.'
        }
      },
      {
        id: 'fpp-101-c10',
        title: 'High-Volume Banquet Production Lines',
        duration: '1 hour',
        content: `Serving 500 plates simultaneously requires precise operational pipelines:
- **Pre-Plating Cold Items**: Setting up cold salads and appetizers in walk-ins 2 hours prior.
- **The Assembly Line**: Designating specific staff to lay starch, meat, sauce, and garnish as plates move down the line.
- **Holding Cabinets**: Using heated, humidified holding carts (CVap) to keep entrees hot without drying out meat.`,
        quiz: {
          question: 'How do banquet kitchens keep hundreds of meat entrees hot and juicy during long service windows?',
          options: [
            'Leaving them on active stoves for hours.',
            'Using heated, humidified holding cabinets (CVap) that balance moisture and heat to prevent drying.',
            'Microwaving plates as they are ordered.',
            'Serving the food cold and letting the guest warm it.'
          ],
          correctAnswer: 1,
          explanation: 'Humidified holding cabinets keep food hot while stopping moisture evaporation, keeping meats perfectly juicy.'
        }
      }
    ],
    quizzes: [
      {
        id: 'fpp-101-q2',
        question: 'Under HACCP standards, what is the temperature range of the "Danger Zone" where bacteria replicate fastest?',
        options: [
          '-18°C to 0°C (0°F to 32°F)',
          '4°C to 60°C (40°F to 140°F)',
          '65°C to 100°C (149°F to 212°F)',
          'Any temperature above room temp.'
        ],
        correctAnswer: 1,
        explanation: 'Pathogens reproduce rapidly between 4°C and 60°C. Perishable foods must not stay in this zone for more than 2 hours (or 4 hours maximum before discard).'
      },
      {
        id: 'fpp-101-q3',
        question: 'Which raw ingredient requires the highest internal temperature to be safe under HACCP?',
        options: [
          'Beef steak (medium-rare)',
          'Raw salmon fillets',
          'Raw poultry (chicken or turkey)',
          'Pork chops'
        ],
        correctAnswer: 2,
        explanation: 'Poultry requires cooking to 74°C (165°F) because Salmonella bacteria are highly heat-resistant compared to beef or seafood pathogens.'
      },
      {
        id: 'fpp-101-q4',
        question: 'What is the standard ratio of ingredients by weight for a classical Mirepoix?',
        options: [
          '50% onions, 25% carrots, 25% celery',
          '33% onions, 33% garlic, 33% carrots',
          '50% carrots, 50% celery',
          '10% onions, 90% cabbage'
        ],
        correctAnswer: 0,
        explanation: 'A classical Mirepoix is composed of 2 parts onion, 1 part carrot, and 1 part celery by weight, serving as the aromatic base for French stocks.'
      },
      {
        id: 'fpp-101-q5',
        question: 'What does it mean to "emulsify" a sauce?',
        options: [
          'To boil it until it reduces to half its volume.',
          'To bind two naturally un-mixable liquids (like oil and water) into a uniform, stable mixture.',
          'To strain out all solid vegetables.',
          'To burn the butter slightly.'
        ],
        correctAnswer: 1,
        explanation: 'Emulsification binds fats and water together, using an emulsifier (like egg yolks in Hollandaise or lecithin) and active whisking.'
      }
    ]
  },
  'cat-202': {
    chapters: [
      {
        id: 'cat-202-c3',
        title: 'High-Volume Production Planning & Prep Lists',
        duration: '1 hour',
        content: `Catering operations succeed or fail in the prep stage:
- **The Master Prep List**: Breaking down prep tasks chronologically starting 3 days before the event (D-3, D-2, D-1).
- **Batch Cooking Protocols**: Prepping foods in small, timed batches rather than one massive vat to ensure quality consistency.
- **Yield Calculations**: Accounting for skin, bone, and cooking weight loss so portion sizes stay consistent.`,
        quiz: {
          question: 'How do professional caterers prevent food quality loss when preparing for large crowds?',
          options: [
            'Cooking all food 3 days in advance and leaving it on the counter.',
            'Batch cooking: preparing foods in small, staggered, timed batches to maintain fresh texture and heat.',
            'Using microwave packets.',
            'Pouring water over old food.'
          ],
          correctAnswer: 1,
          explanation: 'Batch cooking ensures that food served at the end of a banquet is just as fresh as food served at the start.'
        }
      },
      {
        id: 'cat-202-c4',
        title: 'Logistics of Mobile Kitchens & Off-Site Catering',
        duration: '1 hour',
        content: `Catering in remote tents or fields requires military-grade planning:
- **Utility Requirements**: Securing high-wattage generators and clean water lines.
- **Thermal Transport**: Using insulated cabinets (Cambros) to transport hot pans safely across long distances.
- **Safety Permits**: Coordinating with municipal inspectors to secure temporary gas and fire permits.`,
        quiz: {
          question: 'What is a "Cambro" in the professional catering industry?',
          options: [
            'A type of camera used to document food plating.',
            'A heavily insulated cabinet or carrier used to transport hot or cold food pans safely at safe temperatures.',
            'A recipe database.',
            'A chef\'s knife sharpener.'
          ],
          correctAnswer: 1,
          explanation: 'Insulated food carriers (Cambros) preserve hot or cold temperatures for hours without electrical hookups.'
        }
      },
      {
        id: 'cat-202-c5',
        title: 'Cocktail Reception & Hors d\'Oeuvre Timing',
        duration: '1 hour',
        content: `Passed hors d'oeuvres set the first impression at events:
- **Portion Guidelines**: Planning 5-6 pieces per guest for an hour-long reception before dinner.
- **Ergonomic Trays**: Keeping tray weights under 5kg to prevent server fatigue.
- **Bite-Sized Design**: Designing hors d'oeuvres to be eaten in exactly one bite without crumbly pastry or messy drips.`,
        quiz: {
          question: 'What is the recommended number of passed hors d\'oeuvres per guest for a 1-hour pre-dinner cocktail reception?',
          options: [
            '1 piece',
            '5 to 6 pieces',
            '15 pieces',
            'Caterers should not offer pre-dinner food.'
          ],
          correctAnswer: 1,
          explanation: '5 to 6 pieces per hour keep guests satisfied without overfilling them before the main dinner courses.'
        }
      },
      {
        id: 'cat-202-c6',
        title: 'Allergen Control & Alternative Menu Design',
        duration: '1 hour',
        content: `Managing food restrictions is a major liability in high-volume events:
- **Allergen Separation**: Preparing allergy-free plates in a sanitized zone before standard prep starts.
- **Menu Labeling**: Clearly displaying allergen icons (Gluten-Free, Nut-Free, Vegan) on all buffet tags.
- **Staff Briefings**: Ensuring all floor servers can name the ingredients of every passed item.`,
        quiz: {
          question: 'When should alternative allergy-free meals be prepared in a catering kitchen?',
          options: [
            'At the very end of service using leftover sauces.',
            'First, in a fully sanitized and isolated workspace, to completely eliminate cross-contact with allergens.',
            'Directly next to active flour-dusty pastry lines.',
            'At the venue table.'
          ],
          correctAnswer: 1,
          explanation: 'Prepping allergen-safe plates first in a clean, dedicated zone prevents airborne flour or residue cross-contact.'
        }
      },
      {
        id: 'cat-202-c7',
        title: 'Plate-Up Assembly & Front-of-House Coordination',
        duration: '1 hour',
        content: `The "Plate-Up" is the peak-pressure moment of a seated dinner:
- **The Expediter Role**: Orchestrating plate placement, wiping rims, and releasing waiters to specific tables.
- **Synchronized Service**: Training wait teams to place plates for an entire table in a single synchronized movement.
- **De-Clearing Rules**: Removing plates only after all guests at a table have finished their courses.`,
        quiz: {
          question: 'Who is responsible for orchestrating plate assembly, wiping plate rims, and coordinating waiter trays during plate-up?',
          options: [
            'The dishwasher.',
            'The Expediter (Pass Controller).',
            'The client.',
            'The front door host.'
          ],
          correctAnswer: 1,
          explanation: 'The expediter controls the flow of plates from the kitchen assembly line to wait staff, maintaining presentation quality.'
        }
      },
      {
        id: 'cat-202-c8',
        title: 'Liquor, Wine & Beverage Catering Logistics',
        duration: '1 hour',
        content: `Managing beverage bars requires careful stock tallies:
- **Consumption Formula**: Planning 1 drink per guest per hour of the event.
- **Stock Consignment**: Securing agreements with suppliers to return unopened, undamaged liquor crates for refunds.
- **Glassware Allocation**: Ordering 1.5 glasses of each style per guest to account for misplaced cups.`,
        quiz: {
          question: 'Why do catering managers order 1.5 to 2 times the number of glasses relative to the guest count?',
          options: [
            'To replace glasses that guests break on purpose.',
            'To account for misplaced glasses as guests move around cocktail zones, avoiding glass shortages.',
            'To pack the tables tighter.',
            'To clean them less frequently.'
          ],
          correctAnswer: 1,
          explanation: 'Guests frequently set down glasses and take fresh ones, which requires a stock buffer to avoid running dry.'
        }
      },
      {
        id: 'cat-202-c9',
        title: 'Waste Reduction & Sustainable Banqueting',
        duration: '1 hour',
        content: `Buffets create huge volumes of organic waste. Mitigation steps:
- **Composting Partnerships**: Coordinating with local farms to redirect food scraps.
- **Donation Protocol**: Coordinating with food banks to donate unserved, temperature-safe banquet pans.
- **Zero-Waste Materials**: Eliminating plastic cups and toothpicks, substituting them with washable silver and bamboo picks.`,
        quiz: {
          question: 'What is the correct protocol for donating leftover banquet food to local charities?',
          options: [
            'Donating any half-eaten buffet plates.',
            'Donating only untouched, unserved pans that have been stored strictly under continuous refrigeration or hot-holding.',
            'Leaving food out overnight and donating it cold.',
            'No food can ever be donated.'
          ],
          correctAnswer: 1,
          explanation: 'Donating untouched food that was held in safe temperature zones avoids liability and supports local community needs.'
        }
      },
      {
        id: 'cat-202-c10',
        title: 'Post-Event Breakdown & Sanitation Audits',
        duration: '1 hour',
        content: `A clean teardown protects the venue relationship:
- **Sorting Stations**: Setting up distinct bins for compost, recycling, trash, and linens near the dish station.
- **Linen Controls**: Shaking and folding tablecloths to prevent damp mold growth and separate silver forks wrapped inside.
- **Venue Inspection**: Doing a joint walk-through with the venue manager to confirm zero damage and sign-off on deposits.`,
        quiz: {
          question: 'Why should tablecloths be shaken and inspected before packing into laundry bags?',
          options: [
            'To see if they are still damp.',
            'To recover stray silverware, napkins, or trash wrapped inside, protecting laundry machines and cutlery assets.',
            'To measure their dimensions.',
            'To wash them by hand immediately.'
          ],
          correctAnswer: 1,
          explanation: 'Guests often fold silverware or trash into linens. Finding these beforehand prevents damage to expensive laundry systems.'
        }
      }
    ],
    quizzes: [
      {
        id: 'cat-202-q2',
        question: 'Under banquet costing, if ingredients cost $4.50 per guest and you target a 30% food cost, what is the minimum price you must bill the client per head?',
        options: [
          '$9.00',
          '$13.50',
          '$15.00',
          '$20.00'
        ],
        correctAnswer: 2,
        explanation: 'Price = Cost / Cost% = $4.50 / 0.30 = $15.00. This ensures the target margin is hit.'
      },
      {
        id: 'cat-202-q3',
        question: 'What is the standard holding temperature for hot buffet chafing dishes to prevent bacterial growth?',
        options: [
          'Above 30°C (86°F)',
          'Above 60°C (140°F)',
          'Exactly 100°C (212°F)',
          'Under 4°C (40°F)'
        ],
        correctAnswer: 1,
        explanation: 'Temperatures above 60°C (140°F) halt bacterial multiplication, keeping buffet foods safe for serving.'
      },
      {
        id: 'cat-202-q4',
        question: 'What is the primary danger when hot fresh food is poured directly on top of old leftover food on a buffet line?',
        options: [
          'The food looks messy.',
          'Bacterial cross-contamination from old food that may have sat in the danger zone is introduced to the fresh batch.',
          'The fresh food cools down.',
          'The pans get too heavy.'
        ],
        correctAnswer: 1,
        explanation: 'Pouring fresh food over old mixes older, potentially degraded items with fresh ones, creating sanitation risks.'
      },
      {
        id: 'cat-202-q5',
        question: 'Which tool is essential for off-site catering logistics to maintain temperature control during transport?',
        options: [
          'A standard wooden tray.',
          'An insulated hot/cold transport cabinet (e.g. Cambro).',
          'A stainless steel baking tray.',
          'An open plastic basket.'
        ],
        correctAnswer: 1,
        explanation: 'Insulated carriers prevent heat exchange, keeping foods in safe temperature zones during long road trips.'
      }
    ]
  },
  'evm-303': {
    chapters: [
      {
        id: 'evm-303-c3',
        title: 'Vendor Contract Negotiations & SLA Drafting',
        duration: '1 hour',
        content: `Securing reliable suppliers is key to event success:
- **Service Level Agreements (SLAs)**: Stating exact arrival times, volume minimums, and penalty clauses for late delivery.
- **Attrition Clauses**: Capping hotel room block cancellations without financial penalty.
- **Force Majeure**: Drafting legal clauses that excuse parties if wars, pandemics, or natural disasters force cancellations.`,
        quiz: {
          question: 'What does a "Force Majeure" clause cover in event vendor contracts?',
          options: [
            'Staff salaries during low season.',
            'Exemption from contract performance if unforeseen natural disasters, wars, or pandemics force cancellation.',
            'The color palette of the decor.',
            'The cost of food ingredients.'
          ],
          correctAnswer: 1,
          explanation: 'Force Majeure protects both planners and vendors from financial ruin if major, uncontrollable events stop the event.'
        }
      },
      {
        id: 'evm-303-c4',
        title: 'Risk Management, Permits & Liability Insurance',
        duration: '1 hour',
        content: `Protecting your business from claims requires rigorous legal steps:
- **General Liability Insurance**: Securing a minimum $1M policy to cover attendee injuries or property damage.
- **Noise & Alcohol Permits**: Submitting requests to local councils 60 days in advance of the event.
- **On-Site Safety Checks**: Documenting fire extinguisher locations and training team members on basic first-aid locations.`,
        quiz: {
          question: 'How far in advance should noise and alcohol permits typically be submitted to municipal councils?',
          options: [
            '1 day',
            '1 week',
            'At least 60 days',
            'After the event is over'
          ],
          correctAnswer: 2,
          explanation: 'Municipal permits take significant processing time. Submitting 60 days in advance prevents last-minute shut-downs.'
        }
      },
      {
        id: 'evm-303-c5',
        title: 'Event Theme Development & Spatial Layouts',
        duration: '1 hour',
        content: `Spatial design determines the atmosphere and guest flow:
- **The Mood Board**: Combining textures, colors, and lighting to create a cohesive theme (e.g. Vintage Hollywood, Modern Industrial).
- **Floor Plan Software**: Designing table locations, dance floors, and bar zones to prevent bottlenecks.
- **Symmetry & Balance**: Ensuring key structures (like stages or podiums) are aligned with main entry paths.`,
        quiz: {
          question: 'Why do event planners design floor plans with designated flow pathways around active bars?',
          options: [
            'To make the venue look larger.',
            'To prevent traffic jams and long bottlenecks as crowds gather to order drinks.',
            'To hide the emergency exits.',
            'To force guests to walk past tables.'
          ],
          correctAnswer: 1,
          explanation: 'Bars are major bottleneck points. Planning wide lanes around them maintains a comfortable, safe flow of guests.'
        }
      },
      {
        id: 'evm-303-c6',
        title: 'Audio-Visual Systems: Sound & Lighting Cues',
        duration: '1 hour',
        content: `Technical errors can break the emotional rhythm of an event:
- **The Tech Run**: Doing full audio checks to eliminate microphone feedback and test presentation slides.
- **Lighting Design**: Using warm uplighting on walls to create depth and spotlights on presenters.
- **Failsafe Equipment**: Having spare laptops, clickers, and backup microphones ready at the tech table.`,
        quiz: {
          question: 'What is the purpose of conducting a "Tech Run" before an event opening?',
          options: [
            'To practice speeches.',
            'To test audio volume, check slide dimensions, and eliminate microphone feedback before guests enter.',
            'To select dinner menus.',
            'To print guest badges.'
          ],
          correctAnswer: 1,
          explanation: 'A tech run identifies and fixes sound, video, and connection issues, ensuring a polished presentation.'
        }
      },
      {
        id: 'evm-303-c7',
        title: 'Seating Arrangements & Protocol Guidelines',
        duration: '1 hour',
        content: `Managing complex guest dynamics requires diplomatic skill:
- **Seating Charts**: Using digital programs to arrange tables, grouping compatible industries or social groups together.
- **Protocol Rules**: Placing VIP guests at tables nearest the main stage, with hosts facing the entry doors.
- **Escort Cards**: Setting up alphabetized desks to distribute table assignments smoothly.`,
        quiz: {
          question: 'Under traditional seating protocol, where should the VIP guests be seated?',
          options: [
            'Near the kitchen doors.',
            'At the tables closest to the main stage or head table.',
            'In the back corners of the room.',
            'Scattered randomly at the very back.'
          ],
          correctAnswer: 1,
          explanation: 'Placing VIPs closest to the stage shows respect and ensures they can hear and view presentations without strain.'
        }
      },
      {
        id: 'evm-303-c8',
        title: 'Event Sponsorships & Budget Management',
        duration: '1 hour',
        content: `Securing financial backing determines overall event scale:
- **Sponsorship Packages**: Designing Tiered structures (Gold, Silver, Bronze) offering logo space and stage mentions.
- **Budget Tracking**: Logging fixed costs (venue, production) and variable costs (catering, gift bags) on live sheets.
- **The Contingency Fund**: Reserving exactly 10% of the overall budget to cover unexpected last-minute expenses.`,
        quiz: {
          question: 'What percentage of the overall budget should be reserved in a contingency fund to cover unexpected expenses?',
          options: [
            '0%',
            '2%',
            '10%',
            '40%'
          ],
          correctAnswer: 2,
          explanation: 'A 10% contingency buffer keeps events solvent when shipping rates, decor adjustments, or guest counts change unexpectedly.'
        }
      },
      {
        id: 'evm-303-c9',
        title: 'Event Marketing, Registration & Badge Management',
        duration: '1 hour',
        content: `Sustaining registration momentum determines turnout metrics:
- **Early-Bird Tickets**: Creating timed pricing steps to drive early commitments.
- **Digital Registration (RFID)**: Using scan cards at check-in desks to print custom attendee badges instantly.
- **Attendee Communication**: Sending reminders detailing parking gates, dress codes, and event maps 48 hours prior.`,
        quiz: {
          question: 'What is a primary advantage of early-bird ticket pricing tiers?',
          options: [
            'They charge more money to loyal guests.',
            'They drive early registrations, improving cash flow and providing early estimates of attendee numbers.',
            'They eliminate the need for marketing.',
            'They print tickets faster.'
          ],
          correctAnswer: 1,
          explanation: 'Early-birds secure early financial commitments, which funds initial venue and vendor deposits.'
        }
      },
      {
        id: 'evm-303-c10',
        title: 'Post-Event Debriefing & Client Reporting',
        duration: '1 hour',
        content: `Polishing the closing stage secures future bookings:
- **The Debrief Meeting**: Gathering core team members to review operational highs, lows, and Run-of-Sheet slips.
- **Survey Feedback (NPS)**: Sending surveys to collect Net Promoter Scores from guests.
- **Financial Reconciliation**: Closing out purchase orders, paying vendor balances, and presenting final balance sheets to clients.`,
        quiz: {
          question: 'What metric is commonly calculated from attendee surveys to measure event loyalty?',
          options: [
            'Food cost %',
            'Net Promoter Score (NPS)',
            'ROI ratio',
            'Carrying capacity'
          ],
          correctAnswer: 1,
          explanation: 'NPS evaluates how likely guests are to recommend the event, serving as a key benchmark for future corporate events.'
        }
      }
    ],
    quizzes: [
      {
        id: 'evm-303-q2',
        question: 'What is the standard space allocation per person for a standing cocktail reception?',
        options: [
          '0.1 square meters',
          '0.5 to 0.75 square meters',
          '1.5 square meters',
          '3.0 square meters'
        ],
        correctAnswer: 1,
        explanation: 'Standing cocktail setups require less room than banquets, utilizing 0.5 to 0.75 square meters per guest safely.'
      },
      {
        id: 'evm-303-q3',
        question: 'Which clause in a hotel booking contract states the financial penalty if your event blocks fail to fill?',
        options: [
          'The Force Majeure clause',
          'The Attrition clause',
          'The Indemnification clause',
          'The Liability clause'
        ],
        correctAnswer: 1,
        explanation: 'Attrition clauses penalize planners if actual room use falls below a set percentage (e.g. 80%) of the initial room block.'
      },
      {
        id: 'evm-303-q4',
        question: 'Why do event managers conduct a "Tech Run" before doors open?',
        options: [
          'To test slide dimensions, adjust microphone volumes, and ensure zero feedback.',
          'To verify the food tastes good.',
          'To seat the guests in their chairs.',
          'To interview registration staff.'
        ],
        correctAnswer: 0,
        explanation: 'Tech runs catch AV bugs, screen sizing issues, and speaker volume levels before they can disrupt speakers on stage.'
      },
      {
        id: 'evm-303-q5',
        question: 'Under emergency rules, what is the mandatory requirement for all venue exit doors during an event?',
        options: [
          'They must be locked from the outside to prevent gatecrashers.',
          'They must remain unlocked, unblocked, and have illuminated exit signs clearly visible.',
          'They should be covered in decorative drapes.',
          'They can only be opened by security guards.'
        ],
        correctAnswer: 1,
        explanation: 'Fire codes dictate that all escape routes remain unblocked and unlocked from the inside, providing immediate egress in crises.'
      }
    ]
  },
  'bar-102': {
    chapters: [
      {
        id: 'bar-102-c3',
        title: 'Inventory Systems & Beverage Audits',
        duration: '1 hour',
        content: `Tracking assets prevents financial leakage at high-volume bars:
- **Weekly Bottle Weighing**: Weighing open bottles on digital scales to track actual liquor use.
- **Reconciliation**: Comparing ounces sold on POS reports against physical depletion figures.
- **The Par Stock Standard**: Establishing minimum bottle levels for each shift to trigger automatic restock orders.`,
        quiz: {
          question: 'How do professional bar managers track exactly how much liquor is poured from open bottles?',
          options: [
            'By guessing the bottle weight by hand.',
            'By weighing open bottles on precise digital scales and comparing usage to POS sales.',
            'By charging flat rates on all liquors.',
            'By counting the empty boxes.'
          ],
          correctAnswer: 1,
          explanation: 'Weighing open bottles converts volume directly to ounces, highlighting discrepancies in staff pours.'
        }
      },
      {
        id: 'bar-102-c4',
        title: 'Glassware Selection & Ice Architecture',
        duration: '1 hour',
        content: `Glassware and ice determine drink temperature and perception:
- **Tempered Glass**: Utilizing thick glassware that resists thermal shock and cracking under hot dish washes.
- **Ice Density**: Using dense, slow-melting clear ice blocks for lowball cocktails to avoid dilution.
- **Chilling Protocols**: Filling glasses with ice water while shaking drinks to chill the glass before serving.`,
        quiz: {
          question: 'Why is dense, clear ice preferred for premium whiskey and craft cocktails?',
          options: [
            'It is colder than cloudy ice.',
            'It has zero air bubbles, melting slowly and preventing dilution of the cocktail.',
            'It looks cheaper to buy.',
            'It floats better.'
          ],
          correctAnswer: 1,
          explanation: 'Dense, slow-melting ice blocks keep drinks cold without diluting the recipe, preserving premium flavor.'
        }
      },
      {
        id: 'bar-102-c5',
        title: 'The Art of Shaking, Stirring & Throwing',
        duration: '1 hour',
        content: `The chosen mixing technique depends on drink ingredients:
- **Shaking**: Shaking cocktails containing juice, egg whites, or cream with ice to aerate, emulsify, and chill.
- **Stirring**: Stirring spirits-only drinks (e.g. Negroni, Martini) to keep them clear and avoid aeration.
- **Throwing**: Cascading ingredients between cups to aerate delicate wines and vermouths without excessive dilution.`,
        quiz: {
          question: 'Which mixing method is correct for a classical Negroni or Manhattan?',
          options: [
            'Shaking violently in a metal tin.',
            'Stirring with ice in a mixing glass to maintain absolute clarity and silky texture.',
            'Blending in an electric mixer.',
            'Throwing over hot water.'
          ],
          correctAnswer: 1,
          explanation: 'Spirits-only cocktails are stirred rather than shaken to prevent cloudy aeration and preserve a heavy, luxurious texture.'
        }
      },
      {
        id: 'bar-102-c6',
        title: 'Syrups, Bitters & Garnish Chemistry',
        duration: '1 hour',
        content: `House-made ingredients set craft programs apart:
- **Simple Syrup Ratios**: Boiling equal parts sugar and water (1:1) or rich syrup (2:1) for mouthfeel.
- **Acid Adjustments**: Adding citric or malic acid powders to juices to maintain citrus profiles.
- **Garnish Aromatics**: Expressing citrus peels over glass rims to coat the surface with essential oils.`,
        quiz: {
          question: 'What is the physical goal of "expressing" a citrus peel over a finished cocktail?',
          options: [
            'To drop the peel inside the liquid.',
            'To spray the essential aromatic oils across the glass surface, enhancing the first aroma.',
            'To clean the glass rim.',
            'To add sour acidity to the drink.'
          ],
          correctAnswer: 1,
          explanation: 'Twisting the peel sprays natural oils over the glass, creating a strong citrus aroma before the guest takes a sip.'
        }
      },
      {
        id: 'bar-102-c7',
        title: 'Draft Beer Systems & Cellar Management',
        duration: '1 hour',
        content: `Maintaining draft lines ensures perfect pints and controls foam:
- **Gas Blend Ratios**: Using a mix of CO2 and Nitrogen to push beers without over-carbonation.
- **Line Cleaning**: Flushing beer lines with caustic solution every 14 days to eliminate wild yeast and mold.
- **Temperature Checks**: Storing kegs in walk-ins at 2°C - 4°C (35°F - 38°F) to stop excessive fobbing (foaming).`,
        quiz: {
          question: 'What is the main cause of excessive draft beer foaming (fobbing) at the tap?',
          options: [
            'The beer has been aged too long.',
            'The keg storage room or draft lines are too warm, releasing CO2 gas inside the line.',
            'Using the wrong glass shape.',
            'Low nitrogen levels.'
          ],
          correctAnswer: 1,
          explanation: 'Draft systems need stable, cold temperatures. If temperatures rise, gas escapes solution, creating foam.'
        }
      },
      {
        id: 'bar-102-c8',
        title: 'Wine by the Glass Preservation Systems',
        duration: '1 hour',
        content: `Preventing wine spoilage maximizes glass profit margins:
- **Argon Gas Preservation**: Injecting dense argon gas to displace oxygen inside open bottles, stopping oxidation.
- **Vacuum Seals**: Extracting air from bottles to extend wine lifespan by 3 days.
- **Temperature Separation**: Chilling whites to 8°C (46°F) and keeping reds at 16°C (60°F).`,
        quiz: {
          question: 'Why is argon gas used in professional wine preservation systems?',
          options: [
            'It carbonates the wine.',
            'It is heavier than oxygen, creating a protective barrier that stops oxidation in open bottles.',
            'It alters the wine color.',
            'It cleans the bottle neck.'
          ],
          correctAnswer: 1,
          explanation: 'Argon is inert and heavier than air. It settles over the wine surface, shielding it from oxygen spoilage.'
        }
      },
      {
        id: 'bar-102-c9',
        title: 'Bar Workspace Ergonomics & Flow Speed',
        duration: '1 hour',
        content: `Ergonomics speed up drink output during busy shifts:
- **The Pivot Point**: Placing ice, jiggers, tins, and wells in a half-circle around the bartender, avoiding extra steps.
- **Double Shaking**: Training bartenders to shake two tins simultaneously to cut order wait times.
- **Daily Cleaning Schedules**: Scrubbing wells and cleaning speed rails to keep surfaces free of sugary syrups.`,
        quiz: {
          question: 'What is "The Pivot Point" in ergonomic bar layout designs?',
          options: [
            'The spot where customers stand.',
            'The central station setup that lets bartenders reach ice, spirits, and tools without taking a step.',
            'The cash register table.',
            'The door leading to the walk-in.'
          ],
          correctAnswer: 1,
          explanation: 'Pivot layouts place tools in a 180-degree arch around the bartender, reducing movement and speed.'
        }
      },
      {
        id: 'bar-102-c10',
        title: 'Responsible Beverage Service & De-Escalation',
        duration: '1 hour',
        content: `Bartenders are the front-line gatekeepers of guest safety:
- **Identifying Limits**: Monitoring slurred speech, heavy eyes, and balance issues.
- **Refusal Procedures**: Communicating drink refusals calmly, pointing to licensing laws, and offering water or food.
- **Safe Transport**: Coordinating with valet or taxi apps to ensure intoxicated guests depart safely.`,
        quiz: {
          question: 'How should a bartender deliver a drink refusal to an intoxicated customer?',
          options: [
            'Announcing the refusal loudly so other guests hear.',
            'Politely and firmly, explaining the refusal quietly, offering a non-alcoholic drink, and coordinating safe transport.',
            'Threatening them with security immediately.',
            'Serving them watered-down liquor.'
          ],
          correctAnswer: 1,
          explanation: 'Refusing service quietly and respectfully prevents escalation, protecting guest safety and hotel licensing standards.'
        }
      }
    ],
    quizzes: [
      {
        id: 'bar-102-q2',
        question: 'What is the correct pour cost percentage target range for a standard profitable bar program?',
        options: [
          '5% to 10%',
          '18% to 22%',
          '35% to 45%',
          '50% to 60%'
        ],
        correctAnswer: 1,
        explanation: 'Liquor programs target 18% to 22% pour costs, which provides excellent profit margins to cover overhead costs.'
      },
      {
        id: 'bar-102-q3',
        question: 'Which tool is absolutely mandatory for bartenders to use to prevent portion creep and protect pour cost margins?',
        options: [
          'A metal bar spoon',
          'A calibrated jigger',
          'A pouring cork',
          'A standard wine glass'
        ],
        correctAnswer: 1,
        explanation: 'Jiggers ensure exact, consistent ounces are poured, stopping over-pours and preserving standard recipes.'
      },
      {
        id: 'bar-102-q4',
        question: 'Why should spirits-only cocktails like Martinis be stirred instead of shaken?',
        options: [
          'Shaking makes the spirits too cold.',
          'Stirring maintains absolute clarity and prevents cloudiness and air-bubble dilution.',
          'Stirring is faster to perform.',
          'Shaking damages the glass.'
        ],
        correctAnswer: 1,
        explanation: 'Shaking spirits-only drinks injects air bubbles, clouding the liquid and diluting the recipe too quickly.'
      },
      {
        id: 'bar-102-q5',
        question: 'Under licensing laws, what is the direct risk to a bar if they continue serving alcohol to a visibly intoxicated customer?',
        options: [
          'Fewer tips from other customers.',
          'Severe financial fines, suspension of the alcohol operating license, and legal liability for any accidents.',
          'Slower service speed.',
          'Higher drink costs.'
        ],
        correctAnswer: 1,
        explanation: 'Responsible Service of Alcohol (RSA) laws penalize venues and staff members for serving intoxicated guests, risking license bans.'
      }
    ]
  }
};

interface QuizTemplate {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// Generate highly tailored, chapter-specific multiple choice questions dynamically
function generateQuizzesForChapter(ch: Chapter, category: string, chIdx: number): QuizQuestion[] {
  const list: QuizQuestion[] = [];
  
  // 1. First question is always the chapter's core question if statically defined
  if (ch.quiz) {
    list.push({
      id: `${ch.id}-q1`,
      question: ch.quiz.question,
      options: ch.quiz.options,
      correctAnswer: ch.quiz.correctAnswer,
      explanation: ch.quiz.explanation
    });
  } else {
    list.push({
      id: `${ch.id}-q1`,
      question: `Under the operational guidelines of "${ch.title}", what is the first action to secure compliance?`,
      options: [
        "Acknowledge and implement the standard protocols immediately.",
        "Delay action until the next general staff meeting.",
        "Avoid compliance to prioritize fast-paced delivery.",
        "Request the customer to manage their own requirements."
      ],
      correctAnswer: 0,
      explanation: "Following established standards immediately ensures consistent service quality and guest trust."
    });
  }

  // 2. Extract technical terms from chapter content to create highly relevant questions
  const matches = Array.from(ch.content.matchAll(/(?:^|\n)\s*[-*]\s*\*\*([^*]+)\*\*:\s*([^\n]+)/g));
  const technicalQuestions: QuizQuestion[] = [];

  matches.forEach((match, mIdx) => {
    const term = match[1].trim();
    const description = match[2].trim();
    if (term && description && term.length > 3 && description.length > 5) {
      // Deterministically set correct answer index based on term length to prevent bias
      const correctAnswerIndex = (term.length + mIdx) % 4;

      const baseOptions = [
        `Minimizing or bypassing the standard of ${term} to prioritize speed of service.`,
        `Delegating all quality controls for ${term} to untrained external staff.`,
        `Applying the ${term} standard optionally, primarily when the establishment is at low occupancy.`,
        `Utilizing automated standard checklists with no active human validation or audit.`
      ];

      // Place correct answer at the chosen index
      baseOptions[correctAnswerIndex] = description;

      technicalQuestions.push({
        id: `${ch.id}-q_tech_${mIdx}`,
        question: `According to the operational guidelines for "${ch.title}", what does the protocol of "${term}" require?`,
        options: baseOptions,
        correctAnswer: correctAnswerIndex,
        explanation: `Under Swiss PHMS standards, the protocol for "${term}" is defined as: ${description}`
      });
    }
  });

  // Add the generated technical questions
  technicalQuestions.forEach((q, qIdx) => {
    if (list.length < 5) {
      list.push({
        ...q,
        id: `${ch.id}-q${list.length + 1}`
      });
    }
  });

  // 3. Fallback high-quality scenarios to reach exactly 5 questions per chapter
  const fallbackScenarios = [
    {
      question: `What represents the absolute gold standard for executing the objectives of "${ch.title}" under Swiss PHMS benchmarks?`,
      options: [
        "Meticulous adherence to standard procedures paired with personalized guest recognition.",
        "Relying entirely on digital logs and self-service kiosks with minimal physical contact.",
        "Postponing standard inspections and audits during high-occupancy peaks.",
        "Outsourcing all operational quality-controls to travel booking agencies."
      ],
      correctAnswer: 0,
      explanation: "Executing Swiss hospitality protocols successfully requires standard adherence paired with personalized service touchpoints."
    },
    {
      question: `In the context of "${ch.title}", what is the correct operational protocol if an unexpected system failure or bottleneck occurs?`,
      options: [
        "Concealing the disruption from guests until a full resolution is completed.",
        "Proactive, transparent communication, notifying affected guests immediately, and applying service recovery.",
        "Requesting guests to resolve their service issues independently using mobile applications.",
        "Suspending standard procedures to speed up processing of remaining requests."
      ],
      correctAnswer: 1,
      explanation: "Transparency, clear updates, and swift application of service recovery procedures are vital to preserving guest trust."
    },
    {
      question: `Under premium Swiss guidelines for "${ch.title}", what professional posture should staff maintain during high-stress peaks?`,
      options: [
        "Refusing customized orders to preserve operational transaction speed.",
        "A highly hurried demeanor, omitting standard greeting and farewell steps.",
        "Absolute poise, warm eye contact, a composed speaking tone, and active listening.",
        "Directing guests to read printed standard procedures rather than engaging in dialogue."
      ],
      correctAnswer: 2,
      explanation: "Maintaining composure and poise under stress is a primary trait of elite-level luxury service professionals."
    },
    {
      question: `Which metric is considered most critical for verifying the success of operations taught in "${ch.title}"?`,
      options: [
        "The percentage of part-time versus full-time employees on the shift.",
        "Minimizing initial capital costs and staff payroll expenses to the absolute minimum.",
        "Transaction speed metrics, regardless of guest complaints or service feedback.",
        "The Guest Satisfaction Index (GSI) combined with Net Promoter Scores (NPS) and repeat reservations."
      ],
      correctAnswer: 3,
      explanation: "A combination of guest satisfaction scores, repeat business, and NPS measures the true caliber of hospitality delivery."
    },
    {
      question: `How should training coordinators educate new hospitality associates on the standards of "${ch.title}"?`,
      options: [
        "Utilizing interactive role-play simulations, mentored shadowing, and direct feedback.",
        "Distributing a dry textbook and requiring solo study with no physical practice.",
        "Testing their performance directly on live premium guests with zero pre-training.",
        "Restricting them to back-office paper filing for the first six months of employment."
      ],
      correctAnswer: 0,
      explanation: "Interactive simulations and direct feedback build the operational muscle memory needed for premium standard execution."
    },
    {
      question: `What is the primary commercial risk if the standards outlined in "${ch.title}" are neglected?`,
      options: [
        "Slightly longer lines in the employee dining room.",
        "Erosion of brand reputation, negative guest reviews, and direct loss of elite-tier clientele.",
        "A minor increase in daily electricity and water consumption.",
        "Slight variance in the delivery schedules of bulk suppliers."
      ],
      correctAnswer: 1,
      explanation: "Luxury hospitality brands depend entirely on prestige, consistent quality, and trust; standard neglect directly threatens client retention."
    },
    {
      question: `Under the Swiss PHMS curriculum, how does "${ch.title}" optimize overall service delivery?`,
      options: [
        "By replacing highly skilled hospitality specialists with basic entry-level workers.",
        "By establishing standardized, highly consistent benchmarks that eliminate service variability.",
        "By minimizing the total duration of guest interactions to expedite turnarounds.",
        "By simplifying food, beverage, or operational choices to decrease inventory overheads."
      ],
      correctAnswer: 1,
      explanation: "Standardized benchmarks ensure consistent, high-quality baselines, freeing staff to focus on genuine guest engagement."
    }
  ];

  let scenarioOffset = 0;
  while (list.length < 5) {
    const scenarioIdx = (chIdx + scenarioOffset) % fallbackScenarios.length;
    const candidate = fallbackScenarios[scenarioIdx];
    
    // Ensure no duplicate scenario questions are added
    const isDuplicate = list.some(q => q.question === candidate.question);
    if (!isDuplicate) {
      list.push({
        id: `${ch.id}-q${list.length + 1}`,
        question: candidate.question,
        options: candidate.options,
        correctAnswer: candidate.correctAnswer,
        explanation: candidate.explanation
      });
    }
    scenarioOffset++;
  }

  return list;
}

const COURSE_PREREQUISITES: Record<string, string[]> = {
  'evm-303': ['cat-202'],
  'cat-202': ['fb-110'],
  'bar-102': ['fpp-101'],
  'fpp-101': ['fb-110'],
  'ebc-401': ['hfh-301'],
  'trm-402': ['trm-101']
};

// Apply enrichments and additions to all courses
export const INITIAL_COURSES: Course[] = rawCourses.map(course => {
  const enrich = COURSE_ENRICHMENTS[course.id];
  const additions = COURSE_ADDITIONS[course.id];

  let chapters = [...course.chapters];
  let quizzes = [...course.quizzes];

  if (additions) {
    if (additions.chapters) {
      // Append only chapters that don't already exist by id
      const existingIds = new Set(chapters.map(c => c.id));
      additions.chapters.forEach(ch => {
        if (!existingIds.has(ch.id)) {
          chapters.push(ch);
        }
      });
    }
    if (additions.quizzes) {
      // Append only quizzes that don't already exist by id
      const existingIds = new Set(quizzes.map(q => q.id));
      additions.quizzes.forEach(qz => {
        if (!existingIds.has(qz.id)) {
          quizzes.push(qz);
        }
      });
    }
  }

  // Enrich all chapters with 5 highly specific quizzes
  chapters = chapters.map((ch, idx) => {
    return {
      ...ch,
      quizzes: generateQuizzesForChapter(ch, course.category, idx)
    };
  });

  // Collect all chapter questions for final exam compilation
  const allChapterQuestions: QuizQuestion[] = [];
  chapters.forEach(ch => {
    if (ch.quizzes) {
      allChapterQuestions.push(...ch.quizzes);
    }
  });

  // Start building the 30-question final exam
  let finalExams: QuizQuestion[] = [...quizzes];

  // Map existing exams to make sure their IDs are clean
  finalExams = finalExams.map((q, idx) => ({
    ...q,
    id: `${course.id}-exam-q${idx + 1}`
  }));

  // Fill exam questions from the chapter questions until we have EXACTLY 30 questions
  let chQuesIdx = 0;
  while (finalExams.length < 30 && allChapterQuestions.length > 0) {
    const candidate = allChapterQuestions[chQuesIdx % allChapterQuestions.length];
    
    // Ensure no duplicate question texts in the exam
    const isDuplicate = finalExams.some(eq => eq.question === candidate.question);
    if (!isDuplicate) {
      finalExams.push({
        id: `${course.id}-exam-q${finalExams.length + 1}`,
        question: candidate.question,
        options: candidate.options,
        correctAnswer: candidate.correctAnswer,
        explanation: candidate.explanation
      });
    }
    
    chQuesIdx++;
    // Fallback limit to prevent infinite loops
    if (chQuesIdx > allChapterQuestions.length * 3) {
      break;
    }
  }

  // Fallback if we still need more questions up to exactly 30
  while (finalExams.length < 30) {
    finalExams.push({
      id: `${course.id}-exam-q${finalExams.length + 1}`,
      question: `Regarding the comprehensive curriculum of "${course.title}", which operational behavior is most essential for maintaining elite-tier status?`,
      options: [
        "Unwavering attention to detail, strict compliance with premium standards, and proactive service recovery.",
        "Reducing active guest interactions to minimize labor overheads.",
        "Relying solely on digital surveys and reviews without active supervision.",
        "Prioritizing rapid customer throughput over personalized greetings."
      ],
      correctAnswer: 0,
      explanation: "Swiss hospitality standards are built on the core pillars of meticulous detail, standard compliance, and proactivity."
    });
  }

  return {
    ...course,
    learningObjectives: enrich ? enrich.learningObjectives : (course.learningObjectives || []),
    notes: enrich ? enrich.notes : (course.notes || ''),
    chapters,
    quizzes: finalExams,
    prerequisites: COURSE_PREREQUISITES[course.id] || []
  };
});

