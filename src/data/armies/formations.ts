import type { LeftRightColumnSnapshot, HistoricalTelegram } from '../../types/archive';

export interface PreDeparturePowerNode {
  id: string;
  tier: 'highest' | 'executive' | 'frontline' | 'marginalized';
  bodyName: string;
  keyMembers: string;
  actualAuthority: string;
  note: string;
}

export const PRE_DEPARTURE_POWER_STRUCTURE_1934: PreDeparturePowerNode[] = [
  {
    id: 'pwr-troika',
    tier: 'highest',
    bodyName: '最高“三人团”（长征前夕实际决策核心）',
    keyMembers: '博古（秦邦宪，政治总负责）、李德（奥托·布劳恩，军事顾问与作战计划起草）、周恩来（军事督促与执行协调）',
    actualAuthority: '掌握第五次反“围剿”后期及战略转移准备阶段的最高机密与最终拍板权，重大突围计划在出发前未提交政治局全体会议充分讨论。',
    note: '据多方文献，该“三人团”并无正式党章授权，系危机状态下形成的事实最高战时决策小组。',
  },
  {
    id: 'pwr-politburo',
    tier: 'executive',
    bodyName: '中共中央政治局与书记处',
    keyMembers: '博古（总负责）、张闻天、周恩来、项英、陈云、毛泽东、朱德等',
    actualAuthority: '名义上是党内最高集体领导机关，但在1934年夏秋紧急军事状态下，多数委员并不知晓撤离时间与具体路线细节。',
    note: '张闻天虽为中华苏维埃共和国人民委员会主席，此时已因广昌战役与福建事变评价与博古产生裂痕。',
  },
  {
    id: 'pwr-cmc',
    tier: 'frontline',
    bodyName: '中革军委与红军总司令部',
    keyMembers: '朱德（军委主席、总司令）、周恩来（副主席、总政委）、王稼祥（副主席、总政治部主任，重伤休养）、刘伯承（总参谋长，曾一度被降职）',
    actualAuthority: '负责传达军委命令与野战协调，但作战细则与堡垒防御部署高度受李德方案牵制，前线军团长（彭德怀、林彪等）对“短促突击”怨言渐深。',
    note: '下辖红一（林彪/聂荣臻）、红三（彭德怀/杨尚昆）、红五（董振堂/李卓然）、红八（周昆/黄甦）、红九（罗炳辉/蔡树藩）五个野战军团及两个军委纵队。',
  },
  {
    id: 'pwr-marginalized',
    tier: 'marginalized',
    bodyName: '中华苏维埃共和国中央执行委员会（被边缘化状态）',
    keyMembers: '毛泽东（中央执行委员会主席，1934年秋于都养病）',
    actualAuthority: '保留名义国家元首职务与政治局委员身份，但无任何野战部队调动权，也未参与突围路线制定。',
    note: '另有项英、陈毅奉命留守中央苏区，主持中央分局与中华苏维埃办事处掩护主力突围。',
  },
];

export interface ForceComparisonRow {
  dimension: string;
  firstFrontArmy: string;
  fourthFrontArmy: string;
  sourceNote: string;
}

export const JUNE_1935_FORCE_COMPARISON: ForceComparisonRow[] = [
  {
    dimension: '1935年6月懋功会师时兵力（不同统计口径）',
    firstFrontArmy: '约 1 万至 1.5 万人（常见军史口径约 1 万余人至 2 万人以内；较出发时约 8.6 万人锐减逾八成）',
    fourthFrontArmy: '约 8 万人（下辖第 4、9、30、31、33 五个军，装备齐全、士气饱满）',
    sourceNote: '兵力数字因是否计入后勤/伤病员而有出入，双方实力悬殊约 1:5 至 1:8 为各方史料公认事实。',
  },
  {
    dimension: '武器装备与后勤状态',
    firstFrontArmy: '历经八个月连续强行军与激战，重武器几乎丢尽，每枪弹药极少，缺衣少鞋，伤病员比例高',
    fourthFrontArmy: '1935年3月强渡嘉陵江主动撤离川陕苏区，携带大量枪弹、机枪、电台、银元与被服，曾向一方面军支援大批物资与兵员',
    sourceNote: '红四方面军在物资与兵力上的巨大优势，是张国焘要求改组中央与军委的重要现实筹码。',
  },
  {
    dimension: '党政法统与组织地位',
    firstFrontArmy: '随行有中共中央政治局绝大多数委员、中革军委机关及共产国际承认的中央法统（注：红一方面军亦称中央红军，不能与下属“红一军团”混为一谈）',
    fourthFrontArmy: '拥有中共西北特区及川陕省委系统，张国焘系中共一大主持者与老资格政治局委员，但当时身边缺乏其他中央政治局委员',
    sourceNote: '“中央在手而兵微”与“重兵在握而无中央”的结构性张力，构成两军分歧的深层制度背景。',
  },
  {
    dimension: '主要领导核心',
    firstFrontArmy: '张闻天（总负责）、毛泽东、周恩来、朱德、博古、王稼祥；前线将领林彪、彭德怀、聂荣臻、董振堂、罗炳辉等',
    fourthFrontArmy: '张国焘（西北革命军事委员会主席）、徐向前（总指挥）、陈昌浩（政委）、王树声、李先念、周纯全、傅钟等',
    sourceNote: '切忌将红四方面军简单等同于张国焘个人，四方面军军事将领如徐向前等对北上与团结一直存在独立判断。',
  },
];

export const LEFT_RIGHT_COLUMN_SNAPSHOTS: LeftRightColumnSnapshot[] = [
  {
    id: 'lr-1935-08-06',
    date: '1935-08-06',
    label: '1935年8月上旬｜沙窝混编初定',
    context: '沙窝会议后，为打破两军隔阂并执行《夏洮战役计划》，中革军委将一、四方面军混合编组为左、右两路军分道北进，预定在甘南班佑、巴西、阿西一带会合后共同北出洮河。',
    leftColumn: {
      commander: '朱德（红军总司令）',
      politicalCommissar: '张国焘（红军总政委）、刘伯承（总参谋长）',
      units: ['红四方面军第9军、第31军、第33军（原序列含第32军/原红九军团）', '红一方面军第5军团（后改称红5军）、第9军团（后改称红32军）'],
      location: '四川马尔康卓克基—刷经寺一带',
      movement: '预定经阿坝向北过草地，向班佑方向与右路军靠拢。',
    },
    rightColumn: {
      commander: '徐向前（前敌总指挥）、叶剑英（参谋长）',
      politicalCommissar: '陈昌浩（前敌政委）',
      centralLeadersPresent: ['张闻天', '毛泽东', '周恩来（重病）', '博古', '王稼祥'],
      units: ['红一方面军第1军团（林彪/聂荣臻）、第3军团（彭德怀/杨尚昆）', '红四方面军第4军、第30军'],
      location: '四川松潘毛儿盖一带',
      movement: '预定由毛儿盖穿越松潘大草地，攻取包座、班佑，打开北上甘南门户。',
    },
    evidenceTier: 'contemporaneous',
    sourceIds: ['src-shawo-resolution-1935', 'src-mao-chronicle', 'src-red-army-4-history'],
  },
  {
    id: 'lr-1935-08-31',
    date: '1935-08-31',
    label: '1935年8月底｜右路军过草地取得包座大捷',
    context: '右路军历经七天惨烈行军穿越松潘草地，8月29—31日由徐向前、陈昌浩指挥红30军、红4军等部在包座全歼胡宗南部第49师大部，北上甘南通道已经打开。',
    leftColumn: {
      commander: '朱德',
      politicalCommissar: '张国焘（总参谋长刘伯承同行）',
      units: ['红9军、红31军、红5军、红32军等部'],
      location: '四川阿坝地区、嘎曲河（白河）两岸',
      movement: '抵达阿坝后停滞；张国焘以嘎曲河涨水无船、草地粮尽为由，迟迟不向班佑右路军靠拢。',
    },
    rightColumn: {
      commander: '徐向前',
      politicalCommissar: '陈昌浩',
      centralLeadersPresent: ['张闻天', '毛泽东', '周恩来', '博古', '王稼祥'],
      units: ['红1军团（驻俄界/巴西前哨方向）、红3军团（驻巴西）、红4军、红30军（驻包座/阿西）'],
      location: '四川若尔盖巴西、班佑、包座一带',
      movement: '已胜利打开北上通道，静待左路军来合后一举攻出甘南。',
    },
    evidenceTier: 'contemporaneous',
    sourceIds: ['src-xu-xiangqian-memoir', 'src-mao-chronicle', 'src-red-army-4-history'],
  },
  {
    id: 'lr-1935-09-10',
    date: '1935-09-10',
    label: '1935年9月10日｜巴西紧急分离，中央率一、三军团北上',
    context: '9月3日张国焘电称左路军改向阿坝南下；9月8—9日张国焘连续电令右路军陈昌浩、徐向前“南下，彻底开展党内斗争”。9月10日凌晨，中央紧急率领红3军团及军委纵队悄悄脱离巴西驻地，北上与红1军团会合；陈昌浩、徐向前随后率红4军、红30军南返与左路军会合。',
    leftColumn: {
      commander: '朱德（实际被架空，坚持反对分裂）',
      politicalCommissar: '张国焘',
      units: ['原左路军主力 + 随后南返会合的红4军、红30军（总兵力仍约8万人）'],
      location: '阿坝南返马尔康、大金川、芦山、天全方向',
      movement: '全面转向川康边南下，试图打下天全、芦山、雅安等产粮区建立根据地。',
    },
    rightColumn: {
      commander: '彭德怀（9月12日俄界会议后任陕甘支队司令员）、林彪（副司令员）',
      politicalCommissar: '毛泽东（陕甘支队政委）、叶剑英（参谋长）',
      centralLeadersPresent: ['张闻天', '毛泽东', '周恩来', '博古', '王稼祥'],
      units: ['原右路军中的红1军团、红3军团及军委纵队（合编为陕甘支队，约7000—8000人）'],
      location: '甘南俄界—腊子口方向',
      movement: '彻底脱离四方面军主力，孤军轻装突破腊子口，向陕甘边推进。',
    },
    evidenceTier: 'contemporaneous',
    sourceIds: ['src-zhang-sept-telegrams-1935', 'src-ejie-decision-1935', 'src-xu-xiangqian-memoir', 'src-ye-jianying-secret-telegram-debate'],
  },
  {
    id: 'lr-1936-07-02',
    date: '1936-07-02',
    label: '1936年7月｜南下受挫后甘孜会师，二、四方面军共同北上',
    context: '红四方面军南下在百丈关战役遭川军重创，退守西康甘孜高原，减员近半；1936年6月张国焘取消“第二中央”。红二、六军团北上至甘孜会师并正式组成红二方面军，与朱德、刘伯承、徐向前等共同促成再次过草地北上。',
    leftColumn: {
      commander: '徐向前（红四方面军）、贺龙（红二方面军）',
      politicalCommissar: '张国焘（西北局书记）、任弼时（西北局副书记、红二方面军政委）、朱德（红军总司令）',
      units: ['红四方面军（约4万人，含原一方面军红5军、红32军）', '红二方面军（红二、六军团，约1.6万余人）'],
      location: '西康甘孜—阿坝—甘南哈达铺—甘肃会宁',
      movement: '分路再过草地北上，经成徽两康战役打开甘南缺口，最终于1936年10月与红一方面军在会宁、将台堡实现三大主力大会师。',
    },
    rightColumn: {
      commander: '彭德怀（红一方面军/西方野战军司令员）',
      politicalCommissar: '毛泽东（西北军委主席）、周恩来、张闻天',
      centralLeadersPresent: ['张闻天', '毛泽东', '周恩来', '博古', '王稼祥'],
      units: ['红一方面军（含红一军团、红十五军团等，已扩编至近3万人）'],
      location: '陕北瓦窑堡—保安及陇东环县、海原迎接前线',
      movement: '已在陕北立足并完成东征、西征，派红一军团等部南下甘肃会宁、将台堡迎接二、四方面军会师。',
    },
    evidenceTier: 'contemporaneous',
    sourceIds: ['src-red-army-2-history', 'src-red-army-4-history', 'src-zhu-chronicle', 'src-xiao-ke-memoir'],
  },
];

export const KEY_TELEGRAMS_1935: HistoricalTelegram[] = [
  {
    id: 'tel-1935-09-03',
    date: '1935-09-03',
    sender: '张国焘（左路军，署朱、张名义发出）',
    recipient: '徐向前、陈昌浩并转中共中央（右路军）',
    summary: '称左路军进至嘎曲河后河水猛涨、既无船只又缺粮秣，继续北进草地极为困难，提出左路军改回阿坝并主张右路军亦准备南下。',
    archivalStatus: 'extant_published',
    significance: '这是左路军公开拒绝执行毛儿盖会议北上会合命令的第一份关键电报，直接引发9月初双方连续数日的密集电报争辩。',
    sourceIds: ['src-zhang-sept-telegrams-1935', 'src-mao-chronicle'],
  },
  {
    id: 'tel-1935-09-08-central',
    date: '1935-09-08（22时）',
    sender: '周恩来、张闻天、博古、徐向前、陈昌浩、毛泽东、王稼祥（七人联名）',
    recipient: '朱德、张国焘、刘伯承',
    summary: '在巴西由周恩来等起草联名急电，反复阐明南下川西敌军密集、藏羌高原缺粮难以立足，指出“北上为唯一正确出路”，恳请左路军克服困难迅速北进与右路军会合。',
    archivalStatus: 'extant_published',
    significance: '证明直至9月8日晚间，原右路军中的徐向前、陈昌浩仍与中央领导人共同署名劝说张国焘北上，说明两军内部并非铁板一块。',
    sourceIds: ['src-zhang-sept-telegrams-1935', 'src-zhou-chronicle', 'src-xu-xiangqian-memoir'],
  },
  {
    id: 'tel-1935-09-08-zhang',
    date: '1935-09-08',
    sender: '张国焘',
    recipient: '陈昌浩、徐向前（未抄送毛泽东、张闻天）',
    summary: '严厉指令红一、三军团及右路军立刻停止北进准备南下，并明确指示对坚持北上的中央成员“彻底开展党内斗争”。',
    archivalStatus: 'extant_published',
    significance: '电报现存公开档案中可见核心内容；“彻底开展党内斗争”的措辞标志着张国焘已决定以总政委权威强行压服中央北上主张。',
    sourceIds: ['src-zhang-sept-telegrams-1935', 'src-ye-jianying-secret-telegram-debate'],
  },
  {
    id: 'tel-1935-09-09-zhang',
    date: '1935-09-09',
    sender: '张国焘',
    recipient: '陈昌浩、徐向前',
    summary: '再次电令右路军坚决执行南下命令，并提及此前9月8日电指示务必贯彻。',
    archivalStatus: 'partial_or_paraphrased',
    significance: '紧接在9月8日电之后，促使陈昌浩态度发生根本转向，从联名主张北上转为服从张国焘南下命令。',
    sourceIds: ['src-zhang-sept-telegrams-1935', 'src-ye-jianying-secret-telegram-debate'],
  },
  {
    id: 'tel-1935-09-09-disputed',
    date: '1935-09-09（存在重大史料争议）',
    sender: '据事后回忆称系张国焘致陈昌浩密电（尚未发现独立档案原件）',
    recipient: '陈昌浩（据叶剑英、毛泽东1937年后回忆由叶剑英截获送交毛泽东）',
    summary: '事后回忆称电文中含有“如中央不听则武力解决/企图危害中央”之意；但现存公开档案仅见9月8日“彻底开展党内斗争”电，尚未发现明确写有“武力解决”字样的另一份原电，徐向前晚年回忆亦明确表示自己从未见过此类密电。',
    archivalStatus: 'memoir_only_disputed',
    significance: '本馆专设“密电争议”史料考辨页，严格区分“现存9月8日/9日电报”与“事后口述密电措辞”，不将未经档案核实的所谓全文当作定论。',
    sourceIds: ['src-ye-jianying-secret-telegram-debate', 'src-xu-xiangqian-memoir', 'src-salisbury-long-march'],
  },
  {
    id: 'tel-1935-09-10-central',
    date: '1935-09-10',
    sender: '中共中央（先行北上后致电）',
    recipient: '张国焘',
    summary: '指出左路军违背毛儿盖决议南下系严重政治错误，要求张国焘立刻停止南下，率部北上与中央会合。',
    archivalStatus: 'extant_published',
    significance: '中央已先期脱离右路军驻地，双方正式进入公开电报对峙与事实分裂阶段。',
    sourceIds: ['src-ejie-decision-1935', 'src-mao-chronicle'],
  },
];
