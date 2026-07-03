/**
 * Stock Media Service — Pexels API Integration
 * Searches for stock footage and images matching script visual descriptions
 */

const PEXELS_API_URL = 'https://api.pexels.com';

class StockMediaService {
  get apiKey() {
    return process.env.PEXELS_API_KEY?.trim();
  }

  isConfigured() {
    return !!this.apiKey;
  }

  /**
   * Search for stock videos
   */
  async searchVideos(query, perPage = 10, page = 1) {
    if (!this.isConfigured()) {
      return { total: 0, page: 1, perPage, results: [] };
    }

    try {
      console.log('[Pexels] Searching videos for:', query);
      const response = await fetch(
        `${PEXELS_API_URL}/videos/search?query=${encodeURIComponent(query)}&per_page=${perPage}&page=${page}`,
        {
          headers: { Authorization: this.apiKey },
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error('[Pexels] API error:', response.status, errorText);
        throw new Error(`Pexels API error: ${response.status}`);
      }
      console.log('[Pexels] Video search successful');

      const data = await response.json();
      return {
        total: data.total_results,
        page: data.page,
        perPage: data.per_page,
        results: data.videos.map((v) => ({
          id: v.id,
          width: v.width,
          height: v.height,
          duration: v.duration,
          thumbnail: v.image,
          url: v.url,
          files: v.video_files.map((f) => ({
            id: f.id,
            quality: f.quality,
            width: f.width,
            height: f.height,
            link: f.link,
            type: f.file_type,
          })),
          user: v.user?.name || 'Pexels',
        })),
      };
    } catch (error) {
      console.error('Stock video search error:', error.message);
      return { total: 0, page: 1, perPage, results: [] };
    }
  }

  /**
   * Search for stock images
   */
  async searchImages(query, perPage = 10, page = 1) {
    if (!this.isConfigured()) {
      return { total: 0, page: 1, perPage, results: [] };
    }

    try {
      console.log('[Pexels] Searching images for:', query);
      const response = await fetch(
        `${PEXELS_API_URL}/v1/search?query=${encodeURIComponent(query)}&per_page=${perPage}&page=${page}`,
        {
          headers: { Authorization: this.apiKey },
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error('[Pexels] Image API error:', response.status, errorText);
        throw new Error(`Pexels API error: ${response.status}`);
      }
      console.log('[Pexels] Image search successful');

      const data = await response.json();
      return {
        total: data.total_results,
        page: data.page,
        perPage: data.per_page,
        results: data.photos.map((p) => ({
          id: p.id,
          width: p.width,
          height: p.height,
          url: p.url,
          thumbnail: p.src.medium,
          original: p.src.original,
          large: p.src.large,
          small: p.src.small,
          user: p.photographer,
        })),
      };
    } catch (error) {
      console.error('Stock image search error:', error.message);
      return { total: 0, page: 1, perPage, results: [] };
    }
  }

  /**
   * Search for matching media based on visual description
   */
  async findMatchingMedia(visualDescription) {
    // Extract key terms from the description
    const keywords = this.extractKeywords(visualDescription);
    const query = keywords.slice(0, 4).join(' ');

    const [videos, images] = await Promise.all([
      this.searchVideos(query, 5),
      this.searchImages(query, 5),
    ]);

    return { videos: videos.results, images: images.results, query };
  }

  /**
   * Extract search keywords from a visual description
   */
  extractKeywords(description) {
    const stopWords = new Set([
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
      'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been',
      'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
      'could', 'should', 'may', 'might', 'shall', 'can', 'that', 'this',
      'these', 'those', 'it', 'its', 'they', 'them', 'their', 'we', 'our',
      'you', 'your', 'he', 'she', 'him', 'her', 'his', 'showing', 'shows',
      'shown', 'using', 'through', 'into', 'also', 'very', 'just', 'about',
    ]);

    return description
      .toLowerCase()
      .replace(/[^a-z\s]/g, '')
      .split(/\s+/)
      .filter((word) => word.length > 3 && !stopWords.has(word))
      .slice(0, 8);
  }

  /**
   * Get royalty-free music library
   */
  getMusicLibrary() {
    return [
      { id: 'ambient-1', name: 'Ambient Electronic', genre: 'Electronic', mood: 'calm', duration: 180, bpm: 85 },
      { id: 'cinematic-1', name: 'Cinematic Orchestra', genre: 'Orchestral', mood: 'dramatic', duration: 240, bpm: 72 },
      { id: 'lofi-1', name: 'Lo-fi Chill', genre: 'Lo-fi', mood: 'relaxed', duration: 200, bpm: 78 },
      { id: 'corporate-1', name: 'Corporate Upbeat', genre: 'Corporate', mood: 'positive', duration: 150, bpm: 120 },
      { id: 'epic-1', name: 'Epic Trailer', genre: 'Trailer', mood: 'intense', duration: 120, bpm: 140 },
      { id: 'pop-1', name: 'Pop Energy', genre: 'Pop', mood: 'energetic', duration: 180, bpm: 128 },
      { id: 'piano-1', name: 'Soft Piano', genre: 'Classical', mood: 'emotional', duration: 210, bpm: 60 },
      { id: 'hiphop-1', name: 'Hip Hop Beat', genre: 'Hip Hop', mood: 'cool', duration: 180, bpm: 95 },
      { id: 'acoustic-1', name: 'Acoustic Guitar', genre: 'Acoustic', mood: 'warm', duration: 195, bpm: 88 },
      { id: 'techno-1', name: 'Tech Pulse', genre: 'Electronic', mood: 'driving', duration: 165, bpm: 135 },
    ];
  }

}

export default new StockMediaService();
