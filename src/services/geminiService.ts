const MODEL_ID = 'gemini-2.0-flash';

const getApiKey = (): string | undefined => {
  // Vite only exposes variables prefixed with VITE_ to the browser.
  // We keep a fallback in case the project is already using GEMINI_API_KEY.
  return import.meta.env.VITE_GEMINI_API_KEY || (import.meta.env as any).GEMINI_API_KEY;
};

export const generateMatchPreview = async (
  opponentName: string,
  isHome: boolean
): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    return 'Prévia indisponível: configure VITE_GEMINI_API_KEY no arquivo .env.local.';
  }

  const prompt = `
Você é o analista tático oficial do time de futebol "Prosperidade FC".
O próximo jogo é contra o "${opponentName}".
Jogo em casa: ${isHome ? 'Sim' : 'Não'}.

Escreva uma prévia curta e empolgante (máximo 100 palavras) para a torcida.
Fale sobre a importância da vitória e termine com uma frase de motivação usando a palavra "Prosperidade".
Não invente nomes de jogadores, foque no espírito do time e na tática geral.
`.trim();

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    if (!res.ok) {
      console.error('Gemini API error:', res.status, await res.text());
      return 'Análise indisponível no momento. Avante Prosperidade!';
    }

    const data: any = await res.json();
    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: any) => p?.text)
        ?.filter(Boolean)
        ?.join(' ') || data?.candidates?.[0]?.content?.parts?.[0]?.text;

    return text || 'Análise indisponível no momento. Avante Prosperidade!';
  } catch (error) {
    console.error('Error generating match preview:', error);
    return 'Não foi possível conectar com o analista tático virtual. Vamos vencer!';
  }
};
