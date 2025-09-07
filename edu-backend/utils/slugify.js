const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // bo‘sh joy → -
    .replace(/[^\w\-]+/g, "") // faqat harf/raqam
    .replace(/\-\-+/g, "-"); // 2ta - → 1ta -
};

module.exports = slugify;
