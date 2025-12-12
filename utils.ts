/**
 * Parses a CSV string into a 2D array of strings.
 * Handles quoted fields, embedded commas, and newlines correctly.
 */
export const parseCSV = (csvText: string): string[][] => {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuote = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (char === '"') {
      if (inQuote && nextChar === '"') {
        currentCell += '"';
        i++; // Skip the escaped quote
      } else {
        inQuote = !inQuote;
      }
    } else if (char === ',' && !inQuote) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if ((char === '\n' || char === '\r') && !inQuote) {
       if (char === '\r' && nextChar === '\n') i++; // Handle CRLF
       currentRow.push(currentCell.trim());
       rows.push(currentRow);
       currentRow = [];
       currentCell = '';
    } else {
      currentCell += char;
    }
  }
  
  if (currentRow.length > 0 || currentCell) {
    currentRow.push(currentCell.trim());
    rows.push(currentRow);
  }

  return rows;
};

/**
 * Converts a Google Drive share link into a direct download/view link 
 * that can be used in an <img> tag.
 */
export const normalizeGoogleDriveImage = (url: string): string => {
  if (!url) return "";
  const cleanUrl = url.trim();
  
  // Helper to construct the view link
  const buildLink = (id: string, fullUrl: string) => {
      let directLink = `https://drive.google.com/uc?export=view&id=${id}`;
      // Extract resourcekey if present (required for older security-updated files)
      const resourceKeyMatch = fullUrl.match(/[?&]resourcekey=([a-zA-Z0-9_-]+)/);
      if (resourceKeyMatch && resourceKeyMatch[1]) {
         directLink += `&resourcekey=${resourceKeyMatch[1]}`;
      }
      return directLink;
  };

  // Handle standard Drive Viewer links: /file/d/ID
  // We use a broader regex to catch IDs even if surrounded by other junk
  const fileDMatch = cleanUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileDMatch && fileDMatch[1]) {
    return buildLink(fileDMatch[1], cleanUrl);
  }
  
  // Handle "open?id=ID" links
  const idMatch = cleanUrl.match(/id=([a-zA-Z0-9_-]+)/);
  if (idMatch && idMatch[1]) {
    return buildLink(idMatch[1], cleanUrl);
  }
  
  return cleanUrl;
};