export const parseBatchDate = (batchOrDate) => {
  const rawDate =
    typeof batchOrDate === "object" && batchOrDate !== null
      ? batchOrDate.start_date || batchOrDate.departure_date || batchOrDate.date
      : batchOrDate;
  if (!rawDate) return null;

  const datePart = String(rawDate).split("T")[0].split(" ")[0];
  const parts = datePart.split("-").map(Number);
  if (parts.length === 3 && !parts.some(isNaN)) {
    const [year, month, day] = parts;
    const localDate = new Date(year, month - 1, day);
    return isNaN(localDate.getTime()) ? null : localDate;
  }

  const parsed = new Date(rawDate);
  if (isNaN(parsed.getTime())) return null;
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
};

export const convertMyDate = (date) => {
  const options = { day: "2-digit", month: "short", year: "numeric" };
  const parsed = parseBatchDate(date) || new Date(date);
  return parsed.toLocaleDateString("en-GB", options);
};

export const formatDate = (dateString) => {
  const date = parseBatchDate(dateString) || new Date(dateString);
  const formatted = date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
  });
  return formatted.replace(" ", ", ");
};

export const isUpcomingBatch = (batchOrDate) => {
  const parsed = parseBatchDate(batchOrDate);
  if (!parsed) return false;

  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return parsed.getTime() >= todayMidnight;
};

export const filterUpcomingDates = (dates = []) => {
  if (!Array.isArray(dates)) return [];
  return dates
    .filter(isUpcomingBatch)
    .sort((a, b) => {
      const timeA = parseBatchDate(a)?.getTime() ?? 0;
      const timeB = parseBatchDate(b)?.getTime() ?? 0;
      return timeA - timeB;
    });
};
