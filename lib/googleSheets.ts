// lib/googleSheets.ts

// Format order data to match your existing sheet structure
export const formatOrderForSheet = (orderData: any) => {
  // Initialize all columns with empty values
  const row = {
    timestamp: new Date().toISOString(),
    fullName: orderData.customer.name,
    phone: orderData.customer.phone,
    email: orderData.customer.email,
    location: orderData.customer.location,
    thermalCups: '',
    halfJackets: '',
    hoodies: '',
    caps: '',
    poloCotton: '',
    poloDryFit: '',
    sweatshirts: '',
    tShirts: '',
    carBadges: '',
    woolenScarfs: '',
    keyHolders: '',
    specialInstructions: orderData.customer.notes || '',
    preferredDate: orderData.customer.preferredDate || '',
    orderSummary: '',
  };

  // Map cart items to their respective columns
  orderData.items.forEach((item: any) => {
    const quantityWithSize = item.size !== 'N/A' 
      ? `${item.size} (${item.quantity})` 
      : item.quantity.toString();

    switch (item.sheetColumn) {
      case 'Thermal Cups':
        row.thermalCups = quantityWithSize;
        break;
      case 'Half Jackets':
        row.halfJackets = quantityWithSize;
        break;
      case 'Hoodies':
        row.hoodies = quantityWithSize;
        break;
      case 'Caps':
        row.caps = quantityWithSize;
        break;
      case 'Polo Shirts (Cotton)':
        row.poloCotton = quantityWithSize;
        break;
      case 'Polo Shirts (Dry Fit Breathable)':
        row.poloDryFit = quantityWithSize;
        break;
      case 'Sweatshirts (Round Neck)':
        row.sweatshirts = quantityWithSize;
        break;
      case 'T-Shirts':
        row.tShirts = quantityWithSize;
        break;
      case 'Car Badges':
        row.carBadges = quantityWithSize;
        break;
      case 'Woolen Scarfs':
        row.woolenScarfs = quantityWithSize;
        break;
      case 'Key Holders':
        row.keyHolders = quantityWithSize;
        break;
      default:
        break;
    }
  });

  // Create order summary (matches your existing "Order summery" column)
  row.orderSummary = orderData.items
    .map((item: any) => `${item.quantity} ${item.name}${item.size !== 'N/A' ? ` (${item.size})` : ''}`)
    .join(', ');

  return row;
};

// Send to Google Sheets
export const sendToGoogleSheets = async (orderData: any) => {
  try {
    const formattedData = formatOrderForSheet(orderData);
    
    const response = await fetch('/api/sheets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formattedData),
    });

    if (!response.ok) {
      throw new Error('Failed to send to Google Sheets');
    }

    return await response.json();
  } catch (error) {
    console.error('Error sending to Google Sheets:', error);
    throw error;
  }
};