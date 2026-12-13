const INITIALS_BACKGROUND_COLORS_COUNT = 10;

export const getInitialsAppearance = (name?: string | null, lastName?: string | null) => {
  const initialName = name?.trim();
  const initialLastName = lastName?.trim();

  if (!initialName) {
    return { initials: undefined, backgroundColorClass: undefined };
  }

  let initials: string;

  if (!initialLastName) {
    const parts = initialName.split(/\s+/);
    const firstLetter = parts[0]?.[0] || '';
    const secondLetter = parts[1]?.[0] || '';

    initials = `${firstLetter}${secondLetter}`.toUpperCase();
  } else {
    initials = `${initialName[0]}${initialLastName[0]}`.toUpperCase();
  }

  const hash =
    initials.length === 1
      ? initials.charCodeAt(0)
      : initials.charCodeAt(0) + initials.charCodeAt(1);

  return {
    initials,
    backgroundColorClass: `initialsBackground${(hash % INITIALS_BACKGROUND_COLORS_COUNT) + 1}`,
  };
};
