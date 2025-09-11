// Advanced similarity matching algorithms for visual product matching
// This simulates real-world image analysis techniques

export interface ImageFeatures {
  dominantColors: string[]
  brightness: number
  contrast: number
  saturation: number
  aspectRatio: number
  complexity: number
}

export interface SimilarityWeights {
  color: number
  brightness: number
  contrast: number
  saturation: number
  aspectRatio: number
  category: number
  tags: number
}

// Default weights for similarity calculation
const DEFAULT_WEIGHTS: SimilarityWeights = {
  color: 0.3,
  brightness: 0.15,
  contrast: 0.1,
  saturation: 0.15,
  aspectRatio: 0.1,
  category: 0.15,
  tags: 0.05,
}

export function extractImageFeatures(imageUrl: string): ImageFeatures {
  // Analyze the image URL and filename for better feature extraction
  const filename = imageUrl.toLowerCase()
  const hash = simpleHash(imageUrl)
  const random = seedRandom(hash)

  // Extract category hints from filename/path
  const categoryHints = extractCategoryFromPath(filename)

  // Generate more realistic features based on category and filename
  const features = generateRealisticFeatures(filename, categoryHints, random)

  return features
}

export function calculateSimilarity(
  uploadedFeatures: ImageFeatures,
  productFeatures: ImageFeatures,
  productCategory: string,
  productTags: string[],
  uploadedCategory?: string,
  weights: SimilarityWeights = DEFAULT_WEIGHTS,
): number {
  let totalScore = 0
  let totalWeight = 0

  // Color similarity with enhanced matching
  const colorSimilarity = calculateEnhancedColorSimilarity(
    uploadedFeatures.dominantColors,
    productFeatures.dominantColors,
  )
  totalScore += colorSimilarity * weights.color
  totalWeight += weights.color

  // Visual characteristics similarity
  const brightnessSimilarity = calculateGaussianSimilarity(uploadedFeatures.brightness, productFeatures.brightness, 0.2)
  totalScore += brightnessSimilarity * weights.brightness
  totalWeight += weights.brightness

  const contrastSimilarity = calculateGaussianSimilarity(uploadedFeatures.contrast, productFeatures.contrast, 0.25)
  totalScore += contrastSimilarity * weights.contrast
  totalWeight += weights.contrast

  const saturationSimilarity = calculateGaussianSimilarity(uploadedFeatures.saturation, productFeatures.saturation, 0.3)
  totalScore += saturationSimilarity * weights.saturation
  totalWeight += weights.saturation

  // Aspect ratio with tolerance
  const aspectRatioSimilarity = calculateAspectRatioSimilarity(
    uploadedFeatures.aspectRatio,
    productFeatures.aspectRatio,
  )
  totalScore += aspectRatioSimilarity * weights.aspectRatio
  totalWeight += weights.aspectRatio

  // Enhanced category matching
  const categoryBonus = calculateCategoryBonus(uploadedCategory, productCategory, productTags)
  totalScore += categoryBonus * weights.category
  totalWeight += weights.category

  // Semantic tag similarity
  const tagSimilarity = calculateEnhancedTagSimilarity(uploadedCategory, productTags, productCategory)
  totalScore += tagSimilarity * weights.tags
  totalWeight += weights.tags

  // Normalize by total weight and add complexity bonus
  const baseScore = totalScore / totalWeight
  const complexityBonus = calculateComplexityBonus(uploadedFeatures.complexity, productFeatures.complexity)

  return Math.max(0.1, Math.min(0.98, baseScore + complexityBonus * 0.05))
}

function extractCategoryFromPath(filename: string): string[] {
  const categories = []

  // Common category keywords in filenames
  const categoryKeywords = {
    animals: ["dog", "cat", "bird", "fish", "pet", "animal", "puppy", "kitten"],
    fruits: ["apple", "banana", "orange", "fruit", "berry", "citrus"],
    clothes: ["shirt", "dress", "jacket", "clothing", "fashion", "wear"],
    vehicles: ["car", "truck", "bike", "vehicle", "auto", "motor"],
    electronics: ["phone", "laptop", "computer", "electronic", "device"],
    furniture: ["chair", "table", "sofa", "furniture", "desk"],
    books: ["book", "novel", "guide", "manual", "reading"],
    toys: ["toy", "game", "play", "doll", "action"],
    jewelry: ["ring", "necklace", "jewelry", "watch", "bracelet"],
    sports: ["ball", "sport", "fitness", "exercise", "athletic"],
  }

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some((keyword) => filename.includes(keyword))) {
      categories.push(category)
    }
  }

  return categories
}

function generateRealisticFeatures(filename: string, categoryHints: string[], random: () => number): ImageFeatures {
  // Base features
  let brightness = random() * 0.6 + 0.2
  let contrast = random() * 0.8 + 0.1
  let saturation = random() * 0.9 + 0.1
  const aspectRatio = random() * 2 + 0.5
  let complexity = random() * 0.8 + 0.2

  // Adjust based on category hints
  if (categoryHints.includes("animals")) {
    saturation += 0.1 // Animals tend to be more colorful
    complexity += 0.2 // More complex shapes
  }

  if (categoryHints.includes("electronics")) {
    brightness -= 0.1 // Often darker/sleeker
    contrast += 0.2 // High contrast designs
    saturation -= 0.2 // More muted colors
  }

  if (categoryHints.includes("fruits")) {
    saturation += 0.3 // Very colorful
    brightness += 0.2 // Often bright
  }

  // Clamp values
  brightness = Math.max(0.1, Math.min(0.9, brightness))
  contrast = Math.max(0.1, Math.min(0.9, contrast))
  saturation = Math.max(0.1, Math.min(1.0, saturation))
  complexity = Math.max(0.1, Math.min(1.0, complexity))

  return {
    dominantColors: generateCategoryBasedColors(categoryHints, random),
    brightness,
    contrast,
    saturation,
    aspectRatio,
    complexity,
  }
}

function generateCategoryBasedColors(categoryHints: string[], random: () => number): string[] {
  const colors = []
  const numColors = Math.floor(random() * 3) + 2

  // Category-specific color palettes
  const categoryColors = {
    animals: ["#8B4513", "#D2691E", "#F4A460", "#000000", "#FFFFFF"],
    fruits: ["#FF6347", "#FFD700", "#32CD32", "#FF4500", "#8A2BE2"],
    electronics: ["#2F4F4F", "#708090", "#C0C0C0", "#000000", "#1E90FF"],
    clothes: ["#000080", "#800080", "#DC143C", "#000000", "#FFFFFF"],
    vehicles: ["#FF0000", "#0000FF", "#C0C0C0", "#000000", "#FFFF00"],
  }

  let palette = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"] // default

  for (const hint of categoryHints) {
    if (categoryColors[hint as keyof typeof categoryColors]) {
      palette = categoryColors[hint as keyof typeof categoryColors]
      break
    }
  }

  for (let i = 0; i < numColors; i++) {
    const colorIndex = Math.floor(random() * palette.length)
    colors.push(palette[colorIndex])
  }

  return colors
}

function calculateGaussianSimilarity(val1: number, val2: number, sigma: number): number {
  const diff = Math.abs(val1 - val2)
  return Math.exp(-(diff * diff) / (2 * sigma * sigma))
}

function calculateAspectRatioSimilarity(ratio1: number, ratio2: number): number {
  const diff = Math.abs(ratio1 - ratio2)
  // More tolerant for aspect ratios
  return Math.max(0.3, 1 - diff / 3)
}

function calculateEnhancedColorSimilarity(colors1: string[], colors2: string[]): number {
  if (colors1.length === 0 || colors2.length === 0) return 0.3

  let totalSimilarity = 0
  let comparisons = 0

  for (const color1 of colors1) {
    for (const color2 of colors2) {
      totalSimilarity += colorDistance(color1, color2)
      comparisons++
    }
  }

  return comparisons > 0 ? totalSimilarity / comparisons : 0.3
}

function calculateCategoryBonus(
  uploadedCategory: string | undefined,
  productCategory: string,
  productTags: string[],
): number {
  if (!uploadedCategory) return 0.7

  // Exact category match
  if (uploadedCategory === productCategory) return 1.0

  // Related category match through tags
  const relatedMatch = productTags.some(
    (tag) =>
      tag.toLowerCase().includes(uploadedCategory.toLowerCase()) ||
      uploadedCategory.toLowerCase().includes(tag.toLowerCase()),
  )

  return relatedMatch ? 0.85 : 0.6
}

function calculateEnhancedTagSimilarity(
  uploadedCategory: string | undefined,
  productTags: string[],
  productCategory: string,
): number {
  if (!uploadedCategory) return 0.5

  let similarity = 0
  const uploadedLower = uploadedCategory.toLowerCase()

  // Check category match
  if (uploadedLower === productCategory.toLowerCase()) {
    similarity += 0.5
  }

  // Check tag matches with fuzzy matching
  for (const tag of productTags) {
    const tagLower = tag.toLowerCase()
    if (tagLower.includes(uploadedLower) || uploadedLower.includes(tagLower)) {
      similarity += 0.3
    }
    // Partial matches
    if (levenshteinDistance(uploadedLower, tagLower) <= 2) {
      similarity += 0.2
    }
  }

  return Math.min(1.0, similarity)
}

function calculateComplexityBonus(complexity1: number, complexity2: number): number {
  const diff = Math.abs(complexity1 - complexity2)
  return Math.max(0, 1 - diff * 2) // Bonus for similar complexity
}

function levenshteinDistance(str1: string, str2: string): number {
  const matrix = []

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i]
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
      }
    }
  }

  return matrix[str2.length][str1.length]
}

export function scoreProducts(uploadedImageUrl: string, products: any[], selectedCategory?: string): any[] {
  const uploadedFeatures = extractImageFeatures(uploadedImageUrl)

  return products
    .map((product) => {
      const productFeatures = extractImageFeatures(product.imageUrl)

      const similarityScore = calculateSimilarity(
        uploadedFeatures,
        productFeatures,
        product.category,
        product.tags || [],
        selectedCategory,
      )

      // Add realistic variance based on product quality and relevance
      const categoryMatch = selectedCategory && selectedCategory !== "all" && product.category === selectedCategory
      const baseVariance = categoryMatch ? 0.05 : 0.1
      const variance = (Math.random() - 0.5) * baseVariance

      // Ensure minimum score for reasonable matches, maximum for perfect matches
      const finalScore = Math.max(0.15, Math.min(0.95, similarityScore + variance))

      return {
        ...product,
        similarityScore: Math.round(finalScore * 100) / 100, // Round to 2 decimal places
        features: productFeatures,
      }
    })
    .sort((a, b) => b.similarityScore - a.similarityScore)
}

// Calculate color similarity using simplified color distance
function calculateColorSimilarity(colors1: string[], colors2: string[]): number {
  if (colors1.length === 0 || colors2.length === 0) return 0.5

  let maxSimilarity = 0

  for (const color1 of colors1) {
    for (const color2 of colors2) {
      const similarity = colorDistance(color1, color2)
      maxSimilarity = Math.max(maxSimilarity, similarity)
    }
  }

  return maxSimilarity
}

// Calculate distance between two colors (simplified)
function colorDistance(color1: string, color2: string): number {
  // Convert hex colors to RGB and calculate distance
  const rgb1 = hexToRgb(color1)
  const rgb2 = hexToRgb(color2)

  if (!rgb1 || !rgb2) return 0

  const distance = Math.sqrt(Math.pow(rgb1.r - rgb2.r, 2) + Math.pow(rgb1.g - rgb2.g, 2) + Math.pow(rgb1.b - rgb2.b, 2))

  // Normalize to 0-1 scale (max distance is ~441 for RGB)
  return 1 - distance / 441
}

// Calculate tag similarity based on category and keywords
function calculateTagSimilarity(uploadedCategory: string | undefined, productTags: string[]): number {
  if (!uploadedCategory || productTags.length === 0) return 0.5

  // Check if any tags match the uploaded category
  const categoryMatch = productTags.some(
    (tag) =>
      tag.toLowerCase().includes(uploadedCategory.toLowerCase()) ||
      uploadedCategory.toLowerCase().includes(tag.toLowerCase()),
  )

  return categoryMatch ? 1 : 0.3
}

// Utility functions
function simpleHash(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return Math.abs(hash)
}

function seedRandom(seed: number) {
  let x = Math.sin(seed) * 10000
  return () => {
    x = Math.sin(x) * 10000
    return x - Math.floor(x)
  }
}

function generateDominantColors(random: () => number): string[] {
  const colors = []
  const numColors = Math.floor(random() * 3) + 2 // 2-4 colors

  for (let i = 0; i < numColors; i++) {
    const r = Math.floor(random() * 256)
    const g = Math.floor(random() * 256)
    const b = Math.floor(random() * 256)
    colors.push(
      `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`,
    )
  }

  return colors
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: Number.parseInt(result[1], 16),
        g: Number.parseInt(result[2], 16),
        b: Number.parseInt(result[3], 16),
      }
    : null
}
