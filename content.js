const profile = {
  intro: "I am a marketing and brand experience professional specializing in the intersection of strategy, creativity and consumer engagement. With four years of experience in luxury retail and a background in experiential marketing, brand partnerships and strategic communications, I develop and execute meaningful experiences that strengthen brand positioning, deepen customer relationships and drive measurable business impact.",
  approach: "My approach combines creative storytelling, strategic planning and operational excellence to transform brand objectives into compelling consumer experiences.",
  email: "erinn.brwnn@gmail.com", linkedin: "https://www.linkedin.com/in/erinbrownpr", resume: "/resume/Erin-Brown-Resume.pdf", formEndpoint: "", headshot: "/media/erin-brown-portrait.webp", approvedDeckPdf: "",
  education: ["Master of Science in Strategic Communication", "Bachelor of Arts in Corporate Communication"],
  competencies: ["Brand Marketing & Strategy", "Experiential Marketing", "Luxury Event Production", "Influencer Marketing", "Brand Partnerships", "Strategic Communications", "Creative Direction", "Cultural Marketing", "Community Engagement", "Philanthropic Partnerships", "VIP & VIC Client Engagement", "Customer Acquisition & Retention", "Project Management", "Budget Management", "Vendor & Stakeholder Relations", "Cross-Functional Collaboration", "Marketing Collateral Development", "Executive-Level Pitch Deck Development", "Campaign Performance & ROI Analysis", "Content Creation & Visual Storytelling"],
  career: [], technicalSkills: [
    ["Event and Hospitality Management", "Cvent, Delphi, Tripleseat, OpenTable, TimeTrade"],
    ["CRM and Client Management", "Salesforce, HubSpot, Connect 2.0, POS Systems"],
    ["Project Management", "Wrike, Asana, Monday.com"],
    ["Marketing and Analytics", "Google Analytics, Qlik, Sprinklr"],
    ["Creative and Content Management", "Adobe Creative Suite, Canva, CapCut"],
    ["Business and Collaboration", "Microsoft Office Suite (Excel, PowerPoint, Word), Microsoft Teams"],
    ["AI and Automation", "Microsoft Copilot, Google Gemini, Claude, Canva AI"]
  ]
};

const filters = ["All Projects","Fashion & Experiential Marketing","Philanthropy & Community Partnerships","Fine Jewelry & Private Client Experiences","Beauty & Fragrance","Influencer Marketing","Cultural & Community Engagement","Creative Design","Strategic Concepts"];

const metrics = {
  career: {value:"$13M+", label:"Event-driven revenue", type:"Commercial performance", note:"Aggregate event-driven revenue across supported initiatives.", period:""},
  activations: {value:"300+", label:"Annual event activations", type:"Event scale & operations", period:"Annual"},
  budget: {value:"$750K", label:"Budget management scale", type:"Event scale & operations", note:"Up to $750K in budget management.", period:""},
  guests: {value:"800", label:"Guests at large-scale events", type:"Event scale & operations", note:"Up to 800 guests.", period:""},
  beauty: {value:"$1.5M+", label:"Luxury beauty campaign revenue", type:"Commercial performance", note:"Collective campaign revenue. Reporting period and attribution pending confirmation.", period:""},
  years: {value:"4 Years", label:"Luxury retail experience", type:"Experience", period:""},
  march: {value:"$1M+", label:"Raised for March of Dimes", type:"Philanthropic impact", note:"Collective fundraising through Houston Chronicle Best Dressed.", period:""},
  iccc: {value:"$1M+", label:"Raised for the ICCC Scholarship Program", type:"Philanthropic impact", note:"Collective fundraising to support Greater Houston students studying abroad in Italy.", period:""},
  bestSales: {value:"$800K+", label:"Best Dressed-related store sales", type:"Commercial performance", note:"Reporting period and attribution pending confirmation.", period:""},
  adamSales: {value:"$300K", label:"Adam Lippes event sales", type:"Commercial performance", note:"Collective event sales.", period:""},
  adamGuests: {value:"25", label:"Adam Lippes attendees", type:"Event scale & operations", note:"", period:""},
  miseno: {value:"$375K", label:"Miseno event sales", type:"Commercial performance", note:"", period:""}
};

const video = {src:"/media/best-dressed/film.mp4", poster:"/media/best-dressed/poster.webp", hero:"/media/best-dressed/hero.mp4", title:"Houston Chronicle Best Dressed", description:"A vertical event recap featuring the ballroom, runway presentations and backstage preparations."};
const slides = ["An Evening with David Yurman","The VIC Experience","Planning Timeline","Event Measurement & Business Impact"].map((alt,i)=>({src:"/media/concept/slide-"+(i+1)+".jpg",alt}));
const photo = (src,alt) => ({src:"/media/"+src+".webp",alt});
const bestDressedCover = photo("best-dressed/runway-models","Models walk the runway wearing Naeem Khan in front of a seated audience.");

const projects = [
  {id:"best-dressed", title:"Houston Chronicle Best Dressed Fashion Show & Luncheon", short:"Best Dressed Fashion Show & Luncheon", category:"Fashion, Experiential Marketing & Philanthropy", tags:[1,2], metrics:["march","bestSales"], video,
    overview:"Partnered with the Houston Chronicle to execute its prestigious Best Dressed Fashion Show & Luncheon at The Post Oak Hotel, bringing together Houston’s most influential philanthropists, community leaders, and luxury clientele. The large-scale activation combined luxury fashion, philanthropy, and strategic community engagement, raising over $1 million benefiting the March of Dimes. The experience reinforced Neiman Marcus’ position within Houston’s luxury market while supporting commercial performance, brand visibility, and meaningful community impact.",
    pressUrl:"https://www.houstonchronicle.com/lifestyle/article/Houston-Chronicle-2022-Best-Dressed-Luncheon-17455427.php",
    objective:"Bring together luxury fashion, philanthropy and community engagement in a single guest experience.",
    role:"Supported runway programming, stakeholder collaboration, vendor coordination and event logistics.",
    strategy:"Pair a runway presentation with a philanthropic luncheon so fashion and the cause share the same stage.",
    creative:"Luxury runway programming framed the luncheon and put the collection in front of guests throughout the room.",
    execution:"The production brought together backstage preparation, runway presentations and seated hospitality.",
    partners:"Houston Chronicle and March of Dimes, through Neiman Marcus.",
    cover:bestDressedCover, photos:[photo("best-dressed/2022-group","Best Dressed honorees photographed with fashion designer Naeem Khan."),photo("best-dressed/backstage-prep","A makeup artist touches up models before the fashion show."),bestDressedCover], galleryTitle:"Frames from the runway film"},
  {id:"best-dressed-reception",title:"Houston Chronicle Best Dressed Cocktail Reception",category:"Luxury Events & Community Engagement",tags:[1,2,6],
    overview:"Developed and executed an exclusive cocktail reception celebrating the Houston Chronicle Best Dressed honorees and serving as the official kickoff to the annual fashion show and luncheon. The activation brought together prominent philanthropists, community leaders, and luxury clientele to generate anticipation for the signature event, strengthen strategic partnerships, and reinforce Neiman Marcus’ commitment to fashion, philanthropy, and community engagement.",
    objective:"Strengthen community relationships through an elevated hospitality experience.",role:"Supported event styling, stakeholder coordination and logistics.",strategy:"Use the reception format to create space for conversation and guest engagement.",creative:"Cocktail hospitality in a luxury retail setting.",execution:"Supported the coordination of the reception and its guest experience.",partners:"Houston Chronicle Best Dressed, through Neiman Marcus.",
    pressUrl:"https://houston.culturemap.com/news/society/03-28-22-naeem-khan-houston-neiman-marcus-luncheon-rodeo-kristina-somerville-hallie-vanderhider/",
    pressLabel:"Read the CultureMap article",
    cover:photo("best-dressed/cocktail-reception","Naeem Khan with models at the Houston Chronicle Best Dressed Cocktail Reception")},
  {id:"adam-lippes",title:"Adam Lippes Luncheon",category:"Designer Partnerships & Experiential Marketing",tags:[1],metrics:["adamGuests","adamSales"],
    overview:"Executed an exclusive fashion luncheon showcasing luxury fashion designer Adam Lippes and his collection. The activation highlighted the designer’s refined aesthetic, craftsmanship, and contemporary approach to luxury fashion. Through collection discovery and elevated client engagement, the experience supported designer awareness, personalized shopping opportunities, and high-value commercial performance.",objective:"Support designer awareness, customer engagement and retail performance.",role:"Supported designer collaboration, runway programming and guest experience.",strategy:"Connect fashion discovery with direct designer engagement.",creative:"A fashion presentation complemented by luncheon hospitality.",execution:"Helped bring the designer programming and hospitality together for guests.",partners:"Adam Lippes, through Neiman Marcus.",
    cover:photo("adam-lippes/collection","Adam Lippes collection display at Neiman Marcus"),
    pressUrl:"https://www.papercitymag.com/society/adam-lippes-wows-houston-best-dressed-papercity-philanthropy-fashion/",
    pressLabel:"Read the PaperCity article",
    photos:[
      photo("adam-lippes/model","Model showcasing an Adam Lippes look"),
      photo("adam-lippes/designer","Adam Lippes speaking with guests at the luncheon"),
      photo("adam-lippes/luncheon","Luncheon guests seated at a table lined with flowers")
    ],galleryTitle:"Adam Lippes Luncheon Photos"},
  {id:"iccc",title:"Italian Cultural & Community Center Fashion Presentation",category:"Fashion, Philanthropy & Community Partnerships",tags:[1,2,6],metrics:["iccc"],
    overview:"Partnered with the Italian Cultural & Community Center to produce a luxury fashion presentation celebrating Italian heritage, fashion, and philanthropy. The activation brought together luxury clientele, community leaders, and philanthropic supporters, raising over $1 million benefiting the ICCC Scholarship Program, which supports Greater Houston students pursuing educational opportunities in Italy. The experience reinforced Neiman Marcus’ commitment to community engagement while supporting luxury fashion sales and philanthropic initiatives.",objective:"Support educational opportunities for Greater Houston students studying abroad in Italy.",role:"Supported event production, stakeholder coordination and luxury hospitality.",strategy:"Use fashion to connect the cultural program with the scholarship mission.",creative:"An editorial fashion presentation centered on Italian culture.",execution:"Supported the fashion presentation and hospitality experience.",partners:"Italian Cultural & Community Center, through Neiman Marcus.",
    pressUrl:"https://www.iccchouston.com/tag/neiman-marcus/",
    pressLabel:"Read the ICCC coverage",
    cover:photo("iccc/fashion-presentation","Three models pose in green, white and red at the Italian Cultural & Community Center Fashion Presentation")},
  {id:"bach-mai",title:"Bach Mai Cocktail Reception",category:"Luxury Fashion & Designer Partnerships",tags:[1],
    overview:"Developed and executed an exclusive cocktail reception showcasing luxury fashion designer Bach Mai and his collection. Designed to increase designer awareness and collection discovery, the event brought together fashion-forward clientele in an elevated retail setting, fostering meaningful brand engagement, personalized shopping opportunities, and commercial growth.",objective:"Build brand visibility and encourage meaningful customer interactions.",role:"Supported reception production, guest engagement and event styling.",strategy:"Use a cocktail setting for close-up fashion discovery and designer engagement.",creative:"A designer showcase within a hospitality-led reception.",execution:"Supported the on-site hospitality and guest experience.",partners:"Bach Mai, through Neiman Marcus.",
    cover:photo("bach-mai/cocktail-reception","Bach Mai posing with models wearing his collection at Neiman Marcus Houston"),
    pressUrl:"https://www.myredglasses.com/bach-mai-houston-native-debuts-fashion-collection-at-neiman-marcus/",
    pressLabel:"Read the My Red Glasses article"},
  {id:"miseno",title:"Miseno Private Jewelry Luncheon & Trunk Show",category:"Fine Jewelry & Private Client Experiences",tags:[3],metrics:["miseno"],
    overview:"Partnered with luxury jewelry designer Miseno to produce an exclusive in-store trunk show and private luncheon for 20 invited luxury clients. The intimate experience highlighted the brand’s craftsmanship and fine jewelry collections while facilitating personalized client engagement and purchasing opportunities. The luncheon supported high-value client relationship development and extended commercial performance beyond the private luncheon.",objective:"Cultivate high-value client relationships through personalized service and jewelry discovery.",role:"Created event invitations and partnered on luncheon production, trunk show coordination and product presentation.",strategy:"Pair a private dining format with a curated introduction to fine jewelry.",creative:"An intimate luncheon designed around personalized hospitality.",execution:"Coordinated the private client experience and supported luxury selling.",partners:"Miseno, through Neiman Marcus.",
    photos:[
      photo("miseno/luncheon-setup","Private luncheon table set with white flowers in the Neiman Marcus jewelry department"),
      photo("miseno/luncheon-guests","Guests seated for the jewelry luncheon"),
      photo("miseno/trunk-show-invitation","Miseno Trunk Show invitation for Neiman Marcus Houston")
    ],galleryTitle:"Luncheon Photos & Event Invitation"},
  {id:"aapi",title:"Asian American and Pacific Islander Heritage Month",category:"Cultural Marketing & Community Engagement",tags:[6],
    overview:"Developed and executed an exclusive in-store cocktail reception celebrating Asian American and Pacific Islander Heritage Month, showcasing local designer Tina Zulu’s collection of reimagined vintage kimonos. The activation celebrated cultural heritage through fashion, artistry, and creative storytelling . The experience reinforced Neiman Marcus’ commitment to cultural representation, community engagement, and inclusive brand experiences.",objective:"Create culturally relevant retail programming that engages customers and highlights a local designer.",role:"Supported experiential programming and guest engagement.",strategy:"Center the designer’s collection in a cultural storytelling experience.",creative:"Reimagined vintage kimonos as the focus of the in-store presentation.",execution:"The collection was showcased in an in-store cocktail reception.",partners:"Tina Zulu, through Neiman Marcus.",
    pressUrl:"https://www.papercitymag.com/fashion/houston-kimono-zulu-tina-zulu-neiman-marcus-fashion/",
    pressLabel:"Read the PaperCity article",
    cover:photo("aapi/showcase-display","Wide view of Tina Zulu’s reimagined vintage kimonos on display at Neiman Marcus"),
    cardImage:photo("aapi/tina-zulu","Tina Zulu at the Neiman Marcus heritage month celebration"),
    photos:[
      photo("aapi/tina-zulu","Tina Zulu at the Neiman Marcus heritage month celebration"),
      photo("aapi/kimono-display","Reimagined vintage kimonos on display at Neiman Marcus"),
      photo("aapi/tina-zulu-models","Models wearing Tina Zulu’s kimono designs at Neiman Marcus")
    ],galleryTitle:"Tina Zulu’s Kimono Showcase"},
  {id:"hispanic-heritage",title:"Hispanic Heritage Month",category:"Cultural Marketing & Community Engagement",tags:[6],
    overview:"Developed and executed an in-store cultural exhibition celebrating Hispanic Heritage Month in collaboration with the Costumes of the Americas Museum and the Brownsville Historical Association. The exhibition featured traditional garments highlighting the rich history, craftsmanship, and cultural significance of Hispanic heritage. The activation leveraged fashion as a medium for cultural storytelling, education, and community engagement while reinforcing Neiman Marcus’ commitment to diversity and cultural representation.",objective:"Connect cultural education and community engagement with the luxury retail experience.",role:"Supported cultural programming and stakeholder collaboration.",strategy:"Use garments and display interpretation to introduce customers to cultural heritage.",creative:"Traditional dress presented in an in-store exhibition setting.",execution:"The program presented traditional garments for customers to discover in store.",partners:"Casa Ramirez, Costumes of the Americas Museum, and Brownsville Historical Association, through Neiman Marcus.",
    photos:[
      photo("hispanic-heritage/exhibition","Traditional garments displayed on mannequins at Neiman Marcus"),
      photo("hispanic-heritage/exhibit-01","Traditional garments on display with exhibition placards"),
      photo("hispanic-heritage/exhibit-02","Mannequins in traditional dress at the heritage month exhibition"),
      photo("hispanic-heritage/exhibit-03","Traditional dresses from the Hispanic Heritage Month exhibition"),
      photo("hispanic-heritage/exhibit-04","Traditional textiles and garments on display at Neiman Marcus"),
      photo("hispanic-heritage/exhibit-05","Red traditional dress next to the Panama exhibition placard"),
      photo("hispanic-heritage/invitation","Invitation to the Hispanic Heritage Month Celebration at Neiman Marcus Houston in partnership with Casa Ramirez")
    ],galleryTitle:"Exhibition Photos & Event Invitation"},
  {id:"influencer",title:"Influencer Marketing & Brand Activations",category:"Influencer Marketing & Experiential Marketing",tags:[5,1],
    overview:"Developed and executed luxury brand activations featuring influencers, celebrities, jewelry designers and fragrance founders.",objective:"Increase brand visibility, audience reach and opportunities for social engagement.",role:"Oversaw influencer outreach, production, gifting and on-site coordination.",strategy:"Integrate creator relationships and product seeding into experience design.",creative:"Build product storytelling and content creation opportunities into the event format.",execution:"Coordinated creator participation, gifting and the on-site experience.",partners:"Luxury brand partners, through Neiman Marcus.",
    photos:[
      photo("influencer/bun-b","Bun B at the Purple Brand takeover at Neiman Marcus"),
      photo("influencer/purple-invitation","Purple Brand and Neiman Marcus takeover invitation featuring special guest Bun B")
    ],galleryTitle:"Purple Brand Takeover with Bun B",galleryDescription:"Developed and executed an immersive retail takeover in partnership with PURPLE Brand featuring Houston cultural icon Bun B. The activation incorporated a strategic catering partnership with Bun B’s Trill Burgers, creating an authentic connection to Houston’s culinary and cultural scene. By blending contemporary fashion, celebrity engagement, and local culture, the experience was designed to increase brand awareness, drive department traffic, attract new clientele, and support commercial performance through a culturally relevant retail experience.",
    eventVideos:[
      {slug:"jilly-anais",title:"Jilly Anais Cookbook Party",category:"Influencer activation",description:"Neiman Marcus Houston was thrilled to host Jilly Anais in celebration of her cookbook ‘This Boss Babe Can Cookbook’."},
      {slug:"eva-longoria",title:"Eva Longoria × Casa Del Sol",category:"Celebrity brand activation",description:"Eva Longoria visited Neiman Marcus Houston to promote her Casa Del Sol tequila brand with an exclusive tasting."},
      {slug:"margot-mckinney",title:"Margot McKinney Personal Appearance",category:"Jewelry designer activation",description:"Australian Jewelry Force Celebrates Houston’s Best Dressed Women at Her New Neiman Marcus Pop-Up Shop",article:"https://www.papercitymag.com/society/margot-mckinney-jewelry-neiman-marcus-houston-popup-store/"},
    ]},
  {id:"beauty",title:"Luxury Beauty & Fragrance Activations",category:"Beauty, Fragrance & Brand Marketing",tags:[4,5],metrics:["beauty"],
    overview:"Developed and executed beauty and fragrance experiences combining product storytelling, influencer engagement and customer-focused programming.",objective:"Strengthen brand visibility and support commercial performance.",role:"Developed and executed activations in collaboration with luxury brand partners.",strategy:"Create opportunities for customers and creators to discover products through live programming.",creative:"Product storytelling through presentation, demonstrations and gifting experiences.",execution:"Programming spanned launches, influencer events, demonstrations and beauty masterclasses where applicable.",partners:"Experience supporting Dior, Chanel, Valentino Beauty, Tom Ford, Creed, La Mer, Sisley, La Prairie and Guerlain through Neiman Marcus.",
    cover:photo("beauty/beauty-event","A presenter speaks to a seated audience at a luxury beauty event"),
    cardImage:photo("beauty/aerin-1","AERIN fragrance bottle nestled among white and blush flowers"),
    photos:[photo("beauty/aerin-1","AERIN fragrance bottle nestled among white and blush flowers"),photo("beauty/aerin-2","AERIN fragrance bottle set among purple flowers and moss"),photo("beauty/aerin-3","Overhead view of AERIN fragrance with purple and blush flowers")],galleryTitle:"AERIN Fragrance",galleryDescription:"Developed and executed an elevated fragrance activation in partnership with AERIN, designed to introduce clients to the brand’s luxury fragrance portfolio. Through experiential storytelling and fragrance discovery, the activation encouraged personalized client engagement, product education, and purchasing opportunities while strengthening brand visibility within the luxury beauty department.",
    eventVideos:[
      {slug:"liquides-imaginaires",title:"Liquides Imaginaires Personal Appearance",category:"Fragrance founder activation",description:"Produced an exclusive personal appearance and fragrance discovery experience in partnership with founder and creative director Philippe Di Méo. The activation highlighted the artistry, craftsmanship, and storytelling behind the luxury fragrance house, creating opportunities for meaningful client interactions, product discovery, and personalized fragrance recommendations. The experience supported brand awareness, client acquisition, and fragrance sales."}
    ]},
  {id:"david-yurman",title:"David Yurman Experiential Marketing Pitch Deck",short:"An Evening with David Yurman",category:"Strategic Planning & Concept Development",tags:[8],deck:true,
    photos:[photo("concept/david-yurman-invitation","Sample invitation for the proposed David Yurman private dinner and fall jewelry collection unveiling")],
    galleryTitle:"David Yurman Dinner Invitation",
    galleryDescription:"Sample invitation for the proposed private dinner and fall jewelry collection preview.",
    overview:"A proposed invitation-only dinner built around a private preview of David Yurman’s fall collection for approximately 25 Bloomingdale’s very important clients.",
    objective:"The proposal aims to deepen client relationships, showcase craftsmanship and create opportunities for sales and private appointments.",
    role:"Developed the strategic work sample, including the guest journey, six-week planning timeline, stakeholder responsibilities and measurement framework.",
    strategy:"Proposes selection through client advisors based on established relationships, purchase history and jewelry preferences.",
    creative:"An intimate dinner with collection discovery, a craftsmanship presentation and one-to-one styling consultations.",
    execution:"The proposed plan spans vendor alignment, RSVP tracking, secure display, event delivery and 30-day follow-up.",partners:"The concept outlines possible responsibilities for Bloomingdale’s, David Yurman and external vendors.",
    results:"The deck proposes measuring attendance and engagement, event-attributed and follow-up sales, client retention, budget and ROI. These are proposed measures and objectives."},
  {id:"lagos-caviar-day",title:"National Caviar Day with LAGOS",category:"Fine Jewelry & Private Client Experiences",tags:[3],
    overview:"Developed and executed a fine jewelry activation in partnership with LAGOS, celebrating National Caviar Day through a creative connection to the brand’s signature Caviar collection. The activation incorporated a themed gift-with-purchase strategy, offering clients caviar-inspired chocolates with their purchases. The experience combined creative brand storytelling, luxury client engagement, and purchase incentives to increase collection awareness, encourage sales conversion, and enhance the overall shopping experience.",
    partners:"LAGOS",
    cardImage:photo("lagos-bracelets","Gold and silver LAGOS bracelets"),
    eventVideos:[{slug:"lagos-caviar-day",title:"National Caviar Day with LAGOS",category:"Fine jewelry brand partnership"}]
  },
  {id:"lagos-luncheon",title:"LAGOS Luncheon at Café Annie",category:"Fine Jewelry & Private Client Experiences",tags:[3],
    overview:"Partnered with LAGOS to produce an exclusive off-site luncheon at Café Annie for a curated audience of luxury clientele. The experience combined elevated hospitality, fine jewelry discovery, and personalized client engagement to showcase the brand’s craftsmanship and signature design aesthetic. The event supported high-value client relationship development and commercial performance while receiving editorial coverage in PaperCity Magazine, extending brand visibility beyond the event.",
    partners:"LAGOS",
    pressUrl:"https://www.papercitymag.com/society/houston-parties-remember-holiday-season-dress-for-success-buffalo-bayou-partnership-theatre-under-stars/",
    pressLabel:"Read the PaperCity article",
    cardImage:photo("lagos-cafe-annie","Three guests posing at the LAGOS luncheon at Café Annie"),
    eventVideos:[{slug:"lagos-luncheon",title:"LAGOS Luncheon at Café Annie",category:"Fine jewelry brand partnership"}]
  },
  {id:"dena-kemp-trunk-show",title:"Dena Kemp Trunk Show",category:"Fine Jewelry & Private Client Experiences",tags:[3],
    overview:"Developed and executed an exclusive fine jewelry trunk show in partnership with Dena Kemp, showcasing the designer’s luxury jewelry collections to discerning clientele. The trunk show created opportunities for personalized client consultations, product discovery, and high-value purchases. The experience strengthened relationships with fine jewelry collectors, increased designer visibility, and supported commercial performance throughout the selling period.",
    partners:"Dena Kemp",
    cardImage:photo("dena-kemp-jewelry","Dena Kemp pearl necklace, rings and bracelets on display"),
    eventVideos:[{slug:"dena-kemp-trunk-show",title:"Dena Kemp Trunk Show",category:"Fine jewelry presentation"}]
  },
  {id:"stellas-private-event",title:"Around the World at Stella’s",category:"Fine Jewelry & Private Client Experiences",tags:[3],
    overview:"Developed and executed an exclusive private client event hosted at Stella’s, designed around an internationally inspired experiential concept. The activation combined elevated hospitality, creative storytelling, and personalized client engagement to deliver a distinctive luxury experience. The event focused on strengthening relationships with high-value clientele, fostering brand loyalty, and reinforcing Neiman Marcus’ commitment to exceptional client experiences.",
    cardImage:photo("stellas-venue","Dining terrace at Stella’s"),
    eventVideos:[{slug:"stellas-private-event",title:"Around the World at Stella’s",category:"Private client event"}]
  },
  {id:"brunello-cucinelli-luncheon",title:"Brunello Cucinelli Luncheon",category:"Fashion & Experiential Marketing",tags:[1],
    overview:"Developed and executed an exclusive private client luncheon in partnership with Brunello Cucinelli, celebrating the Italian fashion house’s craftsmanship, timeless elegance, and luxury lifestyle positioning. The intimate experience brought together a curated audience of high-value clientele to encourage collection discovery, personalized shopping, and meaningful brand engagement. The activation supported sustained commercial performance throughout the broader selling period and post-event client follow-up.",
    cover:photo("influencer/brunello-cucinelli-cover","Brunello Cucinelli collection displayed on mannequins"),
    eventVideos:[{slug:"brunello-cucinelli-luncheon",title:"Brunello Cucinelli Luncheon",category:"Fashion event recap"}]
  },
];

const collateral = [
  {
    "src": "/media/creative/hotel-lobby-candle.webp",
    "alt": "Invitation for Hotel Lobby Candle Meet the Founders",
    "title": "Hotel Lobby Candle Meet the Founders",
    "objective": "Holiday shopping event at Neiman Marcus Houston."
  },
  {
    "src": "/media/creative/jubilee-art-exhibition.webp",
    "alt": "Invitation for Jubilee Art Exhibition",
    "title": "Jubilee Art Exhibition",
    "objective": "Juneteenth exhibition presented with The D.R.E.A.M Affect Foundation."
  },
  {
    "src": "/media/creative/handbag-happy-hour.webp",
    "alt": "Invitation for Handbag Happy Hour",
    "title": "Handbag Happy Hour",
    "objective": "Designer handbag shopping event at Neiman Marcus Houston."
  },
  {
    "src": "/media/creative/sir-john-masterclass.webp",
    "alt": "Invitation for ALLEVEN London Masterclass with Sir John",
    "title": "ALLEVEN London Masterclass with Sir John",
    "objective": "Beauty masterclass at Neiman Marcus Hudson Yards."
  }
];
const partnerships = {
  "Community & Cultural Partnerships":["Houston Chronicle","March of Dimes","Italian Cultural & Community Center","Tina Zulu","Costumes of the Americas Museum","Brownsville Historical Association","Houston Champagne Cowgirls","Houston SPCA","Jack and Jill","NAACP","Childs Advocate – Angels of Hope","The Salvation Army","Dec My Room – St. Jude Children’s Research Hospital"]
};

const workExperience = [
  {
    "title": "Brand Experience Lead",
    sideImage:photo("neiman-marcus-houston","Exterior of the Neiman Marcus Houston store"),
    "employer": "Neiman Marcus, Houston",
    "dates": "Jan 2022 – Apr 2025",
    "bullets": [
      "Led strategy and end-to-end execution of **300+ annual** in-store events, trunk shows, brand activations, VIP experiences, and fashion presentations, generating **$13M+ in event-driven revenue.**",
      "Owned the store’s seasonal marketing and events calendar and **budgets up to $750K**, evaluating ROI by event and aligning Store Leadership, Corporate Marketing, Creative, and brand partners around revenue goals. Built activations around defined sales goals, client engagement objectives, Associate follow-up plans, and KPIs to track sales and client follow-up after each event.",
      "Produced private client experiences generating **up to $2M in sales** and beauty campaigns generating **$1.5M+ in revenue**, deepening relationships with the store’s highest-value clients.",
      "Cultivated partnerships with philanthropic organizations, cultural institutions, corporate partners, influencers, and community leaders, increasing brand visibility, new client acquisition, and store traffic.",
      "Led initiatives with nonprofit organizations, including a fashion luncheon and presentation that raised **over $1M for the March of Dimes**, strengthening community engagement and expanding the store’s philanthropic impact.",
      "Directed localized marketing communications and copywriting across invitations, direct mail, email, and Associate messaging to drive RSVPs, guest attendance, and client engagement.",
      "Owned the Houston store’s social media page, planning and publishing content, covering events, and engaging clients. Worked with media and photographers to secure press coverage and extend each event’s reach.",
      "Managed vendors, production partners, catering, A/V, staffing, guest lists, RSVPs, and run-of-show for events ranging from intimate VIC experiences to brand activations, keeping events on schedule, on brand, and within budget.",
      "Produced executive-level event recaps measuring revenue, attendance, engagement, client response, and ROI, giving leadership the data to shape future marketing and event strategy."
    ]
  },
  {
    "title": "Senior Property Events Specialist",
    sideImage:photo("st-regis-houston","Exterior and entrance of The St. Regis Houston"),
    "employer": "St. Regis Hotels & Resorts, Houston",
    "dates": "Aug 2021 – Jan 2022",
    "summary": "Planned and coordinated corporate meetings, wedding receptions, luxury events, and VIP guest experiences, aligning client objectives with hotel operations, vendors, catering, and service standards to deliver seamless events.",
    "bullets": [
      "Managed client communications, event bookings, banquet event orders, and catering specifications through Delphi, driving repeat business, upsell opportunities, and high client satisfaction.",
      "Developed proposals, operational plans, and post-event reports that improved internal processes and gave leadership clearer visibility into event performance and client feedback."
    ]
  },
  {
    "title": "Beauty Clerical & Events Coordinator",
    sideImage:photo("neiman-marcus-hudson-yards","Exterior of the Neiman Marcus Hudson Yards flagship in New York"),
    "employer": "Neiman Marcus, New York",
    "dates": "Feb 2019 – Sep 2020",
    "summary": "Partnered with luxury beauty brand stakeholders to plan and execute events, activations, and client experiences, including grand-opening programming for the Neiman Marcus Hudson Yards flagship generating **over $5M in annual sales.**",
    "bullets": [
      "Coordinated vendor setups, product displays, testers, gift-with-purchase inventory, and luxury samples, streamlining administrative workflows and supporting consistent brand execution."
    ]
  }
];

const eventImpact = {
  "iccc": {
    items: [
      ["$425K", "Total Event-Associated Sales"],
      ["$1M+", "Philanthropic Fundraising"],
      ["350", "Confirmed Event Guests"]
    ]
  },
  "bach-mai": {
    items: [
      ["$85K", "Total Event-Associated Sales"],
      ["100", "Confirmed Event Guests"]
    ]
  },
  "miseno": {
    items: [
      ["$375K", "Total Event-Associated Sales"],
      ["20", "Exclusively Invited Luxury Clients"]
    ],
    attribution: "Sales encompass day-of event purchases, the extended trunk show selling period, and post-event sales."
  },
  "purple": {
    items: [
      ["$250K", "Total Event-Associated Sales"],
      ["300", "Confirmed Event Guests"],
      ["25%", "Increase in Department Traffic"]
    ]
  },
  "aerin": {
    items: [
      ["$10K", "Total Fragrance Sales"],
      ["65", "Client Engagements"]
    ]
  },
  "liquides-imaginaires": {
    items: [
      ["$25K", "Total Fragrance Sales"]
    ]
  },
  "lagos-caviar-day": {
    items: [
      ["$175K", "Total Event-Associated Sales"]
    ]
  },
  "lagos-luncheon": {
    items: [
      ["$200K", "Total Event-Associated Sales"],
      ["30", "Confirmed Luxury Clients"],
      ["PaperCity Magazine", "Earned Media Coverage"]
    ]
  },
  "dena-kemp-trunk-show": {
    items: [
      ["$350K", "Total Event-Associated Sales"]
    ]
  },
  "brunello-cucinelli-luncheon": {
    items: [
      ["$750K", "Total Event-Associated Sales"],
      ["30", "Confirmed Luxury Clients"]
    ],
    attribution: "Sales encompass the broader selling period and post-event sales, reflecting the activation’s extended commercial impact."
  }
};
