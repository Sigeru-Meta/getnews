import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Filter, Layers, ZoomIn, ZoomOut, Locate } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, importanceLabels, categoryLabels } from '@/lib/utils'
import type { NewsItem } from '@/types'

const ARCGIS_IMAGERY_URL = 'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
const GAODE_LABEL_URL = 'https://webst0{s}.is.autonavi.com/appmaptile?style=8&x={x}&y={y}&z={z}'
const ARCGIS_BOUNDARIES_URL = 'https://services.arcgisonline.com/arcgis/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'

interface ExtendedNewsItem extends NewsItem {
  contentCn?: string
  contentOriginal?: string
  originalLanguage?: string
  sourceCountry?: string
  sourceCn?: string
}

const mockMapNews: ExtendedNewsItem[] = [
  {
    id: '1',
    title: 'US Navy Conducts Freedom of Navigation Operation',
    titleCn: '美国海军进行航行自由行动',
    summary: '美国海军在南海进行航行自由行动...',
    summaryCn: '据美国防务新闻网2026年1月20日反映，美国海军"米利厄斯"号驱逐舰于当地时间今日在南海西沙群岛附近海域进行"航行自由"行动，中国海军对其进行全程跟踪监视。此次行动是美军今年第三次在南海进行类似活动，引发中方强烈抗议。',
    contentCn: '据美国第七舰队发布的声明，"米利厄斯"号阿利·伯克级驱逐舰于当地时间凌晨进入西沙群岛12海里范围内航行。美方声称此次行动旨在"挑战中国对该海域的过度主权声索"。\n\n中国国防部发言人表示，中国海军南海舰队派出舰艇和战机对美舰进行全程跟踪监视，并对其进行警告驱离。发言人强调，美方行为严重侵犯中国主权和安全，中方对此表示强烈不满和坚决反对。\n\n分析人士指出，美军此次行动正值中美关系紧张之际，可能进一步加剧两国在南海问题上的对立。',
    contentOriginal: 'The U.S. Navy destroyer USS Milius conducted a freedom of navigation operation near the Paracel Islands in the South China Sea today, according to a statement from the 7th Fleet. The Chinese Navy tracked and monitored the vessel throughout its transit.\n\nThis marks the third such operation by U.S. forces in the South China Sea this year, drawing strong protests from Beijing. The Chinese Ministry of Defense stated that PLA Navy ships and aircraft were dispatched to track, monitor, and warn off the U.S. vessel.\n\nAnalysts note that this operation comes amid heightened tensions between the U.S. and China, potentially escalating the standoff over the disputed waters.',
    originalLanguage: 'en',
    location: { lat: 16.5, lng: 112.0, name: '西沙群岛', country: '中国' },
    category: 'military',
    importance: 'critical',
    region: 'asia-pacific',
    source: 'Defense News',
    sourceCn: '防务新闻',
    sourceCountry: '美国',
    sourceUrl: 'https://defensenews.com',
    originalUrl: 'https://defensenews.com/1',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'NATO Baltic Sea Exercise',
    titleCn: '北约波罗的海军演',
    summary: '据北约官网2026年1月19日反映，北约在波罗的海举行联合军演...',
    summaryCn: '据北约官网2026年1月19日反映，北约于今日在波罗的海启动大规模联合军事演习，共有15个成员国参与，出动舰艘50余艘、战机80余架。此次演习旨在展示北约对波罗的海地区盟国的安全承诺。',
    contentCn: '北约秘书长宣布，代号"波罗的海盾牌"的联合军事演习正式启动。此次演习是北约近年来在该地区举行的最大规模军事演习之一。\n\n参演国家包括美国、英国、德国、波兰、立陶宛、拉脱维亚、爱沙尼亚等15个北约成员国。演习内容涵盖反潜作战、防空作战、两栖登陆等多个科目。\n\n俄罗斯外交部对此表示强烈关切，称北约此举是"挑衅行为"，将加剧地区紧张局势。俄方表示将密切关注演习动态并采取相应措施。',
    contentOriginal: 'NATO Secretary General announced the launch of Exercise Baltic Shield, one of the largest military exercises in the region in recent years. The exercise involves 15 member states with over 50 vessels and 80 aircraft.\n\nParticipating nations include the United States, United Kingdom, Germany, Poland, Lithuania, Latvia, Estonia and others. The exercise covers anti-submarine warfare, air defense, and amphibious operations.\n\nRussia\'s Foreign Ministry expressed strong concern, calling the exercise a "provocative action" that will escalate regional tensions.',
    originalLanguage: 'en',
    location: { lat: 57.0, lng: 20.0, name: '波罗的海', country: '国际水域' },
    category: 'military',
    importance: 'high',
    region: 'europe',
    source: 'NATO',
    sourceCn: '北约官网',
    sourceCountry: '国际组织',
    sourceUrl: 'https://nato.int',
    originalUrl: 'https://nato.int/2',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Russia Hypersonic Missile Test',
    titleCn: '俄罗斯高超音速导弹测试',
    summary: '据俄罗斯国防部官网2026年1月18日反映，俄罗斯成功测试新型高超音速导弹...',
    summaryCn: '据俄罗斯国防部官网2026年1月18日反映，俄罗斯国防部宣布成功试射新型“锆石”高超音速巡航导弹，导弹飞行速度达9马赫，成功命中1000公里外的海上目标。此次试射标志着俄罗斯高超音速武器研发取得重大进展。',
    contentCn: '俄罗斯国防部发布声明称，"锆石"高超音速巡航导弹从北方舰队一艘护卫舰上发射，成功击中巴伦支海上的模拟目标。\n\n据悉，"锆石"导弹飞行速度可达9马赫（约每小时11000公里），射程超过1000公里，能够有效突破现有的反导系统。俄方称该导弹可携带常规弹头或核弹头。\n\n西方军事专家表示，此次试射表明俄罗斯在高超音速武器领域已处于世界领先地位，对北约的防御体系构成严峻挑战。',
    contentOriginal: 'Министерство обороны России объявило об успешном испытании новой гиперзвуковой крылатой ракеты «Циркон». Ракета достигла скорости 9 Махов и успешно поразила морскую цель на расстоянии 1000 километров.\n\nПо сообщениям, ракета «Циркон» была запущена с фрегата Северного флота и поразила условную цель в Баренцевом море. Ракета способна нести как обычную, так и ядерную боеголовку.\n\nЗападные военные эксперты отмечают, что данное испытание свидетельствует о лидирующих позициях России в области гиперзвукового оружия.',
    originalLanguage: 'ru',
    location: { lat: 55.7, lng: 37.6, name: '莫斯科', country: '俄罗斯' },
    category: 'military',
    importance: 'critical',
    region: 'europe',
    source: 'Russian MoD',
    sourceCn: '俄罗斯国防部',
    sourceCountry: '俄罗斯',
    sourceUrl: 'https://mil.ru',
    originalUrl: 'https://mil.ru/3',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Middle East Tensions Rise',
    titleCn: '中东紧张局势升级',
    summary: '中东地区紧张局势持续升级...',
    summaryCn: '据英国路透社2026年1月20日反映，中东地区紧张局势持续升级，以色列与哈马斯之间的冲突进入新阶段。联合国安理会紧急召开会议讨论局势，呼吁各方保持克制。国际社会对平民伤亡表示严重关切。',
    contentCn: '据联合国人道主义事务协调厅报告，冲突已造成大量平民伤亡，数十万人流离失所。加沙地带的人道主义形势日益严峻，医疗物资和食品供应严重短缺。\n\n联合国秘书长呼吁立即实现人道主义停火，确保援助物资能够进入加沙地带。多个国家和国际组织正在积极斡旋，试图推动停火谈判。\n\n分析人士警告，如果冲突持续升级，可能引发更大范围的地区动荡，对全球能源市场和地缘政治格局产生深远影响。',
    contentOriginal: 'Tensions in the Middle East continue to escalate as the conflict between Israel and Hamas enters a new phase. The UN Security Council held an emergency meeting to discuss the situation, calling on all parties to exercise restraint.\n\nAccording to OCHA, the conflict has caused significant civilian casualties with hundreds of thousands displaced. The humanitarian situation in Gaza is increasingly dire with severe shortages of medical supplies and food.\n\nAnalysts warn that continued escalation could trigger broader regional instability with far-reaching implications for global energy markets and geopolitics.',
    originalLanguage: 'en',
    location: { lat: 31.5, lng: 34.8, name: '加沙', country: '巴勒斯坦' },
    category: 'military',
    importance: 'critical',
    region: 'middle-east',
    source: 'Reuters',
    sourceCn: '路透社',
    sourceCountry: '英国',
    sourceUrl: 'https://reuters.com',
    originalUrl: 'https://reuters.com/4',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Japan Defense Budget Increase',
    titleCn: '日本增加国防预算',
    summary: '日本宣布大幅增加国防预算...',
    summaryCn: '据日本防卫省官网2026年1月15日反映，日本政府正式批准2024财年国防预算，总额达6.8万亿日元（约合510亿美元），创历史新高。预算将用于采购远程打击能力和加强导弹防御系统，标志着日本防卫政策的重大转变。',
    contentCn: '日本内阁会议通过了创纪录的国防预算案，比上一财年增长约16%。这是日本连续第11年增加国防开支，也是增幅最大的一次。\n\n根据预算案，日本将采购美制"战斧"巡航导弹，发展国产远程导弹，并升级宙斯盾舰载防空系统。此外，还将增加自卫队人员编制，加强网络和太空作战能力。\n\n日本首相表示，面对日益严峻的安全环境，日本必须从根本上强化防卫能力。中国和朝鲜对此表示关切，认为日本正在突破"专守防卫"原则。',
    contentOriginal: '日本政府は2024年度防衛予算を正式に承認しました。総額は6.8兆円（約510億ドル）に達し、過去最高を記録しました。予算は長距離打撃能力の取得とミサイル防衛システムの強化に充てられます。\n\n閣議決定された予算案は前年度比約16%増となり、11年連続の増額となりました。予算案によると、日本は米国製トマホーク巡航ミサイルを取得し、国産長距離ミサイルを開発します。\n\n岸田首相は、厳しさを増す安全保障環境に対応するため、防衛力を抜本的に強化する必要があると述べました。',
    originalLanguage: 'ja',
    location: { lat: 35.7, lng: 139.7, name: '东京', country: '日本' },
    category: 'political',
    importance: 'high',
    region: 'asia-pacific',
    source: 'Japan MoD',
    sourceCn: '日本防卫省',
    sourceCountry: '日本',
    sourceUrl: 'https://mod.go.jp',
    originalUrl: 'https://mod.go.jp/5',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Australia Signs Defense Pact',
    titleCn: '澳大利亚签署防务协议',
    summary: '澳大利亚与英美签署新防务协议...',
    summaryCn: '据澳大利亚国防部官网2026年1月18日反映，澳大利亚与英国、美国签署AUKUS框架下新一轮防务合作协议，将加速核潜艇技术转让进程，预计首艘核潜艇将于2030年前交付澳方。',
    contentCn: '澳大利亚总理在堪培拉宣布，三国已就核潜艇技术转让的具体时间表和资金安排达成一致。根据协议，美国将向澳大利亚出售3至5艘弗吉尼亚级攻击型核潜艇。\n\n此外，三国还将在人工智能、量子计算和高超音速武器等领域深化合作。英国将协助澳大利亚建设核潜艇维护设施。\n\n中国外交部对此表示强烈反对，称此举将加剧地区军备竞赛，破坏核不扩散体系。',
    contentOriginal: 'Australia, the UK, and the US have signed a new defense agreement under the AUKUS framework, accelerating nuclear submarine technology transfer. The first nuclear submarine is expected to be delivered before 2030.',
    originalLanguage: 'en',
    location: { lat: -35.3, lng: 149.1, name: '堪培拉', country: '澳大利亚' },
    category: 'military',
    importance: 'high',
    region: 'asia-pacific',
    source: 'Australian DoD',
    sourceCn: '澳大利亚国防部',
    sourceCountry: '澳大利亚',
    sourceUrl: 'https://defence.gov.au',
    originalUrl: 'https://defence.gov.au/6',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '7',
    title: 'India Missile Test Success',
    titleCn: '印度成功试射弹道导弹',
    summary: '印度成功试射"烈火-5"洲际弹道导弹...',
    summaryCn: '据印度国防研究与发展组织2026年1月17日反映，印度成功试射"烈火-5"洲际弹道导弹，射程超过5000公里，可携带核弹头。此次试射进一步巩固了印度的核威慑能力。',
    contentCn: '印度国防研究与发展组织（DRDO）宣布，"烈火-5"导弹从奥里萨邦的惠勒岛发射，成功命中印度洋上的预定目标区域。\n\n"烈火-5"是印度射程最远的弹道导弹，采用三级固体燃料推进，可携带1.5吨的核弹头。印方称该导弹能够覆盖整个亚洲和欧洲部分地区。\n\n巴基斯坦对此表示关注，呼吁国际社会关注南亚地区的战略稳定问题。',
    contentOriginal: 'India successfully test-fired the Agni-5 intercontinental ballistic missile with a range of over 5000 km. The missile can carry nuclear warheads, further strengthening India\'s nuclear deterrence capability.',
    originalLanguage: 'en',
    location: { lat: 28.6, lng: 77.2, name: '新德里', country: '印度' },
    category: 'military',
    importance: 'high',
    region: 'asia-pacific',
    source: 'DRDO',
    sourceCn: '印度国防研发组织',
    sourceCountry: '印度',
    sourceUrl: 'https://drdo.gov.in',
    originalUrl: 'https://drdo.gov.in/7',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '8',
    title: 'Brazil Amazon Military Operation',
    titleCn: '巴西亚马逊军事行动',
    summary: '巴西军方在亚马逊地区展开大规模行动...',
    summaryCn: '据巴西国防部2026年1月16日反映，巴西军方在亚马逊地区启动代号"绿色长城"的大规模军事行动，旨在打击非法采矿和森林砍伐活动，保护国家主权和环境安全。',
    contentCn: '巴西总统下令出动5000名军人参与此次行动，动用直升机、无人机和巡逻艇等装备。行动重点区域包括帕拉州和亚马孙州的边境地带。\n\n据悉，非法采矿活动已对亚马逊雨林造成严重破坏，并威胁原住民社区的安全。军方将与环境执法机构联合行动，摧毁非法采矿设备。\n\n国际环保组织对此表示欢迎，但同时呼吁巴西政府采取更多长期措施保护雨林。',
    contentOriginal: 'As Forças Armadas do Brasil lançaram a operação "Muralha Verde" na região amazônica para combater a mineração ilegal e o desmatamento, protegendo a soberania nacional e a segurança ambiental.',
    originalLanguage: 'pt',
    location: { lat: -3.1, lng: -60.0, name: '马瑙斯', country: '巴西' },
    category: 'military',
    importance: 'medium',
    region: 'americas',
    source: 'Brazil MoD',
    sourceCn: '巴西国防部',
    sourceCountry: '巴西',
    sourceUrl: 'https://defesa.gov.br',
    originalUrl: 'https://defesa.gov.br/8',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '9',
    title: 'South Africa Naval Exercise',
    titleCn: '南非海军演习',
    summary: '南非与多国举行联合海军演习...',
    summaryCn: '据南非国防军2026年1月15日反映，南非海军与中国、俄罗斯海军在印度洋举行联合军事演习，演练海上搜救和反海盗作战，引发西方国家关注。',
    contentCn: '代号"马帕托2026"的三国联合海军演习在德班港附近海域举行，共有10艘军舰和多架直升机参演。\n\n演习内容包括编队航行、通信演练、海上补给和联合反海盗作战。中国海军派出导弹护卫舰参演，俄罗斯海军派出护卫舰和油轮。\n\n美国和欧盟对南非参与此次演习表示关切，认为这可能影响南非与西方国家的关系。南非政府强调，这是正常的军事交流活动。',
    contentOriginal: 'The South African Navy conducted a joint naval exercise with Chinese and Russian navies in the Indian Ocean, practicing maritime search and rescue and anti-piracy operations.',
    originalLanguage: 'en',
    location: { lat: -29.9, lng: 31.0, name: '德班', country: '南非' },
    category: 'military',
    importance: 'medium',
    region: 'africa',
    source: 'SANDF',
    sourceCn: '南非国防军',
    sourceCountry: '南非',
    sourceUrl: 'https://dod.mil.za',
    originalUrl: 'https://dod.mil.za/9',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '10',
    title: 'North Korea Satellite Launch',
    titleCn: '朝鲜发射卫星',
    summary: '朝鲜宣布成功发射侦察卫星...',
    summaryCn: '据朝鲜中央通讯社2026年1月14日反映，朝鲜成功发射"万里镜-2"号军事侦察卫星，卫星已进入预定轨道并开始传回图像数据。联合国安理会紧急召开会议讨论此事。',
    contentCn: '朝鲜国家航空航天技术总局宣布，"万里镜-2"号卫星由"千里马-1"型运载火箭从西海卫星发射场发射升空，成功进入轨道。\n\n朝方声称该卫星将用于监视美韩军事活动，增强朝鲜的战略预警能力。据悉，卫星已传回首批图像，分辨率较此前发射的卫星有明显提升。\n\n韩国和日本强烈谴责此次发射，称其违反联合国安理会相关决议。美国白宫发言人表示，将与盟友协商采取进一步措施。',
    contentOriginal: '조선민주주의인민공화국 국가항공우주기술총국은 군사정찰위성 "만리경-2"호를 성공적으로 발사하였다고 발표하였다. 위성은 예정된 궤도에 진입하여 화상자료 전송을 시작하였다.',
    originalLanguage: 'ko',
    location: { lat: 39.0, lng: 125.8, name: '平壤', country: '朝鲜' },
    category: 'military',
    importance: 'critical',
    region: 'asia-pacific',
    source: 'KCNA',
    sourceCn: '朝鲜中央通讯社',
    sourceCountry: '朝鲜',
    sourceUrl: 'https://kcna.kp',
    originalUrl: 'https://kcna.kp/10',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '11',
    title: 'UK Cyber Security Alert',
    titleCn: '英国网络安全警报',
    summary: '英国发布重大网络安全威胁警报...',
    summaryCn: '据英国国家网络安全中心2026年1月13日反映，英国政府发布高级别网络安全警报，称检测到针对关键基础设施的大规模网络攻击企图，疑似来自国家级黑客组织。',
    contentCn: '英国国家网络安全中心（NCSC）发布紧急公告，称过去一周内检测到多起针对能源、交通和金融系统的网络攻击尝试。\n\n据初步分析，攻击者使用了高度复杂的恶意软件和零日漏洞。NCSC已向相关机构发出预警，并建议立即采取防护措施。\n\n英国外交大臣表示，政府正在调查攻击来源，不排除对责任方采取反制措施。此次事件再次凸显了网络空间安全的重要性。',
    contentOriginal: 'The UK National Cyber Security Centre issued a high-level alert, detecting large-scale cyber attack attempts against critical infrastructure, allegedly from state-sponsored hacking groups.',
    originalLanguage: 'en',
    location: { lat: 51.5, lng: -0.1, name: '伦敦', country: '英国' },
    category: 'political',
    importance: 'high',
    region: 'europe',
    source: 'NCSC',
    sourceCn: '英国网络安全中心',
    sourceCountry: '英国',
    sourceUrl: 'https://ncsc.gov.uk',
    originalUrl: 'https://ncsc.gov.uk/11',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '12',
    title: 'Canada Arctic Sovereignty Patrol',
    titleCn: '加拿大北极主权巡逻',
    summary: '加拿大加强北极地区军事存在...',
    summaryCn: '据加拿大国防部2026年1月12日反映，加拿大军方启动"北极哨兵"行动，增派军事力量至北极地区，应对俄罗斯日益增加的军事活动，维护加拿大北极主权。',
    contentCn: '加拿大国防部长宣布，将在北极地区部署更多巡逻机和海上巡逻舰，并升级位于努纳武特地区的军事设施。\n\n此次行动是加拿大应对北极地缘政治竞争的重要举措。近年来，俄罗斯在北极地区的军事活动显著增加，重建了多个冷战时期的军事基地。\n\n加拿大总理表示，保卫北极是国家安全的核心任务，政府将继续增加北极防务投入。',
    contentOriginal: 'The Canadian Armed Forces launched Operation Arctic Sentinel, increasing military presence in the Arctic region to counter growing Russian military activities and safeguard Canadian Arctic sovereignty.',
    originalLanguage: 'en',
    location: { lat: 63.7, lng: -68.5, name: '伊魁特', country: '加拿大' },
    category: 'military',
    importance: 'medium',
    region: 'americas',
    source: 'Canada DND',
    sourceCn: '加拿大国防部',
    sourceCountry: '加拿大',
    sourceUrl: 'https://canada.ca/dnd',
    originalUrl: 'https://canada.ca/dnd/12',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '13',
    title: 'Taiwan Strait Tension',
    titleCn: '台海紧张局势',
    summary: '台湾海峡局势再度紧张...',
    summaryCn: '据台湾防务部门2026年1月11日反映，大陆军机军舰近日频繁在台湾周边活动，单日侦获军机达56架次，创下今年新高。台方已提升战备等级，密切监控局势发展。',
    contentCn: '台湾防务部门表示，解放军海空力量近期明显增加在台海周边的活动频次和强度。仅昨日一天，台方就侦获大陆军机56架次、军舰12艘次。\n\n其中多架次军机越过所谓"海峡中线"，部分进入台湾西南空域。台湾空军紧急起飞战机应对，并启动防空导弹系统追踪监视。\n\n美国国务院发言人呼吁各方保持克制，避免采取可能改变现状的单边行动。',
    contentOriginal: 'Taiwan detected 56 PLA aircraft and 12 naval vessels around Taiwan in a single day, setting a new high for this year. Taiwan has raised its alert level and is closely monitoring the situation.',
    originalLanguage: 'zh',
    location: { lat: 25.0, lng: 121.5, name: '台北', country: '台湾' },
    category: 'military',
    importance: 'critical',
    region: 'asia-pacific',
    source: 'Taiwan MND',
    sourceCn: '台湾防务部门',
    sourceCountry: '台湾',
    sourceUrl: 'https://mnd.gov.tw',
    originalUrl: 'https://mnd.gov.tw/13',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '14',
    title: 'France Africa Military Withdrawal',
    titleCn: '法国非洲撤军',
    summary: '法国宣布从非洲撤出驻军...',
    summaryCn: '据法国国防部2026年1月10日反映，法国总统宣布将在未来两年内撤出驻扎在多个非洲国家的军事力量，结束长达数十年的军事存在，标志着法国非洲政策的重大转向。',
    contentCn: '法国总统在电视讲话中宣布，法国将逐步撤出驻扎在塞内加尔、科特迪瓦、加蓬和乍得等国的约3500名军人。撤军工作将在2028年前完成。\n\n这一决定是法国重新审视其非洲政策的结果。近年来，法国在马里、布基纳法索和尼日尔等国的军事存在遭到当地民众强烈反对，多国政变政府已要求法军撤离。\n\n分析人士指出，法国撤军将为其他大国填补权力真空提供机会，非洲安全格局可能发生重大变化。',
    contentOriginal: 'Le Président de la République a annoncé le retrait progressif des forces militaires françaises stationnées dans plusieurs pays africains, mettant fin à des décennies de présence militaire.',
    originalLanguage: 'fr',
    location: { lat: 48.9, lng: 2.3, name: '巴黎', country: '法国' },
    category: 'political',
    importance: 'high',
    region: 'europe',
    source: 'French MoD',
    sourceCn: '法国国防部',
    sourceCountry: '法国',
    sourceUrl: 'https://defense.gouv.fr',
    originalUrl: 'https://defense.gouv.fr/14',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '15',
    title: 'Philippines South China Sea Dispute',
    titleCn: '菲律宾南海争端',
    summary: '菲律宾与中国船只在南海对峙...',
    summaryCn: '据菲律宾武装部队2026年1月9日反映，菲律宾海岸警卫队船只在仁爱礁附近与中国海警船发生对峙，菲方指责中方使用水炮阻挠其补给任务。此事件加剧了两国在南海的紧张关系。',
    contentCn: '菲律宾武装部队发言人表示，菲律宾海岸警卫队两艘船只在执行向仁爱礁驻军运送补给的任务时，遭到中国海警船只拦截。\n\n菲方称，中国海警使用水炮和激光照射菲方船只，导致多名船员受伤。菲律宾政府已向中国提出外交抗议。\n\n中国外交部发言人回应称，仁爱礁是中国领土，菲方非法行为侵犯中国主权。中方敦促菲方停止挑衅行为，通过对话协商解决分歧。',
    contentOriginal: 'Philippine Coast Guard vessels encountered Chinese Coast Guard ships near Ayungin Shoal. The Philippines accused China of using water cannons to obstruct its resupply mission.',
    originalLanguage: 'en',
    location: { lat: 9.8, lng: 115.9, name: '仁爱礁', country: '南海争议区' },
    category: 'military',
    importance: 'high',
    region: 'asia-pacific',
    source: 'AFP',
    sourceCn: '菲律宾武装部队',
    sourceCountry: '菲律宾',
    sourceUrl: 'https://afp.mil.ph',
    originalUrl: 'https://afp.mil.ph/15',
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

const importanceColors: Record<string, { main: string; dark: string }> = {
  critical: { main: '#ef4444', dark: '#b91c1c' },
  high: { main: '#f97316', dark: '#c2410c' },
  medium: { main: '#eab308', dark: '#a16207' },
  low: { main: '#22c55e', dark: '#15803d' },
}

const categoryIcons: Record<string, string> = {
  military: '<svg viewBox="0 0 24 24"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1 15h2v-2h-2v2zm0-4h2V7h-2v6z"/></svg>',
  political: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>',
  economic: '<svg viewBox="0 0 24 24"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>',
}

export default function MapView() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const [selectedNews, setSelectedNews] = useState<ExtendedNewsItem | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    if (!mapContainer.current || map.current) return

    map.current = L.map(mapContainer.current, {
      center: [30, 105],
      zoom: 2,
      minZoom: 2,
      maxZoom: 18,
      worldCopyJump: true,
      zoomControl: false,
      attributionControl: false,
      maxBounds: [[-90, -Infinity], [90, Infinity]],
      maxBoundsViscosity: 1.0,
    })

    L.tileLayer(ARCGIS_IMAGERY_URL, {
      attribution: '',
      maxZoom: 18,
    }).addTo(map.current)

    L.tileLayer(ARCGIS_BOUNDARIES_URL, {
      maxZoom: 18,
    }).addTo(map.current)

    L.tileLayer(GAODE_LABEL_URL, {
      maxZoom: 18,
      subdomains: ['1', '2', '3', '4'],
    }).addTo(map.current)

    setMapLoaded(true)
    addNewsMarkers()

    return () => {
      map.current?.remove()
      map.current = null
    }
  }, [])

  const addNewsMarkers = () => {
    if (!map.current) return

    mockMapNews.forEach((news) => {
      const colors = importanceColors[news.importance]
      const isCritical = news.importance === 'critical'
      const iconSvg = categoryIcons[news.category] || categoryIcons.military
      
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div class="event-marker ${isCritical ? 'critical' : ''}" style="--marker-color: ${colors.main}; --marker-color-dark: ${colors.dark}">
            <div class="event-pulse"></div>
            <div class="event-pin">
              <div class="event-icon">${iconSvg}</div>
            </div>
            <div class="event-text" style="color: ${colors.main}">${news.titleCn}</div>
          </div>
        `,
        iconSize: [200, 70],
        iconAnchor: [100, 40],
      })

      const marker = L.marker([news.location.lat, news.location.lng], { icon })
        .addTo(map.current!)

      marker.bindTooltip(`
        <div class="news-tooltip">
          <div class="tooltip-header">
            <span class="tooltip-badge" style="background: linear-gradient(135deg, ${colors.main}, ${colors.dark})">${importanceLabels[news.importance]}</span>
            <span class="tooltip-category">${categoryLabels[news.category]}</span>
          </div>
          <div class="tooltip-title">${news.titleCn}</div>
          <div class="tooltip-meta">
            <span class="tooltip-location">${news.location.name}</span>
            <span class="tooltip-time">${news.source}</span>
          </div>
        </div>
      `, {
        direction: 'top',
        offset: [0, -60],
        className: 'custom-tooltip',
      })
      
      marker.on('click', () => {
        setSelectedNews(news)
        
        if (map.current && mapContainer.current) {
          const targetZoom = Math.max(map.current.getZoom(), 5)
          
          const mapSize = map.current.getSize()
          const panelWidth = mapSize.x / 2
          const visibleCenterX = (mapSize.x - panelWidth) / 2
          const offsetX = visibleCenterX - mapSize.x / 2
          
          const targetPoint = map.current.project([news.location.lat, news.location.lng], targetZoom)
          const offsetPoint = L.point(targetPoint.x - offsetX, targetPoint.y)
          const targetLatLng = map.current.unproject(offsetPoint, targetZoom)
          
          map.current.flyTo(targetLatLng, targetZoom, {
            duration: 0.8,
            easeLinearity: 0.25,
          })
        }
      })
    })
  }

  const handleZoomIn = () => map.current?.zoomIn()
  const handleZoomOut = () => map.current?.zoomOut()
  const handleResetView = () => {
    map.current?.setView([35, 105], 2)
  }

  return (
    <div className="relative h-full">
      <div ref={mapContainer} className="h-full w-full" />

      <div className="absolute left-2 top-2 z-[1000] flex flex-col gap-1">
        <Button variant="secondary" size="icon" className="h-6 w-6" onClick={handleZoomIn}>
          <ZoomIn className="h-3 w-3" />
        </Button>
        <Button variant="secondary" size="icon" className="h-6 w-6" onClick={handleZoomOut}>
          <ZoomOut className="h-3 w-3" />
        </Button>
        <Button variant="secondary" size="icon" className="h-6 w-6" onClick={handleResetView}>
          <Locate className="h-3 w-3" />
        </Button>
      </div>

      <div className="absolute right-2 top-2 z-[1000] flex gap-1">
        <Button variant="secondary" size="sm" className="h-6 px-2 text-xs">
          <Filter className="mr-1 h-3 w-3" />
          筛选
        </Button>
        <Button variant="secondary" size="sm" className="h-6 px-2 text-xs">
          <Layers className="mr-1 h-3 w-3" />
          图层
        </Button>
      </div>

      <div className="absolute bottom-1 right-1 z-[1000] flex items-center gap-1.5 text-xs">
        <img src="/images/logo.png" alt="靖安科技" className="h-4 w-4 drop-shadow-md" />
        <span className="font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">靖安科技</span>
      </div>


      <div className={`absolute right-0 top-0 z-[1000] h-full w-1/2 bg-card/95 backdrop-blur-sm border-l border-border overflow-hidden flex flex-col transform transition-transform duration-500 ease-out ${selectedNews ? 'translate-x-0' : 'translate-x-full'}`}>
        {selectedNews && (
          <>
            <div className="flex items-center justify-between p-3 border-b border-border bg-card">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {selectedNews.sourceCountry} {selectedNews.sourceCn}（{selectedNews.source.toUpperCase()}）
                </span>
                <span>·</span>
                <span>{formatDate(selectedNews.publishedAt, 'full')}</span>
              </div>
              <Button size="sm" variant="ghost" onClick={() => setSelectedNews(null)}>
                ✕
              </Button>
            </div>
            
            <div className="flex-1 overflow-auto p-4 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant={selectedNews.importance as 'critical' | 'high'}>
                    {importanceLabels[selectedNews.importance]}
                  </Badge>
                  <Badge variant={selectedNews.category as 'military' | 'political'}>
                    {categoryLabels[selectedNews.category]}
                  </Badge>
                </div>
                <h2 className="text-xl font-bold mb-4">{selectedNews.titleCn}</h2>
                
                <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg mb-6">
                  <h3 className="text-sm font-semibold text-primary mb-2">智能摘要</h3>
                  <p className="text-sm leading-relaxed">{selectedNews.summaryCn}</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-blue-500 rounded"></span>
                  新闻全文（中文翻译）
                </h3>
                <div className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
                  {selectedNews.contentCn || selectedNews.summaryCn}
                </div>
              </div>

              {selectedNews.contentOriginal && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <span className="w-1 h-4 bg-orange-500 rounded"></span>
                    原文（{selectedNews.originalLanguage === 'en' ? '英语' : selectedNews.originalLanguage === 'ja' ? '日语' : selectedNews.originalLanguage === 'ru' ? '俄语' : '外语'}）
                  </h3>
                  <div className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap bg-muted/30 p-4 rounded-lg">
                    {selectedNews.contentOriginal}
                  </div>
                </div>
              )}

              <div className="text-xs text-muted-foreground pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <span>来源：{selectedNews.source}</span>
                  <a href={selectedNews.originalUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    查看原文链接 →
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80">
          <div className="text-center">
            <div className="mb-2 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <p className="text-sm text-muted-foreground">加载地图中...</p>
          </div>
        </div>
      )}
    </div>
  )
}
