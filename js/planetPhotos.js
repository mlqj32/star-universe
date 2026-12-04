/**
 * 天体全貌与实拍/观测档案(覆盖全部 17 个项目天体)。
 * 这些资源随站点本地打包;sourceUrl 保留来源页面,便于核对影像出处。
 * 阋神星、鸟神星、妊神星、夸奥尔、亡神星、塞德那尚无探测器到访:
 * 全貌为本地表面模型,实拍栏收录哈勃/地面望远镜的真实观测星像(kind 标为「观测」)。
 * 系外行星没有直接成像不在此表中,界面会显示暂无实拍资料。
 */
const PHOTO_ROOT = 'image/planet-photos/';
const WIKI = 'https://commons.wikimedia.org/wiki/';

export const PLANET_PHOTO_ARCHIVE = Object.freeze({
  sun: {
    overview: `${PHOTO_ROOT}sun.jpg`,
    source: 'NASA / Solar Dynamics Observatory',
    sourceUrl: 'https://sdo.gsfc.nasa.gov/data/',
    photos: [
      { image: `${PHOTO_ROOT}sun.jpg`, title: '太阳紫外线影像', caption: 'SDO/AIA 观测的太阳活动区实拍影像', kind: '实拍', source: 'NASA SDO', sourceUrl: 'https://sdo.gsfc.nasa.gov/data/' },
      { image: `${PHOTO_ROOT}sun-sdo-flare.jpg`, title: 'SDO 紫外全盘', caption: 'SDO 大气成像仪(AIA)紫外波段拍摄的太阳与耀发活动区', kind: '实拍', source: 'NASA / SDO AIA', sourceUrl: `${WIKI}File:The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg` },
      { image: `${PHOTO_ROOT}sun-solar-orbiter-pole.png`, title: '南极俯瞰', caption: '太阳轨道器 2025 年世界首次从轨道外俯瞰太阳南极极冠(EUI 紫外)', kind: '实拍', source: 'ESA/NASA · Solar Orbiter EUI', sourceUrl: `${WIKI}File:Solar_Orbiter%27s_view_of_the_Sun%27s_south_pole_ESA509661.png` },
    ],
  },
  mercury: {
    overview: `${PHOTO_ROOT}mercury.jpg`, source: 'NASA / MESSENGER', sourceUrl: `${WIKI}File:Mercury_in_true_color.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}mercury.jpg`, title: '水星真彩色全貌', caption: 'MESSENGER 观测数据合成的真彩色影像', kind: '实拍', source: 'NASA / MESSENGER', sourceUrl: `${WIKI}File:Mercury_in_true_color.jpg` },
      { image: `${PHOTO_ROOT}mercury-hokusai.jpg`, title: '霍克苏伊陨石坑', caption: '信使号(MESSENGER)斜视拍摄的放射状条纹撞击坑', kind: '实拍', source: 'NASA / MESSENGER', sourceUrl: `${WIKI}File:Crater_Hokusai,_Mercury,_MESSENGER.jpg` },
      { image: `${PHOTO_ROOT}mercury-caloris.jpg`, title: '卡洛里斯盆地', caption: '信使号俯视太阳系最大撞击盆地之一「卡洛里斯」', kind: '实拍', source: 'NASA/JHUAPL · MESSENGER (PIA19450)', sourceUrl: `${WIKI}File:PIA19450-PlanetMercury-CalorisBasin-20150501.jpg` },
    ],
  },
  venus: {
    overview: `${PHOTO_ROOT}venus.jpg`, source: 'NASA / JPL', sourceUrl: `${WIKI}File:Venus-real_color.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}venus.jpg`, title: '金星全貌', caption: '探测器观测的金星云层影像', kind: '实拍', source: 'NASA / JPL', sourceUrl: `${WIKI}File:Venus-real_color.jpg` },
      { image: `${PHOTO_ROOT}venus-magellan.jpg`, title: '麦哲伦雷达镶嵌', caption: '麦哲伦号穿透云层雷达测绘的金星全球地貌', kind: '实拍', source: 'NASA / Magellan', sourceUrl: `${WIKI}File:Venus_globe.jpg` },
      { image: `${PHOTO_ROOT}venus-venera13.gif`, title: '金星地表全景', caption: '金星 13 号(Venera 13)1982 年着陆后传回的地表黑白全景', kind: '实拍', source: '苏联空间计划 / Venera 13', sourceUrl: `${WIKI}File:Venera_13_Venus_surface_images.gif` },
    ],
  },
  earth: {
    overview: `${PHOTO_ROOT}earth.jpg`, source: 'NASA / Apollo 17', sourceUrl: `${WIKI}File:The_Earth_seen_from_Apollo_17.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}earth.jpg`, title: '“蓝色弹珠”', caption: '阿波罗 17 号任务拍摄的地球全貌', kind: '实拍', source: 'NASA / Apollo 17', sourceUrl: `${WIKI}File:The_Earth_seen_from_Apollo_17.jpg` },
      { image: `${PHOTO_ROOT}earth-earthrise.jpg`, title: '“地出”', caption: '阿波罗 8 号于 1968 年 12 月 24 日从月球轨道拍摄的地球升起', kind: '实拍', source: 'NASA / Apollo 8(William Anders 摄)', sourceUrl: `${WIKI}File:NASA-Apollo8-Dec24-Earthrise.jpg` },
      { image: `${PHOTO_ROOT}earth-dscovr-epic.jpg`, title: '深空地球全盘', caption: 'DSCOVR EPIC 在日地 L1 点(距地约 150 万 km)拍摄的地球', kind: '实拍', source: 'NASA / NOAA DSCOVR EPIC', sourceUrl: `${WIKI}File:Earth_as_seen_on_July_6,_2015_from_a_distance_of_one_million_miles_by_DSCOVR%27s_EPIC_scientific_camera.jpg` },
    ],
  },
  moon: {
    overview: `${PHOTO_ROOT}moon.jpg`, source: 'NASA / Public domain', sourceUrl: `${WIKI}File:FullMoon2010.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}moon.jpg`, title: '满月全貌', caption: '月球表面明暗地形的公开实拍影像', kind: '实拍', source: 'NASA / Wikimedia Commons', sourceUrl: `${WIKI}File:FullMoon2010.jpg` },
      { image: `${PHOTO_ROOT}moon-aldrin-apollo11.jpg`, title: '静海上的宇航员', caption: '阿姆斯特朗拍摄的奥尔德林,面罩映出拍摄者与登月舱', kind: '实拍', source: 'NASA / Apollo 11(Neil Armstrong 摄)', sourceUrl: `${WIKI}File:Aldrin_Apollo_11_original.jpg` },
    ],
  },
  mars: {
    overview: `${PHOTO_ROOT}mars.jpg`, source: 'ESA / Mars Express OSIRIS', sourceUrl: `${WIKI}File:OSIRIS_Mars_true_color.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}mars.jpg`, title: '火星真彩色全貌', caption: '火星快车号 OSIRIS 相机影像', kind: '实拍', source: 'ESA / OSIRIS', sourceUrl: `${WIKI}File:OSIRIS_Mars_true_color.jpg` },
      { image: `${PHOTO_ROOT}mars-valles-marineris.jpg`, title: '水手号谷', caption: '海盗号(Viking)轨道器镶嵌的巨型峡谷实拍', kind: '实拍', source: 'NASA / Viking', sourceUrl: `${WIKI}File:Mars_Valles_Marineris_EDIT.jpg` },
      { image: `${PHOTO_ROOT}mars-curiosity-selfie.jpg`, title: '好奇号自画像', caption: '好奇号火星车在“岩巢”(Rocknest)的自拍照', kind: '实拍', source: 'NASA / JPL · Curiosity', sourceUrl: `${WIKI}File:PIA16149-Mars_Curiosity_Rover_Takes_Self_Portrait_Original_Space_Selfie.jpg` },
      { image: `${PHOTO_ROOT}mars-viking-first-color.jpg`, title: '地表首幅彩色照', caption: '海盗 1 号着陆器 1976 年 7 月传回的首幅火星地表彩色实拍', kind: '实拍', source: 'NASA · Viking 1 Lander (PIA00563)', sourceUrl: `${WIKI}File:PIA00563-Viking1-FirstColorImage-19760721.jpg` },
    ],
  },
  jupiter: {
    overview: `${PHOTO_ROOT}jupiter.jpg`, source: 'NASA / Juno', sourceUrl: `${WIKI}File:Jupiter.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}jupiter.jpg`, title: '木星全貌', caption: '探测任务资料合成的木星影像', kind: '实拍', source: 'NASA / Juno', sourceUrl: `${WIKI}File:Jupiter.jpg` },
      { image: `${PHOTO_ROOT}jupiter-great-red-spot.jpg`, title: '大红斑特写', caption: '旅行者 1 号(Voyager 1)近距离拍摄的大红斑风暴', kind: '实拍', source: 'NASA / Voyager 1', sourceUrl: `${WIKI}File:Great_Red_Spot_From_Voyager_1.jpg` },
      { image: `${PHOTO_ROOT}jupiter-grs-juno.jpg`, title: 'Juno 近拍大红斑', caption: '朱诺号 2017 年近距离飞越拍摄的直立大红斑', kind: '实拍', source: 'NASA/JPL · Juno', sourceUrl: `${WIKI}File:Great_red_spot_juno_20170712.jpg` },
      { image: `${PHOTO_ROOT}jupiter-sl9.jpg`, title: '苏梅克–列维 9 撞击痕', caption: '哈勃 1994 年摄得的彗星撞击黑斑链', kind: '实拍', source: 'NASA/ESA · HST (1994-44-210)', sourceUrl: `${WIKI}File:Comet_Shoemaker-Levy_9_Impact_Sites_on_Jupiter_(1994-44-210).jpg` },
    ],
  },
  saturn: {
    overview: `${PHOTO_ROOT}saturn.jpg`, source: 'NASA / Cassini', sourceUrl: `${WIKI}File:Saturn_during_Equinox.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}saturn.jpg`, title: '土星环系', caption: '卡西尼号拍摄的土星与环系影像', kind: '实拍', source: 'NASA / Cassini', sourceUrl: `${WIKI}File:Saturn_during_Equinox.jpg` },
      { image: `${PHOTO_ROOT}saturn-hexagon.jpg`, title: '北极六边形', caption: '卡西尼号俯瞰的土星北极六边形急流与极涡', kind: '实拍', source: 'NASA / Cassini ISS', sourceUrl: `${WIKI}File:PIA18274-Saturn-NorthPolarHexagon-Cassini-20140402.jpg` },
      { image: `${PHOTO_ROOT}saturn-dtes.jpg`, title: '地球微笑日', caption: '卡西尼号 2013 年在环系阴影下回望地球的全幅土星镶嵌', kind: '实拍', source: 'NASA/JPL · Cassini (PIA17172)', sourceUrl: `${WIKI}File:The_Day_the_Earth_Smiled_-_PIA17172.jpg` },
    ],
  },
  uranus: {
    overview: `${PHOTO_ROOT}uranus.jpg`, source: 'NASA / Voyager 2', sourceUrl: `${WIKI}File:Uranus2.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}uranus.jpg`, title: '天王星全貌', caption: '旅行者 2 号近距离飞掠影像', kind: '实拍', source: 'NASA / Voyager 2', sourceUrl: `${WIKI}File:Uranus2.jpg` },
      { image: `${PHOTO_ROOT}uranus-jwst.png`, title: 'JWST 近红外环系', caption: '韦伯望远镜近红外视角下的天王星环、极冠与高层云(官方标注版)', kind: '实拍', source: 'NASA / ESA / CSA · JWST NIRCam', sourceUrl: `${WIKI}File:STScI-Uranus-NIRCam.png` },
    ],
  },
  neptune: {
    overview: `${PHOTO_ROOT}neptune.jpg`, source: 'NASA / Voyager 2', sourceUrl: `${WIKI}File:Neptune_Full.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}neptune.jpg`, title: '海王星全貌', caption: '旅行者 2 号飞掠时获取的海王星影像', kind: '实拍', source: 'NASA / Voyager 2', sourceUrl: `${WIKI}File:Neptune_Full.jpg` },
      { image: `${PHOTO_ROOT}neptune-jwst.jpg`, title: 'JWST 近红外环系', caption: '韦伯望远镜摄得的海王星环系、卫星与高层甲烷云', kind: '实拍', source: 'NASA / ESA / CSA · JWST NIRCam', sourceUrl: `${WIKI}File:Neptune_Close_Up_(NIRCam).jpg` },
      { image: `${PHOTO_ROOT}neptune-gds.jpg`, title: '大暗斑与斯库特云', caption: '旅行者 2 号 1989 年摄得的大暗斑及其南侧快速移动的「斯库特」卷云', kind: '实拍', source: 'NASA · Voyager 2 (PIA00049)', sourceUrl: `${WIKI}File:PIA00049_Neptune_-_Great_Dark_Spot,_Scooter,_Dark_Spot_2.jpg` },
    ],
  },
  pluto: {
    overview: `${PHOTO_ROOT}pluto.jpg`, source: 'NASA / New Horizons', sourceUrl: `${WIKI}File:Pluto-01_Stern_03_Pluto_Color_TXT.jpg`,
    photos: [
      { image: `${PHOTO_ROOT}pluto.jpg`, title: '冥王星全貌', caption: '新视野号飞掠时获取的冥王星彩色影像', kind: '实拍', source: 'NASA / New Horizons', sourceUrl: `${WIKI}File:Pluto-01_Stern_03_Pluto_Color_TXT.jpg` },
      { image: `${PHOTO_ROOT}pluto-sputnik-planum.jpg`, title: '斯普特尼克平原', caption: '新视野号摄得的氮冰冰原(“心形”区域)高分辨率纹理', kind: '实拍', source: 'NASA / JHUAPL · New Horizons', sourceUrl: `${WIKI}File:PIA19936_-_Sputnik_Planum_region_on_Pluto.jpg` },
      { image: `${PHOTO_ROOT}pluto-norgay-mountains.jpg`, title: '逆光山脉与霾层', caption: '新视野号背光视角下的诺加伊山脉与多层大气霾', kind: '实拍', source: 'NASA / JHUAPL · New Horizons', sourceUrl: `${WIKI}File:PIA19947-NH-Pluto-Norgay-Hillary-Mountains-20150714.jpg` },
    ],
  },
  // 柯伊伯带/远日点天体:尚无探测器到访,全貌为本地表面模型;
  // 实拍栏收录哈勃/地面望远镜的真实观测星像(如实标注为观测)。
  eris: {
    overview: 'textures/planets/2k_eris.jpg', overviewKind: '表面模型', source: '无探测器到访 · 仅有望远镜观测', sourceUrl: '',
    photos: [
      { image: `${PHOTO_ROOT}eris-hst.jpg`, title: '哈勃分辨星像', caption: '哈勃太空望远镜拍摄的阋神星真实星像(最锐利的直接影像)', kind: '观测', source: 'NASA/ESA · Hubble (OPO0616b)', sourceUrl: `${WIKI}File:Kuiper_belt_object_2003_UB313_(opo0616b).jpg` },
      { image: `${PHOTO_ROOT}eris-discovery.jpg`, title: '发现影像', caption: '帕洛马山天文台三幅对比帧(白圈为移动中的阋神星,2005)', kind: '观测', source: 'Palomar 观象台 / Mike Brown 团队', sourceUrl: `${WIKI}File:2003_UB313_opname.jpg` },
    ],
  },
  makemake: {
    overview: 'textures/planets/2k_makemake.jpg', overviewKind: '表面模型', source: '无探测器到访 · 仅有望远镜观测', sourceUrl: '',
    photos: [
      { image: `${PHOTO_ROOT}makemake-mk2-hst.jpg`, title: 'MK2 卫星(哈勃)', caption: '哈勃 2015 年分辨出的鸟神星暗卫星 MK2(箭头标注)', kind: '观测', source: 'NASA/ESA · Hubble', sourceUrl: `${WIKI}File:Makemake_moon_Hubble_image_with_legend_(cropped).jpg` },
    ],
  },
  haumea: {
    overview: 'textures/planets/2k_haumea.jpg', overviewKind: '表面模型', source: '无探测器到访 · 仅有望远镜观测', sourceUrl: '',
    photos: [
      { image: `${PHOTO_ROOT}haumea-hst.png`, title: '妊神星与卫星', caption: '哈勃太空望远镜摄得的妊神星(亮斑)及卫星希亚卡、纳莫卡', kind: '观测', source: 'NASA/ESA · Hubble', sourceUrl: `${WIKI}File:Haumea_Hubble.png` },
    ],
  },
  quaoar: {
    overview: 'textures/planets/2k_ceres.jpg', overviewKind: '表面模型', source: '无探测器到访 · 仅有望远镜观测', sourceUrl: '',
    photos: [
      { image: `${PHOTO_ROOT}quaoar-hst-opo0217.jpg`, title: '哈勃跟踪观测', caption: '哈勃 ACS 跟寻夸奥尔移动轨迹并分辨星像(2002,STScI 发布)', kind: '观测', source: 'NASA & M. Brown · HST ACS (STScI-PRC02-17b)', sourceUrl: `${WIKI}File:ACS_images_of_KBO_%27quaoar%27_(opo0217b).jpg` },
    ],
  },
  orcus: {
    overview: 'textures/planets/2k_ceres.jpg', overviewKind: '表面模型', source: '无探测器到访 · 仅有望远镜观测', sourceUrl: '',
    photos: [
      { image: `${PHOTO_ROOT}orcus-vanth-hst.jpg`, title: 'Orcus–Vanth 双星像', caption: '哈勃分辨出的亡神星及其伴星 Vanth', kind: '观测', source: 'NASA/ESA · Hubble', sourceUrl: `${WIKI}File:Orcus-vanth_hst.jpg` },
    ],
  },
  sedna: {
    overview: 'textures/planets/2k_ceres.jpg', overviewKind: '表面模型', source: '无探测器到访 · 仅有望远镜观测', sourceUrl: '',
    photos: [
      { image: `${PHOTO_ROOT}sedna-hst.jpg`, title: '哈勃定位观测', caption: '哈勃 2004 年对塞德那的定位观测——极远处仅呈现星点', kind: '观测', source: 'NASA/HST (PRC2004-14)', sourceUrl: `${WIKI}File:Sedna_PRC2004-14d.jpg` },
    ],
  },
});

export function getPlanetPhotoArchive(planetId) {
  if (PLANET_PHOTO_ARCHIVE[planetId]) return PLANET_PHOTO_ARCHIVE[planetId];
  return null;
}
