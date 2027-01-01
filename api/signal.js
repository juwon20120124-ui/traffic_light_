const ITST_ID = '1134';
const URL_BASE = 'https://t-data.seoul.go.kr/apig/apiman-gateway/tapi/v2xSignalPhaseTimingFusionInformation/1.0';

module.exports = async (req, res) => {
  try {
    const key = encodeURIComponent(process.env.TDATA_API_KEY || '');
    const r = await fetch(`${URL_BASE}?apiKey=${key}&itstId=${ITST_ID}`);
    const data = await r.json();
    if (!Array.isArray(data) || !data.length) throw new Error('no data');
    const latest = data.reduce((a, b) => (b.trsmUtcTime > a.trsmUtcTime ? b : a));
    res.setHeader('Cache-Control', 's-maxage=5');
    res.status(200).json(latest);
  } catch (e) {
    res.status(502).json({ error: '신호 정보를 가져오지 못했어요' });
  }
};
