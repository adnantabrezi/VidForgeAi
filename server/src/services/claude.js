/**
 * AI Service — Script Generation Engine
 * Uses local Ollama model (e.g. llama3.2:1b) or AWS Bedrock API for video script generation
 */

import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';

class ClaudeService {
  get model() {
    return process.env.OLLAMA_MODEL || process.env.AWS_BEDROCK_MODEL || 'llama3.2:1b';
  }

  get ollamaHost() {
    return process.env.OLLAMA_HOST || 'http://localhost:11434';
  }

  get client() {
    if (!this._client) {
      this._client = new BedrockRuntimeClient({
        region: process.env.AWS_REGION || 'us-east-1',
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
      });
    }
    return this._client;
  }

  isConfigured() {
    // Always considered configured if Ollama is available or AWS credentials exist
    return true;
  }

  async _callOllama(systemPrompt, userPrompt) {
    const url = `${this.ollamaHost}/api/generate`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: this.model,
        prompt: `${systemPrompt}\n\nUser Request: ${userPrompt}`,
        stream: false,
        format: 'json',
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama request failed with status ${response.status}: ${await response.text()}`);
    }

    const data = await response.json();
    return data.response;
  }

  _buildPayload(systemPrompt, userPrompt, maxTokens = 4096) {
    if (this.model.includes('nova')) {
      return {
        system: [{ text: systemPrompt }],
        messages: [
          { role: 'user', content: [{ text: userPrompt }] }
        ],
        inferenceConfig: { max_new_tokens: maxTokens }
      };
    }
    
    return {
      anthropic_version: 'bedrock-2023-05-31',
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [
        { role: 'user', content: userPrompt },
      ],
    };
  }

  _parseResponse(data) {
    if (this.model.includes('nova')) {
      return data.output?.message?.content?.[0]?.text || '';
    }
    return data.content?.[0]?.text || '';
  }

  /**
   * Generate a video script based on the given parameters
   */
  async generateScript({ topic, contentType, duration, tone, additionalNotes }) {
    const systemPrompt = `You are VidForge AI, an expert video script writer. You create professional, engaging video scripts with detailed scene breakdowns.

Your output MUST be valid JSON matching this exact structure:
{
  "title": "Video title",
  "totalDuration": "M:SS format",
  "scenes": [
    {
      "id": 1,
      "name": "Scene Name",
      "duration": "0:SS",
      "narration": "The exact words to be spoken",
      "visualDescription": "Detailed description of what should be shown on screen",
      "transition": "Type of transition (Fade In, Cross Dissolve, Slide Left, etc.)",
      "music": "Description of background music/mood"
    }
  ]
}

Guidelines:
- Create compelling hooks in the first scene
- Each scene should have clear visual cues for footage matching
- Narration should be natural and conversational
- Include specific visual descriptions that can be matched with stock footage
- Music descriptions should match the emotional tone
- End with a clear call-to-action`;

    const userPrompt = `Create a ${duration}-second ${contentType} video script about: ${topic}

Tone: ${tone}
${additionalNotes ? `Additional notes: ${additionalNotes}` : ''}

Generate a complete script with 4-8 scenes, each with narration, visual descriptions, transitions, and music cues. Return ONLY valid JSON matching the structure.`;

    try {
      console.log('\n[AIService] Generating Script...');
      console.log(`[AIService] Model: ${this.model}`);

      let content = '';

      // Try Ollama first
      try {
        console.log(`[AIService] Attempting local Ollama generation (${this.model})...`);
        content = await this._callOllama(systemPrompt, userPrompt);
        console.log('[AIService] Ollama generation succeeded!');
      } catch (ollamaErr) {
        console.warn(`[AIService] Ollama call failed or not available (${ollamaErr.message}). Falling back to AWS Bedrock...`);

        if (!process.env.AWS_ACCESS_KEY_ID) {
          throw ollamaErr;
        }

        const payload = this._buildPayload(systemPrompt, userPrompt, 4096);
        const command = new InvokeModelCommand({
          modelId: process.env.AWS_BEDROCK_MODEL || 'anthropic.claude-3-sonnet-20240229-v1:0',
          contentType: 'application/json',
          accept: 'application/json',
          body: JSON.stringify(payload),
        });

        const response = await this.client.send(command);
        const decodedBody = new TextDecoder().decode(response.body);
        const data = JSON.parse(decodedBody);
        content = this._parseResponse(data);
      }

      // Extract JSON from response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Failed to parse script JSON from AI response');
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      console.error('\n[AIService] ERROR generating script:');
      console.error(error.message);
      
      // Fallback to demo script on error
      console.log('[AIService] Using fallback script generator...');
      return this.generateFallbackScript({ topic, contentType, duration, tone });
    }
  }

  /**
   * Generate script variations
   */
  async generateVariations({ script, count = 3 }) {
    if (!this.isConfigured()) {
      return Array.from({ length: count }, (_, i) => ({
        ...script,
        title: `${script.title} (Variation ${i + 1})`,
      }));
    }

    const systemPrompt = `You are VidForge AI. Given an existing video script, create ${count} alternative variations with different approaches, hooks, and structures while keeping the same topic and duration. Return a JSON array of scripts.`;

    const userPrompt = `Create ${count} variations of this script: ${JSON.stringify(script)}

Each variation should have a different approach (e.g., different hook, different structure, different storytelling angle). Return ONLY a JSON array of script objects.`;

    try {
      const command = new InvokeModelCommand({
        modelId: this.model,
        contentType: 'application/json',
        accept: 'application/json',
        body: JSON.stringify(this._buildPayload(systemPrompt, userPrompt, 8192)),
      });

      const response = await this.client.send(command);
      const decodedBody = new TextDecoder().decode(response.body);
      const data = JSON.parse(decodedBody);
      const content = this._parseResponse(data);
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : [script];
    } catch (error) {
      console.error('Variations error:', error.message);
      return Array.from({ length: count }, (_, i) => ({
        ...script,
        title: `${script.title} (Variation ${i + 1})`,
      }));
    }
  }

  /**
   * Optimize title and description for SEO
   */
  async optimizeContent({ title, description, platform }) {
    if (!this.isConfigured()) {
      return {
        titles: [
          `${title} — You Won't Believe What Happens`,
          `The Truth About ${title}`,
          `${title}: Everything You Need to Know`,
        ],
        description: `${description}\n\n#video #content #ai`,
        hashtags: ['#content', '#video', '#ai', '#creator', '#trending'],
        seoScore: 85,
      };
    }

    try {
      const systemPrompt = 'You are an SEO expert for video content. Optimize titles and descriptions for maximum engagement. Return JSON with titles array, optimized description, hashtags array, and seoScore (0-100).';
      const userPrompt = `Optimize for ${platform || 'YouTube'}:\nTitle: ${title}\nDescription: ${description}\n\nReturn JSON only.`;
      
      const command = new InvokeModelCommand({
        modelId: this.model,
        contentType: 'application/json',
        accept: 'application/json',
        body: JSON.stringify(this._buildPayload(systemPrompt, userPrompt, 2048)),
      });

      const response = await this.client.send(command);
      const decodedBody = new TextDecoder().decode(response.body);
      const data = JSON.parse(decodedBody);
      const content = this._parseResponse(data);
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : { titles: [title], description, hashtags: [], seoScore: 50 };
    } catch (error) {
      return { titles: [title], description, hashtags: [], seoScore: 50 };
    }
  }

  /**
   * Fallback script generator when Claude API is not available
   */
  generateFallbackScript({ topic, contentType, duration, tone }) {
    const targetSeconds = parseInt(duration) || 180;
    const numScenes = Math.max(4, Math.min(8, Math.round(targetSeconds / 25)));
    const sceneDuration = Math.round(targetSeconds / numScenes);

    const sceneTemplates = {
      educational: [
        { name: 'Hook', narrationTemplate: `Did you know that ${topic} is transforming our world in ways we never imagined?` },
        { name: 'Context', narrationTemplate: `To understand ${topic}, we need to look at the bigger picture. Here's what's really happening.` },
        { name: 'Deep Dive', narrationTemplate: `Let's break down the key components of ${topic} and see how they work together.` },
        { name: 'Examples', narrationTemplate: `Here are real-world examples of ${topic} in action that demonstrate its true potential.` },
        { name: 'Impact', narrationTemplate: `The impact of ${topic} extends far beyond what most people realize.` },
        { name: 'Future', narrationTemplate: `Looking ahead, ${topic} will continue to evolve and shape our future in exciting ways.` },
        { name: 'Key Takeaways', narrationTemplate: `Here are the most important things to remember about ${topic}.` },
        { name: 'Call to Action', narrationTemplate: `Want to learn more about ${topic}? Subscribe and hit the notification bell for more content like this.` },
      ],
      story: [
        { name: 'Opening', narrationTemplate: `There's a story about ${topic} that very few people know. And it starts with a simple question.` },
        { name: 'Setting the Scene', narrationTemplate: `Picture this: a world where ${topic} changes everything we thought we knew.` },
        { name: 'Rising Action', narrationTemplate: `But then something unexpected happened. ${topic} took a turn that nobody predicted.` },
        { name: 'Climax', narrationTemplate: `This is the moment that changed everything about ${topic}. The turning point that made history.` },
        { name: 'Resolution', narrationTemplate: `And that's how ${topic} transformed from an idea into reality. But the story doesn't end here.` },
        { name: 'Reflection', narrationTemplate: `What can we learn from this journey? The lessons of ${topic} are more relevant today than ever.` },
        { name: 'Closing', narrationTemplate: `So next time you think about ${topic}, remember this story. It might just change your perspective.` },
        { name: 'Outro', narrationTemplate: `If this story resonated with you, share it with someone who needs to hear it.` },
      ],
      marketing: [
        { name: 'Pain Point', narrationTemplate: `Tired of struggling with ${topic}? You're not alone. Millions face this challenge every day.` },
        { name: 'Agitation', narrationTemplate: `The old way of handling ${topic} wastes time, money, and energy. There has to be a better way.` },
        { name: 'Solution', narrationTemplate: `Introducing a revolutionary approach to ${topic} that changes everything.` },
        { name: 'Features', narrationTemplate: `With cutting-edge technology and intuitive design, ${topic} has never been this easy.` },
        { name: 'Social Proof', narrationTemplate: `Thousands of people have already transformed their approach to ${topic}. Here's what they're saying.` },
        { name: 'Offer', narrationTemplate: `For a limited time, you can experience ${topic} like never before. Here's the deal.` },
        { name: 'Urgency', narrationTemplate: `Don't miss out on this opportunity. The future of ${topic} starts now.` },
        { name: 'CTA', narrationTemplate: `Click the link below to get started with ${topic} today. Your future self will thank you.` },
      ],
      social: [
        { name: 'Hook', narrationTemplate: `Wait — you need to see what ${topic} can do. This changed everything for me.` },
        { name: 'The Reveal', narrationTemplate: `Here's the thing about ${topic} that nobody is talking about.` },
        { name: 'Demo', narrationTemplate: `Watch this. ${topic} in action is absolutely mind-blowing.` },
        { name: 'Result', narrationTemplate: `And the result? ${topic} delivered beyond all expectations.` },
        { name: 'CTA', narrationTemplate: `Follow for more ${topic} content. Drop a comment if you want to see part 2!` },
      ],
    };

    const templates = sceneTemplates[contentType] || sceneTemplates.educational;
    const scenes = templates.slice(0, numScenes).map((template, i) => ({
      id: i + 1,
      name: template.name,
      duration: `0:${sceneDuration.toString().padStart(2, '0')}`,
      narration: template.narrationTemplate,
      visualDescription: `Professional footage related to ${topic}. ${tone} visual style with smooth camera movements and relevant B-roll.`,
      transition: ['Fade In', 'Cross Dissolve', 'Slide Left', 'Zoom Transition', 'Fade', 'Slide Up'][i % 6],
      music: `${tone} background music matching the ${template.name.toLowerCase()} mood of the scene`,
    }));

    const totalMinutes = Math.floor(targetSeconds / 60);
    const totalRemaining = targetSeconds % 60;

    return {
      title: `${topic} — ${contentType.charAt(0).toUpperCase() + contentType.slice(1)} Video`,
      totalDuration: `${totalMinutes}:${totalRemaining.toString().padStart(2, '0')}`,
      scenes,
    };
  }
}

export default new ClaudeService();
