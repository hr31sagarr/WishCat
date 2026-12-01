/**
 * Centralized cat image URLs from Unsplash.
 * All images use Unsplash's CDN with optimized sizing parameters.
 */
export const CAT_IMAGES = {
  // Mascot — adorable orange tabby face
  mascot:
    "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=200&h=200&fit=crop&crop=face",

  // Occasion cards (used in StepDetails)
  birthday:
    "https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=400&h=300&fit=crop",
  anniversary:
    "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&h=300&fit=crop",
  love: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&h=300&fit=crop",
  general:
    "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=400&h=300&fit=crop",

  // 404 / card not found — confused looking cat
  notFound:
    "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=300&h=300&fit=crop&crop=face",

  // Success / celebration — happy cat
  celebrate:
    "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=200&h=200&fit=crop&crop=face",
} as const;
