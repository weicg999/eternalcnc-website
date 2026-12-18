// 鑫永恒官网 · 静态 FAQ 知识库（方案 A：零后端、零出网、零维护）
// 数据源：官网真实信息（BaseLayout orgSchema / contact）+ E:\鑫永恒自动回复系统 4 份 HTML 的技术内容
// ⚠️ 联系信息必须以官网为准（sales@eternalcnc.com / +86 181 2398 3352 / 深圳宝安），
//    旧素材里的东莞地址、0769 电话、info@ 邮箱均为过时信息，已纠正。
// ⚠️ 设备台数/年限为口径敏感项，本知识库一律用模糊表述，避免制造新的口径冲突。
// ⚠️ 俄语答案为 AI 翻译，口径与英文一致（模糊年限、不碰敏感数字），建议母语者校对。
// ⚠️ 俄语关键词（西里尔词干）单独列出，不能复用中/英关键词。
// ⚠️ 2026-12-17 删语言：日/韩/西/德/阿/法 六语数据全部移除（LCL 市场零命中，站点从无这六种界面语言）。
//    删除的是数据层，不是页面——这六种语言从来没有独立 URL，不存在 410/301 处置。

export interface FaqItem {
  id: string;
  /** 英文匹配关键词（含同义/拼写变体） */
  kw: string[];
  /** 中文匹配关键词 */
  kwZh: string[];
  /** 俄语匹配关键词（西里尔词干） */
  kwRu?: string[];
  en: { q: string; a: string };
  zh: { q: string; a: string };
  /** 俄语答案（可选，AI 翻译） */
  ru?: { q: string; a: string };
}

export const COMPANY = {
  email: 'sales@eternalcnc.com',
  phone: '+86 181 2398 3352',
  name: 'Eternal CNC (Xinyongheng Precision Industry Co., Ltd.)',
  nameZh: '鑫永恒（深圳）精密实业有限公司',
  location: 'Shenzhen, China',
  locationZh: '中国深圳（宝安区）',
  site: 'https://eternalcnc.com',
};

export const faqItems: FaqItem[] = [
  {
    id: 'services',
    kw: ['service', 'services', 'capabilit', 'milling', 'turning', 'grinding', 'edm', 'wire', '5 axis', '5-axis', 'cnc', 'what do you', 'offer', 'do you provide', 'do you machine', 'can you make'],
    kwZh: ['服务', '加工', '工艺', '铣', '车', '磨', '线切割', '五轴', '能力', '做什么', '能加工', '可加工', '能做', '能做吗', '接单', '做零件'],
    kwRu: ['услуг', 'обработк', 'фрезер', 'токарн', 'шлифов', 'электроэрози', '5-ос', 'cnc', 'предоставляете', 'чпу'],
    en: {
      q: 'What CNC services do you provide?',
      a: 'We provide full CNC precision machining:\n• CNC milling — 3/4/5-axis, up to 1200×600×500mm, ±0.01mm\n• CNC turning — up to Ø500mm\n• Precision grinding (subcontracted, re-inspected in-house) — tolerance confirmed at quotation\n• Wire EDM (subcontracted, re-inspected in-house) — up to 400mm cut height, tolerance confirmed at quotation\nPlus free DFM analysis, surface treatment and full quality inspection. We focus on non-standard custom machining — from a single piece to volume production.',
    },
    zh: {
      q: '你们提供哪些 CNC 加工服务？',
      a: '我们提供完整的 CNC 精密加工：\n• CNC 铣削 — 3/4/5 轴联动，最大 1200×600×500mm，精度 ±0.01mm\n• CNC 车削 — 最大直径 Ø500mm\n• 精密磨削（外协，厂内复检）— 公差在报价时确认\n• 线切割（Wire EDM，外协，厂内复检）— 最大切高 400mm，公差在报价时确认\n另提供免费 DFM 分析、表面处理与全尺寸质量检测。我们专注非标定制，1 件起做，打样到量产都接。',
    },
    ru: {
      q: 'Какие услуги ЧПУ-обработки вы предоставляете?',
      a: 'Мы предоставляем полный спектр прецизионной ЧПУ-обработки:\n• Фрезерная обработка — 3/4/5-осевая, до 1200×600×500 мм, ±0,01 мм\n• Токарная обработка — до Ø500 мм\n• Прецизионное шлифование (субподряд, перепроверка у нас) — допуск подтверждается при расчёте\n• Проволочная электроэрозионная обработка (Wire EDM, субподряд, перепроверка у нас) — высота реза до 400 мм, допуск подтверждается при расчёте\nТакже бесплатный DFM-анализ, обработка поверхности и полный контроль размеров. Мы специализируемся на нестандартной обработке по индивидуальным заказам — от одной детали до серии.',
    },
  },
  {
    id: 'materials',
    kw: ['material', 'aluminum', 'aluminium', 'stainless', 'steel', 'titanium', 'plastic', '6061', '7075', '316', 'peek', 'delrin', 'brass', 'what metal', 'carbon fiber', 'carbon fibre', 'cfrp', 'carbon steel', 'tool steel', 'engineering plastic'],
    kwZh: ['材料', '哪些材料', '什么材料', '铝', '不锈钢', '钛', '塑料', '铜', '6061', '7075', '316', 'peek', '材质', '钢件', '碳钢', '碳纤维', '复材', '工程塑料', '钛合金', '钢'],
    kwRu: ['материал', 'алюмин', 'нержаве', 'титан', 'пластик', 'сталь', 'латун', 'медь', '6061', '7075', '316', 'peek', 'какие материалы', 'с какими материалами'],
    en: {
      q: 'What materials do you work with?',
      a: '30+ metals and engineering plastics:\n• Aluminum: 6061-T6, 7075-T6, 2024-T3, 5052-H32, MIC6\n• Stainless steel: 303, 304, 316L, 17-4 PH, 416\n• Carbon/alloy steel: 1018, 1045, 4140, 4340\n• Titanium: Grade 2, Grade 5 (Ti-6Al-4V)\n• Engineering plastics: POM (Delrin), PA6, PEEK, PTFE, UHMW-PE\n• Copper & brass: C360, C172 beryllium copper\nComposites such as carbon fibre need individual engineering review (limited by part structure and post-processing). Special materials available on request.',
    },
    zh: {
      q: '你们能加工哪些材料？',
      a: '支持 30+ 种金属和工程塑料：\n• 铝合金：6061-T6、7075-T6、2024-T3、5052-H32、MIC6\n• 不锈钢：303、304、316L、17-4 PH、416\n• 碳钢/合金钢：1018、1045、4140、4340\n• 钛合金：Grade 2、Grade 5 (Ti-6Al-4V)\n• 工程塑料：POM（Delrin）、PA6、PEEK、PTFE、UHMW-PE\n• 铜及黄铜：C360 黄铜、C172 铍铜\n碳纤维等复合材料需工程师单独评估（受结构与后续处理条件限制）。特殊材料可单独咨询。',
    },
    ru: {
      q: 'С какими материалами вы работаете?',
      a: 'Более 30 металлов и инженерных пластиков:\n• Алюминий: 6061-T6, 7075-T6, 2024-T3, 5052-H32, MIC6\n• Нержавеющая сталь: 303, 304, 316L, 17-4 PH, 416\n• Углеродистая/легированная сталь: 1018, 1045, 4140, 4340\n• Титан: Grade 2, Grade 5 (Ti-6Al-4V)\n• Инженерные пластики: POM (Delrin), PA6, PEEK, PTFE, UHMW-PE\n• Медь и латунь: C360, бериллиевая медь C172\nКомпозиты (углеволокно и др.) требуют отдельной оценки инженером (ограничения по конструкции и последующей обработке). Специальные материалы — по запросу.',
    },
  },
  {
    id: 'tolerance',
    kw: ['tolerance', 'precision', 'accuracy', '0.005', '0.01', 'micron', 'surface finish', 'ra ', 'flatness', 'how accurate', 'how precise'],
    kwZh: ['公差', '精度', '精确', '光洁度', '粗糙度', '平面度', '准不准', '0.01'],
    kwRu: ['допуск', 'точность', 'шероховатост', 'плоскостность', '0.005', '0.01', 'прецизион'],
    en: {
      q: "What tolerances and accuracy can you hold?",
      a: '• Dimensional tolerance: ±0.05mm standard, ±0.01mm precision\n• Positional tolerance: ±0.1mm standard, ±0.02mm precision\n• Surface finish: Ra 0.8–3.2µm; Ra 0.8µm must be specified at RFQ (it changes the price)\n• Grinding, wire EDM and Ra 0.4µm or finer: not offered\nGeneral tolerance per ISO 2768-m.',
    },
    zh: {
      q: '你们的加工精度和公差能达到多少？',
      a: '• 尺寸公差：标准 ±0.05mm，精密 ±0.01mm\n• 位置公差：标准 ±0.1mm，精密 ±0.02mm\n• 表面粗糙度：Ra 0.8–3.2µm，Ra0.8 需在询价时指定（影响报价）\n• 磨削、线切割、Ra0.4µm 及更优：不在我司能力范围\n通用公差按 ISO 2768-m 执行。',
    },
    ru: {
      q: 'Какие допуски и точность вы обеспечиваете?',
      a: '• Допуск на размер: стандарт ±0,05 мм, прецизионно ±0,01 мм\n• Допуск на положение: стандарт ±0,1 мм, прецизионно ±0,02 мм\n• Шероховатость: Ra 0,8–3,2 мкм; Ra 0,8 мкм указывается при запросе (влияет на цену)\n• Шлифование, электроэрозионная резка и Ra 0,4 мкм и точнее: не выполняем\nОбщие допуски по ISO 2768-m.',
    },
  },
  {
    id: 'quote',
    kw: ['quote', 'quotation', 'price', 'cost', 'pricing', 'how much', 'rfq', 'get a quote', 'how to order', 'order'],
    kwZh: ['报价', '价格', '多少钱', '费用', '询价', '下单', '怎么买', '成本'],
    kwRu: ['расчёт', 'расчет', 'стоимост', 'цена', 'цену', 'сколько стоит', 'запрос', 'rfq', 'заказ', 'котиров', 'оферт'],
    en: {
      q: 'How do I get a quote?',
      a: 'Email the following to ' + COMPANY.email + ' and we reply within 24 hours (usually within 2 hours):\n• 3D model (STEP preferred; also IGES, STL, X_T, SolidWorks)\n• 2D drawing (PDF/DXF) with key dimensions\n• Material grade\n• Quantity and lead-time requirement\n• Surface treatment or special requirements\nYou can also use the RFQ form on our website.',
    },
    zh: {
      q: '怎么获取报价？需要提供什么？',
      a: '把以下信息发到 ' + COMPANY.email + '，我们 24 小时内回复（通常 2 小时内）：\n• 3D 模型（推荐 STEP，也支持 IGES、STL、X_T、SolidWorks）\n• 带关键尺寸的 2D 图纸（PDF/DXF）\n• 材料牌号\n• 数量与交期要求\n• 表面处理等特殊要求\n也可直接在官网提交询价表单。',
    },
    ru: {
      q: 'Как получить расчёт стоимости?',
      a: 'Отправьте следующее на ' + COMPANY.email + ', ответим в течение 24 часов (обычно в течение 2 часов):\n• 3D-модель (рекомендуется STEP; также IGES, STL, X_T, SolidWorks)\n• 2D-чертёж (PDF/DXF) с ключевыми размерами\n• Марка материала\n• Количество и требуемый срок\n• Обработка поверхности и особые требования\nТакже можно использовать форму запроса на нашем сайте.',
    },
  },
  {
    id: 'file-format',
    kw: ['file', 'format', 'step', 'stp', 'iges', 'igs', 'stl', 'parasolid', 'x_t', 'solidworks', 'sldprt', 'dxf', 'pdf', 'cad', 'drawing', '3d model', 'upload'],
    kwZh: ['文件', '格式', 'step', 'iges', 'stl', '图纸', '模型', '上传', 'cad', 'pdf', 'dxf'],
    kwRu: ['файл', 'формат', 'step', 'iges', 'stl', 'чертёж', 'чертеж', 'cad', 'pdf', 'dxf', 'модел'],
    en: {
      q: 'What CAD file formats do you accept?',
      a: '3D models: STEP (.step/.stp), IGES (.igs/.iges), STL, Parasolid (.x_t), SolidWorks (.sldprt)\n2D drawings: PDF, DXF\nRecommendation: STEP gives the highest accuracy and fastest quoting.',
    },
    zh: {
      q: '你们接受哪些 CAD 文件格式？',
      a: '3D 模型：STEP (.step/.stp)、IGES (.igs/.iges)、STL、Parasolid (.x_t)、SolidWorks (.sldprt)\n2D 图纸：PDF、DXF\n推荐：STEP 精度最高、兼容性最好，报价最准最快。',
    },
    ru: {
      q: 'Какие форматы CAD-файлов вы принимаете?',
      a: '3D-модели: STEP (.step/.stp), IGES (.igs/.iges), STL, Parasolid (.x_t), SolidWorks (.sldprt)\n2D-чертежи: PDF, DXF\nРекомендация: STEP даёт наивысшую точность и самое быстрое составление расчёта.',
    },
  },
  {
    id: 'moq',
    kw: ['moq', 'minimum order', 'minimum quantity', 'prototype', 'small batch', 'low volume', 'one off', '1 piece', 'quantity'],
    kwZh: ['起订量', '最小', '打样', '小批量', '样品', '一件', '数量', 'moq'],
    kwRu: ['moq', 'минимальн', 'минимальный заказ', 'прототип', 'мелкосерийн', 'образец', 'количество', '1 шт'],
    en: {
      q: 'What is your minimum order quantity (MOQ)?',
      a: 'No strict MOQ:\n• Prototypes: 1–5 pieces\n• Small-to-medium batches: tens to hundreds\n• Production: 10,000+\nPricing scales down with quantity, and single-piece prototype pricing is still competitive.',
    },
    zh: {
      q: '最小起订量（MOQ）是多少？',
      a: '没有严格起订量限制：\n• 原型件：支持 1–5 件小批量打样\n• 中小批量：几十到几百件\n• 大批量：10,000 件以上\n价格随数量阶梯下降，单件打样定价也有竞争力。',
    },
    ru: {
      q: 'Какой у вас минимальный объём заказа (MOQ)?',
      a: 'Строгого MOQ нет:\n• Прототипы: 1–5 шт.\n• Мелкие и средние партии: от десятков до сотен\n• Серийное производство: от 10 000 шт.\nЦена снижается с ростом количества, при этом цена единичного прототипа остаётся конкурентоспособной.',
    },
  },
  {
    id: 'dfm',
    kw: ['dfm', 'manufacturability', 'design for manufacturing', 'design review', 'optimize', 'feedback'],
    kwZh: ['可制造性', 'dfm', '设计评审', '优化建议', '工艺分析'],
    kwRu: ['dfm', 'технологичност', 'производств', 'анализ', 'оптимизац', 'конструкц'],
    en: {
      q: 'Do you provide DFM (Design for Manufacturability) analysis?',
      a: 'Yes, free of charge. At quoting stage our engineers review your design to:\n• Flag issues affecting cost, lead time or quality\n• Suggest optimizations to reduce cost while keeping function\n• Include tolerance analysis and material selection advice\nDFM feedback is delivered together with the quote at no extra cost.',
    },
    zh: {
      q: '你们提供 DFM 可制造性分析吗？',
      a: '提供，且免费。报价阶段工程师会对图纸做可制造性评审：\n• 指出影响成本、周期或质量的设计问题\n• 在保证功能的前提下给出降本优化建议\n• 包含公差分析与材料选择建议\nDFM 反馈随报价一起提供，不额外收费。',
    },
    ru: {
      q: 'Вы делаете DFM-анализ (технологичность конструкции)?',
      a: 'Да, бесплатно. На этапе расчёта наши инженеры проверяют вашу конструкцию:\n• Выявляют проблемы, влияющие на стоимость, сроки и качество\n• Предлагают оптимизацию для снижения стоимости при сохранении функций\n• Включают анализ допусков и рекомендации по выбору материала\nDFM-заключение предоставляется вместе с расчётом без дополнительной платы.',
    },
  },
  {
    id: 'lead-time',
    kw: ['lead time', 'leadtime', 'delivery', 'how long', 'turnaround', 'when', 'deadline', 'urgent', 'rush', 'schedule', 'timeline'],
    kwZh: ['交期', '多久', '时间', '周期', '加急', '什么时候', '交货'],
    kwRu: ['срок', 'сроки', 'изготовлени', 'доставк', 'как долго', 'срочн', 'когда', 'график'],
    en: {
      q: 'What is your standard lead time?',
      a: '• Prototypes: 3–5 business days\n• Standard orders: 7–10 business days\n• Larger volumes: lead time depends on quantity, material and surface finish — we give you a firm date in the quotation, and we hold it.\nRush requests: tell us the date you need; we confirm feasibility and any rush fee against our production schedule.',
    },
    zh: {
      q: '标准交期是多久？',
      a: '• 打样：3–5 个工作日\n• 常规订单：7–10 个工作日\n• 批量订单：交期取决于数量、材料和表面处理，我们在报价单上给一个确定日期，并守住这个日期。\n需要加急请告知期望到货日，我们按实际排产回复能否接单及加急费用。',
    },
    ru: {
      q: 'Каковы ваши стандартные сроки изготовления?',
      a: '• Прототипы: 3–5 рабочих дней\n• Стандартные заказы: 7–10 рабочих дней\n• Серийные партии: срок зависит от количества, материала и вида обработки поверхности — мы указываем точную дату в смете и соблюдаем её.\nСрочный заказ: сообщите нужную дату, мы ответим, возможно ли это по нашему плану производства, и размер срочной надбавки.',
    },
  },
  {
    id: 'shipping',
    kw: ['ship', 'shipping', 'delivery', 'worldwide', 'international', 'dhl', 'fedex', 'ups', 'export', 'logistics', 'freight', 'ddp', 'customs'],
    kwZh: ['发货', '物流', '全球', '快递', '出口', '国际', 'dhl', '海运', '报关'],
    kwRu: ['доставк', 'отправк', 'международ', 'по всему миру', 'dhl', 'fedex', 'ups', 'экспорт', 'логистик', 'морем', 'ddp', 'таможн'],
    en: {
      q: 'Do you ship worldwide? What are the shipping options?',
      a: 'Yes, worldwide from Shenzhen/China:\n• Express: DHL, FedEx, UPS — 3–5 days to major cities\n• Sea freight: best for large orders\n• Export handling: full export documentation\n• DDP available for most destinations',
    },
    zh: {
      q: '支持全球发货吗？物流方式有哪些？',
      a: '支持全球配送，从深圳发货：\n• 快递：DHL、FedEx、UPS，全球主要城市 3–5 天\n• 海运：大批量订单成本更优\n• 出口：负责全套出口文件\n• 大多数目的地可提供 DDP 完税交货',
    },
    ru: {
      q: 'Вы отправляете по всему миру? Какие варианты доставки?',
      a: 'Да, отправляем по всему миру из Шэньчжэня (Китай):\n• Экспресс: DHL, FedEx, UPS — 3–5 дней до крупных городов\n• Морская доставка: оптимальна для крупных заказов\n• Экспорт: полное оформление экспортных документов\n• DDP доступен для большинства направлений',
    },
  },
  {
    id: 'quality',
    kw: ['quality', 'inspection', 'cmm', 'report', 'fai', 'iso', 'certificate', 'material cert', 'rohs', 'reach', 'traceability', 'defect', 'problem'],
    kwZh: ['质量', '检测', '三坐标', '报告', '检验', 'iso', '认证', '材质证明', 'rohs', '追溯', '有问题', '次品', '质检', '品质', '质检体系', '质量体系'],
    kwRu: ['качеств', 'контрол', 'инспекц', 'кмм', 'cmm', 'отчёт', 'отчет', 'fai', 'iso', 'сертификат', 'rohs', 'reach', 'прослеживаемост', 'дефект'],
    en: {
      q: 'What is your quality control system?',
      a: 'Full-process quality control:\n• First Article Inspection (FAI) on every batch\n• In-process sampling at multiple nodes\n• 100% final inspection of critical dimensions\n• In-house 2.5D vision measuring machine plus precision gauges for routine dimensions\n• Bridge-type CMM on request through an affiliated family-group inspection centre (not in-house standard equipment)\n• Material certificates, RoHS/REACH compliance, full traceability\nISO 9001:2015 certified — Certificate No. 49226Q00513R001, issued by IAFI International Certification (Beijing) Co., Ltd. (CNAS C270-M, IAF MLA signatory), valid to 7 Dec 2029. PPAP/FAI documents available on request.',
    },
    zh: {
      q: '你们的质量控制体系是怎样的？',
      a: '全过程品质管控：\n• 首件检验（FAI）：每批首件全尺寸检测\n• 过程检验：加工过程中多节点抽检\n• 终检：出厂前 100% 关键尺寸检验\n• 厂内 2.5D 影像测量仪 + 精密量具做常规尺寸检测\n• 桥式三坐标（CMM）按需由家族关联检测中心送检（非本公司标配设备）\n• 材质证明、RoHS/REACH 合规、完整可追溯\n已通过 ISO 9001:2015 认证（证书编号 49226Q00513R001，艾尔弗国际认证颁发，CNAS 认可，有效期至 2029 年 12 月 7 日），可按需提供 PPAP/FAI 文件。',
    },
    ru: {
      q: 'Как устроена ваша система контроля качества?',
      a: 'Полный контроль качества на всех этапах:\n• Первичная проверка изделия (FAI) для каждой партии\n• Выборочный контроль на нескольких этапах процесса\n• 100% финальная проверка критических размеров\n• Внутренний 2.5D-видеоизмеритель и прецизионные средства измерений для обычных размеров\n• Мостовой КИМ — по запросу через инспекционный центр семейной группы (не штатное оборудование завода)\n• Сертификаты на материалы, соответствие RoHS/REACH, полная прослеживаемость\nСертифицированы по ISO 9001:2015 — сертификат № 49226Q00513R001, выдан IAFI International Certification (Beijing) Co., Ltd. (CNAS C270-M, подписант IAF MLA), действует до 07.12.2029. Документы PPAP/FAI — по запросу.',
    },
  },
  {
    id: 'payment',
    kw: ['payment', 'pay', 'tt', 'wire transfer', 'paypal', 'lc', 'letter of credit', 'terms', 'deposit', 'net 30', 'invoice', 'how to pay', 'how do i pay', 'pay you'],
    kwZh: ['付款', '支付', '电汇', 'paypal', '信用证', '定金', '账期', '怎么付', '收款', '收钱', '打款', '汇款', '结款', '怎么收'],
    kwRu: ['оплат', 'платёж', 'платеж', 'т/т', 'tt', 'банковский перевод', 'paypal', 'аккредитив', 'lc', 'предоплат', 'условия'],
    en: {
      q: 'What payment methods do you accept?',
      a: '• T/T (wire transfer)\n• PayPal\n• Letter of Credit (L/C) for large orders\nStandard terms: 50% deposit + 50% before shipment. Established customers can apply for Net-30. We only accept corporate account payments — no personal accounts.',
    },
    zh: {
      q: '支持哪些付款方式？',
      a: '• 电汇（T/T）\n• PayPal\n• 信用证（L/C，适用于大额订单）\n标准付款条件：50% 定金 + 50% 发货前付清。合作稳定客户可申请 Net-30 月结。仅接受对公账户付款，不接受私人账户收款。',
    },
    ru: {
      q: 'Какие способы оплаты вы принимаете?',
      a: '• T/T (банковский перевод)\n• PayPal\n• Аккредитив (L/C) для крупных заказов\nСтандартные условия: 50% предоплата + 50% перед отгрузкой. Постоянные клиенты могут оформить Net-30. Принимаем оплату только на корпоративный счёт, личные счета не принимаются.',
    },
  },
  {
    id: 'confidentiality',
    kw: ['nda', 'confidential', 'confidentiality', 'ip', 'intellectual', 'secret', 'secure', 'protect', 'design safe', 'proprietary'],
    kwZh: ['保密', 'nda', '知识产权', '安全', '图纸保密', '隐私', '保护'],
    kwRu: ['nda', 'конфиденциальн', 'интеллектуальн', 'секрет', 'защит', 'безопасн', 'чертеж', 'чертёж'],
    en: {
      q: 'Will you keep my drawings confidential?',
      a: 'Yes. We take IP protection seriously:\n• NDA can be signed before receiving drawings\n• Files stored in an access-controlled system\n• Strict internal information-security process\nYour drawings and design information are kept strictly confidential.',
    },
    zh: {
      q: '你们会保密吗？图纸和设计安全怎么保障？',
      a: '会。我们非常重视客户知识产权：\n• 接收图纸前可签署 NDA 保密协议\n• 文件存于带访问权限控制的安全系统\n• 严格的内部信息安全管理流程\n客户图纸与设计信息绝对保密。',
    },
    ru: {
      q: 'Вы сохраните конфиденциальность моих чертежей?',
      a: 'Да. Мы серьёзно относимся к защите интеллектуальной собственности:\n• NDA можно подписать до передачи чертежей\n• Файлы хранятся в системе с контролем доступа\n• Строгие внутренние процедуры информационной безопасности\nВаши чертежи и конструкторская информация строго конфиденциальны.',
    },
  },
  {
    id: 'surface',
    kw: ['surface', 'finish', 'surface finishes', 'anodize', 'anodizing', 'plating', 'nickel', 'zinc', 'polish', 'bead blast', 'passivation', 'powder coat', 'black oxide', 'coating'],
    kwZh: ['表面处理', '阳极氧化', '电镀', '镀镍', '镀锌', '抛光', '喷砂', '钝化', '喷涂', '发黑', '氧化', '膜厚', '盐雾', '怎么检验', '表面检验'],
    kwRu: ['поверхност', 'покрыт', 'анодирован', 'никелирован', 'цинкован', 'полировк', 'пескостру', 'пассивац', 'порошков', 'оксидирован', 'отделк'],
    en: {
      q: 'What surface finishes do you offer?',
      a: '• Anodizing Type II / Type III (hard) — aluminum\n• Electroless nickel, chrome plating — steel/copper\n• Zinc plating, black oxide — carbon steel\n• Passivation — stainless steel\n• Bead blasting, polishing / mirror finish\n• Powder coating\nAnodizing and plating are carried out by long-term qualified suppliers; appearance and coating thickness are accepted against the drawing or agreed standard. The exact inspection method and instruments (they differ by process and standard) are confirmed by our engineers and written into the order terms. Surface treatment adds to lead time (roughly +1 to +5 days depending on process).',
    },
    zh: {
      q: '你们提供哪些表面处理？',
      a: '• 阳极氧化 Type II / 硬质 Type III — 铝合金\n• 化学镀镍、电镀铬 — 钢、铜\n• 镀锌、发黑 — 碳钢\n• 钝化 — 不锈钢\n• 喷砂、抛光/镜面\n• 粉末喷涂\n阳极氧化与电镀由长期配套供应商完成，外观与膜厚按图纸或约定标准验收；具体检验方法与仪器（不同工艺、标准不同）由工程师确认后写入订单条款。表面处理在机加工后叠加，视工艺增加约 1–5 天交期。',
    },
    ru: {
      q: 'Какие виды обработки поверхности вы предлагаете?',
      a: '• Анодирование Type II / твёрдое Type III — алюминий\n• Химическое никелирование, хромирование — сталь/медь\n• Цинкование, оксидирование — углеродистая сталь\n• Пассивация — нержавеющая сталь\n• Пескоструйная обработка, полировка/зеркальная отделка\n• Порошковая окраска\nАнодирование и гальваническое покрытие выполняют постоянные проверенные поставщики; внешний вид и толщина покрытия принимаются по чертежу или согласованному стандарту. Конкретный метод и приборы контроля (зависят от процесса и стандарта) подтверждает инженер и фиксирует в условиях заказа. Обработка поверхности добавляет время (примерно +1…+5 дней в зависимости от процесса).',
    },
  },
  {
    id: 'contact',
    kw: ['contact', 'email', 'phone', 'whatsapp', 'address', 'location', 'where are you', 'company', 'about you', 'hours', 'who are you'],
    kwZh: ['联系', '邮箱', '电话', '地址', '在哪', '公司', '介绍', '微信', '工作时间', '怎么找'],
    kwRu: ['контакт', 'email', 'почт', 'телефон', 'адрес', 'где вы', 'связаться', 'написать', 'позвонить'],
    en: {
      q: 'How do I contact you?',
      a: '• Email: ' + COMPANY.email + '\n• Phone: ' + COMPANY.phone + '\n• Location: ' + COMPANY.location + '\n• Website: ' + COMPANY.site + '\nWe typically respond within 2 business hours on working days.',
    },
    zh: {
      q: '怎么联系你们？',
      a: '• 邮箱：' + COMPANY.email + '\n• 电话：' + COMPANY.phone + '\n• 地址：' + COMPANY.locationZh + '\n• 官网：' + COMPANY.site + '\n工作日通常 2 小时内回复。',
    },
    ru: {
      q: 'Как с вами связаться?',
      a: '• Email: ' + COMPANY.email + '\n• Телефон: ' + COMPANY.phone + '\n• Расположение: ' + COMPANY.location + '\n• Сайт: ' + COMPANY.site + '\nОбычно отвечаем в течение 2 рабочих часов в рабочие дни.',
    },
  },
];
