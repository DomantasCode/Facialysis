export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const { section, quizAnswers, archetype } = await req.json();

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GOOGLE_GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: buildPrompt(section, quizAnswers, archetype)
          }]
        }],
        generationConfig: {
          maxOutputTokens: 500,
          temperature: 0.7
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Gemini API error:', data);
      return new Response(JSON.stringify({ error: 'AI generation failed' }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ content: data.candidates[0].content.parts[0].text }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Edge function error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

function buildPrompt(section, answers, archetype) {
  const prompts = {
    stress: `Write 3-4 sentences analyzing hidden stress markers for someone with:
- Stress awareness: ${answers[3]}
- Energy: ${answers[1]}
- Archetype: ${archetype}
Be specific about facial zones. Professional tone.`,

    ancestral: `Write 3-4 sentences about ancestral lineage patterns for:
- Family features: ${answers[4]}
- Archetype: ${archetype}
Discuss bone structure patterns. Professional tone.`,

    longevity: `Provide vitality analysis for:
- Life priority: ${answers[5]}
- Commitment: ${answers[7]}
Include score (70-95/100), 2 positive factors, 1 focus area. Professional tone.`
  };
  return prompts[section] || prompts.stress;
}
