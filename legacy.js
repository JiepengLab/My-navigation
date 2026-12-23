// The original slot IDs are localStorage keys. Keep the order and empty slots intact.
const Legacy = (() => {
 const source = 'main';
 const groups = [
  ["1","浙大 · 教学",[
   ["2","学在浙大","https://courses.zju.edu.cn/"],
   ["3","教务网","http://jwbinfosys.zju.edu.cn/"],
   ["4","查老师","https://chalaoshi.de"],
   ["5","教学管理","http://zdbk.zju.edu.cn/jwglxt/xtgl/login_slogin.html"],
   ["6","智云课堂","https://classroom.zju.edu.cn/"],
   ["7","PTA","https://pintia.cn/problem-sets/dashboard"],
   ["8","素拓网","http://www.youth.zju.edu.cn/sztz/"],
   ["9","借教室","http://jxzygl.zju.edu.cn/default.html"],
   ["10","我的课表","http://appservice.zju.edu.cn/zdjw/grkb"]
  ]],
  ["11","浙大 · 信息化服务",[
   ["12","ZJU Git","https://git.zju.edu.cn/"],
   ["13","浙大邮箱","https://zjuem.zju.edu.cn/"],
   ["14","ETA","http://eta.zju.edu.cn/"],
   ["15","Webvpn","https://webvpn.zju.edu.cn/"],
   ["16","竞赛管理","http://kyjs.zju.edu.cn/kyjs#/preview"],
   ["17","网费管理","https://myvpn.zju.edu.cn/"],
   ["18","竺院荣誉系统","http://ckcsys.zju.edu.cn/"],
   ["19","图书馆预约","http://booking.lib.zju.edu.cn/"],
   ["20","图书馆借书","https://opac.zju.edu.cn/"]
  ]],
  ["21","浙大 · 其它",[
   ["22","CC98","https://www.cc98.org/"],
   ["23","教师个人主页","https://person.zju.edu.cn/index/"],
   ["24","Mo平台","https://mo.zju.edu.cn/my_courses"],
   ["25","计院办公网","http://cspo.zju.edu.cn/"],
   ["26","蓝田办公网","http://lantian.zju.edu.cn/ltoffice/"],
   ["27","本科生院办公网","https://bksy.zju.edu.cn/"],
   ["28","竺院办公网","http://office.ckc.zju.edu.cn/"],
   ["29","浙大百科全书","https://zjuers.com/welcome/"],
   ["30","浙大校历","https://zjuers.com/banner/%E6%B5%99%E6%B1%9F%E5%A4%A7%E5%AD%A62023-2024%E5%AD%A6%E5%B9%B4%E6%A0%A1%E5%8E%86.pdf"]
  ]],
  ["31","笔记 · 教程",[
   ["32","JiepengLab","https://jiepenglab.github.io/notebook/"],
   ["33","CS-ALL","https://isshikihugh.github.io/zju-cs-asio/"],
   ["34","菜鸟教程","https://www.runoob.com/"],
   ["35","Hello算法","https://www.hello-algo.com/"],
   ["36","动手学深度学习","http://zh.d2l.ai/"],
   ["37","ZJU-icicles","https://qsctech.github.io/zju-icicles/"],
   ["38","咸鱼暄","https://xuan-insr.github.io/"],
   ["39","Isshiki修","https://note.isshikih.top/"],
   ["40","竺院辅学站点","https://ckc-agc.bowling233.top/"]
  ]],
  ["41","资源 · 索引",[
   ["42","Stackoverflow","https://stackoverflow.com/"],
   ["43","CSDIY","https://csdiy.wiki/"],
   ["44","Arxiv","https://arxiv.org/"],
   ["45","谷歌学术","https://scholar.google.com/"],
   ["46","一亩三分地","https://www.1point3acres.com/"],
   ["47","求是学术搜索","https://zju.summon.serialssolutions.com/#!/"],
   ["48","中国知网","https://www.cnki.net/"],
   ["49","MOOC","https://www.icourse163.org/"],
   ["50","Github","https://github.com"]
  ]],
  ["51","工具 · 在线",[
   ["52","Latex表格","https://www.tablesgenerator.com/"],
   ["53","Wolfram","https://www.wolframalpha.com/"],
   ["54","Geogebra","https://www.geogebra.org/"],
   ["55","Latex公式识别","https://simpletex.cn/ai/latex_ocr"],
   ["56","Md 数学符号","https://blog.csdn.net/oYinHeZhiGuang/article/details/119943358"],
   ["57","Anna's archive","https://annas-archive.org/"],
   ["58","GPT","https://chat.openai.com/"],
   ["59","Notion","https://www.notion.so/"],
   ["60","PDF工具箱","https://www.ilovepdf.com/zh-cn"]
  ]],
  ["61","生活 · 娱乐",[
   ["62","Bilibili","https://www.bilibili.com/"],
   ["63","知乎","https://www.zhihu.com/"],
   ["64","淘宝网","https://www.taobao.com/"],
   ["65","海艺","https://www.seaart.ai/home"],
   ["66","自定义",""],
   ["67","自定义",""],
   ["68","自定义",""],
   ["69","自定义",""],
   ["70","自定义",""]
  ]],
  ["71","其他",[
   ["72","上交生存手册","https://survivesjtu.gitbook.io/survivesjtumanual/"],
   ["73","校外版本","https://nav-webvpn.jiepeng.tech"],
   ["74","研控","https://www.yankong.org/"],
   ["75","免费GPT4","https://www.coze.com"],
   ["76","浙大语雀","https://yuque.zju.edu.cn/"],
   ["77","自定义",""],
   ["78","自定义",""],
   ["79","自定义",""],
   ["80","自定义",""]
  ]],
  ["81","自定义",[
   ["82","自定义",""],
   ["83","自定义",""],
   ["84","自定义",""],
   ["85","自定义",""],
   ["86","自定义",""],
   ["87","自定义",""],
   ["88","自定义",""],
   ["89","自定义",""],
   ["90","自定义",""]
  ]]
 ];
 const engines = [["必应","https://cn.bing.com/search?q="],["百度","https://www.baidu.com/s?wd="],["谷歌","https://www.google.com/search?q="]];
 const preference = 'qiushi.home.v1';
 function get(key) {
  try { return localStorage.getItem(key) } catch { return null }
 }
 function url(value) {
  try {
   const u = new URL(value.trim());
   return /^https?:$/i.test(u.protocol) && !u.username && !u.password ? u.href : '';
  } catch { return '' }
 }
 function read() {
  return groups.map(([key,title,slots]) => {
   const name = get(key);
   const rows = slots.map(([id,n,u]) => {
    const raw = get(id), split = raw?.indexOf('|') ?? -1;
    if (split < 0) return {id,n,u:url(u),changed:false};
    const address = raw.slice(split+1).trim();
    return {id,n:raw.slice(0,split),u:url(address),address,changed:true};
   });
   return {key,name:name ?? title,rows,changed:name !== null || rows.some(r=>r.changed)};
  });
 }
 function snapshot() {
  const sections = read().filter(g=>g.changed).map(g=>({
   name:g.name.trim() || '自定义', key:g.key,
   rows:g.rows.filter(r=>r.n.trim() && r.u).map(({n,u,changed})=>({n,u,changed}))
  }));
  return {sections,items:sections.flatMap(g=>g.rows.filter(r=>r.changed).map(({n,u})=>({n,u})))};
 }
 function useClassic() {
  const params = new URLSearchParams(location.search);
  if (window !== window.top || ['go','mini','move','bridge','modern'].some(k=>params.has(k))) return false;
  const view = params.get('view');
  if (view === 'modern' || view === 'classic') {
   try {
    localStorage.setItem(preference,view);
    params.delete('view');
    history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash);
   } catch {}
   return view === 'classic';
  }
  const saved = get(preference);
  if (saved === 'modern' || saved === 'classic') return saved === 'classic';
  if (source === 'diy' && engines.some(([,u])=>get('searchEngine')?.split(',')[0] === u)) return true;
  if (source !== 'diy' && /^[a-zA-Z0-9_-]+[|][0-9]+$/.test(get('theme') || '')) return true;
  return groups.some(([key,,slots])=>get(key)!==null || slots.some(([id])=>get(id)?.includes('|')));
 }
 return {source,engines,get,url,read,snapshot,useClassic};
})();
