export function formatDate(date: Date): string{
    const convertedDate = new Date(date);
    const day = String(convertedDate.getDate()).padStart(2, '0');
    const month = String(convertedDate.getMonth() + 1).padStart(2, '0');
    const year = convertedDate.getFullYear();
  
  return `${day}/${month}/${year}`;
  }