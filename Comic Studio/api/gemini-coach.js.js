// api/gemini-coach.js
// Vercel Serverless Function 엔드포인트 (/api/gemini-coach)
// 서버 환경 변수 GEMINI_API_KEY를 사용하여 브라우저에 키를 노출하지 않고 Gemini API를 호출합니다.

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({
            error: 'Server configuration error: GEMINI_API_KEY is missing.'
        });
    }

    try {
        const model = 'gemini-2.5-flash';
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        const response = await fetch(geminiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: data?.error?.message || 'Gemini API request failed.',
                details: data
            });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error('Gemini proxy error:', error);
        return res.status(500).json({
            error: 'Failed to communicate with Gemini API.'
        });
    }
}