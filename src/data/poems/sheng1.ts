import type { Poem } from '../../types';
import { R, REFS } from '../helpers';

/** 盛唐诗歌·李白、杜甫、王维 */
export const SHENG_POEMS_1: Poem[] = [
  // ═══════════ 李白 ═══════════
  {
    id: 'libai-jingyesi',
    title: '静夜思',
    poetId: 'libai',
    genre: '五言绝句',
    themes: ['思乡思亲'],
    text: '床前明月光，疑是地上霜。\n举头望明月，低头思故乡。',
    date: { note: '创作年份待考（一说作于扬州旅舍，约开元十三年）' },
    place: { uncertain: true, note: '创作地点待考（一说扬州旅舍，无确证）' },
    background: '以明白如话的语言写客中望月思乡，为传诵最广的唐诗之一。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: false,
    variantNote: '通行本文字；宋本《李太白文集》作“举头望山月”',
    sources: REFS(R('qts', 'A'), R('zsh', 'B'), R('lbjz', 'B', '系年存疑说明')),
  },
  {
    id: 'libai-wanglushan',
    title: '望庐山瀑布',
    poetId: 'libai',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '日照香炉生紫烟，遥看瀑布挂前川。\n飞流直下三千尺，疑是银河落九天。',
    date: { year: 725, uncertain: true, note: '约开元十三年初游庐山时作' },
    place: { loc: 'lushan' },
    background: '以奇想写庐山瀑布之壮观，“银河落九天”为千古名句。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年'), R('tsjs', 'B', '望庐山瀑布条目')),
  },
  {
    id: 'libai-zaofabaidi',
    title: '早发白帝城',
    poetId: 'libai',
    genre: '七言绝句',
    themes: ['山水田园', '人生感悟'],
    text: '朝辞白帝彩云间，千里江陵一日还。\n两岸猿声啼不住，轻舟已过万重山。',
    date: { year: 759 },
    place: { loc: 'kuizhou', note: '作于白帝城至江陵途中' },
    background: '乾元二年（759）流放夜郎途中至白帝城遇赦，乘舟东下，作此诗，欢快之情溢于言表。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年'), R('tsjs', 'B', '早发白帝城条目')),
  },
  {
    id: 'libai-huanghelou',
    title: '黄鹤楼送孟浩然之广陵',
    poetId: 'libai',
    genre: '七言绝句',
    themes: ['送别怀人'],
    text: '故人西辞黄鹤楼，烟花三月下扬州。\n孤帆远影碧空尽，唯见长江天际流。',
    date: { year: 728, uncertain: true, note: '约开元十六年（一说开元二十年后）' },
    place: { loc: 'huanghelou' },
    background: '于江夏黄鹤楼送孟浩然东下扬州，情寓景中，为送别诗名篇。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年'), R('tsjs', 'B', '黄鹤楼送孟浩然之广陵条目')),
  },
  {
    id: 'libai-zengwanglun',
  funFact: '桃花潭畔一个寻常村人，因送了一程路，被李白写进诗里，自此青史留名——现如今，人人记得汪伦，亦记得桃花潭的深浅。',
    title: '赠汪伦',
    poetId: 'libai',
    genre: '七言绝句',
    themes: ['送别怀人', '爱情与友情'],
    text: '李白乘舟将欲行，忽闻岸上踏歌声。\n桃花潭水深千尺，不及汪伦送我情。',
    date: { year: 755, uncertain: true, note: '约天宝十四载游泾县时作' },
    place: { loc: 'taohuatan' },
    background: '游泾县桃花潭，村人汪伦以美酒相待，临别踏歌相送，李白作诗以赠。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年'), R('tsjs', 'B', '赠汪伦条目')),
  },
  {
    id: 'libai-wangtianmen',
    title: '望天门山',
    poetId: 'libai',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '天门中断楚江开，碧水东流至此回。\n两岸青山相对出，孤帆一片日边来。',
    date: { year: 725, uncertain: true, note: '约开元十三年出蜀东游途中作' },
    place: { loc: 'tianmenshan' },
    background: '写天门山夹江对峙之景，气势开阔。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年'), R('tsjs', 'B', '望天门山条目')),
  },
  {
    id: 'libai-jingtingshan',
    title: '独坐敬亭山',
    poetId: 'libai',
    genre: '五言绝句',
    themes: ['山水田园', '人生感悟'],
    text: '众鸟高飞尽，孤云独去闲。\n相看两不厌，只有敬亭山。',
    date: { year: 753, uncertain: true, note: '约天宝十二三载游宣城时作' },
    place: { loc: 'jingtingshan' },
    background: '写独坐观山、物我两忘之境，为五绝名篇。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年'), R('tsjs', 'B', '独坐敬亭山条目')),
  },
  {
    id: 'libai-emeishan',
    title: '峨眉山月歌',
    poetId: 'libai',
    genre: '七言绝句',
    themes: ['山水田园', '思乡思亲'],
    text: '峨眉山月半轮秋，影入平羌江水流。\n夜发清溪向三峡，思君不见下渝州。',
    date: { year: 724 },
    place: { loc: 'emeishan', note: '作于离蜀途中' },
    background: '开元十二年秋离蜀东游，诗写峨眉山月与离乡之情。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年')),
  },
  {
    id: 'libai-dujingmen',
    title: '渡荆门送别',
    poetId: 'libai',
    genre: '五言律诗',
    themes: ['山水田园', '送别怀人'],
    text: '渡远荆门外，来从楚国游。\n山随平野尽，江入大荒流。\n月下飞天镜，云生结海楼。\n仍怜故乡水，万里送行舟。',
    date: { year: 724, uncertain: true, note: '约开元十二年出蜀后作' },
    place: { loc: 'xiazhou', note: '荆门，今湖北宜都一带长江边' },
    background: '出蜀东游经荆门山时作，写江出三峡后平野开阔之景。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年'), R('tsjs', 'B', '渡荆门送别条目')),
  },
  {
    id: 'libai-qiupuge',
    title: '秋浦歌·其十五',
    poetId: 'libai',
    genre: '五言绝句',
    themes: ['人生感悟'],
    text: '白发三千丈，缘愁似个长。\n不知明镜里，何处得秋霜。',
    date: { year: 753, uncertain: true, note: '约天宝十二三载游秋浦时作' },
    place: { loc: 'qiupu' },
    background: '《秋浦歌》十七首之一，以极度夸张写愁思之深。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年')),
  },
  {
    id: 'libai-jiangjinjiu',
    funFact: '嵩山一场对饮，两位座上客被李白写进诗里，自此名垂青史——人人会背「岑夫子，丹丘生」，但却未必知道他们名叫岑勋与元丹丘。',
    title: '将进酒',
    poetId: 'libai',
    genre: '乐府·古体诗',
    themes: ['人生感悟', '咏怀'],
    text: '君不见，黄河之水天上来，奔流到海不复回！\n君不见，高堂明镜悲白发，朝如青丝暮成雪！\n人生得意须尽欢，莫使金樽空对月。\n天生我材必有用，千金散尽还复来。\n烹羊宰牛且为乐，会须一饮三百杯。\n岑夫子，丹丘生。将进酒，杯莫停。\n与君歌一曲，请君为我倾耳听。\n钟鼓馔玉不足贵，但愿长醉不复醒。\n古来圣贤皆寂寞，惟有饮者留其名。\n陈王昔时宴平乐，斗酒十千恣欢谑。\n主人何为言少钱？径须沽取对君酌。\n五花马，千金裘。\n呼儿将出换美酒，与尔同销万古愁。',
    date: { year: 752, uncertain: true, note: '约天宝十一载前后，具体年份学界有争议' },
    place: { uncertain: true, note: '创作地点待考（一说嵩山元丹丘处）' },
    background: '乐府旧题，抒发怀才不遇的激愤与旷达，气魄雄浑，为李白歌行代表作。',
    credibility: { date: 'C', place: 'D', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库汇校本；天生我材必有用句从敦煌残卷，一作天生吾徒有俊才等',
    sources: REFS(R('qts', 'A', '卷一六二'), R('lbjz', 'B', '系年存疑说明')),
  },
  {
    id: 'libai-shudaonan',
    title: '蜀道难',
    poetId: 'libai',
    genre: '乐府·杂言古诗',
    themes: ['山水田园', '咏怀'],
    text: '噫吁嚱！危乎高哉！\n蜀道之难，难于上青天！\n蚕丛及鱼凫，开国何茫然！\n尔来四万八千岁，不与秦塞通人烟。\n西当太白有鸟道，可以横绝峨眉巅。\n地崩山摧壮士死，然后天梯石栈相钩连。\n上有六龙回日之高标，下有冲波逆折之回川。\n黄鹤之飞尚不得过，猿猱欲度愁攀援。\n青泥何盘盘！百步九折萦岩峦。\n扪参历井仰胁息，以手抚膺坐长叹。\n问君西游何时还？畏途巉岩不可攀。\n但见悲鸟号古木，雄飞雌从绕林间。\n又闻子规啼夜月，愁空山。\n蜀道之难，难于上青天，使人听此凋朱颜！\n连峰去天不盈尺，枯松倒挂倚绝壁。\n飞湍瀑流争喧豗，砯崖转石万壑雷。\n其险也如此，嗟尔远道之人胡为乎来哉？\n剑阁峥嵘而崔嵬，一夫当关，万夫莫开。\n所守或匪亲，化为狼与豺。\n朝避猛虎，夕避长蛇。\n磨牙吮血，杀人如麻。\n锦城虽云乐，不如早还家。\n蜀道之难，难于上青天，侧身西望长咨嗟！',
    date: { year: 742, uncertain: true, note: '约天宝初入长安时作（一说开元后期），学界有争议' },
    place: { uncertain: true, note: '创作地点待考（一说长安）' },
    background: '乐府旧题，以奇崛想象写蜀道之险，贺知章读此诗而称李白为“谪仙人”。',
    credibility: { date: 'C', place: 'D', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷一六二）；其险也如此一作其险也若此',
    sources: REFS(R('qts', 'A', '卷一六二'), R('xts', 'B', '李白传'), R('lbjz', 'B', '系年存疑说明')),
  },
  {
    id: 'libai-xinglunan',
    title: '行路难·其一',
    poetId: 'libai',
    genre: '乐府·七言古诗',
    themes: ['人生感悟', '咏怀'],
    text: '金樽清酒斗十千，玉盘珍羞直万钱。\n停杯投箸不能食，拔剑四顾心茫然。\n欲渡黄河冰塞川，将登太行雪满山。\n闲来垂钓碧溪上，忽复乘舟梦日边。\n行路难！行路难！多歧路，今安在？\n长风破浪会有时，直挂云帆济沧海。',
    date: { year: 744, uncertain: true, note: '约天宝三载赐金放还后作' },
    place: { loc: 'changan', uncertain: true, note: '一般认为作于离长安前后' },
    background: '赐金放还后抒写仕途艰难与不屈之志，“长风破浪”一联豪情千古。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷一六二）',
    sources: REFS(R('qts', 'A', '卷一六二'), R('lbjz', 'B', '系年存疑说明')),
  },
  {
    id: 'libai-xietiaolou',
    title: '宣州谢朓楼饯别校书叔云',
    poetId: 'libai',
    genre: '七言古诗',
    themes: ['送别怀人', '咏怀'],
    text: '弃我去者，昨日之日不可留。\n乱我心者，今日之日多烦忧。\n长风万里送秋雁，对此可以酣高楼。\n蓬莱文章建安骨，中间小谢又清发。\n俱怀逸兴壮思飞，欲上青天揽明月。\n抽刀断水水更流，举杯销愁愁更愁。\n人生在世不称意，明朝散发弄扁舟。',
    date: { year: 754, uncertain: true, note: '约天宝十二三载游宣城时作' },
    place: { loc: 'xuanzhou' },
    background: '宣州谢朓楼饯别李云之作，豪放与忧思交织，为李白七古名篇。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《分类补注李太白诗》）；一作《陪侍御叔华登楼歌》',
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年存疑说明')),
  },
  {
    id: 'libai-yuexiaduzhuo',
    title: '月下独酌·其一',
    poetId: 'libai',
    genre: '五言古诗',
    themes: ['人生感悟', '咏怀'],
    text: '花间一壶酒，独酌无相亲。\n举杯邀明月，对影成三人。\n月既不解饮，影徒随我身。\n暂伴月将影，行乐须及春。\n我歌月徘徊，我舞影零乱。\n醒时同交欢，醉后各分散。\n永结无情游，相期邈云汉。',
    date: { year: 744, uncertain: true, note: '约天宝三载在长安时作' },
    place: { loc: 'changan', uncertain: true },
    background: '写独酌之乐与孤寂，奇思妙想，为李白五古代表作。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷一八二）',
    sources: REFS(R('qts', 'A', '卷一八二'), R('lbjz', 'B', '系年存疑说明')),
  },
  {
    id: 'libai-luochengdi',
    title: '春夜洛城闻笛',
    poetId: 'libai',
    genre: '七言绝句',
    themes: ['思乡思亲'],
    text: '谁家玉笛暗飞声，散入春风满洛城。\n此夜曲中闻折柳，何人不起故园情。',
    date: { year: 735, uncertain: true, note: '约开元二十三年客居洛阳时作' },
    place: { loc: 'luoyang' },
    background: '客居洛阳，闻笛声而兴故园之思。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年存疑说明')),
  },
  {
    id: 'libai-wenwangchangling',
    title: '闻王昌龄左迁龙标遥有此寄',
    poetId: 'libai',
    genre: '七言绝句',
    themes: ['送别怀人', '爱情与友情'],
    text: '杨花落尽子规啼，闻道龙标过五溪。\n我寄愁心与明月，随君直到夜郎西。',
    date: { year: 748, uncertain: true, note: '约天宝七载王昌龄贬龙标后作' },
    place: { uncertain: true, note: '创作地点待考（一说扬州）' },
    background: '王昌龄贬龙标尉，李白以明月寄愁心相赠，深情绵邈。',
    credibility: { date: 'B', place: 'D', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('lbjz', 'B', '系年'), R('tsjs', 'B', '闻王昌龄左迁龙标遥有此寄条目')),
  },
  {
    id: 'libai-gulangyuexing',
    title: '古朗月行',
    poetId: 'libai',
    genre: '乐府·五言古诗',
    themes: ['咏物', '咏怀'],
    text: '小时不识月，呼作白玉盘。\n又疑瑶台镜，飞在青云端。\n仙人垂两足，桂树作团团。\n白兔捣药成，问言与谁餐。\n蟾蜍蚀圆影，大明夜已残。\n羿昔落九乌，天人清且安。\n阴精此沦惑，去去不足观。\n忧来其如何？凄怆摧心肝。',
    date: { note: '系年无确载，传统笺注多谓借月蚀讽朝政昏暗' },
    background: '乐府古题《朗月行》，前半以小儿不识月写童年奇想，后半转蟾蜍蚀月；传统笺注多谓刺玄宗朝政昏暗，亦有纯咏月之说。今小学教材取前四句为节选。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷一六三（维基文库影印底本）；桂树作团团一作桂树何团团，飞在青云端一作白云端，凄怆一作恻怆',
    sources: REFS(R('qts', 'A', '卷一六三'), R('lbjz', 'B', '笺注'), R('tsjs', 'B', '古朗月行条目')),
  },
  {
    id: 'libai-xiakexing',
    title: '侠客行',
    poetId: 'libai',
    genre: '乐府·五言古诗',
    themes: ['咏怀', '咏史怀古'],
    text: '赵客缦胡缨，吴钩霜雪明。\n银鞍照白马，飒沓如流星。\n十步杀一人，千里不留行。\n事了拂衣去，深藏身与名。\n闲过信陵饮，脱剑膝前横。\n将炙啖朱亥，持觞劝侯嬴。\n三杯吐然诺，五岳倒为轻。\n眼花耳热后，意气素霓生。\n救赵挥金槌，邯郸先震惊。\n千秋二壮士，烜赫大梁城。\n纵死侠骨香，不惭世上英。\n谁能书阁下，白首太玄经。',
    date: { note: '系年无确载' },
    background: '乐府古题，咏战国信陵君门客朱亥、侯嬴之侠义，抒李白任侠豪情。',
    credibility: { date: 'D', place: 'D', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷一六二（维基文库影印底本）；吴钩一作吴鈎，闲过一作閒过',
    funFact: '李白写《侠客行》时不会想到，一千二百年后有个叫金庸的人拿它做了小说名，还把小说里武功秘籍的谜底，藏进了诗的字里行间。',
    sources: REFS(R('qts', 'A', '卷一六二'), R('lbjz', 'B', '笺注'), R('tsjs', 'B', '侠客行条目')),
  },
  {
    id: 'libai-yesususi',
    title: '夜宿山寺',
    poetId: 'libai',
    genre: '五言绝句',
    themes: ['登临游览', '咏怀'],
    text: '危楼高百尺，手可摘星辰。\n不敢高声语，恐惊天上人。',
    date: { note: '系年无考' },
    background: '旧题李白作；此诗不见于《李太白集》与《全唐诗》，最早见于宋人记载，南宋洪迈《万首唐人绝句》始题李白，学界多疑非李白作。依传统署名收录，可信度从低。',
    credibility: { date: 'D', place: 'D', text: 'D' },
    textVerified: false,
    sources: REFS(R('tongxing', 'D', '旧题李白《夜宿山寺》，出处与作者存疑')),
  },
  // ═══════════ 杜甫 ═══════════
  {
    id: 'dufu-chunwang',
    title: '春望',
    poetId: 'dufu',
    genre: '五言律诗',
    themes: ['社会现实', '思乡思亲'],
    text: '国破山河在，城春草木深。\n感时花溅泪，恨别鸟惊心。\n烽火连三月，家书抵万金。\n白头搔更短，浑欲不胜簪。',
    date: { year: 757 },
    place: { loc: 'changan' },
    background: '至德二载（757）春，杜甫困居安史叛军占领下的长安，望春而伤时感世，为“诗史”名篇。',
    eventIds: ['anshi'],
    credibility: { date: 'A', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'A', '卷四'), R('tsjs', 'A', '春望条目')),
  },
  {
    id: 'dufu-wangyue',
    title: '望岳',
    poetId: 'dufu',
    genre: '五言古诗',
    themes: ['登临游览', '咏怀'],
    text: '岱宗夫如何？齐鲁青未了。\n造化钟神秀，阴阳割昏晓。\n荡胸生曾云，决眦入归鸟。\n会当凌绝顶，一览众山小。',
    date: { year: 736, uncertain: true, note: '约开元二十四年漫游齐赵时作' },
    place: { loc: 'taishan' },
    background: '漫游齐赵时望泰山而作，为现存杜诗中较早的名篇。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷一'), R('tsjs', 'B', '望岳条目')),
  },
  {
    id: 'dufu-jueju',
    title: '绝句四首·其三',
    poetId: 'dufu',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '两个黄鹂鸣翠柳，一行白鹭上青天。\n窗含西岭千秋雪，门泊东吴万里船。',
    date: { year: 764, uncertain: true, note: '约广德二年返成都草堂后作' },
    place: { loc: 'chengdu' },
    background: '写草堂春景，四句四景，色彩明丽。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷十三'), R('tsjs', 'B', '绝句条目')),
  },
  {
    id: 'dufu-chunyexiyu',
    title: '春夜喜雨',
    poetId: 'dufu',
    genre: '五言律诗',
    themes: ['山水田园'],
    text: '好雨知时节，当春乃发生。\n随风潜入夜，润物细无声。\n野径云俱黑，江船火独明。\n晓看红湿处，花重锦官城。',
    date: { year: 761 },
    place: { loc: 'chengdu' },
    background: '上元二年春居成都草堂时作，写春夜细雨之喜。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷十'), R('tsjs', 'B', '春夜喜雨条目')),
  },
  {
    id: 'dufu-denghao',
    title: '登高',
    poetId: 'dufu',
    genre: '七言律诗',
    themes: ['登临游览', '人生感悟'],
    text: '风急天高猿啸哀，渚清沙白鸟飞回。\n无边落木萧萧下，不尽长江滚滚来。\n万里悲秋常作客，百年多病独登台。\n艰难苦恨繁霜鬓，潦倒新停浊酒杯。',
    date: { year: 767 },
    place: { loc: 'kuizhou' },
    background: '大历二年秋寓居夔州时作，被胡应麟推为“古今七律第一”。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷二十'), R('tsjs', 'B', '登高条目')),
  },
  {
    id: 'dufu-jiangpan',
    title: '江畔独步寻花·其六',
    poetId: 'dufu',
    genre: '七言绝句',
    themes: ['山水田园'],
    text: '黄四娘家花满蹊，千朵万朵压枝低。\n留连戏蝶时时舞，自在娇莺恰恰啼。',
    date: { year: 761, uncertain: true },
    place: { loc: 'chengdu' },
    background: '居成都草堂时江畔赏花之作，轻快明丽。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷十')),
  },
  {
    id: 'dufu-yueyeyishede',
    title: '月夜忆舍弟',
    poetId: 'dufu',
    genre: '五言律诗',
    themes: ['思乡思亲'],
    text: '戍鼓断人行，边秋一雁声。\n露从今夜白，月是故乡明。\n有弟皆分散，无家问死生。\n寄书长不达，况乃未休兵。',
    date: { year: 759 },
    place: { loc: 'qinzhou' },
    background: '乾元二年秋流寓秦州时，因安史之乱诸弟离散而作。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷七')),
  },
  {
    id: 'dufu-lvyeshu',
    title: '旅夜书怀',
    poetId: 'dufu',
    genre: '五言律诗',
    themes: ['人生感悟'],
    text: '细草微风岸，危樯独夜舟。\n星垂平野阔，月涌大江流。\n名岂文章著，官应老病休。\n飘飘何所似，天地一沙鸥。',
    date: { year: 765 },
    place: { loc: 'yuzhou', note: '一说作于渝州至忠州途中' },
    background: '永泰元年离成都东下途中所作，写羁旅飘零之慨。',
    credibility: { date: 'B', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷十四'), R('tsjs', 'B', '旅夜书怀条目')),
  },
  {
    id: 'dufu-maowu',
    title: '茅屋为秋风所破歌',
    poetId: 'dufu',
    genre: '七言歌行',
    themes: ['社会现实', '人生感悟'],
    text: '八月秋高风怒号，卷我屋上三重茅。\n茅飞渡江洒江郊，高者挂罥长林梢，下者飘转沉塘坳。\n南村群童欺我老无力，忍能对面为盗贼。\n公然抱茅入竹去，唇焦口燥呼不得，归来倚杖自叹息。\n俄顷风定云墨色，秋天漠漠向昏黑。\n布衾多年冷似铁，娇儿恶卧踏里裂。\n床头屋漏无干处，雨脚如麻未断绝。\n自经丧乱少睡眠，长夜沾湿何由彻！\n安得广厦千万间，大庇天下寒士俱欢颜，风雨不动安如山！\n呜呼！何时眼前突兀见此屋，吾庐独破受冻死亦足！',
    date: { year: 761 },
    place: { loc: 'chengdu' },
    background: '上元二年秋居成都草堂时作，由己屋之破推及天下寒士，为杜诗仁者情怀的代表作。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《分门集注杜工部诗》）；茅飞渡江洒江郊，各本或作度江、满江郊',
    funFact: '我每次读这首诗，读到这句话都会哭。鲁迅先生曾说：「无穷的远方，无数的人们都与我有关。」当秋风起兮，有一个人，他想到的不是自己的冷暖、饥饱，他想到的是天下苍生、黎民百姓。杜甫的眼神是悲悯的，杜甫的世界是宽广的。',
    sources: REFS(R('qts', 'A'), R('dpsx', 'A', '卷十'), R('tsjs', 'B', '茅屋为秋风所破歌条目')),
  },
  {
    id: 'dufu-wenguanjun',
    title: '闻官军收河南河北',
    poetId: 'dufu',
    genre: '七言律诗',
    themes: ['社会现实', '人生感悟'],
    text: '剑外忽传收蓟北，初闻涕泪满衣裳。\n却看妻子愁何在，漫卷诗书喜欲狂。\n白日放歌须纵酒，青春作伴好还乡。\n即从巴峡穿巫峡，便下襄阳向洛阳。',
    date: { year: 763 },
    place: { loc: 'zizhou' },
    background: '广德元年春流寓梓州时闻安史之乱平定，狂喜而作，被誉为杜甫“生平第一快诗”。',
    eventIds: ['anshi'],
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷十一'), R('tsjs', 'B', '闻官军收河南河北条目')),
  },
  {
    id: 'dufu-jiangnan',
  funFact: '岐王宅里的旧曲，崔九堂前的旧游，重逢已在江南落花时节——盛唐散场后的重逢，只落得这一首短诗。',
    title: '江南逢李龟年',
    poetId: 'dufu',
    genre: '七言绝句',
    themes: ['咏史怀古', '人生感悟'],
    text: '岐王宅里寻常见，崔九堂前几度闻。\n正是江南好风景，落花时节又逢君。',
    date: { year: 770, uncertain: true, note: '大历五年（一说大历三年）' },
    place: { loc: 'tanzhou' },
    background: '安史乱后流落江南，与流落民间的宫廷乐师李龟年重逢，抚今追昔，感慨深沉。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷二十三'), R('tsjs', 'B', '江南逢李龟年条目')),
  },
  {
    id: 'dufu-shuxiang',
    title: '蜀相',
    poetId: 'dufu',
    genre: '七言律诗',
    themes: ['咏史怀古'],
    text: '丞相祠堂何处寻？锦官城外柏森森。\n映阶碧草自春色，隔叶黄鹂空好音。\n三顾频烦天下计，两朝开济老臣心。\n出师未捷身先死，长使英雄泪满襟。',
    date: { year: 760 },
    place: { loc: 'chengdu' },
    background: '上元元年居成都时谒武侯祠而作，为咏怀诸葛亮的千古名篇。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷九'), R('tsjs', 'B', '蜀相条目')),
  },
  {
    id: 'dufu-dengyueyanglou',
    title: '登岳阳楼',
    poetId: 'dufu',
    genre: '五言律诗',
    themes: ['登临游览', '人生感悟'],
    text: '昔闻洞庭水，今上岳阳楼。\n吴楚东南坼，乾坤日夜浮。\n亲朋无一字，老病有孤舟。\n戎马关山北，凭轩涕泗流。',
    date: { year: 769 },
    place: { loc: 'baling' },
    background: '大历四年流寓岳州时登岳阳楼作，气象宏阔，忧国忧民。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷二十二'), R('tsjs', 'B', '登岳阳楼条目')),
  },
  {
    id: 'dufu-shihaoli',
    title: '石壕吏',
    poetId: 'dufu',
    genre: '五言古诗（新题乐府）',
    themes: ['社会现实'],
    text: '暮投石壕村，有吏夜捉人。\n老翁逾墙走，老妇出门看。\n吏呼一何怒，妇啼一何苦。\n听妇前致词：三男邺城戍，\n一男附书至，二男新战死。\n存者且偷生，死者长已矣。\n室中更无人，惟有乳下孙。\n有孙母未去，出入无完裙。\n老妪力虽衰，请从吏夜归。\n急应河阳役，犹得备晨炊。\n夜久语声绝，如闻泣幽咽。\n天明登前途，独与老翁别。',
    date: { year: 759 },
    place: { loc: 'shihao' },
    background: '乾元二年春自洛阳返华州途中，宿石壕村，亲见官吏夜捉丁壮，作“三吏”“三别”之一。',
    eventIds: ['anshi'],
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷二一七）',
    funFact: '杜甫让普通人的生活和情感成为诗的主角，他将「史」写成了「诗」，也将「诗」写成了「史」。',
    sources: REFS(R('qts', 'A', '卷二一七'), R('dpsx', 'B', '卷七'), R('tsjs', 'B', '石壕吏条目')),
  },
  {
    id: 'dufu-xinanli',
    title: '新安吏',
    poetId: 'dufu',
    genre: '五言古诗（新题乐府）',
    themes: ['社会现实'],
    text: '客行新安道，喧呼闻点兵。\n借问新安吏，县小更无丁。\n府帖昨夜下，次选中男行。\n中男绝短小，何以守王城。\n肥男有母送，瘦男独伶俜。\n白水暮东流，青山犹哭声。\n莫自使眼枯，收汝泪纵横。\n眼枯即见骨，天地终无情。\n我军取相州，日夕望其平。\n岂意贼难料，归军星散营。\n就粮近故垒，练卒依旧京。\n掘壕不到水，牧马役亦轻。\n况乃王师顺，抚养甚分明。\n送行勿泣血，仆射如父兄。',
    date: { year: 759 },
    place: { loc: 'xinan' },
    background: '乾元二年春自洛阳返华州，经新安道见县吏强征未成丁之中男，作「三吏」之一。',
    eventIds: ['anshi'],
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一七（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二一七'), R('dpsx', 'B', '卷七'), R('tsjs', 'B', '新安吏条目')),
  },
  {
    id: 'dufu-tongguanli',
    title: '潼关吏',
    poetId: 'dufu',
    genre: '五言古诗（新题乐府）',
    themes: ['社会现实'],
    text: '士卒何草草，筑城潼关道。\n大城铁不如，小城万丈余。\n借问潼关吏，修关还备胡。\n要我下马行，为我指山隅。\n连云列战格，飞鸟不能逾。\n胡来但自守，岂复忧西都。\n丈人视要处，窄狭容单车。\n艰难奋长戟，万古用一夫。\n哀哉桃林战，百万化为鱼。\n请嘱防关将，慎勿学哥舒。',
    date: { year: 759 },
    place: { loc: 'tongguan' },
    background: '乾元二年春返华州途中经潼关，见士卒筑城，借潼关吏之口总结哥舒翰失守之教训，作「三吏」之一。',
    eventIds: ['anshi'],
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一七（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二一七'), R('dpsx', 'B', '卷七'), R('tsjs', 'B', '潼关吏条目')),
  },
  {
    id: 'dufu-xinhunbie',
    title: '新婚别',
    poetId: 'dufu',
    genre: '五言古诗（新题乐府）',
    themes: ['社会现实', '爱情与友情'],
    text: '兔丝附蓬麻，引蔓故不长。\n嫁女与征夫，不如弃路旁。\n结发为妻子，席不暖君床。\n暮婚晨告别，无乃太匆忙。\n君行虽不远，守边赴河阳。\n妾身未分明，何以拜姑嫜。\n父母养我时，日夜令我藏。\n生女有所归，鸡狗亦得将。\n君今往死地，沉痛迫中肠。\n誓欲随君去，形势反苍黄。\n勿为新婚念，努力事戎行。\n妇人在军中，兵气恐不扬。\n自嗟贫家女，久致罗襦裳。\n罗襦不复施，对君洗红妆。\n仰视百鸟飞，大小必双翔。\n人事多错迕，与君永相望。',
    date: { year: 759 },
    place: { uncertain: true, note: '自洛阳返华州途中所作' },
    background: '乾元二年春返华州途中作「三别」之一，借新婚妇人口吻，写「暮婚晨告别」之痛。',
    eventIds: ['anshi'],
    credibility: { date: 'B', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一七（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二一七'), R('dpsx', 'B', '卷七'), R('tsjs', 'B', '新婚别条目')),
  },
  {
    id: 'dufu-chuilaobie',
    title: '垂老别',
    poetId: 'dufu',
    genre: '五言古诗（新题乐府）',
    themes: ['社会现实'],
    text: '四郊未宁静，垂老不得安。\n子孙阵亡尽，焉用身独完。\n投杖出门去，同行为辛酸。\n幸有牙齿存，所悲骨髓干。\n男儿既介胄，长揖别上官。\n老妻卧路啼，岁暮衣裳单。\n孰知是死别，且复伤其寒。\n此去必不归，还闻劝加餐。\n土门壁甚坚，杏园度亦难。\n势异邺城下，纵死时犹宽。\n人生有离合，岂择衰老端。\n忆昔少壮日，迟回竟长叹。\n万国尽征戍，烽火被冈峦。\n积尸草木腥，流血川原丹。\n何乡为乐土，安敢尚盘桓。\n弃绝蓬室居，塌然摧肺肝。',
    date: { year: 759 },
    place: { uncertain: true, note: '自洛阳返华州途中所作' },
    background: '乾元二年春返华州途中作「三别」之一，写老翁子孙阵亡、垂老从军，与老妻诀别之痛。',
    eventIds: ['anshi'],
    credibility: { date: 'B', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一七（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二一七'), R('dpsx', 'B', '卷七'), R('tsjs', 'B', '垂老别条目')),
  },
  {
    id: 'dufu-wujiabie',
    title: '无家别',
    poetId: 'dufu',
    genre: '五言古诗（新题乐府）',
    themes: ['社会现实'],
    text: '寂寞天宝后，园庐但蒿藜。\n我里百余家，世乱各东西。\n存者无消息，死者为尘泥。\n贱子因阵败，归来寻旧蹊。\n人行见空巷，日瘦气惨凄。\n但对狐与狸，竖毛怒我啼。\n四邻何所有，一二老寡妻。\n宿鸟恋本枝，安辞且穷栖。\n方春独荷锄，日暮还灌畦。\n县吏知我至，召令习鼓鞞。\n虽从本州役，内顾无所携。\n近行止一身，远去终转迷。\n家乡既荡尽，远近理亦齐。\n永痛长病母，五年委沟溪。\n生我不得力，终身两酸嘶。\n人生无家别，何以为烝黎。',
    date: { year: 759 },
    place: { uncertain: true, note: '自洛阳返华州途中所作' },
    background: '乾元二年春返华州途中作「三别」之一，写邺城溃败后士兵归乡，家乡荡尽、复被征发的无家之悲。',
    eventIds: ['anshi'],
    credibility: { date: 'B', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一七（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二一七'), R('dpsx', 'B', '卷七'), R('tsjs', 'B', '无家别条目')),
  },
  {
    id: 'dufu-bingchexing',
    title: '兵车行',
    poetId: 'dufu',
    genre: '七言歌行（新题乐府）',
    themes: ['社会现实', '边塞战争'],
    text: '车辚辚，马萧萧，行人弓箭各在腰。\n耶娘妻子走相送，尘埃不见咸阳桥。\n牵衣顿足拦道哭，哭声直上干云霄。\n道旁过者问行人，行人但云点行频。\n或从十五北防河，便至四十西营田。\n去时里正与裹头，归来头白还戍边。\n边庭流血成海水，武皇开边意未已。\n君不闻汉家山东二百州，千村万落生荆杞。\n纵有健妇把锄犁，禾生陇亩无东西。\n况复秦兵耐苦战，被驱不异犬与鸡。\n长者虽有问，役夫敢申恨？\n且如今年冬，未休关西卒。\n县官急索租，租税从何出？\n信知生男恶，反是生女好。\n生女犹得嫁比邻，生男埋没随百草。\n君不见青海头，古来白骨无人收。\n新鬼烦冤旧鬼哭，天阴雨湿声啾啾。',
    date: { year: 751, uncertain: true, note: '约天宝十载前后，具体年份学界有争议' },
    place: { loc: 'changan', uncertain: true, note: '一般认为作于长安附近' },
    background: '讽玄宗开边黩武之作，为杜诗现实主义名篇，也是“新题乐府”的先声。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《全唐诗》卷二一六）',
    sources: REFS(R('qts', 'A', '卷二一六'), R('dpsx', 'B', '卷二'), R('tsjs', 'B', '兵车行条目')),
  },
  {
    id: 'dufu-zengwei',
    title: '赠卫八处士',
    poetId: 'dufu',
    genre: '五言古诗',
    themes: ['爱情与友情', '人生感悟'],
    text: '人生不相见，动如参与商。\n今夕复何夕，共此灯烛光。\n少壮能几时，鬓发各已苍。\n访旧半为鬼，惊呼热中肠。\n焉知二十载，重上君子堂。\n昔别君未婚，儿女忽成行。\n怡然敬父执，问我来何方。\n问答乃未已，驱儿罗酒浆。\n夜雨剪春韭，新炊间黄粱。\n主称会面难，一举累十觞。\n十觞亦不醉，感子故意长。\n明日隔山岳，世事两茫茫。',
    date: { year: 759 },
    place: { loc: 'fengxian', uncertain: true, note: '一说作于蒲州（今山西永济），地点有争议' },
    background: '乾元二年自洛阳返华州途中访卫八处士，写乱世重逢之喜与聚散无常之感。',
    credibility: { date: 'B', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据维基文库（底本《分门集注杜工部诗》）',
    sources: REFS(R('qts', 'A', '卷二一六'), R('dpsx', 'B', '卷六')),
  },
  {
    id: 'dufu-kezhi',
    title: '客至',
    poetId: 'dufu',
    genre: '七言律诗',
    themes: ['爱情与友情', '山水田园'],
    text: '舍南舍北皆春水，但见群鸥日日来。\n花径不曾缘客扫，蓬门今始为君开。\n盘飧市远无兼味，樽酒家贫只旧醅。\n肯与邻翁相对饮，隔篱呼取尽余杯。',
    date: { year: 761 },
    place: { loc: 'chengdu' },
    background: '上元二年春居成都草堂，写迎客之乐，平易亲切。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('dpsx', 'B', '卷九')),
  },
  {
    id: 'dufu-jueju-chiri',
    title: '绝句二首·其一',
    poetId: 'dufu',
    genre: '五言绝句',
    themes: ['山水田园'],
    text: '迟日江山丽，春风花草香。\n泥融飞燕子，沙暖睡鸳鸯。',
    date: { year: 764, uncertain: true, note: '约广德二年（764）居成都草堂时作' },
    place: { loc: 'chengdu', uncertain: true, note: '成都草堂时期所作' },
    background: '《绝句二首》其一，写春日丽景，四句两联全对，为五绝名篇。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二二八《绝句二首》其一（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二二八'), R('dpsx', 'B', '系年')),
  },
  {
    id: 'dufu-qianchusai6',
    title: '前出塞·其六',
    poetId: 'dufu',
    genre: '五言古诗',
    themes: ['边塞战争'],
    text: '挽弓当挽强，用箭当用长。\n射人先射马，擒贼先擒王。\n杀人亦有限，列国自有疆。\n苟能制侵陵，岂在多杀伤。',
    date: { year: 752, uncertain: true, note: '《前出塞九首》约天宝十一载（752）前后作' },
    background: '《前出塞九首》其六，讥刺穷兵黩武，主张守疆止戈，「射人先射马」等语传诵千古。',
    credibility: { date: 'C', place: 'D', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一八（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二一八'), R('dpsx', 'B', '系年')),
  },
  {
    id: 'dufu-beizheng',
    title: '北征',
    poetId: 'dufu',
    genre: '五言古诗',
    themes: ['社会现实', '咏怀'],
    text: '皇帝二载秋，闰八月初吉。\n杜子将北征，苍茫问家室。\n维时遭艰虞，朝野少暇日。\n顾惭恩私被，诏许归蓬荜。\n拜辞诣阙下，怵惕久未出。\n虽乏谏诤姿，恐君有遗失。\n君诚中兴主，经纬固密勿。\n东胡反未已，臣甫愤所切。\n挥涕恋行在，道途犹恍惚。\n乾坤含疮痍，忧虞何时毕。\n靡靡逾阡陌，人烟眇萧瑟。\n所遇多被伤，呻吟更流血。\n回首凤翔县，旌旗晚明灭。\n前登寒山重，屡得饮马窟。\n邠郊入地底，泾水中荡潏。\n猛虎立我前，苍崖吼时裂。\n菊垂今秋花，石戴古车辙。\n青云动高兴，幽事亦可悦。\n山果多琐细，罗生杂橡栗。\n或红如丹砂，或黑如点漆。\n雨露之所濡，甘苦齐结实。\n缅思桃源内，益叹身世拙。\n坡陀望鄜畤，岩谷互出没。\n我行已水滨，我仆犹木末。\n鸱鸟鸣黄桑，野鼠拱乱穴。\n夜深经战场，寒月照白骨。\n潼关百万师，往者散何卒。\n遂令半秦民，残害为异物。\n况我堕胡尘，及归尽华发。\n经年至茅屋，妻子衣百结。\n恸哭松声回，悲泉共幽咽。\n平生所娇儿，颜色白胜雪。\n见耶背面啼，垢腻脚不袜。\n床前两小女，补绽才过膝。\n海图坼波涛，旧绣移曲折。\n天吴及紫凤，颠倒在裋褐。\n老夫情怀恶，呕泄卧数日。\n那无囊中帛，救汝寒凛栗。\n粉黛亦解苞，衾裯稍罗列。\n瘦妻面复光，痴女头自栉。\n学母无不为，晓妆随手抹。\n移时施朱铅，狼藉画眉阔。\n生还对童稚，似欲忘饥渴。\n问事竞挽须，谁能即嗔喝。\n翻思在贼愁，甘受杂乱聒。\n新归且慰意，生理焉能说。\n至尊尚蒙尘，几日休练卒。\n仰观天色改，坐觉祆氛豁。\n阴风西北来，惨澹随回纥。\n其王愿助顺，其俗善驰突。\n送兵五千人，驱马一万匹。\n此辈少为贵，四方服勇决。\n所用皆鹰腾，破敌过箭疾。\n圣心颇虚伫，时议气欲夺。\n伊洛指掌收，西京不足拔。\n官军请深入，蓄锐可俱发。\n此举开青徐，旋瞻略恒碣。\n昊天积霜露，正气有肃杀。\n祸转亡胡岁，势成擒胡月。\n胡命其能久，皇纲未宜绝。\n忆昨狼狈初，事与古先别。\n奸臣竟菹醢，同恶随荡析。\n不闻夏殷衰，中自诛褒妲。\n周汉获再兴，宣光果明哲。\n桓桓陈将军，仗钺奋忠烈。\n微尔人尽非，于今国犹活。\n凄凉大同殿，寂寞白兽闼。\n都人望翠华，佳气向金阙。\n园陵固有神，扫洒数不缺。\n煌煌太宗业，树立甚宏达。',
    date: { year: 757, note: '至德二载（757）闰八月自凤翔归鄜州途中所作，诗自明「皇帝二载秋」' },
    place: { loc: 'qiangcun', uncertain: true, note: '归鄜州羌村途中所作' },
    background: '至德二载杜甫得诏归鄜州省家，途中目睹战乱疮痍，抵家后作此长篇叙事名篇，与《自京赴奉先县咏怀五百字》并称。',
    credibility: { date: 'A', place: 'B', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一七（维基文库影印底本）；原注「归至凤翔，墨制放往鄜州作」；维时遭艰虞一作危，石戴古车辙一作带，不闻夏殷衰句下注「当作殷周」等异文从底本。',
    sources: REFS(R('qts', 'A', '卷二一七'), R('dpsx', 'B', '卷五')),
  },
  {
    id: 'dufu-qiangcun1',
    title: '羌村三首·其一',
    poetId: 'dufu',
    genre: '五言古诗',
    themes: ['社会现实', '思乡思亲'],
    text: '峥嵘赤云西，日脚下平地。\n柴门鸟雀噪，归客千里至。\n妻孥怪我在，惊定还拭泪。\n世乱遭飘荡，生还偶然遂。\n邻人满墙头，感叹亦歔欷。\n夜阑更秉烛，相对如梦寐。',
    date: { year: 757, note: '至德二载（757）闰八月抵鄜州羌村后作' },
    place: { loc: 'qiangcun' },
    background: '《羌村三首》其一，写乱世生还、家人惊定而泣，「相对如梦寐」语浅情深。',
    credibility: { date: 'A', place: 'A', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一七（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二一七'), R('dpsx', 'B', '卷五')),
  },
  {
    id: 'dufu-qiuxing1',
    title: '秋兴八首·其一',
    poetId: 'dufu',
    genre: '七言律诗',
    themes: ['咏怀', '思乡思亲'],
    text: '玉露凋伤枫树林，巫山巫峡气萧森。\n江间波浪兼天涌，塞上风云接地阴。\n丛菊两开他日泪，孤舟一系故园心。\n寒衣处处催刀尺，白帝城高急暮砧。',
    date: { year: 766, uncertain: true, note: '约大历元年（766）寓居夔州时作' },
    place: { loc: 'kuizhou' },
    background: '《秋兴八首》其一，居夔州悲秋怀京华，为七律组诗之冠。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二三〇（维基文库影印底本）。',
    sources: REFS(R('qts', 'A', '卷二三〇'), R('dpsx', 'B', '系年')),
  },
  {
    id: 'dufu-tongzhugong',
    title: '同诸公登慈恩寺塔',
    poetId: 'dufu',
    genre: '五言古诗',
    themes: ['登临游览', '咏怀'],
    text: '高标跨苍天，烈风无时休。\n自非旷士怀，登兹翻百忧。\n方知象教力，足可追冥搜。\n仰穿龙蛇窟，始出枝撑幽。\n七星在北户，河汉声西流。\n羲和鞭白日，少昊行清秋。\n秦山忽破碎，泾渭不可求。\n俯视但一气，焉能辨皇州。\n回首叫虞舜，苍梧云正愁。\n惜哉瑶池饮，日晏昆仑丘。\n黄鹄去不息，哀鸣何所投。\n君看随阳雁，各有稻粱谋。',
    date: { year: 752, note: '天宝十一载（752）秋与高适、薛据、岑参、储光羲同登慈恩寺塔唱和' },
    place: { loc: 'changan' },
    background: '天宝十一载与高适、薛据、岑参、储光羲同登长安慈恩寺塔（大雁塔），同题唱和，杜作为诸作之冠。',
    credibility: { date: 'B', place: 'A', text: 'A' },
    textVerified: true,
    variantNote: '文本据《全唐诗》卷二一六（维基文库影印底本）；高标跨苍天一作跨穹，旷士一作壮士，足可一作立可，始出一作始惊，秦山一作泰山。',
    sources: REFS(R('qts', 'A', '卷二一六'), R('dpsx', 'B', '系年')),
  },
  // ═══════════ 王维 ═══════════
  {
    id: 'wangwei-shanju',
    title: '山居秋暝',
    poetId: 'wangwei',
    genre: '五言律诗',
    themes: ['山水田园'],
    text: '空山新雨后，天气晚来秋。\n明月松间照，清泉石上流。\n竹喧归浣女，莲动下渔舟。\n随意春芳歇，王孙自可留。',
    date: { year: 744, uncertain: true, note: '约居辋川时期作，具体年份待考' },
    place: { loc: 'wangchuan' },
    background: '写辋川秋暮山景，诗中有画，为山水诗名篇。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('wmjz', 'B', '系年'), R('tsjs', 'B', '山居秋暝条目')),
  },
  {
    id: 'wangwei-shizhisaishang',
    title: '使至塞上',
    poetId: 'wangwei',
    genre: '五言律诗',
    themes: ['边塞战争'],
    text: '单车欲问边，属国过居延。\n征蓬出汉塞，归雁入胡天。\n大漠孤烟直，长河落日圆。\n萧关逢候骑，都护在燕然。',
    date: { year: 737 },
    place: { loc: 'liangzhou', note: '出使河西途中作' },
    background: '开元二十五年以监察御史出使河西，写塞外壮景，“大漠孤烟直，长河落日圆”为千古名句。',
    credibility: { date: 'B', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('wmjz', 'B', '系年'), R('tsjs', 'B', '使至塞上条目')),
  },
  {
    id: 'wangwei-songyuaner',
    title: '送元二使安西',
    poetId: 'wangwei',
    genre: '七言绝句（乐府）',
    themes: ['送别怀人'],
    text: '渭城朝雨浥轻尘，客舍青青柳色新。\n劝君更尽一杯酒，西出阳关无故人。',
    date: { note: '具体创作年份待考（一说天宝年间）' },
    place: { loc: 'weicheng' },
    background: '送友人赴安西（今新疆库车一带）之作，入乐后称《阳关三叠》，为送别名篇。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('wmjz', 'B', '系年'), R('tsjs', 'B', '送元二使安西条目')),
  },
  {
    id: 'wangwei-xiangsi',
    title: '相思',
    poetId: 'wangwei',
    genre: '五言绝句',
    themes: ['爱情与友情', '咏物'],
    text: '红豆生南国，春来发几枝。\n愿君多采撷，此物最相思。',
    date: { note: '具体创作年份待考' },
    background: '借红豆咏相思，语浅情深，传诵千古。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '相思条目')),
  },
  {
    id: 'wangwei-jiuyuejiu',
    title: '九月九日忆山东兄弟',
    poetId: 'wangwei',
    genre: '七言绝句',
    themes: ['思乡思亲'],
    text: '独在异乡为异客，每逢佳节倍思亲。\n遥知兄弟登高处，遍插茱萸少一人。',
    date: { year: 718, uncertain: true, note: '约开元六年（一说开元四年）客居长安时作' },
    place: { loc: 'changan', uncertain: true },
    background: '少年时客居长安，重阳思乡之作，“每逢佳节倍思亲”传诵千古。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('wmjz', 'B', '系年'), R('tsjs', 'B', '九月九日忆山东兄弟条目')),
  },
  {
    id: 'wangwei-luzhai',
    title: '鹿柴',
    poetId: 'wangwei',
    genre: '五言绝句',
    themes: ['山水田园'],
    text: '空山不见人，但闻人语响。\n返景入深林，复照青苔上。',
    date: { year: 744, uncertain: true, note: '约居辋川时期作' },
    place: { loc: 'wangchuan' },
    background: '《辋川集》二十首之一，写空山深林之幽寂，禅意盎然。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('wmjz', 'B', '系年'), R('tsjs', 'B', '鹿柴条目')),
  },
  {
    id: 'wangwei-zhuliguan',
    title: '竹里馆',
    poetId: 'wangwei',
    genre: '五言绝句',
    themes: ['山水田园', '人生感悟'],
    text: '独坐幽篁里，弹琴复长啸。\n深林人不知，明月来相照。',
    date: { year: 744, uncertain: true, note: '约居辋川时期作' },
    place: { loc: 'wangchuan' },
    background: '《辋川集》之一，写独处之乐，清幽绝俗。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('wmjz', 'B', '系年')),
  },
  {
    id: 'wangwei-niaomingjian',
    title: '鸟鸣涧',
    poetId: 'wangwei',
    genre: '五言绝句',
    themes: ['山水田园'],
    text: '人闲桂花落，夜静春山空。\n月出惊山鸟，时鸣春涧中。',
    date: { note: '具体创作年份待考' },
    place: { uncertain: true, note: '一说作于若耶溪云溪（今浙江绍兴南），待考' },
    background: '以动衬静，写春山月夜之幽，为五绝神品。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '鸟鸣涧条目')),
  },
  {
    id: 'wangwei-zashi',
    title: '杂诗·其二',
    poetId: 'wangwei',
    genre: '五言绝句',
    themes: ['思乡思亲'],
    text: '君自故乡来，应知故乡事。\n来日绮窗前，寒梅著花未？',
    date: { note: '具体创作年份待考' },
    background: '问梅不问人，乡思尽在不言中。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '杂诗条目')),
  },
  {
    id: 'wangwei-zhongnan',
    title: '终南别业',
    poetId: 'wangwei',
    genre: '五言律诗',
    themes: ['山水田园', '人生感悟'],
    text: '中岁颇好道，晚家南山陲。\n兴来每独往，胜事空自知。\n行到水穷处，坐看云起时。\n偶然值林叟，谈笑无还期。',
    date: { year: 741, uncertain: true, note: '约开元末天宝初居终南山时作' },
    place: { loc: 'zhongnanshan' },
    background: '写隐居终南山之闲适，“行到水穷处，坐看云起时”蕴含禅机。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('wmjz', 'B', '系年'), R('tsjs', 'B', '终南别业条目')),
  },
  {
    id: 'wangwei-hanjiang',
    title: '汉江临眺',
    poetId: 'wangwei',
    genre: '五言律诗',
    themes: ['山水田园'],
    text: '楚塞三湘接，荆门九派通。\n江流天地外，山色有无中。\n郡邑浮前浦，波澜动远空。\n襄阳好风日，留醉与山翁。',
    date: { year: 740, uncertain: true, note: '约开元末知南选途经襄阳时作' },
    place: { loc: 'xiangyang' },
    background: '眺望汉江之作，“江流天地外，山色有无中”为传世名句。',
    credibility: { date: 'C', place: 'B', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('wmjz', 'B', '系年'), R('tsjs', 'B', '汉江临眺条目')),
  },
  {
    id: 'wangwei-guanlie',
    title: '观猎',
    poetId: 'wangwei',
    genre: '五言律诗',
    themes: ['边塞战争'],
    text: '风劲角弓鸣，将军猎渭城。\n草枯鹰眼疾，雪尽马蹄轻。\n忽过新丰市，还归细柳营。\n回看射雕处，千里暮云平。',
    date: { note: '具体创作年份待考' },
    place: { loc: 'weicheng', uncertain: true, note: '一般认为作于长安附近' },
    background: '写将军出猎之英姿，笔力遒劲，为盛唐气象之作。',
    credibility: { date: 'C', place: 'C', text: 'A' },
    textVerified: false,
    sources: REFS(R('qts', 'A'), R('tsjs', 'B', '观猎条目')),
  },
{
  "id": "zhangjiuling-wangyuehuaiyuan",
  "title": "望月怀远",
  "poetId": "zhangjiuling",
  "genre": "五言律诗",
  "themes": [
    "思乡思亲",
    "爱情与友情"
  ],
  "text": "海上生明月，天涯共此时。\n情人怨遥夜，竟夕起相思。\n灭烛怜光满，披衣觉露滋。\n不堪盈手赠，还寝梦佳期。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "望月怀人之作，“海上生明月，天涯共此时”为千古名句。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "望月怀远条目"
    }
  ]
},
{
  "id": "wangwan-cibeigushanxia",
  "title": "次北固山下",
  "poetId": "wangwan",
  "genre": "五言律诗",
  "themes": [
    "山水田园",
    "思乡思亲"
  ],
  "text": "客路青山外，行舟绿水前。\n潮平两岸阔，风正一帆悬。\n海日生残夜，江春入旧年。\n乡书何处达？归雁洛阳边。",
  "date": {
    "year": 717,
    "uncertain": true,
    "note": "约开元五年游吴越时作"
  },
  "place": {
    "loc": "runzhou",
    "uncertain": true,
    "note": "泊舟润州北固山下"
  },
  "background": "泊舟北固山下之作。“海日生残夜，江春入旧年”一联被张说手题政事堂。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "次北固山下条目"
    }
  ]
},
{
  "id": "zhangwei-zaomei",
  "title": "早梅",
  "poetId": "zhangwei",
  "genre": "七言绝句",
  "themes": [
    "咏物"
  ],
  "text": "一树寒梅白玉条，迥临村路傍溪桥。\n不知近水花先发，疑是经冬雪未销。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "咏早梅之作，以“疑雪”衬“早”，构思巧妙。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "早梅条目"
    }
  ]
},
{
  "id": "libai-mengyoutianmu",
  "title": "梦游天姥吟留别",
  "poetId": "libai",
  "genre": "七言古诗",
  "themes": [
    "山水田园",
    "咏怀"
  ],
  "text": "海客谈瀛洲，烟涛微茫信难求。\n越人语天姥，云霞明灭或可睹。\n天姥连天向天横，势拔五岳掩赤城。\n天台四万八千丈，对此欲倒东南倾。\n我欲因之梦吴越，一夜飞度镜湖月。\n湖月照我影，送我至剡溪。\n谢公宿处今尚在，渌水荡漾清猿啼。\n脚著谢公屐，身登青云梯。\n半壁见海日，空中闻天鸡。\n千岩万转路不定，迷花倚石忽已暝。\n熊咆龙吟殷岩泉，栗深林兮惊层巅。\n云青青兮欲雨，水澹澹兮生烟。\n列缺霹雳，丘峦崩摧。\n洞天石扉，訇然中开。\n青冥浩荡不见底，日月照耀金银台。\n霓为衣兮风为马，云之君兮纷纷而来下。\n虎鼓瑟兮鸾回车，仙之人兮列如麻。\n忽魂悸以魄动，恍惊起而长嗟。\n惟觉时之枕席，失向来之烟霞。\n世间行乐亦如此，古来万事东流水。\n别君去兮何时还？且放白鹿青崖间，须行即骑访名山。\n安能摧眉折腰事权贵，使我不得开心颜！",
  "date": {
    "year": 745,
    "uncertain": true,
    "note": "约天宝四载，具体年份学界有争议"
  },
  "place": {
    "uncertain": true,
    "note": "别东鲁诸公之作，诗中天姥、剡溪为梦境意象，不能视为实际到访"
  },
  "background": "一作《别东鲁诸公》。以记梦写壮游之思，为李白浪漫主义代表作。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "梦游天姥吟留别条目"
    }
  ]
},
{
  "id": "libai-changganxing",
  "title": "长干行·其一",
  "poetId": "libai",
  "genre": "乐府·五言古诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "妾发初覆额，折花门前剧。\n郎骑竹马来，绕床弄青梅。\n同居长干里，两小无嫌猜。\n十四为君妇，羞颜未尝开。\n低头向暗壁，千唤不一回。\n十五始展眉，愿同尘与灰。\n常存抱柱信，岂上望夫台。\n十六君远行，瞿塘滟滪堆。\n五月不可触，猿声天上哀。\n门前迟行迹，一一生绿苔。\n苔深不能扫，落叶秋风早。\n八月蝴蝶黄，双飞西园草。\n感此伤妾心，坐愁红颜老。\n早晚下三巴，预将书报家。\n相迎不道远，直至长风沙。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "长干为金陵里巷名，诗中地理为文学背景"
  },
  "background": "以商妇口吻写别离相思，“青梅竹马”成语即出于此。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "长干行·其一条目"
    }
  ]
},
{
  "id": "libai-jinlingjiusi",
  "title": "金陵酒肆留别",
  "poetId": "libai",
  "genre": "七言绝句",
  "themes": [
    "送别怀人"
  ],
  "text": "风吹柳花满店香，吴姬压酒唤客尝。\n金陵子弟来相送，欲行不行各尽觞。\n请君试问东流水，别意与之谁短长？",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "jinling",
    "uncertain": true
  },
  "background": "于金陵酒肆留别友人之作，情真意切。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "金陵酒肆留别条目"
    }
  ]
},
{
  "id": "libai-ziyewuge",
  "title": "子夜吴歌·秋歌",
  "poetId": "libai",
  "genre": "乐府·五言古诗",
  "themes": [
    "思乡思亲"
  ],
  "text": "长安一片月，万户捣衣声。\n秋风吹不尽，总是玉关情。\n何日平胡虏，良人罢远征。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "诗中长安、玉关为意象"
  },
  "background": "写长安思妇对征人的思念，质朴感人。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "子夜吴歌·秋歌条目"
    }
  ]
},
{
  "id": "libai-tingshu",
  "title": "听蜀僧濬弹琴",
  "poetId": "libai",
  "genre": "五言律诗",
  "themes": [
    "咏物"
  ],
  "text": "蜀僧抱绿绮，西下峨眉峰。\n为我一挥手，如听万壑松。\n客心洗流水，余响入霜钟。\n不觉碧山暮，秋云暗几重。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "蜀僧自峨眉来，诗中地理为背景"
  },
  "background": "写听琴之妙，语淡而境深。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "听蜀僧濬弹琴条目"
    }
  ]
},
{
  "id": "libai-yujieyuan",
  "title": "玉阶怨",
  "poetId": "libai",
  "genre": "五言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "玉阶生白露，夜久侵罗袜。\n却下水晶帘，玲珑望秋月。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "宫怨题材，非纪实"
  },
  "background": "写宫中女子秋夜之怨，含蓄无尽。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "玉阶怨条目"
    }
  ]
},
{
  "id": "libai-qingpingdiao",
  "title": "清平调·其一",
  "poetId": "libai",
  "genre": "七言绝句（乐府）",
  "themes": [
    "宫廷生活"
  ],
  "text": "云想衣裳花想容，春风拂槛露华浓。\n若非群玉山头见，会向瑶台月下逢。",
  "date": {
    "year": 743,
    "uncertain": true,
    "note": "约天宝二载供奉翰林时作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "沉香亭赏牡丹时奉诏作"
  },
  "background": "玄宗与杨贵妃沉香亭赏牡丹，命李白作《清平调》三章，此其一。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "清平调·其一条目"
    }
  ]
},
{
  "id": "libai-songyouren",
  "title": "送友人",
  "poetId": "libai",
  "genre": "五言律诗",
  "themes": [
    "送别怀人"
  ],
  "text": "青山横北郭，白水绕东城。\n此地一为别，孤蓬万里征。\n浮云游子意，落日故人情。\n挥手自兹去，萧萧班马鸣。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "创作地点待考"
  },
  "background": "送别友人之作，情景交融。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "送友人条目"
    }
  ]
},
{
  "id": "dufu-lirenxing",
  "title": "丽人行",
  "poetId": "dufu",
  "genre": "七言古诗（新题乐府）",
  "themes": [
    "社会现实"
  ],
  "text": "三月三日天气新，长安水边多丽人。\n态浓意远淑且真，肌理细腻骨肉匀。\n绣罗衣裳照暮春，蹙金孔雀银麒麟。\n头上何所有？翠微盍叶垂鬓唇。\n背后何所见？珠压腰衱稳称身。\n就中云幕椒房亲，赐名大国虢与秦。\n紫驼之峰出翠釜，水精之盘行素鳞。\n犀箸厌饫久未下，鸾刀缕切空纷纶。\n黄门飞鞚不动尘，御厨络绎送八珍。\n箫鼓哀吟感鬼神，宾从杂遝实要津。\n后来鞍马何逡巡，当轩下马入锦茵。\n杨花雪落覆白蘋，青鸟飞去衔红巾。\n炙手可热势绝伦，慎莫近前丞相嗔！",
  "date": {
    "year": 753,
    "uncertain": true,
    "note": "约天宝十二载春"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "曲江春游之景"
  },
  "background": "讽刺杨氏兄妹骄奢，全篇无一讥语而讽意自见。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "丽人行条目"
    }
  ]
},
{
  "id": "dufu-geye",
  "title": "阁夜",
  "poetId": "dufu",
  "genre": "七言律诗",
  "themes": [
    "咏怀"
  ],
  "text": "岁暮阴阳催短景，天涯霜雪霁寒宵。\n五更鼓角声悲壮，三峡星河影动摇。\n野哭几家闻战伐，夷歌数处起渔樵。\n卧龙跃马终黄土，人事音书漫寂寥。",
  "date": {
    "year": 766,
    "uncertain": true,
    "note": "约大历元年冬寓居夔州时作"
  },
  "place": {
    "loc": "kuizhou",
    "uncertain": true
  },
  "background": "夔州西阁冬夜感时伤乱之作。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "阁夜条目"
    }
  ]
},
{
  "id": "dufu-bazhentu",
  "title": "八阵图",
  "poetId": "dufu",
  "genre": "五言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "功盖三分国，名成八阵图。\n江流石不转，遗恨失吞吴。",
  "date": {
    "year": 766,
    "uncertain": true,
    "note": "约大历元年居夔州时作"
  },
  "place": {
    "loc": "kuizhou",
    "uncertain": true,
    "note": "夔州有八阵图遗迹"
  },
  "background": "凭吊诸葛亮八阵图遗迹，二十字写尽千古遗恨。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "八阵图条目"
    }
  ]
},
{
  "id": "dufu-yonghuaiguji",
  "title": "咏怀古迹·其三",
  "poetId": "dufu",
  "genre": "七言律诗",
  "themes": [
    "咏史怀古"
  ],
  "text": "群山万壑赴荆门，生长明妃尚有村。\n一去紫台连朔漠，独留青冢向黄昏。\n画图省识春风面，环佩空归夜月魂。\n千载琵琶作胡语，分明怨恨曲中论。",
  "date": {
    "year": 766,
    "uncertain": true,
    "note": "约大历元年居夔州时作"
  },
  "place": {
    "loc": "kuizhou",
    "uncertain": true,
    "note": "咏昭君故里（归州，地近夔州）"
  },
  "background": "《咏怀古迹》五首之一，咏王昭君事，寄托身世之感。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "咏怀古迹·其三条目"
    }
  ]
},
{
  "id": "dufu-denglou",
  "title": "登楼",
  "poetId": "dufu",
  "genre": "七言律诗",
  "themes": [
    "登临游览",
    "咏怀"
  ],
  "text": "花近高楼伤客心，万方多难此登临。\n锦江春色来天地，玉垒浮云变古今。\n北极朝廷终不改，西山寇盗莫相侵。\n可怜后主还祠庙，日暮聊为梁甫吟。",
  "date": {
    "year": 764,
    "uncertain": true,
    "note": "约广德二年春返成都后作"
  },
  "place": {
    "loc": "chengdu",
    "uncertain": true
  },
  "background": "登楼远眺，忧念时局，“锦江春色来天地”一联雄阔千古。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "登楼条目"
    }
  ]
},
{
  "id": "dufu-tianmo",
  "title": "天末怀李白",
  "poetId": "dufu",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "凉风起天末，君子意如何。\n鸿雁几时到，江湖秋水多。\n文章憎命达，魑魅喜人过。\n应共冤魂语，投诗赠汨罗。",
  "date": {
    "year": 759,
    "uncertain": true,
    "note": "约乾元二年流寓秦州时作"
  },
  "place": {
    "loc": "qinzhou",
    "uncertain": true
  },
  "background": "李白流放夜郎，杜甫在秦州怀之作此，深情与不平俱见。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "天末怀李白条目"
    }
  ]
},
{
  "id": "dufu-qujiang",
  "title": "曲江二首·其二",
  "poetId": "dufu",
  "genre": "七言律诗",
  "themes": [
    "咏怀"
  ],
  "text": "朝回日日典春衣，每日江头尽醉归。\n酒债寻常行处有，人生七十古来稀。\n穿花蛱蝶深深见，点水蜻蜓款款飞。\n传语风光共流转，暂时相赏莫相违。",
  "date": {
    "year": 758,
    "uncertain": true,
    "note": "约乾元元年春任左拾遗时作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "曲江池"
  },
  "background": "长安曲江游赏之作，貌似闲适而中含郁愤。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "曲江二首·其二条目"
    }
  ]
},
{
  "id": "wangwei-zhongnanshan",
  "title": "终南山",
  "poetId": "wangwei",
  "genre": "五言律诗",
  "themes": [
    "山水田园"
  ],
  "text": "太乙近天都，连山接海隅。\n白云回望合，青霭入看无。\n分野中峰变，阴晴众壑殊。\n欲投人处宿，隔水问樵夫。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "zhongnanshan",
    "uncertain": true
  },
  "background": "写终南山之雄浑变幻，为山水诗名篇。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "终南山条目"
    }
  ]
},
{
  "id": "wangwei-wangchuan",
  "title": "辋川闲居赠裴秀才迪",
  "poetId": "wangwei",
  "genre": "五言律诗",
  "themes": [
    "山水田园",
    "爱情与友情"
  ],
  "text": "寒山转苍翠，秋水日潺湲。\n倚杖柴门外，临风听暮蝉。\n渡头余落日，墟里上孤烟。\n复值接舆醉，狂歌五柳前。",
  "date": {
    "year": 750,
    "uncertain": true,
    "note": "约居辋川时期作"
  },
  "place": {
    "loc": "wangchuan",
    "uncertain": true
  },
  "background": "赠裴迪之作，写辋川秋晚闲居之乐。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "辋川闲居赠裴秀才迪条目"
    }
  ]
},
{
  "id": "wangwei-chouzhang",
  "title": "酬张少府",
  "poetId": "wangwei",
  "genre": "五言律诗",
  "themes": [
    "咏怀"
  ],
  "text": "晚年惟好静，万事不关心。\n自顾无长策，空知返旧林。\n松风吹解带，山月照弹琴。\n君问穷通理，渔歌入浦深。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "晚年之作，地点待考"
  },
  "background": "酬答张少府，自陈归隐之志。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "酬张少府条目"
    }
  ]
},
{
  "id": "wangwei-guoxiangji",
  "title": "过香积寺",
  "poetId": "wangwei",
  "genre": "五言律诗",
  "themes": [
    "山水田园"
  ],
  "text": "不知香积寺，数里入云峰。\n古木无人径，深山何处钟。\n泉声咽危石，日色冷青松。\n薄暮空潭曲，安禅制毒龙。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "zhongnanshan",
    "uncertain": true,
    "note": "香积寺在长安城南"
  },
  "background": "访香积寺之作，幽深禅意。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "过香积寺条目"
    }
  ]
},
{
  "id": "wangwei-guisongshan",
  "title": "归嵩山作",
  "poetId": "wangwei",
  "genre": "五言律诗",
  "themes": [
    "山水田园"
  ],
  "text": "清川带长薄，车马去闲闲。\n流水如有意，暮禽相与还。\n荒城临古渡，落日满秋山。\n迢递嵩高下，归来且闭关。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "loc": "songshan",
    "uncertain": true
  },
  "background": "归隐嵩山之作，清澹闲远。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "归嵩山作条目"
    }
  ]
},
{
  "id": "zhangjiuling-ganyu1",
  "title": "感遇·其一",
  "poetId": "zhangjiuling",
  "genre": "五言古诗",
  "themes": [
    "咏物",
    "咏怀"
  ],
  "text": "兰叶春葳蕤，桂华秋皎洁。\n欣欣此生意，自尔为佳节。\n谁知林栖者，闻风坐相悦。\n草木有本心，何求美人折。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "《感遇》十二首，多作于贬荆州后"
  },
  "background": "以兰桂自喻，不求人知，为盛唐五古开篇之作。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "感遇·其一条目"
    }
  ]
},
{
  "id": "zhangjiuling-ganyu7",
  "title": "感遇·其七",
  "poetId": "zhangjiuling",
  "genre": "五言古诗",
  "themes": [
    "咏物",
    "咏怀"
  ],
  "text": "江南有丹橘，经冬犹绿林。\n岂伊地气暖，自有岁寒心。\n可以荐嘉客，奈何阻重深。\n运命唯所遇，循环不可寻。\n徒言树桃李，此木岂无阴。",
  "date": {
    "note": "具体创作年份待考"
  },
  "place": {
    "uncertain": true,
    "note": "《感遇》十二首，多作于贬荆州后"
  },
  "background": "以丹橘自喻，寄被谗见疏之慨。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "感遇·其七条目"
    }
  ]
},
{
  "id": "dufu-zenglibai1",
  "title": "赠李白·其一",
  "poetId": "dufu",
  "genre": "五言古诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "二年客东都，所历厌机巧。\n野人对膻腥，蔬食常不饱。\n岂无青精饭，使我颜色好。\n苦乏大药资，山林迹如扫。\n李侯金闺彦，脱身事幽讨。\n亦有梁宋游，方期拾瑶草。",
  "date": {
    "year": 744,
    "uncertain": true,
    "note": "约天宝三载与李白相会后作"
  },
  "place": {
    "loc": "luoyang",
    "uncertain": true,
    "note": "东都洛阳"
  },
  "background": "与李白相会后作，「亦有梁宋游，方期拾瑶草」即二人相约同游梁宋之证。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "赠李白系年"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "赠李白条目"
    }
  ]
},
{
  "id": "dufu-zenglibai2",
  "title": "赠李白·其二",
  "poetId": "dufu",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "秋来相顾尚飘蓬，未就丹砂愧葛洪。\n痛饮狂歌空度日，飞扬跋扈为谁雄。",
  "date": {
    "year": 745,
    "uncertain": true,
    "note": "约天宝四载（一说天宝三载秋）与李白同游时作"
  },
  "place": {
    "loc": "yanzhou",
    "uncertain": true,
    "note": "一说作于东鲁同游期间"
  },
  "background": "与李白同游期间所作，戏谑中见深挚之情。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "赠李白系年"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "赠李白条目"
    }
  ]
},
{
  "id": "dufu-xunfan",
  "title": "与李十二白同寻范十隐居",
  "poetId": "dufu",
  "genre": "五言排律",
  "themes": [
    "爱情与友情",
    "山水田园"
  ],
  "text": "李侯有佳句，往往似阴铿。\n余亦东蒙客，怜君如弟兄。\n醉眠秋共被，携手日同行。\n更想幽期处，还寻北郭生。\n入门高兴发，侍立小童清。\n落景闻寒杵，屯云对古城。\n向来吟橘颂，谁欲讨莼羹。\n不愿论簪笏，悠悠沧海情。",
  "date": {
    "year": 745,
    "uncertain": true,
    "note": "约天宝四载秋与李白同游东鲁时作"
  },
  "place": {
    "loc": "yanzhou",
    "uncertain": true,
    "note": "东蒙（今山东一带）"
  },
  "background": "与李白同游齐鲁，共寻隐士范十，「醉眠秋共被，携手日同行」为李杜深交的著名诗证。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "funFact": "那一年的春天和秋天，他们写诗、畅饮、忧思和欢愉，都无比纯粹。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "系年"
    },
    {
      "source": "ywy",
      "credibility": "B",
      "detail": "《杜甫》"
    }
  ]
},
{
  "id": "dufu-chunriyi",
  "title": "春日忆李白",
  "poetId": "dufu",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "白也诗无敌，飘然思不群。\n清新庾开府，俊逸鲍参军。\n渭北春天树，江东日暮云。\n何时一樽酒，重与细论文。",
  "date": {
    "year": 747,
    "uncertain": true,
    "note": "约天宝六载（一说天宝五载）居长安时作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "与李白分别后居长安，春日忆之作。「渭北春天树，江东日暮云」为怀人千古名句。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "系年"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "春日忆李白条目"
    }
  ]
},
{
  "id": "libai-lujunshimen",
  "title": "鲁郡东石门送杜二甫",
  "poetId": "libai",
  "genre": "五言律诗",
  "themes": [
    "送别怀人",
    "爱情与友情"
  ],
  "text": "醉别复几日，登临遍池台。\n何时石门路，重有金樽开。\n秋波落泗水，海色明徂徕。\n飞蓬各自远，且尽手中杯。",
  "date": {
    "year": 745,
    "uncertain": true,
    "note": "天宝四载秋于东鲁石门送杜甫"
  },
  "place": {
    "loc": "shimen",
    "uncertain": true,
    "note": "石门所在有争议（一说兖州）"
  },
  "background": "天宝四载秋与杜甫分别于东鲁石门，李白作此诗相送，此后二人终生未再相见。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "鲁郡东石门送杜二甫条目"
    }
  ]
},
{
  "id": "libai-zengmenghaoran",
  "title": "赠孟浩然",
  "poetId": "libai",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "吾爱孟夫子，风流天下闻。\n红颜弃轩冕，白首卧松云。\n醉月频中圣，迷花不事君。\n高山安可仰，徒此揖清芬。",
  "date": {
    "year": 728,
    "uncertain": true,
    "note": "约开元十六年访孟浩然于襄阳时作"
  },
  "place": {
    "loc": "xiangyang",
    "uncertain": true
  },
  "background": "访襄阳赠孟浩然之作，倾慕之情溢于言表，为李孟交往的直接诗证。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "赠孟浩然条目"
    }
  ]
},
{
  "id": "libai-duihe",
  funFact: '贺知章读罢《蜀道难》，叹道：此谪仙人也。遂解金龟换酒，与之一醉。',
  "title": "对酒忆贺监二首·其一",
  "poetId": "libai",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "四明有狂客，风流贺季真。\n长安一相见，呼我谪仙人。\n昔好杯中物，翻为松下尘。\n金龟换酒处，却忆泪沾巾。",
  "date": {
    "year": 746,
    "uncertain": true,
    "note": "贺知章卒后追忆之作，约天宝五载"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "追忆长安旧游"
  },
  "background": "追忆贺知章之作，「长安一相见，呼我谪仙人」为“谪仙人”之誉的直接诗证。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一八二（维基文库影印底本）；翻为松下尘一作今为松下尘。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "对酒忆贺监二首·其一条目"
    }
  ]
},
{
  "id": "libai-shaqiucheng",
  "title": "沙丘城下寄杜甫",
  "poetId": "libai",
  "genre": "五言古诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "我来竟何事，高卧沙丘城。\n城边有古树，日夕连秋声。\n鲁酒不可醉，齐歌空复情。\n思君若汶水，浩荡寄南征。",
  "date": {
    "year": 745,
    "uncertain": true,
    "note": "约天宝四载秋后，杜甫别后李白寄怀之作"
  },
  "place": {
    "loc": "yanzhou",
    "uncertain": true,
    "note": "沙丘城在兖州一带"
  },
  "background": "与杜甫分别后，李白寄怀之作，「思君若汶水，浩荡寄南征」情意深长。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "沙丘城下寄杜甫条目"
    }
  ]
},
{
  "id": "dufu-qianhuai",
  "title": "遣怀",
  "poetId": "dufu",
  "genre": "五言古诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "昔我游宋中，惟梁孝王都。\n名今陈留亚，剧则贝魏俱。\n邑中九万家，高栋照通衢。\n舟车半天下，主客多欢娱。\n白刃雠不义，黄金倾有无。\n杀人红尘里，报答在斯须。\n忆与高李辈，论交入酒垆。\n两公壮藻思，得我色敷腴。\n气酣登吹台，怀古视平芜。\n芒砀云一去，雁鹜空相呼。\n先帝正好武，寰海未凋枯。\n猛将收西域，长戟破林胡。\n百万攻一城，献捷不云输。\n组练弃如泥，尺土负百夫。\n拓境功未已，元和辞大炉。\n乱离朋友尽，合沓岁月徂。\n吾衰将焉托，存殁再呜呼。\n萧条益堪愧，独在天一隅。\n乘黄已去矣，凡马徒区区。\n不复见颜鲍，系舟卧荆巫。\n临餐吐更食，常恐违抚孤。",
  "date": {
    "year": 766,
    "uncertain": true,
    "note": "约大历元年居夔州时追忆梁宋旧游"
  },
  "place": {
    "loc": "kuizhou",
    "uncertain": true,
    "note": "追忆之作，所忆在梁宋"
  },
  "background": "晚年追忆与李白、高适同游梁宋，「忆与高李辈，论交入酒垆。气酣登吹台」为李杜高交游的重要诗证。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "遣怀条目"
    }
  ]
},
{
  "id": "dufu-chougao",
  "title": "酬高使君相赠",
  "poetId": "dufu",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "古寺僧牢落，空房客寓居。\n故人供禄米，邻舍与园蔬。\n双树容听法，三车肯载书。\n草玄吾岂敢，赋或似相如。",
  "date": {
    "year": 760,
    "uncertain": true,
    "note": "约上元元年居成都时，高适赠诗，杜甫酬答"
  },
  "place": {
    "loc": "chengdu",
    "uncertain": true
  },
  "background": "酬高适赠诗之作，「故人供禄米」为高适接济杜甫的直接诗证。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "酬高使君相赠条目"
    }
  ]
},
{
  "id": "dufu-fengda",
  "title": "奉答岑参补阙见赠",
  "poetId": "dufu",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "窈窕清禁闼，罢朝归不同。\n君随丞相后，我往日华东。\n冉冉柳枝碧，娟娟花蕊红。\n故人得佳句，独赠白头翁。",
  "date": {
    "year": 757,
    "uncertain": true,
    "note": "约至德二载与岑参同朝为谏官时"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "酬答岑参《寄左省杜拾遗》之作，为杜岑同朝交往的直接诗证。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二二五（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "奉答岑参补阙见赠条目"
    }
  ]
},
{
  "id": "dufu-fengzeng",
  "title": "奉赠王中允维",
  "poetId": "dufu",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "中允声名久，如今契阔深。\n共传收庾信，不比得陈琳。\n一病缘明主，三年独此心。\n穷愁应有作，试诵白头吟。",
  "date": {
    "year": 758,
    "uncertain": true,
    "note": "约乾元元年王维免罪复官后赠之"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "赠王维之作，赞其才名、悯其遭际，为杜王交往的直接诗证。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "奉赠王中允维条目"
    }
  ]
},
{
  "id": "wangwei-songmeng",
  "title": "送孟六归襄阳",
  "poetId": "wangwei",
  "genre": "五言律诗",
  "themes": [
    "送别怀人",
    "爱情与友情"
  ],
  "text": "杜门不复出，久与世情疏。\n以此为良策，劝君归旧庐。\n醉歌田舍酒，笑读古人书。\n好是一生事，无劳献子虚。",
  "date": {
    "year": 728,
    "uncertain": true,
    "note": "约开元十六年孟浩然应举不第归襄阳，王维作此送行"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "送孟浩然归襄阳之作，与孟浩然《留别王侍御维》互为赠答，为王孟交往的直接诗证。",
  "credibility": {
    "date": "C",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "送孟六归襄阳条目"
    }
  ]
},
{
  "id": "wangwei-xianshixinggong",
  "title": "献始兴公",
  "poetId": "wangwei",
  "genre": "五言古诗",
  "themes": [
    "咏怀"
  ],
  "text": "宁栖野树林，宁饮涧水流。\n不用坐粱肉，崎岖见王侯。\n鄙哉匹夫节，布褐将白头。\n任智诚则短，守仁固其优。\n侧闻大君子，安问党与雠。\n所不卖公器，动为苍生谋。\n贱子跪自陈：可为帐下不？\n感激有公议，曲私非所求。",
  "date": {
    "year": 735,
    "uncertain": true,
    "note": "约开元二十三年献诗张九龄求荐"
  },
  "place": {
    "loc": "changan",
    "uncertain": true
  },
  "background": "献诗张九龄（始兴公）求荐之作，为王维受知于张九龄的直接诗证。",
  "credibility": {
    "date": "B",
    "place": "B",
    "text": "A"
  },
  "textVerified": false,
  "sources": [
    {
      "source": "qts",
      "credibility": "A"
    },
    {
      "source": "tsjs",
      "credibility": "B",
      "detail": "献始兴公条目"
    }
  ]
},
{
  "id": "zhangjiuling-zijunzhichuyi",
  "title": "自君之出矣",
  "poetId": "zhangjiuling",
  "genre": "五言绝句",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "自君之出矣，不复理残机。\n思君如满月，夜夜减清辉。",
  "date": {
    "note": "系年无考"
  },
  "background": "乐府古题，以满月减清辉喻思妇容颜日损，含蓄深婉。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷四九（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷四九"
    }
  ]
},
// ═══════════ 杜甫 ═══════════
{
  "id": "dufu-yueye",
  "title": "月夜",
  "poetId": "dufu",
  "genre": "五言律诗",
  "themes": [
    "思乡思亲",
    "爱情与友情"
  ],
  "text": "今夜鄜州月，闺中只独看。\n遥怜小儿女，未解忆长安。\n香雾云鬟湿，清辉玉臂寒。\n何时倚虚幌，双照泪痕干。",
  "date": {
    "year": 756,
    "note": "至德元载（756）八月陷贼长安时作"
  },
  "place": {
    "loc": "changan"
  },
  "background": "杜甫被安史叛军所拘于长安，望月遥想鄜州妻儿，以对方处境写己之思念，为杜诗深婉之最。",
  "credibility": {
    "date": "B",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二二四（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二二四"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "卷四"
    }
  ]
},
{
  "id": "dufu-qujiang1",
  "title": "曲江二首·其一",
  "poetId": "dufu",
  "genre": "七言律诗",
  "themes": [
    "咏怀",
    "人生感悟"
  ],
  "text": "一片花飞减却春，风飘万点正愁人。\n且看欲尽花经眼，莫厌伤多酒入唇。\n江上小堂巢翡翠，花边高冢卧麒麟。\n细推物理须行乐，何用浮名绊此身。",
  "date": {
    "year": 758,
    "note": "乾元元年（758）春游曲江时作"
  },
  "place": {
    "loc": "changan"
  },
  "background": "《曲江二首》其一，居谏省而忧时伤春，以落花起兴，「细推物理须行乐」语含悲慨。",
  "credibility": {
    "date": "B",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二二五（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二二五"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "卷六"
    }
  ]
},
{
  "id": "dufu-youchengwulang",
  "title": "又呈吴郎",
  "poetId": "dufu",
  "genre": "七言律诗",
  "themes": [
    "社会现实"
  ],
  "text": "堂前扑枣任西邻，无食无儿一妇人。\n不为困穷宁有此，只缘恐惧转须亲。\n即防远客虽多事，使插疏篱却甚真。\n已诉征求贫到骨，正思戎马泪盈巾。",
  "date": {
    "year": 767,
    "note": "大历二年（767）寓居夔州时作"
  },
  "place": {
    "loc": "kuizhou"
  },
  "background": "杜甫劝吴郎任邻家贫妇扑枣，由一妇之困推到「征求贫到骨」的时世之痛，小题目见大襟抱。",
  "credibility": {
    "date": "B",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二三一（维基文库影印底本）；使插疏篱却甚真，通行本多作便插疏篱却甚真。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二三一"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "卷二十"
    }
  ]
},
{
  "id": "dufu-menglibai1",
  "title": "梦李白二首·其一",
  "poetId": "dufu",
  "genre": "五言古诗",
  "themes": [
    "爱情与友情",
    "咏怀"
  ],
  "text": "死别已吞声，生别常恻恻。\n江南瘴疠地，逐客无消息。\n故人入我梦，明我长相忆。\n君今在罗网，何以有羽翼。\n恐非平生魂，路远不可测。\n魂来枫林青，魂返关塞黑。\n落月满屋梁，犹疑照颜色。\n水深波浪阔，无使蛟龙得。",
  "date": {
    "year": 759,
    "note": "乾元二年（759）李白流夜郎时作"
  },
  "place": {
    "loc": "qinzhou",
    "uncertain": true,
    "note": "时杜甫寓居秦州"
  },
  "background": "李白长流夜郎，杜甫积思成梦，《梦李白二首》其一写梦见故人之疑惧与挂念，「落月满屋梁」为千古名句。",
  "credibility": {
    "date": "B",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二一八（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二一八"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "卷七"
    }
  ]
},
// ═══════════ 李白 ═══════════
{
  "id": "libai-nanlingbieertong",
  "title": "南陵别儿童入京",
  "poetId": "libai",
  "genre": "七言古诗",
  "themes": [
    "咏怀"
  ],
  "text": "白酒新熟山中归，黄鸡啄黍秋正肥。\n呼童烹鸡酌白酒，儿女嬉笑牵人衣。\n高歌取醉欲自慰，起舞落日争光辉。\n游说万乘苦不早，著鞭跨马涉远道。\n会稽愚妇轻买臣，余亦辞家西入秦。\n仰天大笑出门去，我辈岂是蓬蒿人。",
  "date": {
    "year": 742,
    "uncertain": true,
    "note": "天宝元年（742）应诏入京前作"
  },
  "place": {
    "uncertain": true,
    "note": "南陵（今安徽南陵）别家之作"
  },
  "background": "天宝元年玄宗下诏征召，李白自南陵别家人西入长安，「仰天大笑出门去」写尽狂喜。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一七四（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一七四"
    },
    {
      "source": "lbjz",
      "credibility": "B",
      "detail": "系年"
    }
  ]
},
{
  "id": "libai-bajiuwenyue",
  "title": "把酒问月",
  "poetId": "libai",
  "genre": "七言古诗",
  "themes": [
    "咏怀",
    "人生感悟"
  ],
  "text": "青天有月来几时？我今停杯一问之。\n人攀明月不可得，月行却与人相随。\n皎如飞镜临丹阙，绿烟灭尽清辉发。\n但见宵从海上来，宁知晓向云间没？\n白兔捣药秋复春，姮娥孤栖与谁邻？\n今人不见古时月，今月曾经照古人。\n古人今人若流水，共看明月皆如此。\n唯愿当歌对酒时，月光长照金樽里。",
  "date": {
    "note": "系年无考"
  },
  "background": "题下自注「故人贾淳令予问之」。「今人不见古时月，今月曾经照古人」以月光贯穿古今，哲思与豪情并具。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一七九（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一七九"
    },
    {
      "source": "lbjz",
      "credibility": "B",
      "detail": "笺注"
    }
  ]
},
{
  "id": "libai-yuezhonglangu",
  "title": "越中览古",
  "poetId": "libai",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "越王勾践破吴归，义士还乡尽锦衣。\n宫女如花满春殿，只今惟有鹧鸪飞。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "loc": "yuezhou",
    "uncertain": true,
    "note": "游越中时作"
  },
  "background": "前三句极力铺写勾践灭吴后之盛，末句以「鹧鸪飞」一笔扫空，怀古之法别开生面。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一八一（维基文库影印底本）；义士还乡句下注有异文。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一八一"
    }
  ]
},
{
  "id": "libai-sutailangu",
  "title": "苏台览古",
  "poetId": "libai",
  "genre": "七言绝句",
  "themes": [
    "咏史怀古"
  ],
  "text": "旧苑荒台杨柳新，菱歌清唱不胜春。\n只今惟有西江月，曾照吴王宫里人。",
  "date": {
    "note": "系年无考"
  },
  "place": {
    "loc": "suzhou",
    "uncertain": true,
    "note": "游姑苏时作"
  },
  "background": "姑苏台怀古，以永恒之月对照吴宫之废，与《越中览古》同为太白怀古双璧。",
  "credibility": {
    "date": "D",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一八一（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一八一"
    }
  ]
},
{
  "id": "libai-pusaman",
  "title": "菩萨蛮（平林漠漠烟如织）",
  "poetId": "libai",
  "genre": "词·小令",
  "themes": [
    "思乡思亲",
    "登临游览"
  ],
  "text": "平林漠漠烟如织，寒山一带伤心碧。\n暝色入高楼，有人楼上愁。\n玉阶空伫立，宿鸟归飞急。\n何处是归程，长亭更短亭。",
  "date": {
    "note": "系年无考"
  },
  "background": "旧题李白作，与《忆秦娥》并称「百代词曲之祖」；然学界多疑非李白作，或为晚唐五代人作。按《全唐诗》卷八九〇题署收录，可信度从低。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "D"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷八九〇（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "D",
      "detail": "卷八九〇（题李白，权属存疑）"
    }
  ]
},
// ═══════════ 沈如筠 ═══════════
{
  "id": "shenruyun-guiyuan",
  "title": "闺怨·其一",
  "poetId": "shenruyun",
  "genre": "五言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "雁尽书难寄，愁多梦不成。\n愿随孤月影，流照伏波营。",
  "date": {
    "note": "系年无考"
  },
  "background": "《闺怨二首》其一，愿化月光流照征人营垒，思致新颖，为唐代闺怨名篇。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一一四（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一一四"
    }
  ]
},
// ═══════════ 刘方平 ═══════════
{
  "id": "liufangping-chunyuan",
  "title": "春怨",
  "poetId": "liufangping",
  "genre": "七言绝句",
  "themes": [
    "爱情与友情"
  ],
  "text": "纱窗日落渐黄昏，金屋无人见泪痕。\n寂寞空庭春欲晚，梨花满地不开门。",
  "date": {
    "note": "系年无考"
  },
  "background": "写宫人春暮独处之怨，以梨花满地衬深宫寂寞，含蓄不露。",
  "credibility": {
    "date": "D",
    "place": "D",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二五一（维基文库影印底本）；春欲晚一作春又晚。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二五一"
    }
  ]
},
// ═══════════ 杜甫 ═══════════
{
  "id": "dufu-zongwushengri",
  "title": "宗武生日",
  "poetId": "dufu",
  "genre": "五言排律",
  "themes": [
    "爱情与友情",
    "人生感悟"
  ],
  "text": "小子何时见，高秋此日生。\n自从都邑语，已伴老夫名。\n诗是吾家事，人传世上情。\n熟精文选理，休觅彩衣轻。\n凋瘵筵初秩，欹斜坐不成。\n流霞分片片，涓滴就徐倾。",
  "date": {
    "year": 766,
    "uncertain": true,
    "note": "约大历元年（766）寓居夔州时作，一说大历二年"
  },
  "place": {
    "loc": "kuizhou",
    "uncertain": true
  },
  "background": "杜甫幼子宗武生日，谆谆告以「诗是吾家事」，勉其熟精《文选》、勿慕彩衣娱亲之虚名。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二三一（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二三一"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "系年"
    }
  ]
},
{
  "id": "dufu-fengzengweizuocheng",
  "title": "奉赠韦左丞丈二十二韵",
  "poetId": "dufu",
  "genre": "五言古诗",
  "themes": [
    "咏怀",
    "社会现实"
  ],
  "text": "纨绔不饿死，儒冠多误身。\n丈人试静听，贱子请具陈。\n甫昔少年日，早充观国宾。\n读书破万卷，下笔如有神。\n赋料扬雄敌，诗看子建亲。\n李邕求识面，王翰愿卜邻。\n自谓颇挺出，立登要路津。\n致君尧舜上，再使风俗淳。\n此意竟萧条，行歌非隐沦。\n骑驴三十载，旅食京华春。\n朝扣富儿门，暮随肥马尘。\n残杯与冷炙，到处潜悲辛。\n主上顷见征，欻然欲求伸。\n青冥却垂翅，蹭蹬无纵鳞。\n甚愧丈人厚，甚知丈人真。\n每于百僚上，猥诵佳句新。\n窃效贡公喜，难甘原宪贫。\n焉能心怏怏，只是走踆踆。\n今欲东入海，即将西去秦。\n尚怜终南山，回首清渭滨。\n常拟报一饭，况怀辞大臣。\n白鸥没浩荡，万里谁能驯。",
  "date": {
    "year": 748,
    "uncertain": true,
    "note": "约天宝七载（748）赠尚书左丞韦济"
  },
  "place": {
    "loc": "changan"
  },
  "background": "天宝六载应诏被黜后，向尚书左丞韦济陈情干谒之作；「读书破万卷，下笔如有神」「致君尧舜上，再使风俗淳」皆出于此。",
  "credibility": {
    "date": "C",
    "place": "A",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二一六（维基文库影印底本）；甫昔少年日一作妙年日，卜邻一作为邻，旅食一作旅客，白鸥没一作白鸥波。诗中原注及李林甫抑士事，与杜甫「应制举被黜」（747）事件呼应。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二一六"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "卷一"
    }
  ]
},
{
  "id": "dufu-tongquanyi",
  "title": "通泉驿南去通泉县十五里山水作",
  "poetId": "dufu",
  "genre": "五言古诗",
  "themes": [
    "山水田园",
    "咏怀"
  ],
  "text": "溪行衣自湿，亭午气始散。\n冬温蚊蚋在，人远凫鸭乱。\n登顿生曾阴，攲倾出高岸。\n驿楼衰柳侧，县郭轻烟畔。\n一川何绮丽，尽目穷壮观。\n山色远寂寞，江光夕滋漫。\n伤时愧孔父，去国同王粲。\n我生苦飘零，所历有嗟叹。",
  "date": {
    "year": 762,
    "uncertain": true,
    "note": "宝应元年（762）避乱梓州射洪途中作"
  },
  "place": {
    "uncertain": true,
    "note": "通泉驿（今四川射洪南）"
  },
  "background": "避乱入蜀途中作，借山水之丽反衬飘零之痛；末四句以孔子伤时、王粲去国自比，「我生苦飘零，所历有嗟叹」为杜甫自伤身世的名句。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二二〇（维基文库影印底本）；冬温蚊蚋在，通行本多作冬温蚊蚋集。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二二〇"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "系年"
    }
  ]
},
{
  "id": "dufu-zijingfengxian",
  "title": "自京赴奉先县咏怀五百字",
  "poetId": "dufu",
  "genre": "五言古诗",
  "themes": [
    "社会现实",
    "咏怀"
  ],
  "text": "杜陵有布衣，老大意转拙。\n许身一何愚，窃比稷与契。\n居然成濩落，白首甘契阔。\n盖棺事则已，此志常觊豁。\n穷年忧黎元，叹息肠内热。\n取笑同学翁，浩歌弥激烈。\n非无江海志，萧洒送日月。\n生逢尧舜君，不忍便永诀。\n当今廊庙具，构厦岂云缺。\n葵藿倾太阳，物性固莫夺。\n顾惟蝼蚁辈，但自求其穴。\n胡为慕大鲸，辄拟偃溟渤。\n以兹悟生理，独耻事干谒。\n兀兀遂至今，忍为尘埃没。\n终愧巢与由，未能易其节。\n沉饮聊自适，放歌颇愁绝。\n岁暮百草零，疾风高冈裂。\n天衢阴峥嵘，客子中夜发。\n霜严衣带断，指直不得结。\n凌晨过骊山，御榻在嵽嵲。\n蚩尤塞寒空，蹴踏崖谷滑。\n瑶池气郁律，羽林相摩戛。\n君臣留欢娱，乐动殷樛嶱。\n赐浴皆长缨，与宴非短褐。\n彤庭所分帛，本自寒女出。\n鞭挞其夫家，聚敛贡城阙。\n圣人筐篚恩，实欲邦国活。\n臣如忽至理，君岂弃此物。\n多士盈朝廷，仁者宜战栗。\n况闻内金盘，尽在卫霍室。\n中堂舞神仙，烟雾散玉质。\n煖客貂鼠裘，悲管逐清瑟。\n劝客驼蹄羹，霜橙压香橘。\n朱门酒肉臭，路有冻死骨。\n荣枯咫尺异，惆怅难再述。\n北辕就泾渭，官渡又改辙。\n群冰从西下，极目高崒兀。\n疑是崆峒来，恐触天柱折。\n河梁幸未坼，枝撑声窸窣。\n行旅相攀援，川广不可越。\n老妻寄异县，十口隔风雪。\n谁能久不顾，庶往共饥渴。\n入门闻号咷，幼子饥已卒。\n吾宁舍一哀，里巷亦呜咽。\n所愧为人父，无食致夭折。\n岂知秋未登，贫寠有仓卒。\n生常免租税，名不隶征伐。\n抚迹犹酸辛，平人固骚屑。\n默思失业徒，因念远戍卒。\n忧端齐终南，澒洞不可掇。",
  "date": {
    "year": 755,
    "note": "天宝十四载（755）十一月，安史之乱爆发前夕"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "自长安赴奉先县（今陕西蒲城）途中所作，抵家后成篇"
  },
  "eventIds": [
    "anshi"
  ],
  "background": "天宝十四载十一月，杜甫自长安赴奉先县探家。一路目击骊山华清宫的豪奢与民间的饥寒，写下「朱门酒肉臭，路有冻死骨」。抵家时幼子已因饥饿夭折——「入门闻号咷，幼子饥已卒」「所愧为人父，无食致夭折」，一字一泪；诗人由己及人，「默思失业徒，因念远戍卒」，将一己丧子之痛推向对天下的忧念。",
  "credibility": {
    "date": "A",
    "place": "B",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷二一六（维基文库影印底本）；沉饮聊自适一作沉饮聊自遣，放歌颇愁绝一作放歌破愁绝。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷二一六"
    },
    {
      "source": "dpsx",
      "credibility": "B",
      "detail": "卷四"
    }
  ]
},
// ═══════════ 王维 ═══════════
{
  "id": "wangwei-xizusan",
  "title": "喜祖三至留宿",
  "poetId": "wangwei",
  "genre": "五言律诗",
  "themes": [
    "爱情与友情"
  ],
  "text": "门前洛阳客，下马拂征衣。\n不枉故人驾，平生多掩扉。\n行人返深巷，积雪带余晖。\n早岁同袍者，高车何处归。",
  "date": {
    "year": 735,
    "uncertain": true,
    "note": "约开元中祖咏客长安时作"
  },
  "place": {
    "loc": "changan",
    "uncertain": true,
    "note": "王维宅在长安"
  },
  "background": "祖咏（行三）来访留宿，王维喜而赋诗，「不枉故人驾」见挚友深情；与《赠祖三咏》同为王祖交谊的诗证。",
  "credibility": {
    "date": "C",
    "place": "C",
    "text": "A"
  },
  "textVerified": true,
  "variantNote": "文本据《全唐诗》卷一二六（维基文库影印底本）。",
  "sources": [
    {
      "source": "qts",
      "credibility": "A",
      "detail": "卷一二六"
    },
    {
      "source": "wmjz",
      "credibility": "B",
      "detail": "喜祖三至留宿"
    }
  ]
}
];
