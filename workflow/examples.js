const examples = [
  {
    id: "ice",
    label: "商用制冰机",
    kicker: "CAFÉ   /   ICE STATION",
    headline: "咖啡店早高峰，<br>冰够用吗？",
    intro: "两款都标称日产最高 150 磅，冰仓却差了 7 磅。输入高峰期杯数和每杯冰重，看看一仓够不够。",
    ask: "早高峰预计用冰多少？",
    choices: ["不超过 33 磅", "超过 33 至 40 磅", "超过 40 磅", "还没算过"],
    results: [
      [
        "两款都可继续核对",
        "假设开店前冰仓已满，且这一小时不补冰，两款标称容量都达到需求。优先核对哪款能接现场水源，实际可取冰量还要留余量。",
        "ab",
      ],
      [
        "先看 40 磅冰仓",
        "33 磅冰仓装不下这一轮用量。40 磅款在满仓假设下才够，卡在上限时还要考虑融化和损耗。下一步看进水、排水和通风。",
        "a",
      ],
      [
        "两款都不能只靠一仓冰",
        "先核对高峰前备冰方式与实测补冰速度。没有把握时，找更大的储冰方案，别把 24 小时产量当成一小时可取的冰。",
        "",
      ],
      [
        "数杯数，再称一杯的冰",
        "例如 72 杯 × 每杯 8 盎司冰（按重量）÷ 16 = 36 磅。把另用的冰也加上，点选对应区间。",
        "",
      ],
    ],
    initial: 1,
    reason:
      "PAS_334D3S93 的 Technical Specifications 列出 40 lb、两种进水方式。PHO_0X7QCHXE 的 Specification 列出 HZB-65、33 lb。只比较满仓容量，不承诺产量。",
    missing:
      "请提供所选变体安装页，标明排水方式、接口制式和各面通风间距。没有这些资料，先不配泵、管件或滤芯。",
    seed: "commercial ice maker",
    phrase: "ice maker for a small cafe morning rush",
    askEn: "How much ice do I need for a café rush?",
    words: "small cafe, morning rush, bottled water, no floor drain",
    more: "ice storage bin, water filter, drain pump",
    gap: "无低位排水口的吧台是否需要另一种机型？记录同类询问，核对机型允许的排水方式。",
    media:
      "俯拍一杯冰在秤上去皮称重，再拍高峰订单计数。用字幕演算 72 × 8 ÷ 16，结尾并排标出 33 lb 和 40 lb。",
    title: "Will one bin of ice last through the morning rush?",
    answer:
      "For 72 drinks with 8 oz of ice by weight each, plan for 36 lb before losses. A full 33 lb bin falls short. A full 40 lb bin leaves 4 lb on paper. Daily output is a different measure.",
    fit: "Count drinks in your busiest hour. Weigh the ice in one serving, multiply by the drink count and divide ounces by 16 to get pounds. Add ice used for other tasks.",
    stop: "If you need more than 40 lb before the machine can refill, one full bin will not cover that rush. Check actual recovery time or plan additional storage.",
    name: "150 lb/day · 40 lb bin",
    sku: "PAS_334D3S93",
    spec: "Up to 150 lb per day. Up to 40 lb stored. Tap or bottled water supply.",
    url: "https://www.garvee.com/products/garvee-150-lbs-day-commercial-ice-pas-334d3s93",
    alt: "HZB-65 · 33 lb bin",
    altSku: "PHO_0X7QCHXE",
    altSpec:
      "Up to 150 lb per day. 33 lb storage. Listed for 115 V / 60 Hz. Check its own installation instructions.",
    altUrl: "https://www.garvee.com/products/garvee-150lbs-commercial-ice-maker-machine-pho-0x7qchxe",
    box: "The 40 lb bin model lists hoses, quick-connect adapters and an ice scoop. Check hose ends and lengths against your site before ordering extras.",
    branch:
      "Tap water available | Compare the valve and machine connections with the installation diagram. Confirm the drain path separately.\nBottled water only | The 40 lb model lists a bottled water option. This changes the inlet, not how the machine drains.\nNo confirmed drain | Ask for the approved drain arrangement for this model before ordering a pump or choosing a cabinet.",
    supplies:
      "If the included hose cannot reach, record both fitting types and the measured route. Ask the supplier for an approved potable-water line that matches both ends.",
    site: "Measure the opening and service access. The 40 lb model listing calls for at least 20 cm (about 7.9 in) of ventilation clearance around all sides. Verify the manual before planning an enclosure.",
    tools: "Kitchen scale for ice weight. Tape measure for the opening and hose route.",
    pro: "If plumbing must change, ask a qualified local plumber. Check local licensing requirements.",
    questions:
      "Which drain route is permitted here?\nDoes the quote cover the shutoff and fittings?\nHow will you test for leaks and proper drainage?",
    caution:
      "Do not alter the cord or plumbing yourself. Check the model manual and warranty terms before making changes.",
    follow:
      "Check the first full rush against your estimate. Record how much ice remains and adjust the next batch plan.",
  },
  {
    id: "port",
    label: "金属车棚",
    kicker: "DRIVEWAY   /   CARPORT",
    headline: "皮卡能停进去，<br>尾门还能打开吗？",
    intro: "先量含拖钩的车长、后视镜总宽和打开尾门后的高度。标称顶棚尺寸无法告诉你立柱之间有多宽。",
    ask: "停车位是什么地面？",
    choices: ["混凝土", "碎石或土面", "沥青", "还没确认"],
    initial: 0,
    results: [
      [
        "先拿基础图，再查现有地坪",
        "把地坪尺寸、边缘和裂缝照片交给安装方。请对方按该款基础图核对适用性，再决定能否复用地坪。不要按棚长选锚栓。",
        "ab",
      ],
      [
        "先确认地基能否承载",
        "拍下坡度、积水点和松散区域。让安装方核对土质和当地风雪要求。没有适用于该地面的固定方案，先不订固定件。",
        "",
      ],
      [
        "先问沥青下面是什么",
        "需要确定基层和厂家允许的基础类型。不要照搬混凝土地坪的固定方法。若要动土，先核实当地地下管线标记要求。",
        "",
      ],
      [
        "拿着这三项去量",
        "记下停车位最窄宽度、可用长度和上方障碍物高度。拍地面全景和边缘，再向安装方要现场判断。",
        "",
      ],
    ],
    reason:
      "12 × 20 ft 的 Key Features 提到三箱，评论中出现其他箱数。按订单追踪和装箱单核对。12 × 25 ft 商品页另列四箱及三人组装，不能把这些条件搬到短款。",
    missing:
      "请发两款各自的立柱净宽、最低净高、基础图及当地荷载适用资料。确认地面后再向安装方核对固定件清单。",
    seed: "metal carport",
    phrase: "metal carport for pickup on gravel driveway",
    askEn: "Will my truck fit under a carport on gravel?",
    words: "pickup, gravel driveway, tailgate, asphalt",
    more: "carport anchor kit, storage shelter",
    gap: "收集车主询问的地面、型号和当地要求。按地面拆开评估固定套件，拒绝用一套通用件覆盖所有地面。",
    media:
      "侧面拍摄尾门从关闭到全开的最高点。俯视图标出后视镜和立柱之间的净宽，未知尺寸留空，不展示打孔步骤。",
    title: "Will your pickup fit with the tailgate open?",
    answer:
      "Measure the truck with mirrors, hitch and accessories. Compare those measurements with the clear opening between posts and the lowest overhead obstruction, not the roof size.",
    fit: "Mark the parking area and allow room to enter, open doors and reach the bed. Ask for the post layout and clear height for each size.",
    stop: "Pause if you cannot confirm the foundation, local wind and snow requirements, setbacks or vehicle clearance. A longer roof does not guarantee a wider opening.",
    name: "12 × 20 ft metal carport",
    sku: "PHO_15Y4Q9LT",
    spec: "Nominal 12 × 20 ft cover. Steel frame and metal roof. Ask for the clear opening before choosing.",
    url: "https://www.garvee.com/products/garvee-12x20-ft-heavy-duty-metal-pho-15y4q9lt",
    alt: "12 × 25 ft metal carport",
    altSku: "PHO_358DFYC8",
    altSpec:
      "Nominal 12 × 25 ft cover. The listing calls for three people for assembly. Recheck the larger footprint and site requirements.",
    altUrl: "https://www.garvee.com/products/garvee-12x25-ft-metal-carport-oversized-pho-358dfyc8",
    box: "For the 12 × 20 ft model, match carton labels to the shipping notice and check the frame, roof panels and fasteners against the parts list. Verify anchor contents separately.",
    branch:
      "Concrete slab | Bring slab records and photos of edges and cracks. Have the installer compare the slab with the model foundation plan.\nGravel or soil | Ask for a site assessment and a foundation design suitable for the soil and local loads.\nAsphalt | Identify the underlying base. Ask for a design approved for that surface before buying hardware.",
    supplies:
      "Request a written anchor schedule with type, quantity and model reference. Subtract only the matching hardware confirmed on the packing list.",
    site: "Check setbacks, permit requirements and overhead obstructions. In the US, contact 811 before digging and follow local instructions.",
    tools:
      "Use a tape measure and removable markers to map the parking area. Check the assembly manual for the actual tool list.",
    pro: "For foundation or structural work, check local licensing and insurance before selecting a carport installer.",
    questions:
      "Which drawing covers this surface and local loads?\nWho handles permits and utility locating?\nDoes the quote include site preparation, anchors and inspection?",
    caution:
      "Do not cut posts or change roof supports to gain clearance. Confirm permitted options and warranty terms with the manufacturer.",
    follow:
      "Before parking, have the installer confirm the final opening and hand over the inspection and maintenance instructions.",
  },
  {
    id: "hitch",
    label: "拖拉机快换架",
    kicker: "FARM   /   QUICK HITCH",
    headline: "换农具更快，<br>挂得上才行。",
    intro: "两款都有 2 英寸接收口，三点悬挂类别却不同。先查拖拉机和农具两端的类别，再核对销距与上钩空间。",
    ask: "两端说明书标的是哪一类？",
    choices: ["都是 Cat 1", "都是 Cat 2", "类别不同", "查不到标记"],
    initial: 0,
    results: [
      [
        "先核对黄色 Cat 1 款",
        "把农具下销中心距、销径和上钩空间与尺寸图逐项比对。页面标注无需额外衬套，先核对农具条件，避免重复购买。",
        "a",
      ],
      [
        "排除 Cat 1，改查绿色 Cat 2",
        "绿色款明确限 Cat 2。继续核对销距、锁止空间和整套设备允许的负载，不能单看快换架标称值。",
        "b",
      ],
      ["暂停搭配", "类别冲突时不要靠加套筒、焊接或扩孔来推断兼容。提供两端型号给厂家核对。", ""],
      [
        "先找两份说明书",
        "分别查 Tractor hitch category 和 Implement hitch category，记下型号与尺寸图页码。单有马力或接收口尺寸还无法判断。",
        "",
      ],
    ],
    reason:
      "PAE_33XJ5EYL 的 Specification 标 Category 1，Key Features 提到无需衬套。PPG_355YXMFE 标 Category 2 Only。两者同为 2 英寸接收口，不能互相替代。",
    missing: "请提供拖拉机、快换架和农具三份尺寸图，逐一核对两端连接点、销径、下销中心距和上钩净空。",
    seed: "3 point quick hitch",
    phrase: "quick hitch for category 1 tractor and box blade",
    askEn: "Does a 2 inch receiver mean the hitch fits my tractor?",
    words: "box blade, category 1, category 2, pin spacing",
    more: "hitch bushing, landscape rake, box blade",
    gap: "只有在特定农具需要且厂家批准的情况下，才把衬套列为配件候选。记录两端型号，不以同类商品共购替代核验。",
    media: "做一张三点悬挂与接收口的区分图。用两种颜色标出连接位置，按原厂图核对，不把外框宽度标成销距。",
    title: "Does a 2-inch receiver mean the hitch fits your tractor?",
    answer:
      "No. Both frames below have a 2-inch receiver, but their three-point hitch categories differ. Check the tractor and implement manuals first.",
    fit: "Match the three-point category at both ends. Compare pin diameters, lower pin spacing and top hook clearance with the model drawing.",
    stop: "Stop if either category is unknown, the two differ or the dimensions conflict. Ask the manufacturer to check the exact tractor and implement models.",
    name: "Yellow Category 1 quick hitch",
    sku: "PAE_33XJ5EYL",
    spec: "Category 1. Five top hook positions. Integrated 2 × 2 in receiver. Confirm implement geometry separately.",
    url: "https://www.garvee.com/products/garvee-heavy-duty-3-point-quick-pae-33xj5eyl",
    alt: "Green Category 2 quick hitch",
    altSku: "PPG_355YXMFE",
    altSpec:
      "Category 2 only. Five top hook positions and a 2 × 2 in receiver. Not a substitute for Category 1.",
    altUrl: "https://www.garvee.com/products/garvee-heavy-duty-4000lbs-3-point-ppg-355yxmfe",
    box: "The yellow frame includes a built-in receiver. Check the packing list for pins and locks before ordering extras. The listing says no bushings are needed for its intended fit.",
    branch:
      "Both are Category 1 | Compare the yellow frame drawing with the implement pins and top connection.\nBoth are Category 2 | Check the green model only. Confirm spacing and clearance.\nDifferent or unknown categories | Pause the purchase and request a documented match.",
    supplies: "",
    site: "",
    tools: "",
    pro: "",
    questions: "",
    caution:
      "Never modify the frame or pins to force a fit. Follow the lowest applicable equipment rating and check the manufacturer’s warranty terms.",
    follow:
      "Use the manual’s pre-use checks. If the latches do not engage as specified, stop and contact the equipment supplier.",
  },
];
