export const formatArticleCount = (count) => {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;
  const form = lastTwoDigits >= 11 && lastTwoDigits <= 14
    ? 'статей'
    : lastDigit === 1
      ? 'статья'
      : lastDigit >= 2 && lastDigit <= 4
        ? 'статьи'
        : 'статей';

  return `${count} ${form}`;
};
