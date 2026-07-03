/**
 * Analytics & Prediction Service
 * AI-powered engagement predictions and optimization
 */

class AnalyticsService {
  /**
   * Predict engagement metrics for a video
   */
  predictEngagement({ title, description, duration, contentType, platform }) {
    // AI scoring factors
    const titleScore = this.scoreTitleQuality(title);
    const durationScore = this.scoreDuration(duration, platform);
    const typeMultiplier = this.getTypeMultiplier(contentType, platform);

    const baseViews = Math.round(10000 * titleScore * durationScore * typeMultiplier);
    const engagementRate = (3 + Math.random() * 12).toFixed(1);
    const baseLikes = Math.round(baseViews * (parseFloat(engagementRate) / 100));
    const baseComments = Math.round(baseLikes * 0.15);
    const baseShares = Math.round(baseLikes * 0.25);

    return {
      views: { value: this.formatNumber(baseViews), raw: baseViews, change: `+${Math.round(Math.random() * 30)}%`, trend: 'up' },
      likes: { value: this.formatNumber(baseLikes), raw: baseLikes, change: `+${Math.round(Math.random() * 25)}%`, trend: 'up' },
      comments: { value: this.formatNumber(baseComments), raw: baseComments, change: `+${Math.round(Math.random() * 35)}%`, trend: 'up' },
      shares: { value: this.formatNumber(baseShares), raw: baseShares, change: `+${Math.round(Math.random() * 20)}%`, trend: 'up' },
      watchTime: {
        value: this.formatDuration(duration * (0.4 + Math.random() * 0.35)),
        change: `+${Math.round(Math.random() * 15)}%`,
        trend: 'up',
      },
      ctr: {
        value: `${(4 + Math.random() * 6).toFixed(1)}%`,
        change: `${Math.random() > 0.3 ? '+' : '-'}${Math.round(Math.random() * 5)}%`,
        trend: Math.random() > 0.3 ? 'up' : 'down',
      },
      engagementRate: `${engagementRate}%`,
      overallScore: Math.round(titleScore * 100),
    };
  }

  /**
   * Score title quality (0-1)
   */
  scoreTitleQuality(title) {
    if (!title) return 0.5;
    let score = 0.5;

    // Length check (50-70 chars is optimal)
    if (title.length >= 40 && title.length <= 80) score += 0.1;
    // Contains numbers
    if (/\d/.test(title)) score += 0.05;
    // Contains power words
    const powerWords = ['how', 'why', 'best', 'ultimate', 'complete', 'secret', 'amazing', 'proven', 'free', 'new', 'easy', 'fast', 'simple'];
    if (powerWords.some(w => title.toLowerCase().includes(w))) score += 0.1;
    // Contains emotional words
    const emotionalWords = ['shocking', 'incredible', 'mind-blowing', 'insane', 'beautiful', 'perfect'];
    if (emotionalWords.some(w => title.toLowerCase().includes(w))) score += 0.08;
    // Contains brackets/parentheses
    if (/[\[\(]/.test(title)) score += 0.05;
    // Not all caps
    if (title !== title.toUpperCase()) score += 0.02;
    // Contains question mark
    if (title.includes('?')) score += 0.05;

    return Math.min(1, score);
  }

  /**
   * Score duration appropriateness for platform
   */
  scoreDuration(duration, platform) {
    const optimalRanges = {
      youtube: { min: 480, max: 900, ideal: 600 },
      tiktok: { min: 15, max: 60, ideal: 30 },
      'instagram-reel': { min: 15, max: 90, ideal: 30 },
      'instagram-feed': { min: 15, max: 60, ideal: 30 },
      twitter: { min: 15, max: 140, ideal: 45 },
      linkedin: { min: 60, max: 300, ideal: 120 },
    };

    const range = optimalRanges[platform] || optimalRanges.youtube;
    const d = parseInt(duration) || 60;

    if (d >= range.min && d <= range.max) {
      const distFromIdeal = Math.abs(d - range.ideal) / range.ideal;
      return 1 - distFromIdeal * 0.3;
    }
    return 0.6;
  }

  /**
   * Content type multiplier per platform
   */
  getTypeMultiplier(contentType, platform) {
    const multipliers = {
      youtube: { educational: 1.3, story: 1.1, marketing: 0.9, social: 0.8 },
      tiktok: { social: 1.5, story: 1.2, marketing: 1.0, educational: 0.8 },
      'instagram-reel': { social: 1.4, marketing: 1.1, story: 1.0, educational: 0.7 },
      twitter: { social: 1.3, marketing: 1.1, educational: 1.0, story: 0.9 },
    };

    const platformMults = multipliers[platform] || multipliers.youtube;
    return platformMults[contentType] || 1.0;
  }

  /**
   * Get best posting times
   */
  getBestPostingTimes(platform) {
    const timesData = {
      youtube: [
        { day: 'Mon', times: [{ hour: '11:00 AM', score: 82 }, { hour: '3:00 PM', score: 74 }] },
        { day: 'Tue', times: [{ hour: '2:00 PM', score: 92 }, { hour: '6:00 PM', score: 85 }] },
        { day: 'Wed', times: [{ hour: '9:00 AM', score: 78 }, { hour: '1:00 PM', score: 80 }] },
        { day: 'Thu', times: [{ hour: '7:00 PM', score: 95 }, { hour: '10:00 AM', score: 76 }] },
        { day: 'Fri', times: [{ hour: '12:00 PM', score: 88 }, { hour: '5:00 PM', score: 83 }] },
        { day: 'Sat', times: [{ hour: '10:00 AM', score: 72 }, { hour: '4:00 PM', score: 69 }] },
        { day: 'Sun', times: [{ hour: '11:00 AM', score: 68 }, { hour: '7:00 PM', score: 71 }] },
      ],
      tiktok: [
        { day: 'Mon', times: [{ hour: '6:00 AM', score: 78 }, { hour: '10:00 PM', score: 88 }] },
        { day: 'Tue', times: [{ hour: '2:00 AM', score: 72 }, { hour: '9:00 PM', score: 90 }] },
        { day: 'Wed', times: [{ hour: '7:00 AM', score: 80 }, { hour: '11:00 PM', score: 85 }] },
        { day: 'Thu', times: [{ hour: '9:00 AM', score: 82 }, { hour: '12:00 PM', score: 95 }] },
        { day: 'Fri', times: [{ hour: '5:00 PM', score: 92 }, { hour: '1:00 AM', score: 70 }] },
        { day: 'Sat', times: [{ hour: '11:00 AM', score: 88 }, { hour: '7:00 PM', score: 85 }] },
        { day: 'Sun', times: [{ hour: '4:00 PM', score: 75 }, { hour: '8:00 AM', score: 70 }] },
      ],
    };

    return timesData[platform] || timesData.youtube;
  }

  /**
   * Platform-specific metrics
   */
  getPlatformMetrics(platform) {
    const metrics = {
      youtube: { avgViews: '45.2K', avgEngagement: '8.4%', bestTime: 'Tue 2:00 PM', score: 92 },
      tiktok: { avgViews: '128K', avgEngagement: '15.2%', bestTime: 'Thu 7:00 PM', score: 88 },
      'instagram-reel': { avgViews: '32.1K', avgEngagement: '6.8%', bestTime: 'Mon 11:00 AM', score: 85 },
      twitter: { avgViews: '18.7K', avgEngagement: '4.2%', bestTime: 'Wed 9:00 AM', score: 76 },
      linkedin: { avgViews: '5.3K', avgEngagement: '3.8%', bestTime: 'Tue 10:00 AM', score: 72 },
    };

    return metrics[platform] || metrics.youtube;
  }

  formatNumber(num) {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  }

  formatDuration(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }
}

export default new AnalyticsService();
