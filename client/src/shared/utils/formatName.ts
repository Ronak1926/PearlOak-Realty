/**
 * Removes trailing gibberish from a name segment
 * Gibberish typically includes trailing consonant clusters unusual for English names
 */
const removeGibberishSuffix = (str: string): string => {
  if (str.length < 6) return str; // Don't modify short strings

  const consonants = "bcdfghjklmnpqrstvwxyz";
  let result = str;

  // Remove trailing sequences that have unusual consonant patterns
  // e.g., "sojitraahkx" -> look for the last vowel, then check consonants after it
  for (let i = result.length - 1; i >= 0; i--) {
    const char = result[i].toLowerCase();
    if (/[aeiou]/.test(char)) {
      // Found a vowel, check what comes after it
      const afterVowel = result.slice(i + 1).toLowerCase();
      // If what follows is 3+ chars of mostly/all consonants, it's likely gibberish
      if (afterVowel.length >= 3) {
        const consonantRatio =
          (afterVowel.match(/[bcdfghjklmnpqrstvwxyz]/g) || []).length /
          afterVowel.length;
        if (consonantRatio >= 0.75) {
          // It's likely gibberish, remove it
          return result.slice(0, i + 1);
        }
      }
      // If 2+ consecutive consonants at the end after vowel, might still be gibberish
      if (
        afterVowel.length >= 2 &&
        /^[bcdfghjklmnpqrstvwxyz]{2,}$/.test(afterVowel)
      ) {
        return result.slice(0, i + 1);
      }
      break;
    }
  }

  return result;
};

/**
 * Formats a user name from email or malformed username
 * Examples:
 * - "ronak-sojitraahkx" -> "Ronak Sojitra"
 * - "ronaksojitra1926@gmail.com" -> "Ronak Sojitra"
 * - "ronaksojitra" -> "Ronaksojitra"
 */
export const formatName = (nameOrEmail: string): string => {
  if (!nameOrEmail) return "User";

  // Extract the username part if it's an email
  let name = nameOrEmail.includes("@")
    ? nameOrEmail.split("@")[0]
    : nameOrEmail;

  // Remove trailing numbers (e.g., "1926" from email)
  name = name.replace(/\d+$/, "");

  // Remove trailing gibberish
  name = removeGibberishSuffix(name);

  // Split by hyphens or underscores
  const parts = name.split(/[-_]/);

  // Format each part: capitalize first letter, lowercase the rest
  const formattedParts = parts
    .filter((part) => part.length > 0) // Remove empty parts
    .map((part) => {
      // Remove any remaining gibberish from individual segments
      part = removeGibberishSuffix(part);

      // Check if it's camelCase and split it
      const camelCaseSplit = part.replace(/([a-z])([A-Z])/g, "$1 $2");
      return camelCaseSplit
        .split(" ")
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join(" ");
    });

  return formattedParts.join(" ").trim() || "User";
};

/**
 * Gets display name from user object
 * Prefers formatted username if available, otherwise formats email
 */
export const getDisplayName = (username?: string, email?: string): string => {
  if (username) {
    return formatName(username);
  }
  if (email) {
    return formatName(email);
  }
  return "User";
};
