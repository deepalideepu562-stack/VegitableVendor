// Shared Navigation and User State Helper
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("localVeggiesUser"));
  } catch (e) {
    return null;
  }
}

function logoutUser() {
  localStorage.removeItem("localVeggiesUser");
  window.location.href = "index.html";
}

function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[ch]);
}

// ==========================================
// MULTILANGUAGE SUPPORT (English & Kannada)
// ==========================================
const LANG_STORAGE_KEY = "localVeggiesLang";

const EN_TO_KN = {
  "Local Veggies": "ಲೋಕಲ್ ವೆಜೀಸ್",
  "Fresh Produce Direct from Local Vendors & Farmers": "ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ರೈತರಿಂದ ನೇರವಾಗಿ ತಾಜಾ ತರಕಾರಿಗಳು",
  "Welcome to Local Veggies": "ಲೋಕಲ್ ವೆಜೀಸ್‌ಗೆ ಸುಸ್ವಾಗತ",
  "Please select an option below to Log In or Register:": "ಲಾಗಿನ್ ಅಥವಾ ನೋಂದಣಿಗಾಗಿ ಕೆಳಗಿನ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ:",
  "Vendor Login / Register": "ವ್ಯಾಪಾರಿ ಲಾಗಿನ್ / ನೋಂದಣಿ",
  "Customer Login / Register": "ಗ್ರಾಹಕ ಲಾಗಿನ್ / ನೋಂದಣಿ",
  "Vendor Portal": "ವ್ಯಾಪಾರಿ ಪೋರ್ಟಲ್",
  "Vendor Access": "ವ್ಯಾಪಾರಿ ಪ್ರವೇಶ",
  "Customer Access": "ಗ್ರಾಹಕ ಪ್ರವೇಶ",
  "Vendor Sign In / Sign Up": "ವ್ಯಾಪಾರಿ ಸೈನ್ ಇನ್ / ಸೈನ್ ಅಪ್",
  "Customer Sign In / Sign Up": "ಗ್ರಾಹಕ ಸೈನ್ ಇನ್ / ಸೈನ್ ಅಪ್",
  "For vegetable farmers and shop owners to manage stock and sales.": "ತರಕಾರಿ ರೈತರು ಮತ್ತು ಅಂಗಡಿ ಮಾಲೀಕರು ದಾಸ್ತಾನು ಮತ್ತು ಮಾರಾಟ ನಿರ್ವಹಿಸಲು.",
  "For buyers looking to browse fresh local vegetables and send enquiries.": "ತಾಜಾ ಸ್ಥಳೀಯ ತರಕಾರಿಗಳನ್ನು ನೋಡಲು ಮತ್ತು ವಿಚಾರಣೆ ಕಳುಹಿಸಲು.",
  "Log In": "ಲಾಗಿನ್",
  "Register": "ನೋಂದಣಿ",
  "Log In as Vendor": "ವ್ಯಾಪಾರಿಯಾಗಿ ಲಾಗಿನ್",
  "Log In as Customer": "ಗ್ರಾಹಕರಾಗಿ ಲಾಗಿನ್",
  "Register as Vendor": "ವ್ಯಾಪಾರಿಯಾಗಿ ನೋಂದಣಿ",
  "Register as Customer": "ಗ್ರಾಹಕರಾಗಿ ನೋಂದಣಿ",
  "Create Account": "ಖಾತೆ ರಚಿಸಿ",
  "Email Address": "ಇಮೇಲ್ ವಿಳಾಸ",
  "Email Address *": "ಇಮೇಲ್ ವಿಳಾಸ *",
  "Password": "ಪಾಸ್‌ವರ್ಡ್",
  "Password *": "ಪಾಸ್‌ವರ್ಡ್ *",
  "Full Name *": "ಪೂರ್ಣ ಹೆಸರು *",
  "Quick Fill Demo Credentials": "ಡೆಮೊ ವಿವರಗಳನ್ನು ತುಂಬಿ",
  "Use Another Email": "ಬೇರೆ ಇಮೇಲ್ ಬಳಸಿ",
  "Saved Emails:": "ಉಳಿಸಿದ ಇಮೇಲ್‌ಗಳು:",
  "Show password": "ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ",
  "Hide password": "ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ",
  "Forgot Password?": "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?",
  "Reset Password": "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
  "New Password *": "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ *",
  "Confirm New Password *": "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ *",
  "Back to Log In": "ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
  "Enter your registered email and choose a new password.": "ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ನಮೂದಿಸಿ ಮತ್ತು ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ.",
  "Password updated successfully! You can now log in.": "ಪಾಸ್‌ವರ್ಡ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ! ಈಗ ಲಾಗಿನ್ ಮಾಡಬಹುದು.",
  "No account found with this email.": "ಈ ಇಮೇಲ್‌ಗೆ ಯಾವುದೇ ಖಾತೆ ಕಂಡುಬಂದಿಲ್ಲ.",
  "Passwords do not match.": "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
  "Email and new password are required.": "ಇಮೇಲ್ ಮತ್ತು ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಿದೆ.",
  "Password must be at least 4 characters long.": "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 4 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು.",
  "Unable to connect to the backend server.": "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.",
  "Dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  "My Account": "ನನ್ನ ಖಾತೆ",
  "Log Out": "ಲಾಗ್ ಔಟ್",
  "Vendor": "ವ್ಯಾಪಾರಿ",
  "Customer": "ಗ್ರಾಹಕ",
  "Home": "ಮುಖಪುಟ",
  "Available Vegetables": "ಲಭ್ಯವಿರುವ ತರಕಾರಿಗಳು",
  "Vendor Dashboard": "ವ್ಯಾಪಾರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  "Customer Dashboard": "ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  "Add/Edit Vegetables": "ತರಕಾರಿ ಸೇರಿಸಿ/ತಿದ್ದು",
  "Customer Enquiries": "ಗ್ರಾಹಕ ವಿಚಾರಣೆಗಳು",
  "My Enquiries": "ನನ್ನ ವಿಚಾರಣೆಗಳು",
  "Enquiries": "ವಿಚಾರಣೆಗಳು",
  "Sales Dashboard": "ಮಾರಾಟ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  "Market Overview": "ಮಾರುಕಟ್ಟೆ ವಿವರ",
  "Vendor Home": "ವ್ಯಾಪಾರಿ ಮುಖಪುಟ",
  "Customer Home": "ಗ್ರಾಹಕ ಮುಖಪುಟ",
  "Welcome back": "ಮತ್ತೆ ಸುಸ್ವಾಗತ",
  "Welcome": "ಸುಸ್ವಾಗತ",
  "Add New Vegetable": "ಹೊಸ ತರಕಾರಿ ಸೇರಿಸಿ",
  "Add Vegetable": "ತರಕಾರಿ ಸೇರಿಸಿ",
  "Add More Stock": "ಹೆಚ್ಚು ದಾಸ್ತಾನು ಸೇರಿಸಿ",
  "Edit Vegetable": "ತರಕಾರಿ ತಿದ್ದುಪಡಿ",
  "Save Changes": "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
  "Cancel": "ರದ್ದುಮಾಡಿ",
  "Cancel Edit": "ತಿದ್ದುಪಡಿ ರದ್ದುಮಾಡಿ",
  "Vegetable Name *": "ತರಕಾರಿ ಹೆಸರು *",
  "Price per kg (₹) *": "ಪ್ರತಿ ಕೆಜಿ ಬೆಲೆ (₹) *",
  "Price (₹) *": "ಬೆಲೆ (₹) *",
  "Unit *": "ಅಳತೆ / ಘಟಕ *",
  "Quantity in Stock *": "ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣ *",
  "Available Stock *": "ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು *",
  "Quantity in Stock (kg) *": "ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣ (ಕೆಜಿ) *",
  "Available Stock (kg) *": "ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು (ಕೆಜಿ) *",
  "Category *": "ವರ್ಗ *",
  "Image URL (Optional)": "ಚಿತ್ರದ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)",
  "Expiry Date / Best Before (Optional)": "ಮುಕ್ತಾಯ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)",
  "Shop / Farm Name": "ಅಂಗಡಿ / ಫಾರ್ಮ್ ಹೆಸರು",
  "Your Vegetable Listings": "ನಿಮ್ಮ ತರಕಾರಿ ಪಟ್ಟಿಗಳು",
  "Your Active Produce Listings": "ನಿಮ್ಮ ಸಕ್ರಿಯ ತರಕಾರಿ ಪಟ್ಟಿಗಳು",
  "Vegetable Management": "ತರಕಾರಿ ನಿರ್ವಹಣೆ",
  "Vegetable": "ತರಕಾರಿ",
  "Category": "ವರ್ಗ",
  "Price (₹/kg)": "ಬೆಲೆ (₹/ಕೆಜಿ)",
  "Available Stock": "ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು",
  "In Stock": "ಲಭ್ಯವಿದೆ",
  "Out of Stock": "ಲಭ್ಯವಿಲ್ಲ",
  "Sold (kg)": "ಮಾರಾಟ (ಕೆಜಿ)",
  "Sold Quantity": "ಮಾರಾಟವಾದ ಪ್ರಮಾಣ",
  "Sold quantity must be 0 or greater.": "ಮಾರಾಟವಾದ ಪ್ರಮಾಣ 0 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿರಬೇಕು.",
  "Please enter a valid vegetable name, price, stock, and sold quantity.": "ದಯವಿಟ್ಟು ಸರಿಯಾದ ತರಕಾರಿ ಹೆಸರು, ಬೆಲೆ, ದಾಸ್ತಾನು ಮತ್ತು ಮಾರಾಟವಾದ ಪ್ರಮಾಣ ನಮೂದಿಸಿ.",
  "Please enter a valid sold quantity greater than 0.": "ದಯವಿಟ್ಟು 0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮಾರಾಟವಾದ ಪ್ರಮಾಣ ನಮೂದಿಸಿ.",
  "Status": "ಸ್ಥಿತಿ",
  "Status / Alert": "ಸ್ಥಿತಿ / ಎಚ್ಚರಿಕೆ",
  "Actions": "ಕ್ರಿಯೆಗಳು",
  "Browse Fresh Vegetables": "ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ನೋಡಿ",
  "Send an Enquiry to Vendor": "ವ್ಯಾಪಾರಿಗೆ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
  "Submit Enquiry": "ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ",
  "Cart & Checkout": "ಕಾರ್ಟ್ ಮತ್ತು ಚೆಕ್‌ಔಟ್",
  "Cart (": "ಕಾರ್ಟ್ (",
  "Go to Cart & Checkout (": "ಕಾರ್ಟ್ ಮತ್ತು ಚೆಕ್‌ಔಟ್ (",
  "Vendor Login": "ವ್ಯಾಪಾರಿ ಲಾಗಿನ್",
  "My Orders": "ನನ್ನ ಆರ್ಡರ್‌ಗಳು",
  "My Orders & Status": "ನನ್ನ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಸ್ಥಿತಿ",
  "My Orders & Live Status": "ನನ್ನ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಲೈವ್ ಸ್ಥಿತಿ",
  "Vendor Shops & Directions": "ವ್ಯಾಪಾರಿ ಅಂಗಡಿಗಳು ಮತ್ತು ದಾರಿ",
  "All Categories": "ಎಲ್ಲಾ ವರ್ಗಗಳು",
  "All Stock Status": "ಎಲ್ಲಾ ದಾಸ್ತಾನು ಸ್ಥಿತಿ",
  "In Stock Only": "ಲಭ್ಯವಿರುವವು ಮಾತ್ರ",
  "Detailed Dashboard": "ವಿವರವಾದ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  "Speak to Fill": "ಮಾತನಾಡಿ ತುಂಬಿ",
  "Speak Reply": "ಮಾತನಾಡಿ",
  "Stop": "ನಿಲ್ಲಿಸಿ",
  "Voice Input:": "ಧ್ವನಿ ಇನ್‌ಪುಟ್:",
  "Edit values before saving": "ಉಳಿಸುವ ಮೊದಲು ವಿವರಗಳನ್ನು ತಿದ್ದಿ",
  "Image auto-selected from vegetable name": "ತರಕಾರಿ ಹೆಸರಿನಿಂದ ಚಿತ್ರ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆಯ್ಕೆಯಾಗಿದೆ",
  "Auto image preview (optional to paste URL)": "ಸ್ವಯಂಚಾಲಿತ ಚಿತ್ರದ ಮುನ್ನೋಟ (ಲಿಂಕ್ ಐಚ್ಛಿಕ)",
  "Detailed Produce Breakdown": "ವಿವರವಾದ ತರಕಾರಿ ವಿವರ",
  "Total Sales (₹)": "ಒಟ್ಟು ಮಾರಾಟ (₹)",
  "Sales (₹)": "ಮಾರಾಟ (₹)",
  "Simple summary of market sales and stock.": "ಮಾರುಕಟ್ಟೆ ಮಾರಾಟ ಮತ್ತು ದಾಸ್ತಾನಿನ ಸರಳ ವಿವರ.",
  "Simple summary of your vegetable sales and stock.": "ನಿಮ್ಮ ತರಕಾರಿ ಮಾರಾಟ ಮತ್ತು ದಾಸ್ತಾನಿನ ಸರಳ ವಿವರ.",
  "Total Sold (kg)": "ಒಟ್ಟು ಮಾರಾಟ (ಕೆಜಿ)",
  "Total Sold (units)": "ಒಟ್ಟು ಮಾರಾಟ (ಘಟಕಗಳು)",
  "Total Enquiries": "ಒಟ್ಟು ವಿಚಾರಣೆಗಳು",
  "All Status": "ಎಲ್ಲಾ ಸ್ಥಿತಿ",
  "Ask Again": "ಮತ್ತೆ ಕೇಳಿ",
  "No matching enquiries found.": "ಹೊಂದುವ ವಿಚಾರಣೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
  "Total Sold": "ಒಟ್ಟು ಮಾರಾಟ",
  "Stock in Market (kg)": "ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ದಾಸ್ತಾನು (ಕೆಜಿ)",
  "Stock in Market (units)": "ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ದಾಸ್ತಾನು (ಘಟಕಗಳು)",
  "Available Stock (units)": "ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು (ಘಟಕಗಳು)",
  "Vegetable Varieties": "ತರಕಾರಿ ಬಗೆಗಳು",
  "Active Vendors": "ಸಕ್ರಿಯ ವ್ಯಾಪಾರಿಗಳು",
  "Reset Filters": "ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ",

  // Page Titles & Footers
  "Home | Local Veggies Marketplace": "ಮುಖಪುಟ | ಲೋಕಲ್ ವೆಜೀಸ್ ಮಾರುಕಟ್ಟೆ",
  "Available Vegetables | Local Veggies Marketplace": "ಲಭ್ಯವಿರುವ ತರಕಾರಿಗಳು | ಲೋಕಲ್ ವೆಜೀಸ್ ಮಾರುಕಟ್ಟೆ",
  "Vendor Dashboard | Local Veggies": "ವ್ಯಾಪಾರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ | ಲೋಕಲ್ ವೆಜೀಸ್",
  "Customer Dashboard | Local Veggies": "ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ | ಲೋಕಲ್ ವೆಜೀಸ್",
  "Customer Enquiries | Local Veggies Marketplace": "ಗ್ರಾಹಕ ವಿಚಾರಣೆಗಳು | ಲೋಕಲ್ ವೆಜೀಸ್ ಮಾರುಕಟ್ಟೆ",
  "Manage Vegetables | Vendor Portal": "ತರಕಾರಿ ನಿರ್ವಹಣೆ | ವ್ಯಾಪಾರಿ ಪೋರ್ಟಲ್",
  "Sales Dashboard | Local Veggies Marketplace": "ಮಾರಾಟ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ | ಲೋಕಲ್ ವೆಜೀಸ್ ಮಾರುಕಟ್ಟೆ",
  "Vendor Shop | Local Veggies": "ವ್ಯಾಪಾರಿ ಅಂಗಡಿ | ಲೋಕಲ್ ವೆಜೀಸ್",
  "Local Veggies - Choose Login or Register": "ಲೋಕಲ್ ವೆಜೀಸ್ - ಲಾಗಿನ್ ಅಥವಾ ನೋಂದಣಿ ಆಯ್ಕೆಮಾಡಿ",
  "Customer Portal - Login & Registration | Local Veggies": "ಗ್ರಾಹಕ ಪೋರ್ಟಲ್ - ಲಾಗಿನ್ ಮತ್ತು ನೋಂದಣಿ | ಲೋಕಲ್ ವೆಜೀಸ್",
  "Vendor Portal - Login & Registration | Local Veggies": "ವ್ಯಾಪಾರಿ ಪೋರ್ಟಲ್ - ಲಾಗಿನ್ ಮತ್ತು ನೋಂದಣಿ | ಲೋಕಲ್ ವೆಜೀಸ್",
  "© 2026 Local Veggies Marketplace • Simple, Fresh & Direct from Local Vendors": "© 2026 ಲೋಕಲ್ ವೆಜೀಸ್ ಮಾರುಕಟ್ಟೆ • ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳಿಂದ ನೇರವಾಗಿ ಸರಳ ಮತ್ತು ತಾಜಾ",

  // Auth Pages
  "Customer Portal": "ಗ್ರಾಹಕ ಪೋರ್ಟಲ್",
  "Customer Sign In & Sign Up": "ಗ್ರಾಹಕ ಸೈನ್ ಇನ್ ಮತ್ತು ಸೈನ್ ಅಪ್",
  "Customer Log In": "ಗ್ರಾಹಕ ಲಾಗಿನ್",
  "Create Customer Account": "ಗ್ರಾಹಕ ಖಾತೆ ರಚಿಸಿ",
  "Vendor Log In": "ವ್ಯಾಪಾರಿ ಲಾಗಿನ್",
  "Register Vendor Account": "ವ್ಯಾಪಾರಿ ಖಾತೆ ನೋಂದಣಿ",
  "Vendor & Farmer Access": "ವ್ಯಾಪಾರಿ ಮತ್ತು ರೈತ ಪ್ರವೇಶ",
  "Sign in to book fresh produce, send enquiries to vendors, and manage your orders.": "ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲು, ವಿಚಾರಣೆ ಕಳುಹಿಸಲು ಮತ್ತು ಆರ್ಡರ್ ನಿರ್ವಹಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.",
  "Sign in or register your vegetable shop to manage stock and customer enquiries.": "ದಾಸ್ತಾನು ಮತ್ತು ಗ್ರಾಹಕ ವಿಚಾರಣೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು ನಿಮ್ಮ ತರಕಾರಿ ಅಂಗಡಿಯನ್ನು ಲಾಗಿನ್ ಅಥವಾ ನೋಂದಾಯಿಸಿ.",
  "Are you a vegetable farmer or vendor?": "ನೀವು ತರಕಾರಿ ರೈತರು ಅಥವಾ ವ್ಯಾಪಾರಿಯೇ?",
  "Looking to buy fresh local vegetables?": "ತಾಜಾ ಸ್ಥಳೀಯ ತರಕಾರಿಗಳನ್ನು ಖರೀದಿಸಲು ಬಯಸುತ್ತೀರಾ?",
  "Go to Vendor Portal →": "ವ್ಯಾಪಾರಿ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿ →",
  "Go to Customer Portal →": "ಗ್ರಾಹಕ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿ →",
  "Go to Customer Login →": "ಗ್ರಾಹಕ ಲಾಗಿನ್‌ಗೆ ಹೋಗಿ →",
  "Go to Vendor Login →": "ವ್ಯಾಪಾರಿ ಲಾಗಿನ್‌ಗೆ ಹೋಗಿ →",
  "Sign In as Vendor →": "ವ್ಯಾಪಾರಿಯಾಗಿ ಸೈನ್ ಇನ್ →",
  "Sign In Required": "ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ",
  "Customer Sign In Required": "ಗ್ರಾಹಕ ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ",
  "Vendor Sign In Required": "ವ್ಯಾಪಾರಿ ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ",
  "Vendor Access Only": "ವ್ಯಾಪಾರಿಗಳಿಗೆ ಮಾತ್ರ ಪ್ರವೇಶ",
  "Please log in with your customer account to browse vegetables, place orders, view order status, and track your enquiries.": "ತರಕಾರಿಗಳನ್ನು ನೋಡಲು, ಆರ್ಡರ್ ಮಾಡಲು ಮತ್ತು ವಿಚಾರಣೆಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ನಿಮ್ಮ ಗ್ರಾಹಕ ಖಾತೆಯಿಂದ ಲಾಗಿನ್ ಮಾಡಿ.",
  "Please log in with your vendor account to view and manage your shop dashboard.": "ನಿಮ್ಮ ಅಂಗಡಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಲು ಮತ್ತು ನಿರ್ವಹಿಸಲು ವ್ಯಾಪಾರಿ ಖಾತೆಯಿಂದ ಲಾಗಿನ್ ಮಾಡಿ.",
  "You must be signed in with a vendor account to add and manage vegetables.": "ತರಕಾರಿಗಳನ್ನು ಸೇರಿಸಲು ಮತ್ತು ನಿರ್ವಹಿಸಲು ನೀವು ವ್ಯಾಪಾರಿ ಖಾತೆಯಿಂದ ಸೈನ್ ಇನ್ ಆಗಿರಬೇಕು.",
  "Please log in to use the enquiries system:": "ವಿಚಾರಣೆ ವ್ಯವಸ್ಥೆಯನ್ನು ಬಳಸಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ:",
  "Owner / Vendor Name *": "ಮಾಲೀಕರು / ವ್ಯಾಪಾರಿ ಹೆಸರು *",
  "Vegetable Shop / Farm Name *": "ತರಕಾರಿ ಅಂಗಡಿ / ಫಾರ್ಮ್ ಹೆಸರು *",
  "Phone Number (Optional)": "ಫೋನ್ ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)",
  "Contact Phone Number *": "ಸಂಪರ್ಕ ಫೋನ್ ಸಂಖ್ಯೆ *",
  "Confirm Password *": "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ *",
  "Password * (bcrypt encrypted)": "ಪಾಸ್‌ವರ್ಡ್ * (ಸುರಕ್ಷಿತ)",
  "Register Account": "ಖಾತೆ ನೋಂದಾಯಿಸಿ",
  "Register Shop": "ಅಂಗಡಿ ನೋಂದಾಯಿಸಿ",
  "Quick Fill Demo: customer@veggies.com": "ಡೆಮೊ ತುಂಬಿ: customer@veggies.com",
  "Quick Fill Demo: vendor@veggies.com": "ಡೆಮೊ ತುಂಬಿ: vendor@veggies.com",
  "Unable to connect to server.": "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.",
  "Unable to connect to server. Make sure 'node server.js' is running.": "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. 'node server.js' ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
  "Unable to connect to server. Open http://localhost:3000 in your browser (not index.html directly or Live Server).": "ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು http://localhost:3000 ತೆರೆಯಿರಿ.",
  "Login successful! Opening Home page...": "ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ! ಮುಖಪುಟ ತೆರೆಯುತ್ತಿದೆ...",
  "Account created! Opening Home page...": "ಖಾತೆ ರಚಿಸಲಾಗಿದೆ! ಮುಖಪುಟ ತೆರೆಯುತ್ತಿದೆ...",
  "Login failed. Please check your credentials.": "ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ. ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
  "Registration failed.": "ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ.",
  "Invalid email or password.": "ತಪ್ಪಾದ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.",
  "This account is registered as a customer. Please log in via the Customer Portal.": "ಈ ಖಾತೆಯನ್ನು ಗ್ರಾಹಕರಾಗಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಗ್ರಾಹಕ ಪೋರ್ಟಲ್ ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ.",
  "This account is registered as a vendor. Please log in via the Vendor Portal.": "ಈ ಖಾತೆಯನ್ನು ವ್ಯಾಪಾರಿಯಾಗಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ವ್ಯಾಪಾರಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ.",

  // Categories & Dropdown Options
  "Daily Essentials": "ದೈನಂದಿನ ಅವಶ್ಯಕತೆಗಳು",
  "Daily Essentials (Tomatoes, Onions, Potatoes)": "ದೈನಂದಿನ ಅವಶ್ಯಕತೆಗಳು (ಟೊಮೇಟೊ, ಈರುಳ್ಳಿ, ಆಲೂಗಡ್ಡೆ)",
  "Leafy Greens": "ಸೊಪ್ಪುಗಳು",
  "Leafy Greens (Spinach, Cabbage, Coriander)": "ಸೊಪ್ಪುಗಳು (ಪಾಲಕ್, ಎಲೆಕೋಸು, ಕೊತ್ತಂಬರಿ)",
  "Root Vegetables": "ಬೇರು ತರಕಾರಿಗಳು",
  "Root Vegetables (Carrots, Radish, Beetroot)": "ಬೇರು ತರಕಾರಿಗಳು (ಕ್ಯಾರೆಟ್, ಮೂಲಂಗಿ, ಬೀಟ್ರೂಟ್)",
  "Gourds & Squash": "ಸೋರೆಕಾಯಿ ಮತ್ತು ಕುಂಬಳಕಾಯಿ",
  "Gourds & Cucumbers": "ಸೋರೆಕಾಯಿ ಮತ್ತು ಸೌತೆಕಾಯಿ",
  "Organic Produce": "ಸಾವಯವ ತರಕಾರಿಗಳು",
  "Exotic Vegetables": "ವಿದೇಶಿ ತರಕಾರಿಗಳು",
  "Exotic Vegetables (Broccoli, Bell Peppers)": "ವಿದೇಶಿ ತರಕಾರಿಗಳು (ಬ್ರೊಕೊಲಿ, ಕ್ಯಾಪ್ಸಿಕಂ)",
  "Exotics": "ವಿದೇಶಿ ತರಕಾರಿಗಳು",
  "Herbs & Seasoning": "ಮಸಾಲೆ ಮತ್ತು ಸೊಪ್ಪುಗಳು",
  "Other Vegetables": "ಇತರ ತರಕಾರಿಗಳು",
  "Vegetables": "ತರಕಾರಿಗಳು",
  "Kilogram (kg)": "ಕಿಲೋಗ್ರಾಂ (ಕೆಜಿ)",
  "Bunch / Kattu (ಕಟ್ಟು)": "ಕಟ್ಟು (Bunch)",
  "Piece (ಪೀಸ್)": "ಪೀಸ್ (ಒಂದು)",
  "Dozen (ಡಜನ್)": "ಡಜನ್ (12)",
  "Pack (ಪ್ಯಾಕ್)": "ಪ್ಯಾಕ್",
  "250 Grams (250g)": "250 ಗ್ರಾಂ",
  "500 Grams (500g)": "500 ಗ್ರಾಂ",
  "Keep Pending": "ಬಾಕಿ ಇಡಿ",
  "Accept Order": "ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಿ",
  "Reject Order": "ಆರ್ಡರ್ ತಿರಸ್ಕರಿಸಿ",

  // Common Labels, Headings & Table Headers
  "Price": "ಬೆಲೆ",
  "Price:": "ಬೆಲೆ:",
  "Price (₹)": "ಬೆಲೆ (₹)",
  "Price (₹) *": "ಬೆಲೆ (₹) *",
  "Price (₹/kg)": "ಬೆಲೆ (₹/ಕೆಜಿ)",
  "Price (₹/unit)": "ಬೆಲೆ (₹/ಘಟಕ)",
  "Available:": "ಲಭ್ಯವಿದೆ:",
  "Best Before:": "ಉತ್ತಮ ಅವಧಿ:",
  "Qty": "ಪ್ರಮಾಣ",
  "Quantity": "ಪ್ರಮಾಣ",
  "Quantity & Rate": "ಪ್ರಮಾಣ ಮತ್ತು ದರ",
  "Quantity Required (kg) *": "ಬೇಕಾದ ಪ್ರಮಾಣ (ಕೆಜಿ) *",
  "Requested Quantity (kg)": "ಕೇಳಿದ ಪ್ರಮಾಣ (ಕೆಜಿ)",
  "Quantity Sold:": "ಮಾರಾಟವಾದ ಪ್ರಮಾಣ:",
  "Quantity Sold (kg):": "ಮಾರಾಟವಾದ ಪ್ರಮಾಣ (ಕೆಜಿ):",
  "Amount": "ಮೊತ್ತ",
  "Date": "ದಿನಾಂಕ",
  "Date Added": "ಸೇರಿಸಿದ ದಿನಾಂಕ",
  "Expiry Date": "ಮುಕ್ತಾಯ ದಿನಾಂಕ",
  "Expiry Date (Optional)": "ಮುಕ್ತಾಯ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)",
  "Image URL": "ಚಿತ್ರದ ಲಿಂಕ್",
  "Sold": "ಮಾರಾಟ",
  "Sold (kg)": "ಮಾರಾಟ (ಕೆಜಿ)",
  "Sold Quantity": "ಮಾರಾಟವಾದ ಪ್ರಮಾಣ",
  "Sold quantity must be 0 or greater.": "ಮಾರಾಟವಾದ ಪ್ರಮಾಣ 0 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿರಬೇಕು.",
  "Please enter a valid vegetable name, price, stock, and sold quantity.": "ದಯವಿಟ್ಟು ಸರಿಯಾದ ತರಕಾರಿ ಹೆಸರು, ಬೆಲೆ, ದಾಸ್ತಾನು ಮತ್ತು ಮಾರಾಟವಾದ ಪ್ರಮಾಣ ನಮೂದಿಸಿ.",
  "Please enter a valid sold quantity greater than 0.": "ದಯವಿಟ್ಟು 0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮಾರಾಟವಾದ ಪ್ರಮಾಣ ನಮೂದಿಸಿ.",
  "Stock Left": "ಉಳಿದ ದಾಸ್ತಾನು",
  "Est. Revenue (₹)": "ಅಂದಾಜು ಆದಾಯ (₹)",
  "Est. Sales (₹)": "ಅಂದಾಜು ಮಾರಾಟ (₹)",
  "Vendor / Farm": "ವ್ಯಾಪಾರಿ / ಫಾರ್ಮ್",
  "Vendor / Shop Name *": "ವ್ಯಾಪಾರಿ / ಅಂಗಡಿ ಹೆಸರು *",
  "Shop Name": "ಅಂಗಡಿ ಹೆಸರು",
  "Select Vegetable": "ತರಕಾರಿ ಆಯ್ಕೆಮಾಡಿ",
  "Your Name": "ನಿಮ್ಮ ಹೆಸರು",
  "Your Name *": "ನಿಮ್ಮ ಹೆಸರು *",
  "Customer Note": "ಗ್ರಾಹಕ ಸೂಚನೆ",
  "My Message": "ನನ್ನ ಸಂದೇಶ",
  "Message / Note": "ಸಂದೇಶ / ಸೂಚನೆ",
  "Message / Pickup Note (Optional)": "ಸಂದೇಶ / ಪಿಕಪ್ ಸೂಚನೆ (ಐಚ್ಛಿಕ)",
  "Notes / Special Instructions (Optional)": "ವಿಶೇಷ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)",
  "Vendor Reply": "ವ್ಯಾಪಾರಿ ಉತ್ತರ",
  "Your Reply to Customer": "ಗ್ರಾಹಕರಿಗೆ ನಿಮ್ಮ ಉತ್ತರ",
  "Reply Message to Customer *": "ಗ್ರಾಹಕರಿಗೆ ಉತ್ತರ ಸಂದೇಶ *",
  "Order & Fulfillment": "ಆರ್ಡರ್ ಮತ್ತು ವಿತರಣೆ",
  "Update Order Status:": "ಆರ್ಡರ್ ಸ್ಥಿತಿ ನವೀಕರಿಸಿ:",
  "Vegetable Image URL": "ತರಕಾರಿ ಚಿತ್ರದ ಲಿಂಕ್",
  "Listed Vegetables": "ಪಟ್ಟಿಮಾಡಿದ ತರಕಾರಿಗಳು",
  "Unsold & Expiry Alerts": "ಮಾರಾಟವಾಗದ ಮತ್ತು ಮುಕ್ತಾಯ ಎಚ್ಚರಿಕೆಗಳು",
  "Your Shop Performance": "ನಿಮ್ಮ ಅಂಗಡಿ ಕಾರ್ಯಕ್ಷಮತೆ",
  "Your Remaining Stock": "ನಿಮ್ಮ ಉಳಿದ ದಾಸ್ತಾನು",
  "Your Sold (units)": "ನಿಮ್ಮ ಮಾರಾಟ (ಘಟಕಗಳು)",
  "Shop Sales": "ಅಂಗಡಿ ಮಾರಾಟ",
  "Items in Cart": "ಕಾರ್ಟ್‌ನಲ್ಲಿರುವ ವಸ್ತುಗಳು",
  "Vegetables Available": "ಲಭ್ಯವಿರುವ ತರಕಾರಿಗಳು",
  "- Vegetables Available": "- ಲಭ್ಯವಿರುವ ತರಕಾರಿಗಳು",

  // Status Badges & Buttons
  "Pending": "ಬಾಕಿ ಇದೆ",
  "Accepted": "ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
  "Rejected": "ತಿರಸ್ಕರಿಸಲಾಗಿದೆ",
  "Placed": "ಸಲ್ಲಿಸಲಾಗಿದೆ",
  "Confirmed": "ದೃಢೀಕರಿಸಲಾಗಿದೆ",
  "Ready for Pickup": "ಪಡೆಯಲು ಸಿದ್ಧವಾಗಿದೆ",
  "Out for Delivery": "ವಿತರಣೆಗೆ ಹೊರಟಿದೆ",
  "Delivered": "ವಿತರಿಸಲಾಗಿದೆ",
  "Cancelled": "ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ",
  "Expired": "ಮುಕ್ತಾಯವಾಗಿದೆ",
  "Expiring Soon": "ಶೀಘ್ರದಲ್ಲೇ ಮುಕ್ತಾಯ",
  "Unsold Alert": "ಮಾರಾಟವಾಗದ ಎಚ್ಚರಿಕೆ",
  "Your Produce": "ನಿಮ್ಮ ತರಕಾರಿ",
  "Verified Local Vendor": "ದೃಢೀಕೃತ ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿ",
  "Fresh Produce": "ತಾಜಾ ತರಕಾರಿಗಳು",
  "Edit": "ತಿದ್ದು",
  "Edit Details": "ವಿವರ ತಿದ್ದು",
  "Edit Shop Details": "ಅಂಗಡಿ ವಿವರಗಳನ್ನು ತಿದ್ದಿ",
  "Shop Address *": "ಅಂಗಡಿ ವಿಳಾಸ *",
  "Opening Hours *": "ತೆರೆಯುವ ಸಮಯ *",
  "Phone Contact *": "ಫೋನ್ ಸಂಪರ್ಕ *",
  "Google Maps Search Location (Optional)": "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಸ್ಥಳ (ಐಚ್ಛಿಕ)",
  "Shop details updated successfully!": "ಅಂಗಡಿ ವಿವರಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
  "Leave blank to use shop name and address": "ಅಂಗಡಿ ಹೆಸರು ಮತ್ತು ವಿಳಾಸ ಬಳಸಲು ಖಾಲಿ ಬಿಡಿ",
  "Delete": "ಅಳಿಸಿ",
  "Sell": "ಮಾರಾಟ",
  "Mark Sold": "ಮಾರಾಟವಾಗಿದೆ",
  "Confirm Sale": "ಮಾರಾಟ ದೃಢೀಕರಿಸಿ",
  "Record Sale": "ಮಾರಾಟ ದಾಖಲಿಸಿ",
  "Record Vegetable Sale": "ತರಕಾರಿ ಮಾರಾಟ ದಾಖಲಿಸಿ",
  "Accept": "ಸ್ವೀಕರಿಸಿ",
  "Reject": "ತಿರಸ್ಕರಿಸಿ",
  "Reply": "ಉತ್ತರಿಸಿ",
  "Reply to Customer": "ಗ್ರಾಹಕರಿಗೆ ಉತ್ತರಿಸಿ",
  "Send Reply": "ಉತ್ತರ ಕಳುಹಿಸಿ",
  "Enquire": "ವಿಚಾರಿಸಿ",
  "Send Enquiry": "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
  "Send Direct Enquiry": "ನೇರ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
  "Send Enquiry to Vendor": "ವ್ಯಾಪಾರಿಗೆ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
  "Submit New Enquiry": "ಹೊಸ ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ",
  "Submit New Enquiry →": "ಹೊಸ ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ →",
  "Visit Shop": "ಅಂಗಡಿ ನೋಡಿ",
  "View Produce →": "ತರಕಾರಿ ನೋಡಿ →",
  "View Enquiries": "ವಿಚಾರಣೆ ನೋಡಿ",
  "Sales Report": "ಮಾರಾಟ ವರದಿ",
  "Manage in Dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ನಿರ್ವಹಿಸಿ",
  "Update Stock / Sales →": "ದಾಸ್ತಾನು / ಮಾರಾಟ ನವೀಕರಿಸಿ →",
  "Add": "ಸೇರಿಸಿ",
  "Clear Cart": "ಕಾರ್ಟ್ ಖಾಲಿ ಮಾಡಿ",
  "Place Order Now": "ಈಗ ಆರ್ಡರ್ ಮಾಡಿ",
  "Start Shopping Fresh Produce": "ತಾಜಾ ತರಕಾರಿ ಖರೀದಿ ಪ್ರಾರಂಭಿಸಿ",
  "Show All Vegetables": "ಎಲ್ಲಾ ತರಕಾರಿ ತೋರಿಸಿ",
  "Add Your First Vegetable": "ನಿಮ್ಮ ಮೊದಲ ತರಕಾರಿ ಸೇರಿಸಿ",
  "Refresh": "ರಿಫ್ರೆಶ್",
  "Refresh Orders": "ಆರ್ಡರ್ ರಿಫ್ರೆಶ್",
  "Call Shop": "ಅಂಗಡಿಗೆ ಕರೆ ಮಾಡಿ",
  "Get Directions on Google Maps": "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ದಾರಿ ನೋಡಿ",
  "Google Maps Directions": "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ದಾರಿ",
  "← Back to Customer Dashboard": "← ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
  "Return to Customer Dashboard": "ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
  "Shop Veggies": "ತರಕಾರಿ ಖರೀದಿ",
  "Browse Vegetables": "ತರಕಾರಿ ನೋಡಿ",

  // Section Headings & Descriptions
  "Fresh stock from verified local vendors & nearby farms.": "ದೃಢೀಕೃತ ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ಸಮೀಪದ ರೈತರಿಂದ ತಾಜಾ ದಾಸ್ತಾನು.",
  "Real-time inventory from neighborhood farmers and local vendors.": "ಸಮೀಪದ ರೈತರು ಮತ್ತು ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳಿಂದ ಲೈವ್ ದಾಸ್ತಾನು.",
  "Manage your fresh vegetables": "ನಿಮ್ಮ ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
  "Browse fresh vegetables and order from nearby vendors.": "ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ನೋಡಿ ಮತ್ತು ಸಮೀಪದ ವ್ಯಾಪಾರಿಗಳಿಂದ ಆರ್ಡರ್ ಮಾಡಿ.",
  "List fresh vegetables with name, price, stock, category, and optional image.": "ಹೆಸರು, ಬೆಲೆ, ದಾಸ್ತಾನು, ವರ್ಗ ಮತ್ತು ಐಚ್ಛಿಕ ಚಿತ್ರದೊಂದಿಗೆ ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ಸೇರಿಸಿ.",
  "List fresh vegetables with current pricing, inventory quantity, and optional expiry dates to enable alerts.": "ಪ್ರಸ್ತುತ ಬೆಲೆ, ಪ್ರಮಾಣ ಮತ್ತು ಐಚ್ಛಿಕ ಮುಕ್ತಾಯ ದಿನಾಂಕದೊಂದಿಗೆ ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ.",
  "You can edit details, adjust pricing/stock, or delete your vegetables anytime.": "ಯಾವಾಗ ಬೇಕಾದರೂ ವಿವರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು, ಬೆಲೆ/ದಾಸ್ತಾನು ಬದಲಿಸಬಹುದು ಅಥವಾ ಅಳಿಸಬಹುದು.",
  "Manage your store's vegetable listings, update details, edit stock, or delete items.": "ನಿಮ್ಮ ಅಂಗಡಿಯ ತರಕಾರಿ ಪಟ್ಟಿಗಳು, ವಿವರಗಳು, ದಾಸ್ತಾನು ನಿರ್ವಹಿಸಿ ಅಥವಾ ಅಳಿಸಿ.",
  "Track available stock, record sales, adjust prices, or remove items.": "ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು ನೋಡಿ, ಮಾರಾಟ ದಾಖಲಿಸಿ, ಬೆಲೆ ಬದಲಿಸಿ ಅಥವಾ ಅಳಿಸಿ.",
  "Action Required: Unsold & Expiry Alerts": "ಕ್ರಿಯೆ ಅಗತ್ಯ: ಮಾರಾಟವಾಗದ ಮತ್ತು ಮುಕ್ತಾಯ ಎಚ್ಚರಿಕೆಗಳು",
  "Vegetables remaining unsold for 2+ days or nearing expiry should be discounted, promoted, or marked as sold.": "2+ ದಿನಗಳಿಂದ ಮಾರಾಟವಾಗದ ಅಥವಾ ಮುಕ್ತಾಯವಾಗುತ್ತಿರುವ ತರಕಾರಿಗಳನ್ನು ರಿಯಾಯಿತಿ ನೀಡಿ ಅಥವಾ ಮಾರಾಟವಾಗಿ ಗುರುತಿಸಿ.",
  "Contact the vendor directly to book fresh produce or arrange pickup.": "ತಾಜಾ ತರಕಾರಿ ಕಾಯ್ದಿರಿಸಲು ಅಥವಾ ಪಿಕಪ್ ವ್ಯವಸ್ಥೆ ಮಾಡಲು ವ್ಯಾಪಾರಿಯನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.",
  "Have a question or want to pre-book fresh vegetables? Send a message directly to the vendor.": "ಪ್ರಶ್ನೆ ಇದೆಯೇ ಅಥವಾ ತರಕಾರಿ ಕಾಯ್ದಿರಿಸಬೇಕೇ? ವ್ಯಾಪಾರಿಗೆ ನೇರವಾಗಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.",
  "Review orders, accept or reject requests, and send reply messages directly to customers.": "ಆರ್ಡರ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ವಿನಂತಿಗಳನ್ನು ಸ್ವೀಕರಿಸಿ/ತಿರಸ್ಕರಿಸಿ ಮತ್ತು ಗ್ರಾಹಕರಿಗೆ ಉತ್ತರ ಕಳುಹಿಸಿ.",
  "View previous enquiries sent to local vendors and read their replies.": "ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳಿಗೆ ಕಳುಹಿಸಿದ ಹಿಂದಿನ ವಿಚಾರಣೆಗಳು ಮತ್ತು ಅವರ ಉತ್ತರಗಳನ್ನು ನೋಡಿ.",
  "Track status updates and replies from local vendors.": "ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳಿಂದ ಸ್ಥಿತಿ ನವೀಕರಣಗಳು ಮತ್ತು ಉತ್ತರಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
  "Track the status of your Shop Pickups and Home Deliveries.": "ನಿಮ್ಮ ಅಂಗಡಿ ಪಿಕಪ್ ಮತ್ತು ಮನೆ ವಿತರಣೆಯ ಸ್ಥಿತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
  "Explore fresh vegetables from local vendors to place an order for pickup or delivery.": "ಪಿಕಪ್ ಅಥವಾ ಮನೆ ವಿತರಣೆಗೆ ಆರ್ಡರ್ ಮಾಡಲು ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳ ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ನೋಡಿ.",
  "Visit your local vendors directly in person or locate their stalls using Google Maps directions.": "ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳ ಅಂಗಡಿಗೆ ನೇರವಾಗಿ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಮೂಲಕ ದಾರಿ ಹುಡುಕಿ.",
  "Directly harvested, weighed fresh, and prepared for your pickup or delivery.": "ನೇರವಾಗಿ ಕೊಯ್ಯಲಾದ, ತಾಜಾವಾಗಿ ತೂಗಿದ ಮತ್ತು ಪಿಕಪ್ ಅಥವಾ ವಿತರಣೆಗೆ ಸಿದ್ಧವಾದ ತರಕಾರಿಗಳು.",
  "Prices updated daily by local vendors": "ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳಿಂದ ಪ್ರತಿದಿನ ಬೆಲೆ ನವೀಕರಣ",
  "Marketplace Sales & Inventory Dashboard": "ಮಾರುಕಟ್ಟೆ ಮಾರಾಟ ಮತ್ತು ದಾಸ್ತಾನು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  "Real-time analytics on vegetable availability, sold quantities, and overall market demand.": "ತರಕಾರಿ ಲಭ್ಯತೆ, ಮಾರಾಟ ಪ್ರಮಾಣ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಬೇಡಿಕೆಯ ಲೈವ್ ವಿಶ್ಲೇಷಣೆ.",
  "Welcome to your neighborhood produce hub": "ನಿಮ್ಮ ಸಮೀಪದ ತಾಜಾ ತರಕಾರಿ ಕೇಂದ್ರಕ್ಕೆ ಸುಸ್ವಾಗತ",
  "Neighborhood Vendor Shops": "ಸಮೀಪದ ವ್ಯಾಪಾರಿ ಅಂಗಡಿಗಳು",
  "Local Vendor Shops": "ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿ ಅಂಗಡಿಗಳು",
  "Vendor Shop": "ವ್ಯಾಪಾರಿ ಅಂಗಡಿ",
  "Fresh Vegetables from this Shop": "ಈ ಅಂಗಡಿಯ ತಾಜಾ ತರಕಾರಿಗಳು",
  "Incoming Customer Enquiries": "ಬಂದಿರುವ ಗ್ರಾಹಕ ವಿಚಾರಣೆಗಳು",
  "Vendor Enquiries Inbox": "ವ್ಯಾಪಾರಿ ವಿಚಾರಣೆಗಳ ಇನ್‌ಬಾಕ್ಸ್",
  "My Enquiries & Vendor Replies": "ನನ್ನ ವಿಚಾರಣೆಗಳು ಮತ್ತು ವ್ಯಾಪಾರಿ ಉತ್ತರಗಳು",
  "My Previous Enquiries": "ನನ್ನ ಹಿಂದಿನ ವಿಚಾರಣೆಗಳು",
  "Selected Vegetables": "ಆಯ್ಕೆಮಾಡಿದ ತರಕಾರಿಗಳು",
  "Choose Fulfillment Method:": "ವಿತರಣಾ ವಿಧಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
  "Home Delivery": "ಮನೆ ವಿತರಣೆ",
  "Shop Pickup": "ಅಂಗಡಿ ಪಿಕಪ್",
  "Shop Pickup:": "ಅಂಗಡಿ ಪಿಕಪ್:",
  "Home Delivery Address *": "ಮನೆ ವಿತರಣಾ ವಿಳಾಸ *",
  "Fresh vegetables will be brought directly to this address.": "ತಾಜಾ ತರಕಾರಿಗಳನ್ನು ನೇರವಾಗಿ ಈ ವಿಳಾಸಕ್ಕೆ ತರಲಾಗುತ್ತದೆ.",
  "FREE (₹0 fee)": "ಉಚಿತ (₹0 ಶುಲ್ಕ)",
  "₹30 fee (Free > ₹200)": "₹30 ಶುಲ್ಕ (₹200 ಮೇಲ್ಪಟ್ಟು ಉಚಿತ)",
  "Vegetables Subtotal:": "ತರಕಾರಿಗಳ ಒಟ್ಟು ಮೊತ್ತ:",
  "Total Price:": "ಒಟ್ಟು ಬೆಲೆ:",
  "Your shopping cart is empty": "ನಿಮ್ಮ ಶಾಪಿಂಗ್ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ",
  "Shop Address:": "ಅಂಗಡಿ ವಿಳಾಸ:",
  "Address:": "ವಿಳಾಸ:",
  "Location / Address:": "ಸ್ಥಳ / ವಿಳಾಸ:",
  "Opening Hours:": "ತೆರೆಯುವ ಸಮಯ:",
  "Hours:": "ಸಮಯ:",
  "Phone:": "ಫೋನ್:",
  "Phone Contact:": "ಫೋನ್ ಸಂಪರ್ಕ:",
  "Customer:": "ಗ್ರಾಹಕ:",
  "Customer Message:": "ಗ್ರಾಹಕ ಸಂದೇಶ:",
  "Vendor:": "ವ್ಯಾಪಾರಿ:",
  "Vendor Reply:": "ವ್ಯಾಪಾರಿ ಉತ್ತರ:",
  "Reply:": "ಉತ್ತರ:",
  "Note:": "ಸೂಚನೆ:",
  "Vegetable:": "ತರಕಾರಿ:",

  // Loading & Empty States
  "Loading...": "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
  "Loading vegetables...": "ತರಕಾರಿಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading fresh vegetables...": "ತಾಜಾ ತರಕಾರಿಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading available vegetables...": "ಲಭ್ಯವಿರುವ ತರಕಾರಿಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading your vegetables...": "ನಿಮ್ಮ ತರಕಾರಿಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading your vegetable listings...": "ನಿಮ್ಮ ತರಕಾರಿ ಪಟ್ಟಿಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading inventory...": "ದಾಸ್ತಾನು ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
  "Loading alerts...": "ಎಚ್ಚರಿಕೆಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading vendor shops...": "ವ್ಯಾಪಾರಿ ಅಂಗಡಿಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading Vendor Shop details...": "ವ್ಯಾಪಾರಿ ಅಂಗಡಿ ವಿವರಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Fetching fresh produce and location details.": "ತಾಜಾ ತರಕಾರಿ ಮತ್ತು ಸ್ಥಳದ ವಿವರಗಳನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ.",
  "Loading your orders...": "ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading customer enquiries...": "ಗ್ರಾಹಕ ವಿಚಾರಣೆಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading your enquiries...": "ನಿಮ್ಮ ವಿಚಾರಣೆಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading your previous enquiries...": "ನಿಮ್ಮ ಹಿಂದಿನ ವಿಚಾರಣೆಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "Loading sales metrics...": "ಮಾರಾಟ ಅಂಕಿಅಂಶಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
  "No vegetables found matching your filters.": "ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ತರಕಾರಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
  "No vegetables found matching your search. Try resetting your filters.": "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ತರಕಾರಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ.",
  "No vegetables listed yet for your shop.": "ನಿಮ್ಮ ಅಂಗಡಿಗೆ ಇನ್ನೂ ತರಕಾರಿಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ.",
  "You have not added any vegetables yet. Use the form above to add your first item!": "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ತರಕಾರಿಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ. ಮೇಲಿನ ಫಾರ್ಮ್ ಬಳಸಿ ನಿಮ್ಮ ಮೊದಲ ತರಕಾರಿಯನ್ನು ಸೇರಿಸಿ!",
  "This vendor has no vegetables listed at this moment. Please check back later!": "ಈ ವ್ಯಾಪಾರಿಯು ಸದ್ಯಕ್ಕೆ ಯಾವುದೇ ತರಕಾರಿಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿಲ್ಲ. ನಂತರ ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ!",
  "No matching produce found.": "ಹೊಂದುವ ತರಕಾರಿ ಕಂಡುಬಂದಿಲ್ಲ.",
  "No vendor shops found.": "ಯಾವುದೇ ವ್ಯಾಪಾರಿ ಅಂಗಡಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
  "No vendor specified.": "ವ್ಯಾಪಾರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿಲ್ಲ.",
  "No customer enquiries received yet for your shop.": "ನಿಮ್ಮ ಅಂಗಡಿಗೆ ಇನ್ನೂ ಯಾವುದೇ ಗ್ರಾಹಕ ವಿಚಾರಣೆಗಳು ಬಂದಿಲ್ಲ.",
  "You have not submitted any enquiries yet. Use the form above to send your first enquiry!": "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ವಿಚಾರಣೆ ಕಳುಹಿಸಿಲ್ಲ. ಮೇಲಿನ ಫಾರ್ಮ್ ಬಳಸಿ!",
  "You haven't sent any enquiries yet.": "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ವಿಚಾರಣೆ ಕಳುಹಿಸಿಲ್ಲ.",
  "You haven't placed any orders yet.": "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ.",
  "No reply sent yet": "ಇನ್ನೂ ಉತ್ತರ ಕಳುಹಿಸಿಲ್ಲ",
  "Awaiting vendor reply...": "ವ್ಯಾಪಾರಿಯ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...",
  "Error loading dashboard data.": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮಾಹಿತಿ ಲೋಡ್ ಮಾಡಲು ದೋಷ.",
  "Error loading enquiries.": "ವಿಚಾರಣೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ದೋಷ.",
  "Error loading orders.": "ಆರ್ಡರ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ದೋಷ.",
  "Failed to load inventory.": "ದಾಸ್ತಾನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ.",
  "Failed to load sales information.": "ಮಾರಾಟ ಮಾಹಿತಿ ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ.",
  "Failed to load vegetables. Please refresh.": "ತರಕಾರಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ರಿಫ್ರೆಶ್ ಮಾಡಿ.",
  "Unable to load available vegetables.": "ಲಭ್ಯವಿರುವ ತರಕಾರಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.",
  "Unable to load vegetables.": "ತರಕಾರಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.",
  "Unable to load vegetables. Check server status.": "ತರಕಾರಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ಸರ್ವರ್ ಪರಿಶೀಲಿಸಿ.",
  "Unable to load enquiries.": "ವಿಚಾರಣೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.",
  "Unable to load your enquiries.": "ನಿಮ್ಮ ವಿಚಾರಣೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.",
  "Vendor shop could not be loaded.": "ವ್ಯಾಪಾರಿ ಅಂಗಡಿ ವಿವರ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

  // Placeholders
  "Search by name, vendor, or category...": "ಹೆಸರು, ವ್ಯಾಪಾರಿ ಅಥವಾ ವರ್ಗದಿಂದ ಹುಡುಕಿ...",
  "Search by vegetable or vendor...": "ತರಕಾರಿ ಅಥವಾ ವ್ಯಾಪಾರಿಯಿಂದ ಹುಡುಕಿ...",
  "Search vegetables, vendors or categories...": "ತರಕಾರಿ, ವ್ಯಾಪಾರಿ ಅಥವಾ ವರ್ಗಗಳನ್ನು ಹುಡುಕಿ...",
  "Filter table by vegetable or vendor...": "ತರಕಾರಿ ಅಥವಾ ವ್ಯಾಪಾರಿಯಿಂದ ಫಿಲ್ಟರ್ ಮಾಡಿ...",
  "Select vegetable above or type": "ಮೇಲಿನಿಂದ ತರಕಾರಿ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ",
  "Vendor name": "ವ್ಯಾಪಾರಿ ಹೆಸರು",
  "Enter password": "ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
  "Enter your password": "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
  "Enter your name": "ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ",
  "At least 4 characters": "ಕನಿಷ್ಠ 4 ಅಕ್ಷರಗಳು",
  "Minimum 4 characters": "ಕನಿಷ್ಠ 4 ಅಕ್ಷರಗಳು",
  "Re-enter password": "ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತೆ ನಮೂದಿಸಿ",
  "10-digit mobile number": "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
  "House/Flat No., Apartment, Street, Landmark...": "ಮನೆ ಸಂಖ್ಯೆ, ಅಪಾರ್ಟ್‌ಮೆಂಟ್, ರಸ್ತೆ, ಗುರುತು...",
  "e.g. Fresh Tomatoes": "ಉದಾ: ತಾಜಾ ಟೊಮೇಟೊ",
  "e.g. Tomato": "ಉದಾ: ಟೊಮೇಟೊ",
  "e.g. 25": "ಉದಾ: 25",
  "e.g. 20": "ಉದಾ: 20",
  "e.g. 15": "ಉದಾ: 15",
  "e.g. 2": "ಉದಾ: 2",
  "e.g. Can you pack 2 kg for evening pickup?": "ಉದಾ: ಸಂಜೆ ಪಿಕಪ್‌ಗಾಗಿ ಪ್ಯಾಕ್ ಮಾಡಿ ಇಡುತ್ತೀರಾ?",
  "e.g. Can I pick this up today around 5 PM?": "ಉದಾ: ಇಂದು ಸಂಜೆ 5 ಗಂಟೆಗೆ ತೆಗೆದುಕೊಳ್ಳಬಹುದೇ?",
  "e.g. Please keep ready for evening 6 PM pickup.": "ಉದಾ: ಸಂಜೆ 6 ಗಂಟೆಗೆ ಸಿದ್ಧವಾಗಿ ಇಡಿ.",
  "e.g. Please select ripe tomatoes": "ಉದಾ: ದಯವಿಟ್ಟು ಹಣ್ಣಾದ ಟೊಮೇಟೊ ಆಯ್ಕೆಮಾಡಿ",
  "e.g. Yes, we have packed 5kg fresh tomatoes for you. Ready for pickup!": "ಉದಾ: ಹೌದು, ತಾಜಾ ಟೊಮೇಟೊ ಪ್ಯಾಕ್ ಮಾಡಿದ್ದೇವೆ. ಪಿಕಪ್‌ಗೆ ಸಿದ್ಧ!",
  "e.g. Green Fresh Veggies": "ಉದಾ: ಗ್ರೀನ್ ಫ್ರೆಶ್ ವೆಜೀಸ್",
  "e.g. Priya Sharma": "ಉದಾ: ಪ್ರಿಯಾ ಶರ್ಮಾ",
  "e.g. Ramesh Patel": "ಉದಾ: ರಮೇಶ್ ಪಟೇಲ್",

  // Seeded Enquiries, Replies, Order Notes, Users, Shops & Addresses
  "Can you keep 5kg fresh tomatoes ready for evening pickup?": "ಸಂಜೆ ಪಿಕಪ್‌ಗಾಗಿ 5 ಕೆಜಿ ತಾಜಾ ಟೊಮೇಟೊ ಸಿದ್ಧವಾಗಿ ಇಡುತ್ತೀರಾ?",
  "Hi Priya, 5kg fresh tomatoes are packed and ready for pickup after 5 PM!": "ನಮಸ್ಕಾರ ಪ್ರಿಯಾ, 5 ಕೆಜಿ ತಾಜಾ ಟೊಮೇಟೊ ಪ್ಯಾಕ್ ಆಗಿದ್ದು ಸಂಜೆ 5 ಗಂಟೆಯ ನಂತರ ಪಿಕಪ್‌ಗೆ ಸಿದ್ಧವಿದೆ!",
  "Organic potatoes preferred please.": "ದಯವಿಟ್ಟು ಸಾವಯವ ಆಲೂಗಡ್ಡೆ ಬೇಕು.",
  "Yes, we have freshly harvested organic potatoes set aside for you.": "ಹೌದು, ನಿಮಗಾಗಿ ತಾಜಾ ಸಾವಯವ ಆಲೂಗಡ್ಡೆಯನ್ನು ಪಕ್ಕಕ್ಕೆ ಇಟ್ಟಿದ್ದೇವೆ.",
  "Is this fresh stock from today morning?": "ಇದು ಇಂದು ಬೆಳಗಿನ ತಾಜಾ ತರಕಾರಿಯೇ?",
  "Need for catering tomorrow morning.": "ನಾಳೆ ಬೆಳಿಗ್ಗೆ ಕೇಟರಿಂಗ್‌ಗಾಗಿ ಬೇಕಾಗಿದೆ.",
  "Please deliver in the evening around 5 PM.": "ದಯವಿಟ್ಟು ಸಂಜೆ 5 ಗಂಟೆಯ ಸುಮಾರಿಗೆ ವಿತರಿಸಿ.",
  "Flat 302, Green Meadows Apt, 5th Cross Road": "ಫ್ಲಾಟ್ 302, ಗ್ರೀನ್ ಮೆಡೋಸ್ ಅಪಾರ್ಟ್‌ಮೆಂಟ್, 5ನೇ ಕ್ರಾಸ್ ರಸ್ತೆ",
  "Shop Pickup Counter (Collect at vendor stall)": "ಅಂಗಡಿ ಪಿಕಪ್ ಕೌಂಟರ್ (ವ್ಯಾಪಾರಿ ಅಂಗಡಿಯಲ್ಲಿ ಪಡೆಯಿರಿ)",
  "Priya Sharma": "ಪ್ರಿಯಾ ಶರ್ಮಾ",
  "Anil Kumar": "ಅನಿಲ್ ಕುಮಾರ್",
  "Sunita Roy": "ಸುನಿತಾ ರಾಯ್",
  "Ramesh Patel": "ರಮೇಶ್ ಪಟೇಲ್",
  "Ramesh patel": "ರಮೇಶ್ ಪಟೇಲ್",
  "Lakshmi Devi": "ಲಕ್ಷ್ಮೀ ದೇವಿ",
  "Green Fresh Veggies": "ಗ್ರೀನ್ ಫ್ರೆಶ್ ವೆಜೀಸ್",
  "Lakshmi Vegetables": "ಲಕ್ಷ್ಮೀ ವೆಜಿಟೇಬಲ್ಸ್",
  "Green Mart": "ಗ್ರೀನ್ ಮಾರ್ಟ್",
  "Shop #14, Fresh Veggie Market, Gandhi Road, Sector 3": "ಅಂಗಡಿ #14, ತಾಜಾ ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ, ಗಾಂಧಿ ರಸ್ತೆ, ಸೆಕ್ಟರ್ 3",
  "Stall #8, Daily Farmer Bazaar, Station Road, Market Area": "ಸ್ಟಾಲ್ #8, ದೈನಂದಿನ ರೈತ ಬಜಾರ್, ಸ್ಟೇಷನ್ ರಸ್ತೆ, ಮಾರುಕಟ್ಟೆ ಪ್ರದೇಶ",
  "Plot #22, Green Valley Commercial Complex, Main Highway": "ಪ್ಲಾಟ್ #22, ಗ್ರೀನ್ ವ್ಯಾಲಿ ಕಮರ್ಷಿಯಲ್ ಕಾಂಪ್ಲೆಕ್ಸ್, ಮುಖ್ಯ ಹೆದ್ದಾರಿ",
  "Shop #12, Daily Veggie Market, Main Road": "ಅಂಗಡಿ #12, ದೈನಂದಿನ ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ, ಮುಖ್ಯ ರಸ್ತೆ",
  "Daily Farmers Market, Vegetable Section": "ದೈನಂದಿನ ರೈತ ಮಾರುಕಟ್ಟೆ, ತರಕಾರಿ ವಿಭಾಗ",
  "Main Street Farmers Produce Bazaar": "ಮೇನ್ ಸ್ಟ್ರೀಟ್ ರೈತ ತರಕಾರಿ ಬಜಾರ್",
  "Available at stall": "ಅಂಗಡಿಯಲ್ಲಿ ಲಭ್ಯವಿದೆ",
  "Available at Stall": "ಅಂಗಡಿಯಲ್ಲಿ ಲಭ್ಯವಿದೆ",
  "Contact at stall": "ಅಂಗಡಿಯಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ",
  "No message": "ಯಾವುದೇ ಸಂದೇಶವಿಲ್ಲ",
  "Reply to customer message": "ಗ್ರಾಹಕರ ಸಂದೇಶಕ್ಕೆ ಉತ್ತರಿಸಿ",
  "Your reply has been sent to the customer!": "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಗ್ರಾಹಕರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ!",
  "Please enter a reply message for the customer.": "ದಯವಿಟ್ಟು ಗ್ರಾಹಕರಿಗೆ ಉತ್ತರ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ.",
  "Enquiry marked as Accepted!": "ವಿಚಾರಣೆಯನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ!",
  "Enquiry marked as Rejected!": "ವಿಚಾರಣೆಯನ್ನು ತಿರಸ್ಕರಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ!",
  "Enquiry marked as Pending!": "ವಿಚಾರಣೆಯನ್ನು ಬಾಕಿ ಇದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ!",
  "Unable to send reply.": "ಉತ್ತರ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.",
  "Network error sending reply.": "ಉತ್ತರ ಕಳುಹಿಸುವಾಗ ನೆಟ್‌ವರ್ಕ್ ದೋಷ.",
  "yes": "ಹೌದು",
  "no": "ಇಲ್ಲ",
  "ok": "ಸರಿ",
  "okay": "ಸರಿ",
  "ready": "ಸಿದ್ಧವಾಗಿದೆ",
  "available": "ಲಭ್ಯವಿದೆ",
  "not available": "ಲಭ್ಯವಿಲ್ಲ"
};

const EN_TO_KN_VEG_NAMES = {
  "tomato": "ಟೊಮೇಟೊ", "tomatoes": "ಟೊಮೇಟೊ", "fresh tomatoes": "ತಾಜಾ ಟೊಮೇಟೊ",
  "potato": "ಆಲೂಗಡ್ಡೆ", "potatoes": "ಆಲೂಗಡ್ಡೆ",
  "onion": "ಈರುಳ್ಳಿ", "onions": "ಈರುಳ್ಳಿ", "red onion": "ಕೆಂಪು ಈರುಳ್ಳಿ",
  "carrot": "ಕ್ಯಾರೆಟ್", "carrots": "ಕ್ಯಾರೆಟ್",
  "cabbage": "ಎಲೆಕೋಸು",
  "cauliflower": "ಹೂಕೋಸು",
  "brinjal": "ಬದನೆಕಾಯಿ", "bringel": "ಬದನೆಕಾಯಿ", "eggplant": "ಬದನೆಕಾಯಿ",
  "beans": "ಬೀನ್ಸ್", "green beans": "ಹಸಿರು ಬೀನ್ಸ್",
  "okra": "ಬೆಂಡೆಕಾಯಿ", "ladies finger": "ಬೆಂಡೆಕಾಯಿ", "lady finger": "ಬೆಂಡೆಕಾಯಿ", "bhindi": "ಬೆಂಡೆಕಾಯಿ",
  "cucumber": "ಸೌತೆಕಾಯಿ",
  "spinach": "ಪಾಲಕ್", "palak": "ಪಾಲಕ್",
  "coriander": "ಕೊತ್ತಂಬರಿ", "cilantro": "ಕೊತ್ತಂಬರಿ",
  "chilli": "ಮೆಣಸಿನಕಾಯಿ", "green chilli": "ಹಸಿಮೆಣಸಿನಕಾಯಿ", "red chilli": "ಒಣಮೆಣಸಿನಕಾಯಿ",
  "radish": "ಮೂಲಂಗಿ",
  "beetroot": "ಬೀಟ್ರೂಟ್",
  "pumpkin": "ಕುಂಬಳಕಾಯಿ",
  "ginger": "ಶುಂಠಿ",
  "garlic": "ಬೆಳ್ಳುಳ್ಳಿ",
  "lemon": "ನಿಂಬೆಹಣ್ಣು", "lime": "ನಿಂಬೆಹಣ್ಣು",
  "peas": "ಬಟಾಣಿ",
  "capsicum": "ಕ್ಯಾಪ್ಸಿಕಂ", "bell pepper": "ಕ್ಯಾಪ್ಸಿಕಂ",
  "broccoli": "ಬ್ರೊಕೊಲಿ",
  "mushroom": "ಅಣಬೆ", "mushrooms": "ಅಣಬೆ",
  "corn": "ಜೋಳ", "sweet corn": "ಸಿಹಿ ಜೋಳ", "sweetcorn": "ಸಿಹಿ ಜೋಳ",
  "sweet potato": "ಗೆಣಸು",
  "mint": "ಪುದೀನ",
  "fenugreek": "ಮೆಂತ್ಯ", "methi": "ಮೆಂತ್ಯ",
  "curry leaves": "ಕರಿಬೇವು",
  "lettuce": "ಲೆಟ್ಯೂಸ್"
};

const EN_TO_KN_KEYS = Object.keys(EN_TO_KN).sort((a, b) => b.length - a.length);
const EN_TO_KN_LOWER = Object.fromEntries(
  Object.entries(EN_TO_KN).map(([k, v]) => [k.toLowerCase(), v])
);
const _lvOriginalText = new WeakMap();
const _lvOriginalAttrs = new WeakMap();
let _lvObserver = null;
let _lvTranslating = false;

function getLanguage() {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  return saved === "kn" ? "kn" : "en";
}

function translateVegNameKn(name) {
  const key = String(name || "").trim().toLowerCase();
  return EN_TO_KN_VEG_NAMES[key] || name;
}

function translateUnitWordKn(u) {
  const raw = String(u || "").trim().toLowerCase();
  if (["kg", "kgs"].includes(raw)) return "ಕೆಜಿ";
  if (["bunch", "bunches", "kattu"].includes(raw)) return "ಕಟ್ಟು";
  if (["piece", "pieces", "pc", "pcs"].includes(raw)) return "ಪೀಸ್";
  if (raw === "dozen") return "ಡಜನ್";
  if (["pack", "packs", "packet"].includes(raw)) return "ಪ್ಯಾಕ್";
  if (raw === "250g") return "250 ಗ್ರಾಂ";
  if (raw === "500g") return "500 ಗ್ರಾಂ";
  return u;
}

function translateDynamicTextKn(trimmed) {
  let m;
  if ((m = trimmed.match(/^Welcome,\s*(.+)$/i))) return `ಸುಸ್ವಾಗತ, ${EN_TO_KN_LOWER[m[1].trim().toLowerCase()] || m[1]}`;
  if ((m = trimmed.match(/^Welcome back,?\s*(.+)$/i))) return `ಮತ್ತೆ ಸುಸ್ವಾಗತ, ${EN_TO_KN_LOWER[m[1].trim().toLowerCase()] || m[1]}`;
  if ((m = trimmed.match(/^Only\s+(\d+(?:\.\d+)?)\s+(\S+)\s+left$/i))) return `ಕೇವಲ ${m[1]} ${translateUnitWordKn(m[2])} ಲಭ್ಯವಿದೆ`;
  if ((m = trimmed.match(/^(\d+(?:\.\d+)?)\s+(\S+)\s+in stock$/i))) return `${m[1]} ${translateUnitWordKn(m[2])} ಲಭ್ಯವಿದೆ`;
  if ((m = trimmed.match(/^Unsold\s*\((\d+)d\)$/i))) return `ಮಾರಾಟವಾಗದ (${m[1]} ದಿನ)`;
  if ((m = trimmed.match(/^Available stock in inventory:\s*(\d+(?:\.\d+)?)\s+(\S+)$/i))) return `ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು: ${m[1]} ${translateUnitWordKn(m[2])}`;
  if ((m = trimmed.match(/^Quantity Sold\s*\(([^)]+)\):$/i))) return `ಮಾರಾಟವಾದ ಪ್ರಮಾಣ (${translateUnitWordKn(m[1])}):`;
  if ((m = trimmed.match(/^Logged in as Vendor\s*•\s*(.+)$/i))) return `ವ್ಯಾಪಾರಿಯಾಗಿ ಲಾಗಿನ್ • ${m[1]}`;
  if ((m = trimmed.match(/^Logged in as Customer\s*•\s*(.+)$/i))) return `ಗ್ರಾಹಕರಾಗಿ ಲಾಗಿನ್ • ${m[1]}`;
  if ((m = trimmed.match(/^Managed by:\s*(.+)$/i))) return `ನಿರ್ವಹಣೆ: ${m[1]}`;
  if ((m = trimmed.match(/^Operated by:\s*(.+)$/i))) return `ನಿರ್ವಹಣೆ: ${m[1]}`;
  if ((m = trimmed.match(/^Edit Vegetable:\s*(.+)$/i))) return `ತರಕಾರಿ ತಿದ್ದುಪಡಿ: ${translateVegNameKn(m[1])}`;
  if ((m = trimmed.match(/^Record Sale:\s*(.+)$/i))) return `ಮಾರಾಟ ದಾಖಲಿಸಿ: ${translateVegNameKn(m[1])}`;
  if ((m = trimmed.match(/^Vendor:\s*(.+)$/i))) return `ವ್ಯಾಪಾರಿ: ${EN_TO_KN_LOWER[m[1].trim().toLowerCase()] || m[1]}`;
  if ((m = trimmed.match(/^Operated by:\s*(.+)$/i))) return `ನಿರ್ವಹಣೆ: ${EN_TO_KN_LOWER[m[1].trim().toLowerCase()] || m[1]}`;
  if ((m = trimmed.match(/^Exp:\s*(.+)$/i))) return `ಮುಕ್ತಾಯ: ${m[1]}`;
  if ((m = trimmed.match(/^(\d+)\s+Products?$/i))) return `${m[1]} ತರಕಾರಿಗಳು`;
  if ((m = trimmed.match(/^(\d+)\s+Vegetables?\s+Available$/i))) return `${m[1]} ತರಕಾರಿಗಳು ಲಭ್ಯವಿದೆ`;
  if ((m = trimmed.match(/^(.+?)\s+has remained unsold for\s+(\d+)\s+days?\s*\((\d+(?:\.\d+)?)\s+(\S+)\s+remaining\)\.?$/i))) {
    return `${translateVegNameKn(m[1])} ${m[2]} ದಿನಗಳಿಂದ ಮಾರಾಟವಾಗದೆ ಉಳಿದಿದೆ (${m[3]} ${translateUnitWordKn(m[4])} ಲಭ್ಯವಿದೆ).`;
  }
  if ((m = trimmed.match(/^(.+?)\s+has passed its expiry date\s*\(([^)]+)\)\s+with\s+(\d+(?:\.\d+)?)\s+(\S+)\s+remaining!?$/i))) {
    return `${translateVegNameKn(m[1])} ಮುಕ್ತಾಯ ದಿನಾಂಕ (${m[2]}) ದಾಟಿದೆ, ${m[3]} ${translateUnitWordKn(m[4])} ಬಾಕಿ ಇದೆ!`;
  }
  if ((m = trimmed.match(/^(.+?)\s+is expiring soon\s*\((today|in\s+(\d+)\s+day\(s\))\s+on\s+([^)]+)\)\.?$/i))) {
    const when = m[2].toLowerCase() === "today" ? "ಇಂದು" : `${m[3]} ದಿನದಲ್ಲಿ`;
    return `${translateVegNameKn(m[1])} ಶೀಘ್ರದಲ್ಲೇ ಮುಕ್ತಾಯವಾಗಲಿದೆ (${when}, ${m[4]}).`;
  }
  if ((m = trimmed.match(/^Cart\s*\((\d+)\)$/i))) return `ಕಾರ್ಟ್ (${m[1]})`;
  if ((m = trimmed.match(/^Go to Cart & Checkout\s*\((\d+)\)$/i))) return `ಕಾರ್ಟ್ ಮತ್ತು ಚೆಕ್‌ಔಟ್ (${m[1]})`;
  if ((m = trimmed.match(/^₹(\d+(?:\.\d+)?)\s*\/\s*(kg|kgs|bunch|piece|dozen|pack|250g|500g)$/i))) return `₹${m[1]} / ${translateUnitWordKn(m[2])}`;
  if ((m = trimmed.match(/^\/\s*(kg|kgs|bunch|piece|dozen|pack|250g|500g)$/i))) return `/ ${translateUnitWordKn(m[1])}`;
  if ((m = trimmed.match(/^(\d+(?:\.\d+)?)\s+(kg|kgs|bunch|piece|dozen|pack|250g|500g)$/i))) return `${m[1]} ${translateUnitWordKn(m[2])}`;
  if ((m = trimmed.match(/^(.+?)\s*\((\d+(?:\.\d+)?)\s*(kg|kgs|bunch|piece|dozen|pack|250g|500g)\)$/i))) {
    return `${translateVegNameKn(m[1])} (${m[2]} ${translateUnitWordKn(m[3])})`;
  }
  if ((m = trimmed.match(/^"(.+)"$/))) {
    const inner = m[1].trim();
    const trInner = EN_TO_KN[inner] || EN_TO_KN_LOWER[inner.toLowerCase()];
    if (trInner) return `"${trInner}"`;
  }
  if ((m = trimmed.match(/^(\d+(?:\.\d+)?)\s*(kg|kgs|bunch|piece|dozen|pack|250g|500g)\s*×\s*₹(.+)$/i))) return `${m[1]} ${translateUnitWordKn(m[2])} × ₹${m[3]}`;
  if (trimmed.includes("(Daily)")) return trimmed.replace(/\(Daily\)/gi, "(ಪ್ರತಿದಿನ)").replace(/\bAM\b/g, "ಬೆ.").replace(/\bPM\b/g, "ಸಂ.");
  if (EN_TO_KN_LOWER[trimmed.toLowerCase()]) return EN_TO_KN_LOWER[trimmed.toLowerCase()];
  if (EN_TO_KN_VEG_NAMES[trimmed.toLowerCase()]) return EN_TO_KN_VEG_NAMES[trimmed.toLowerCase()];
  return null;
}

const KN_TO_EN_VEG_NAMES = {
  "ಟೊಮೇಟೊ": "Tomato", "ಟೊಮೆಟೊ": "Tomato",
  "ಆಲೂಗಡ್ಡೆ": "Potato", "ಆಲೂಗೆಡ್ಡೆ": "Potato",
  "ಈರುಳ್ಳಿ": "Onion",
  "ಕ್ಯಾರೆಟ್": "Carrot",
  "ಎಲೆಕೋಸು": "Cabbage", "ಕೋಸು": "Cabbage",
  "ಹೂಕೋಸು": "Cauliflower",
  "ಬದನೆಕಾಯಿ": "Brinjal",
  "ಬೀನ್ಸ್": "Beans",
  "ಬೆಂಡೆಕಾಯಿ": "Ladies Finger",
  "ಸೌತೆಕಾಯಿ": "Cucumber",
  "ಪಾಲಕ್": "Spinach",
  "ಸೊಪ್ಪು": "Leafy Greens",
  "ಕೊತ್ತಂಬರಿ": "Coriander",
  "ಹಸಿಮೆಣಸಿನಕಾಯಿ": "Green Chilli", "ಮೆಣಸಿನಕಾಯಿ": "Chilli", "ಒಣಮೆಣಸಿನಕಾಯಿ": "Red Chilli",
  "ಮೂಲಂಗಿ": "Radish",
  "ಬೀಟ್ರೂಟ್": "Beetroot",
  "ಕುಂಬಳಕಾಯಿ": "Pumpkin",
  "ಶುಂಠಿ": "Ginger",
  "ಬೆಳ್ಳುಳ್ಳಿ": "Garlic",
  "ನಿಂಬೆಹಣ್ಣು": "Lemon", "ನಿಂಬೆ": "Lemon",
  "ಬಟಾಣಿ": "Peas",
  "ಕ್ಯಾಪ್ಸಿಕಂ": "Capsicum", "ದೊಡ್ಡ ಮೆಣಸಿನಕಾಯಿ": "Capsicum",
  "ಬ್ರೊಕೊಲಿ": "Broccoli",
  "ಅಣಬೆ": "Mushroom",
  "ಜೋಳ": "Corn", "ಸಿಹಿ ಜೋಳ": "Sweet Corn",
  "ಗೆಣಸು": "Sweet Potato",
  "ಪುದೀನ": "Mint",
  "ಮೆಂತ್ಯ": "Fenugreek",
  "ಕರಿಬೇವು": "Curry Leaves",
  "ಸಬ್ಬಸಿಗೆ": "Dill Leaves",
  "ಲೆಟ್ಯೂಸ್": "Lettuce"
};

const KN_TO_EN_EXTRA = {
  "ಹೌದು, ತಾಜಾ ತರಕಾರಿ ಲಭ್ಯವಿದೆ.": "Yes, fresh vegetables are available.",
  "ಪ್ಯಾಕ್ ಆಗಿದೆ, ಪಿಕಪ್‌ಗೆ ಸಿದ್ಧವಿದೆ.": "Packed and ready for pickup.",
  "ಸಂಜೆ 5 ಗಂಟೆಯ ನಂತರ ಪಡೆಯಬಹುದು.": "Can be picked up after 5 PM.",
  "ಕ್ಷಮಿಸಿ, ಸದ್ಯಕ್ಕೆ ದಾಸ್ತಾನು ಇಲ್ಲ.": "Sorry, currently out of stock.",
  "ಹೌದು": "Yes",
  "ಇಲ್ಲ": "No",
  "ಸರಿ": "OK",
  "ಕೆಜಿ": "kg",
  "ಕಟ್ಟು": "bunch",
  "ಪೀಸ್": "piece",
  "ಡಜನ್": "dozen",
  "ಪ್ಯಾಕ್": "pack",
  "250 ಗ್ರಾಂ": "250g",
  "500 ಗ್ರಾಂ": "500g",
  "ಕಟ್ಟು (Bunch)": "Bunch / Kattu",
  "Bunch / Kattu (ಕಟ್ಟು)": "Bunch / Kattu",
  "Piece (ಪೀಸ್)": "Piece",
  "Dozen (ಡಜನ್)": "Dozen",
  "Pack (ಪ್ಯಾಕ್)": "Pack"
};

const KN_TO_EN = Object.assign(
  {},
  Object.fromEntries(Object.entries(EN_TO_KN).map(([en, kn]) => [kn, en])),
  KN_TO_EN_EXTRA,
  KN_TO_EN_VEG_NAMES
);

function translateToEnglish(text) {
  if (!text || !/[\u0C80-\u0CFF]/.test(text)) return text;
  const trimmed = text.trim();
  if (!trimmed) return text;

  if (KN_TO_EN[trimmed]) return text.replace(trimmed, KN_TO_EN[trimmed]);

  let m;
  if ((m = trimmed.match(/^(.+?)\s*\((\d+(?:\.\d+)?)\s*(ಕೆಜಿ|ಕಟ್ಟು|ಪೀಸ್|ಡಜನ್|ಪ್ಯಾಕ್|250\s*ಗ್ರಾಂ|500\s*ಗ್ರಾಂ)\)$/))) {
    const nameEn = KN_TO_EN_VEG_NAMES[m[1].trim()] || KN_TO_EN[m[1].trim()] || m[1].trim();
    const unitEn = KN_TO_EN_EXTRA[m[3].trim()] || m[3].trim();
    return text.replace(trimmed, `${nameEn} (${m[2]} ${unitEn})`);
  }
  if ((m = trimmed.match(/^"(.+)"$/))) {
    const inner = m[1].trim();
    if (KN_TO_EN[inner]) return text.replace(trimmed, `"${KN_TO_EN[inner]}"`);
  }
  if ((m = trimmed.match(/^([\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Symbol}\p{Punctuation}\u200D\uFE0F\u200B\s]+)(.+)$/u))) {
    const [, prefix, rest] = m;
    const rt = rest.trim();
    if (KN_TO_EN[rt]) return text.replace(trimmed, prefix + KN_TO_EN[rt]);
  }
  return text;
}

function translateText(text, lang) {
  if (!text) return text;
  if (lang === "en") return translateToEnglish(text);
  if (lang !== "kn") return text;
  const trimmed = text.trim();
  if (!trimmed) return text;

  if (EN_TO_KN[trimmed]) {
    return text.replace(trimmed, EN_TO_KN[trimmed]);
  }
  if (EN_TO_KN_LOWER[trimmed.toLowerCase()]) {
    return text.replace(trimmed, EN_TO_KN_LOWER[trimmed.toLowerCase()]);
  }

  // Handle exact dynamic templates and vegetable names
  const dyn = translateDynamicTextKn(trimmed);
  if (dyn !== null) {
    return text.replace(trimmed, dyn);
  }

  // Handle leading emoji/symbol prefix (including ZWJ / variation selectors like 👨‍🌾, ✏️, ⚠️)
  const prefixMatch = trimmed.match(/^([\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Symbol}\p{Punctuation}\u200D\uFE0F\u200B\s]+)(.+)$/u);
  if (prefixMatch) {
    const [, prefix, rest] = prefixMatch;
    const restTrim = rest.trim();
    if (EN_TO_KN[restTrim]) {
      return text.replace(trimmed, prefix + EN_TO_KN[restTrim]);
    }
    const restDyn = translateDynamicTextKn(restTrim);
    if (restDyn !== null) {
      return text.replace(trimmed, prefix + restDyn);
    }
  }

  // Handle trailing arrow or punctuation with known phrase
  for (const key of EN_TO_KN_KEYS) {
    if (trimmed.endsWith(key)) {
      const prefix = trimmed.slice(0, trimmed.length - key.length);
      if (/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Symbol}\p{Punctuation}\u200D\uFE0F\u200B\s]+$/u.test(prefix)) {
        return text.replace(trimmed, prefix + EN_TO_KN[key]);
      }
    }
  }
  return text;
}

function _translateTitle(lang) {
  if (!document.title) return;
  if (window._lvOriginalDocTitle === undefined) window._lvOriginalDocTitle = document.title;
  document.title = lang === "kn"
    ? translateText(window._lvOriginalDocTitle, "kn")
    : window._lvOriginalDocTitle;
}

function applyPageTranslations(lang = getLanguage()) {
  if (_lvTranslating) return;
  _lvTranslating = true;
  if (_lvObserver) _lvObserver.disconnect();
  try {
    document.documentElement.lang = lang === "kn" ? "kn" : "en";
    _translateTitle(lang);

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
        if (parent.closest && parent.closest("#langSwitcher")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let node;
    while ((node = walker.nextNode())) {
      if (!_lvOriginalText.has(node)) {
        _lvOriginalText.set(node, node.nodeValue);
      } else if (lang === "kn" && _lvOriginalText.get(node) !== node.nodeValue && !/[\u0C80-\u0CFF]/.test(node.nodeValue)) {
        // Dynamic script replaced textContent with fresh English text
        _lvOriginalText.set(node, node.nodeValue);
      }
      const orig = _lvOriginalText.get(node);
      const nextVal = lang === "kn" ? translateText(orig, "kn") : translateToEnglish(orig);
      if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
    }

    document.querySelectorAll("input[placeholder], textarea[placeholder], [title], [aria-label]").forEach(el => {
      if (el.id === "langSwitcher") return;
      let stored = _lvOriginalAttrs.get(el);
      if (!stored) {
        stored = {};
        _lvOriginalAttrs.set(el, stored);
      }
      ["placeholder", "title", "aria-label"].forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        const cur = el.getAttribute(attr);
        if (stored[attr] === undefined) stored[attr] = cur;
        const nextVal = lang === "kn" ? translateText(stored[attr], "kn") : stored[attr];
        if (cur !== nextVal) el.setAttribute(attr, nextVal);
      });
    });
  } finally {
    _lvTranslating = false;
  }

  _syncTranslationObserver(lang);
}

function _syncTranslationObserver(lang) {
  if (typeof MutationObserver === "undefined" || !document.body) return;
  if (!_lvObserver) {
    _lvObserver = new MutationObserver(() => {
      if (_lvTranslating) return;
      applyPageTranslations(getLanguage());
    });
  }
  _lvObserver.disconnect();
  _lvObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
}

// Translate common alert/confirm popups when Kannada is selected
if (typeof window !== "undefined" && !window._lvDialogsWrapped) {
  window._lvDialogsWrapped = true;
  const _origAlert = window.alert;
  const _origConfirm = window.confirm;
  window.alert = function (msg) {
    if (getLanguage() === "kn" && typeof msg === "string") {
      msg = msg
        .replace(/^Added\s+(\d+(?:\.\d+)?)\s+(\S+)\s+of\s+(.+?)\s+to\s+(?:your\s+)?cart!.*$/i,
          (_, q, u, n) => `${translateVegNameKn(n)} ${q} ${translateUnitWordKn(u)} ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ! 🛒`)
        .replace(/^Only\s+(\d+(?:\.\d+)?)\s+(\S+)\s+available\s+for\s+(.+?)\.?$/i,
          (_, q, u, n) => `${translateVegNameKn(n)} ಕೇವಲ ${q} ${translateUnitWordKn(u)} ಮಾತ್ರ ಲಭ್ಯವಿದೆ.`)
        .replace(/^Only\s+(\d+(?:\.\d+)?)\s+(\S+)\s+left in stock\.\s+Enter 1 to\s+(\d+(?:\.\d+)?)\s+(\S+),\s+or click "Add More Stock" first\.$/i,
          (_, q, u) => `ದಾಸ್ತಾನಿನಲ್ಲಿ ಕೇವಲ ${q} ${translateUnitWordKn(u)} ಮಾತ್ರ ಲಭ್ಯವಿದೆ. 1 ರಿಂದ ${q} ${translateUnitWordKn(u)} ನಮೂದಿಸಿ, ಅಥವಾ ಮೊದಲು "ಹೆಚ್ಚು ದಾಸ್ತಾನು ಸೇರಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.`)
        .replace(/^Please enter a valid quantity between 1 and\s+(\d+(?:\.\d+)?)\s+(\S+)\.?$/i,
          (_, q, u) => `ದಯವಿಟ್ಟು 1 ರಿಂದ ${q} ${translateUnitWordKn(u)} ನಡುವೆ ಸರಿಯಾದ ಪ್ರಮಾಣ ನಮೂದಿಸಿ.`);
      msg = translateText(msg, "kn");
    }
    return _origAlert.call(window, msg);
  };
  window.confirm = function (msg) {
    if (getLanguage() === "kn" && typeof msg === "string") {
      msg = msg
        .replace(/^Are you sure you want to delete "(.+?)" from your catalog\?[\s\S]*$/i,
          (_, n) => `ನಿಮ್ಮ ಪಟ್ಟಿಯಿಂದ "${translateVegNameKn(n)}" ಅನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ?`)
        .replace(/^Are you sure you want to remove this vegetable from your catalog\?$/i,
          "ನಿಮ್ಮ ಪಟ್ಟಿಯಿಂದ ಈ ತರಕಾರಿಯನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ?");
      msg = translateText(msg, "kn");
    }
    return _origConfirm.call(window, msg);
  };
}

function setLanguage(lang) {
  const next = lang === "kn" ? "kn" : "en";
  localStorage.setItem(LANG_STORAGE_KEY, next);
  if (document.getElementById("header-nav-container") && window._lvActivePageKey) {
    initNavigation(window._lvActivePageKey);
  } else {
    document.querySelectorAll("#langSwitcher").forEach(sel => { sel.value = next; });
    applyPageTranslations(next);
  }
}

function renderLangSwitcherHTML() {
  const lang = getLanguage();
  return `
    <select id="langSwitcher" aria-label="Language" onchange="setLanguage(this.value)" style="width:auto; padding:4px 8px; font-size:12px; border-radius:16px;">
      <option value="en" ${lang === "en" ? "selected" : ""}>English</option>
      <option value="kn" ${lang === "kn" ? "selected" : ""}>ಕನ್ನಡ</option>
    </select>
  `;
}

// ==========================================
// VOICE INPUT FOR ADDING VEGETABLES (EN / KN)
// ==========================================
const KANNADA_DIGITS = {
  "೦": "0", "೧": "1", "೨": "2", "೩": "3", "೪": "4",
  "೫": "5", "೬": "6", "೭": "7", "೮": "8", "೯": "9"
};

const WORD_NUMBERS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, fifteen: 15, twenty: 20,
  thirty: 30, forty: 40, fifty: 50, sixty: 60,
  seventy: 70, eighty: 80, ninety: 90, hundred: 100,
  "ಒಂದು": 1, "ಎರಡು": 2, "ಮೂರು": 3, "ನಾಲ್ಕು": 4, "ಐದು": 5,
  "ಆರು": 6, "ಏಳು": 7, "ಎಂಟು": 8, "ಒಂಬತ್ತು": 9, "ಹತ್ತು": 10,
  "ಹದಿನೈದು": 15, "ಇಪ್ಪತ್ತು": 20, "ಮೂವತ್ತು": 30, "ನಲವತ್ತು": 40,
  "ಐವತ್ತು": 50, "ಅರವತ್ತು": 60, "ಎಪ್ಪತ್ತು": 70, "ಎಂಬತ್ತು": 80,
  "ತೊಂಬತ್ತು": 90, "ನೂರು": 100
};

const KANNADA_VEG_MAP = [
  ["ಟೊಮೇಟೊ", "Tomato"],
  ["ಟೊಮೆಟೊ", "Tomato"],
  ["ಈರುಳ್ಳಿ", "Onion"],
  ["ಆಲೂಗಡ್ಡೆ", "Potato"],
  ["ಆಲೂಗೆಡ್ಡೆ", "Potato"],
  ["ಕ್ಯಾರೆಟ್", "Carrot"],
  ["ಬದನೆಕಾಯಿ", "Brinjal"],
  ["ಎಲೆಕೋಸು", "Cabbage"],
  ["ಕೋಸು", "Cabbage"],
  ["ಹೂಕೋಸು", "Cauliflower"],
  ["ಬೀನ್ಸ್", "Beans"],
  ["ಬೆಂಡೆಕಾಯಿ", "Ladies Finger"],
  ["ಸೌತೆಕಾಯಿ", "Cucumber"],
  ["ಹಸಿಮೆಣಸಿನಕಾಯಿ", "Green Chilli"],
  ["ಮೆಣಸಿನಕಾಯಿ", "Chilli"],
  ["ಕೊತ್ತಂಬರಿ", "Coriander"],
  ["ಪಾಲಕ್", "Spinach"],
  ["ಸೊಪ್ಪು", "Leafy Greens"],
  ["ಮೂಲಂಗಿ", "Radish"],
  ["ಬೀಟ್ರೂಟ್", "Beetroot"],
  ["ಕುಂಬಳಕಾಯಿ", "Pumpkin"],
  ["ಶುಂಠಿ", "Ginger"],
  ["ಬೆಳ್ಳುಳ್ಳಿ", "Garlic"],
  ["ನಿಂಬೆಹಣ್ಣು", "Lemon"],
  ["ಬಟಾಣಿ", "Peas"]
];

function normalizeSpeechText(raw) {
  let text = String(raw || "").trim();
  text = text.replace(/[೦-೯]/g, d => KANNADA_DIGITS[d] || d);
  for (const [word, num] of Object.entries(WORD_NUMBERS)) {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(`(^|\\s)${escaped}(?=\\s|$)`, "gi"), `$1${num}`);
  }
  return text;
}

function parseVegetableSpeech(transcript) {
  const normalized = normalizeSpeechText(transcript);
  let price = null;
  let qty = null;

  // Match explicit price patterns (EN & KN)
  const priceMatch =
    normalized.match(/(\d+(?:\.\d+)?)\s*(?:rs\.?|rupees?|rupee|₹|ರೂಪಾಯಿ|ರೂ\.?)(?=\s|$)/i) ||
    normalized.match(/(?:price|rate|₹|ಬೆಲೆ|ದರ)\s*[:=-]?\s*(\d+(?:\.\d+)?)/i) ||
    normalized.match(/(?:rs\.?|rupees?|inr)\s*(\d+(?:\.\d+)?)(?!\s*(?:kgs?|kilos?|kilograms?|ಕೆ\.?ಜಿ\.?|ಕಿಲೋ))/i);
  if (priceMatch) price = Number(priceMatch[1]);

  // Match explicit quantity patterns (EN & KN)
  const qtyMatch =
    normalized.match(/(?:qty|quantity|stock|weight|ಪ್ರಮಾಣ|ತೂಕ)\s*(\d+(?:\.\d+)?)/i) ||
    normalized.match(/(\d+(?:\.\d+)?)\s*(?:kgs?|kilos?|kilograms?|bunch(?:es)?|kattu|katu|bundles?|cut\s*to|pieces?|pcs?|dozens?|packets?|packs?|ಕೆ\.?ಜಿ\.?|ಕಿಲೋ|ಕಿಲೋಗ್ರಾಂ|ಕಟ್ಟು|ಪೀಸ್|ಡಜನ್|ಪ್ಯಾಕ್)/i);
  if (qtyMatch) qty = Number(qtyMatch[1]);

  // Match spoken unit (EN & KN)
  let unit = null;
  if (/(?:bunch(?:es)?|kattu|katu|bundles?|cut\s*to|ಕಟ್ಟು)/i.test(normalized)) unit = "bunch";
  else if (/(?:pieces?|pcs?|ಪೀಸ್)/i.test(normalized)) unit = "piece";
  else if (/(?:dozens?|ಡಜನ್)/i.test(normalized)) unit = "dozen";
  else if (/(?:packets?|packs?|ಪ್ಯಾಕ್)/i.test(normalized)) unit = "pack";
  else if (/(?:250\s*g|250\s*gm|250\s*ಗ್ರಾಂ)/i.test(normalized)) unit = "250g";
  else if (/(?:500\s*g|500\s*gm|500\s*ಗ್ರಾಂ)/i.test(normalized)) unit = "500g";
  else if (/(?:kgs?|kilos?|kilograms?|ಕೆ\.?ಜಿ\.?|ಕಿಲೋ|ಕಿಲೋಗ್ರಾಂ)/i.test(normalized)) unit = "kg";

  // Positional fallback if user just says "tomato 30 5"
  const allNums = [...normalized.matchAll(/(\d+(?:\.\d+)?)/g)].map(m => Number(m[1]));
  if (price === null && qty === null) {
    if (allNums.length >= 1) price = allNums[0];
    if (allNums.length >= 2) qty = allNums[1];
  } else if (price === null && allNums.length >= 2) {
    price = allNums.find(n => n !== qty) ?? null;
  } else if (qty === null && allNums.length >= 2) {
    qty = allNums.find(n => n !== price) ?? null;
  }

  // Extract vegetable name
  let name = "";
  for (const [kn, en] of KANNADA_VEG_MAP) {
    if (normalized.includes(kn)) {
      name = getLanguage() === "kn" ? kn : en;
      break;
    }
  }

  if (!name) {
    name = normalized
      .replace(/\d+(?:\.\d+)?/g, " ")
      .replace(/\b(?:price|rate|rs\.?|rupees?|rupee|inr|qty|quantity|stock|weight|per|kgs?|kilos?|kilograms?|bunch(?:es)?|kattu|katu|bundles?|cut\s*to|pieces?|pcs?|dozens?|packets?|packs?|and|add|vegetable)\b/gi, " ")
      .replace(/(?:₹|ರೂಪಾಯಿ|ರೂ\.?|ಬೆಲೆ|ದರ|ಪ್ರಮಾಣ|ತೂಕ|ಕೆ\.?ಜಿ\.?|ಕಿಲೋ|ಕಿಲೋಗ್ರಾಂ|ಕಟ್ಟು|ಪೀಸ್|ಡಜನ್|ಪ್ಯಾಕ್|ಮತ್ತು|ಸೇರಿಸಿ)/gi, " ")
      .replace(/[.,;:!?-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (name && /^[a-z\s]+$/i.test(name)) {
      name = name.replace(/\b\w/g, c => c.toUpperCase());
    }
  }

  return { name, price, qty, unit, transcript };
}

function startVegetableVoiceInput({ nameId, priceId, qtyId, unitId, statusId }) {
  const statusEl = document.getElementById(statusId);
  const lang = getLanguage();
  const isKn = lang === "kn";
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  const setStatus = (msg, isError = false) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.style.color = isError ? "var(--danger)" : "var(--text-muted)";
  };

  if (!SpeechRecognition) {
    setStatus(
      isKn
        ? "ಈ ಬ್ರೌಸರ್ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು Chrome ಅಥವಾ Edge ಬಳಸಿ."
        : "Voice input is not supported in this browser. Please use Chrome or Edge.",
      true
    );
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = isKn ? "kn-IN" : "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  setStatus(
    isKn
      ? '🎤 ಕೇಳುತ್ತಿದ್ದೇವೆ... ಉದಾ: "ಟೊಮೇಟೊ 30 ರೂಪಾಯಿ 5 ಕೆಜಿ"'
      : '🎤 Listening... e.g. "Tomato 30 rupees 5 kg"'
  );

  recognition.onresult = event => {
    const transcript = event.results?.[0]?.[0]?.transcript || "";
    const parsed = parseVegetableSpeech(transcript);

    const nameInput = document.getElementById(nameId);
    const priceInput = document.getElementById(priceId);
    const qtyInput = document.getElementById(qtyId);

    if (parsed.name && nameInput) {
      nameInput.value = parsed.name;
      nameInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (parsed.price !== null && Number.isFinite(parsed.price) && priceInput) {
      priceInput.value = parsed.price;
      priceInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (parsed.qty !== null && Number.isFinite(parsed.qty) && qtyInput) {
      qtyInput.value = parsed.qty;
      qtyInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (parsed.unit && unitId) {
      const unitInput = document.getElementById(unitId);
      if (unitInput) {
        unitInput.value = parsed.unit;
        unitInput.dataset.manual = "true";
        unitInput.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    const summary = isKn
      ? `ಗುರುತಿಸಿದ್ದು: "${transcript}" — ಉಳಿಸುವ ಮೊದಲು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ / ತಿದ್ದಿ.`
      : `Heard: "${transcript}" — review or edit the fields before saving.`;
    setStatus(summary);
  };

  recognition.onerror = event => {
    const code = event?.error || "unknown";
    if (code === "network") {
      setStatus(
        isKn
          ? "ಈ ಬಿಲ್ಟ್-ಇನ್ ಪ್ರಿವ್ಯೂ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ (network error). ದಯವಿಟ್ಟು Google Chrome ಅಥವಾ Microsoft Edge ಬ್ರೌಸರ್‌ನಲ್ಲಿ http://localhost:3000 ತೆರೆಯಿರಿ."
          : "Built-in preview tabs block voice recognition (network error). Open http://localhost:3000 in Google Chrome or Microsoft Edge.",
        true
      );
      return;
    }
    setStatus(
      isKn
        ? `ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ದೋಷ: ${code}. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.`
        : `Voice input error: ${code}. Please try again.`,
      true
    );
  };

  recognition.start();
}

// ==========================================
// AUTO DEFAULT VEGETABLE IMAGES (EN / KN)
// ==========================================
const DEFAULT_MIXED_VEG_IMG = "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80";

const VEGETABLE_IMAGE_RULES = [
  { keywords: ["sweet potato", "sweet potatoes", "ಗೆಣಸು", "ರತ್ತಾಳೆ"], url: "https://www.themealdb.com/images/ingredients/Sweet%20Potatoes.png" },
  { keywords: ["spring onion", "spring onions", "green onion", "scallion"], url: "https://www.themealdb.com/images/ingredients/Spring%20Onions.png" },
  { keywords: ["red onion", "red onions"], url: "https://www.themealdb.com/images/ingredients/Red%20Onions.png" },
  { keywords: ["green chilli", "green chili", "green chillies", "ಹಸಿಮೆಣಸಿನಕಾಯಿ"], url: "https://www.themealdb.com/images/ingredients/Green%20Chilli.png" },
  { keywords: ["red chilli", "red chili", "red chillies", "ಒಣಮೆಣಸಿನಕಾಯಿ"], url: "https://www.themealdb.com/images/ingredients/Red%20Chilli.png" },
  { keywords: ["red pepper", "red capsicum", "red bell pepper"], url: "https://www.themealdb.com/images/ingredients/Red%20Pepper.png" },
  { keywords: ["yellow pepper", "yellow capsicum", "yellow bell pepper"], url: "https://www.themealdb.com/images/ingredients/Yellow%20Pepper.png" },
  { keywords: ["green pepper", "capsicum", "bell pepper", "shimla mirch", "ದೊಡ್ಡ ಮೆಣಸಿನಕಾಯಿ", "ಕ್ಯಾಪ್ಸಿಕಂ"], url: "https://www.themealdb.com/images/ingredients/Green%20Pepper.png" },
  { keywords: ["green bean", "green beans", "french beans", "runner beans", "beans", "ಬೀನ್ಸ್"], url: "https://www.themealdb.com/images/ingredients/Green%20Beans.png" },
  { keywords: ["tomato", "tomatoes", "tamatar", "ಟೊಮೇಟೊ", "ಟೊಮೆಟೊ"], url: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80" },
  { keywords: ["potato", "potatoes", "aloo", "ಆಲೂಗಡ್ಡೆ", "ಆಲೂಗೆಡ್ಡೆ"], url: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80" },
  { keywords: ["onion", "onions", "pyaz", "ಈರುಳ್ಳಿ"], url: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&q=80" },
  { keywords: ["carrot", "carrots", "gajar", "ಕ್ಯಾರೆಟ್"], url: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80" },
  { keywords: ["cabbage", "band gobi", "patta gobi", "ಎಲೆಕೋಸು", "ಕೋಸು"], url: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&q=80" },
  { keywords: ["cauliflower", "phool gobi", "gobi", "ಹೂಕೋಸು"], url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Chou-fleur_02.jpg/330px-Chou-fleur_02.jpg" },
  { keywords: ["brinjal", "bringel", "eggplant", "aubergine", "baingan", "ಬದನೆಕಾಯಿ"], url: "https://www.themealdb.com/images/ingredients/Aubergine.png" },
  { keywords: ["okra", "ladies finger", "lady finger", "ladyfinger", "bhindi", "ಬೆಂಡೆಕಾಯಿ"], url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Hong_Kong_Okra_Aug_25_2012.JPG/330px-Hong_Kong_Okra_Aug_25_2012.JPG" },
  { keywords: ["cucumber", "kheera", "ಸೌತೆಕಾಯಿ"], url: "https://www.themealdb.com/images/ingredients/Cucumber.png" },
  { keywords: ["spinach", "palak", "ಸೊಪ್ಪು", "ಪಾಲಕ್"], url: "https://www.themealdb.com/images/ingredients/Spinach.png" },
  { keywords: ["coriander", "cilantro", "dhaniya", "ಕೊತ್ತಂಬರಿ"], url: "https://www.themealdb.com/images/ingredients/Coriander.png" },
  { keywords: ["chilli", "chili", "chillies", "mirchi", "ಮೆಣಸಿನಕಾಯಿ"], url: "https://www.themealdb.com/images/ingredients/Green%20Chilli.png" },
  { keywords: ["radish", "mooli", "ಮೂಲಂಗಿ"], url: "https://www.themealdb.com/images/ingredients/Radish.png" },
  { keywords: ["beetroot", "beet", "chukandar", "ಬೀಟ್ರೂಟ್"], url: "https://www.themealdb.com/images/ingredients/Beetroot.png" },
  { keywords: ["pumpkin", "kaddu", "ಕುಂಬಳಕಾಯಿ"], url: "https://www.themealdb.com/images/ingredients/Pumpkin.png" },
  { keywords: ["ginger", "adrak", "ಶುಂಠಿ"], url: "https://www.themealdb.com/images/ingredients/Ginger.png" },
  { keywords: ["garlic", "lahsun", "ಬೆಳ್ಳುಳ್ಳಿ"], url: "https://www.themealdb.com/images/ingredients/Garlic.png" },
  { keywords: ["lemon", "lemons", "nimbu", "ನಿಂಬೆಹಣ್ಣು", "ನಿಂಬೆ"], url: "https://www.themealdb.com/images/ingredients/Lemon.png" },
  { keywords: ["lime", "limes"], url: "https://www.themealdb.com/images/ingredients/Lime.png" },
  { keywords: ["peas", "pea", "matar", "ಬಟಾಣಿ"], url: "https://www.themealdb.com/images/ingredients/Peas.png" },
  { keywords: ["broccoli", "ಬ್ರೊಕೊಲಿ"], url: "https://www.themealdb.com/images/ingredients/Broccoli.png" },
  { keywords: ["mushroom", "mushrooms", "ಅಣಬೆ"], url: "https://www.themealdb.com/images/ingredients/Mushrooms.png" },
  { keywords: ["sweetcorn", "sweet corn", "corn", "maize", "ಜೋಳ"], url: "https://www.themealdb.com/images/ingredients/Sweetcorn.png" },
  { keywords: ["mint", "pudina", "ಪುದೀನ"], url: "https://www.themealdb.com/images/ingredients/Mint.png" },
  { keywords: ["fenugreek", "methi", "ಮೆಂತ್ಯ"], url: "https://www.themealdb.com/images/ingredients/Fenugreek.png" },
  { keywords: ["lettuce"], url: "https://www.themealdb.com/images/ingredients/Lettuce.png" },
  { keywords: ["celery"], url: "https://www.themealdb.com/images/ingredients/Celery.png" },
  { keywords: ["zucchini", "courgette", "courgettes"], url: "https://www.themealdb.com/images/ingredients/Courgettes.png" },
  { keywords: ["turnip", "turnips"], url: "https://www.themealdb.com/images/ingredients/Turnips.png" },
  { keywords: ["butternut", "squash"], url: "https://www.themealdb.com/images/ingredients/Butternut%20Squash.png" }
];

function getDefaultVegetableImage(vegName) {
  const raw = String(vegName || "").trim().toLowerCase();
  if (!raw) return "";

  for (const rule of VEGETABLE_IMAGE_RULES) {
    for (const kw of rule.keywords) {
      if (/^[a-z0-9\s]+$/i.test(kw)) {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (new RegExp(`(^|\\s|[^a-z0-9])${escaped}(?=\\s|[^a-z0-9]|$)`, "i").test(raw)) {
          return rule.url;
        }
      } else if (raw.includes(kw)) {
        return rule.url;
      }
    }
  }
  return "";
}

function attachAutoVegetableImage({ nameId, imageId, previewId, statusId }) {
  const nameInput = document.getElementById(nameId);
  const imageInput = document.getElementById(imageId);
  const previewEl = previewId ? document.getElementById(previewId) : null;
  const statusEl = statusId ? document.getElementById(statusId) : null;
  if (!nameInput || !imageInput) return { sync() {}, reset() {} };

  const setPreview = url => {
    if (previewEl) previewEl.src = url && url.trim() ? url.trim() : DEFAULT_MIXED_VEG_IMG;
  };

  const setStatus = isAuto => {
    if (!statusEl) return;
    const isKn = getLanguage() === "kn";
    if (isAuto) {
      statusEl.textContent = isKn
        ? "ತರಕಾರಿ ಹೆಸರಿನಿಂದ ಚಿತ್ರ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆಯ್ಕೆಯಾಗಿದೆ"
        : "Image auto-selected from vegetable name";
      statusEl.style.color = "var(--primary)";
    } else {
      statusEl.textContent = isKn
        ? "ಸ್ವಯಂಚಾಲಿತ ಚಿತ್ರದ ಮುನ್ನೋಟ (ಲಿಂಕ್ ಐಚ್ಛಿಕ)"
        : "Auto image preview (optional to paste URL)";
      statusEl.style.color = "var(--text-muted)";
    }
  };

  const sync = (forceIfEmpty = true) => {
    const currentUrl = imageInput.value.trim();
    const canAutoFill = imageInput.dataset.autofilled === "true" || (forceIfEmpty && !currentUrl);
    const matched = getDefaultVegetableImage(nameInput.value);

    if (canAutoFill) {
      if (matched) {
        imageInput.value = matched;
        imageInput.dataset.autofilled = "true";
        setPreview(matched);
        setStatus(true);
      } else if (imageInput.dataset.autofilled === "true") {
        imageInput.value = "";
        imageInput.dataset.autofilled = "";
        setPreview("");
        setStatus(false);
      } else {
        setPreview("");
        setStatus(false);
      }
    } else {
      setPreview(currentUrl);
      setStatus(false);
    }
  };

  const reset = () => {
    imageInput.dataset.autofilled = "";
    setPreview(imageInput.value.trim());
    setStatus(false);
  };

  nameInput.addEventListener("input", () => sync(true));
  imageInput.addEventListener("input", e => {
    if (e && e.isTrusted) {
      imageInput.dataset.autofilled = "";
    }
    setPreview(imageInput.value.trim());
    setStatus(imageInput.dataset.autofilled === "true");
  });

  if (previewEl && !previewEl.dataset.fallbackBound) {
    previewEl.dataset.fallbackBound = "true";
    previewEl.addEventListener("error", () => {
      if (previewEl.src !== DEFAULT_MIXED_VEG_IMG) previewEl.src = DEFAULT_MIXED_VEG_IMG;
    });
  }

  return { sync, reset };
}

// ==========================================
// FLEXIBLE UNITS (kg, Bunch/Kattu, Piece, etc.)
// ==========================================
const UNIT_LABELS = {
  kg: { en: "kg", kn: "ಕೆಜಿ" },
  bunch: { en: "bunch", kn: "ಕಟ್ಟು" },
  piece: { en: "piece", kn: "ಪೀಸ್" },
  dozen: { en: "dozen", kn: "ಡಜನ್" },
  pack: { en: "pack", kn: "ಪ್ಯಾಕ್" },
  "250g": { en: "250g", kn: "250 ಗ್ರಾಂ" },
  "500g": { en: "500g", kn: "500 ಗ್ರಾಂ" }
};

function normalizeUnit(value) {
  const raw = String(value || "").trim().toLowerCase();
  if (!raw) return "kg";
  if (["bunch", "kattu", "katu", "cut to", "cut", "bundle", "ಕಟ್ಟು"].includes(raw)) return "bunch";
  if (["piece", "pieces", "pc", "pcs", "each", "ಪೀಸ್", "ಒಂದು"].includes(raw)) return "piece";
  if (["dozen", "doz", "ಡಜನ್"].includes(raw)) return "dozen";
  if (["pack", "packet", "bag", "ಪ್ಯಾಕ್"].includes(raw)) return "pack";
  if (["250g", "250 g", "250gm"].includes(raw)) return "250g";
  if (["500g", "500 g", "500gm"].includes(raw)) return "500g";
  return UNIT_LABELS[raw] ? raw : "kg";
}

function formatUnit(unit) {
  const key = normalizeUnit(unit);
  const lang = typeof getLanguage === "function" ? getLanguage() : "en";
  return UNIT_LABELS[key] ? UNIT_LABELS[key][lang] : key;
}

const LEAFY_BUNCH_KEYWORDS = [
  "spinach", "palak", "coriander", "cilantro", "dhaniya", "mint", "pudina",
  "fenugreek", "methi", "curry leaf", "curry leaves", "spring onion", "green onion",
  "dill", "sabsige", "amaranth", "soppu", "greens", "leafy",
  "ಪಾಲಕ್", "ಕೊತ್ತಂಬರಿ", "ಪುದೀನ", "ಮೆಂತ್ಯ", "ಸೊಪ್ಪು", "ಕರಿಬೇವು", "ಸಬ್ಬಸಿಗೆ"
];

const HEAD_VEG_KEYWORDS = [
  "cabbage", "cauliflower", "broccoli", "lettuce",
  "ಎಲೆಕೋಸು", "ಕೋಸು", "ಹೂಕೋಸು", "ಬ್ರೊಕೊಲಿ"
];

function inferDefaultUnit(vegName, category) {
  const raw = String(vegName || "").trim().toLowerCase();
  const rawCat = String(category || "").trim().toLowerCase();
  if (raw && LEAFY_BUNCH_KEYWORDS.some(kw => raw.includes(kw))) return "bunch";
  if (rawCat === "leafy greens" && !HEAD_VEG_KEYWORDS.some(kw => raw.includes(kw))) return "bunch";
  return "kg";
}

function attachAutoVegetableUnit({ nameId, unitId, categoryId }) {
  const nameInput = document.getElementById(nameId);
  const unitSelect = document.getElementById(unitId);
  const categorySelect = categoryId ? document.getElementById(categoryId) : null;
  if (!nameInput || !unitSelect) return { reset() {}, syncExisting() {} };

  const sync = () => {
    if (unitSelect.dataset.manual === "true") return;
    unitSelect.value = inferDefaultUnit(nameInput.value, categorySelect ? categorySelect.value : "");
  };

  unitSelect.addEventListener("change", e => {
    if (e && e.isTrusted) unitSelect.dataset.manual = "true";
  });

  nameInput.addEventListener("input", sync);
  if (categorySelect) {
    categorySelect.addEventListener("change", sync);
  }

  return {
    reset() {
      unitSelect.dataset.manual = "";
      unitSelect.value = "kg";
    },
    syncExisting(unitValue) {
      unitSelect.dataset.manual = "true";
      unitSelect.value = normalizeUnit(unitValue);
    }
  };
}

// ==========================================
// SAVED EMAILS / USE ANOTHER EMAIL HELPER
// ==========================================
const RECENT_EMAILS_KEY = "localVeggiesRecentEmails";

function getRecentEmails(role) {
  try {
    const all = JSON.parse(localStorage.getItem(RECENT_EMAILS_KEY) || "{}");
    return Array.isArray(all[role]) ? all[role] : [];
  } catch (e) {
    return [];
  }
}

function saveRecentEmail(role, email) {
  const clean = String(email || "").trim().toLowerCase();
  if (!role || !clean) return;
  try {
    const all = JSON.parse(localStorage.getItem(RECENT_EMAILS_KEY) || "{}");
    const list = Array.isArray(all[role]) ? all[role] : [];
    const next = [clean, ...list.filter(item => item !== clean)].slice(0, 6);
    all[role] = next;
    localStorage.setItem(RECENT_EMAILS_KEY, JSON.stringify(all));
  } catch (e) {}
}

function renderEmailSwitcher({ containerId, emailId, passwordId, role }) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const saved = getRecentEmails(role);
  const emailInput = document.getElementById(emailId);
  const passInput = document.getElementById(passwordId);

  container.innerHTML = "";

  if (saved.length > 0) {
    const label = document.createElement("div");
    label.style.cssText = "font-size:12px; color:var(--text-muted); margin-bottom:6px;";
    label.textContent = "Saved Emails:";
    container.appendChild(label);

    const chips = document.createElement("div");
    chips.style.cssText = "display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;";
    saved.forEach(addr => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "btn btn-sm btn-secondary";
      chip.style.cssText = "font-size:12px; padding:4px 10px;";
      chip.textContent = addr;
      chip.addEventListener("click", () => {
        if (emailInput) emailInput.value = addr;
        if (passInput) {
          passInput.value = "";
          passInput.focus();
        }
      });
      chips.appendChild(chip);
    });
    container.appendChild(chips);
  }

  const otherBtn = document.createElement("button");
  otherBtn.type = "button";
  otherBtn.className = "btn btn-sm btn-secondary";
  otherBtn.style.cssText = "width:100%;";
  otherBtn.textContent = "➕ Use Another Email";
  otherBtn.addEventListener("click", () => {
    if (emailInput) {
      emailInput.value = "";
      emailInput.focus();
    }
    if (passInput) passInput.value = "";
  });
  container.appendChild(otherBtn);
}

function initNavigation(activePageKey) {
  window._lvActivePageKey = activePageKey;
  const container = document.getElementById("header-nav-container");
  if (!container) return;

  const user = getCurrentUser();
  const langSwitcher = renderLangSwitcherHTML();

  // 1. Top Auth Bar HTML
  let authBarHTML = "";
  if (!user) {
    authBarHTML = `
      <div class="auth-bar">
        <span>👋 Welcome to Local Veggies</span>
        <div class="auth-bar-actions">
          ${langSwitcher}
          <a href="customer-auth.html" class="auth-pill">🛒 Customer Login / Register</a>
          <a href="vendor-auth.html" class="auth-pill vendor-pill">👨‍🌾 Vendor Portal</a>
        </div>
      </div>
    `;
  } else if (user.role === "vendor") {
    authBarHTML = `
      <div class="auth-bar">
        <span class="auth-bar-user">
          👨‍🌾 <strong>${escapeHTML(user.shopName || user.name)}</strong> (${escapeHTML(user.name)}) • <span class="badge badge-vendor">Vendor</span>
        </span>
        <div class="auth-bar-actions">
          ${langSwitcher}
          <a href="vendor-dashboard.html" class="auth-pill">Dashboard</a>
          <button onclick="logoutUser()" class="btn btn-sm btn-danger" style="border-radius:16px;">Log Out</button>
        </div>
      </div>
    `;
  } else {
    authBarHTML = `
      <div class="auth-bar">
        <span class="auth-bar-user">
          🛒 <strong>${escapeHTML(user.name)}</strong> • <span class="badge badge-customer">Customer</span>
        </span>
        <div class="auth-bar-actions">
          ${langSwitcher}
          <a href="customer-dashboard.html" class="auth-pill">My Account</a>
          <button onclick="logoutUser()" class="btn btn-sm btn-danger" style="border-radius:16px;">Log Out</button>
        </div>
      </div>
    `;
  }

  // 2. Main Navigation Links
  const navLinks = [
    { key: "home", label: "🏠 Home", url: user ? "home.html" : "index.html" },
    { key: "vegetables", label: "🥕 Available Vegetables", url: "vegetables.html" }
  ];

  if (!user) {
    navLinks.push(
      { key: "customer-auth", label: "🛒 Customer Access", url: "customer-auth.html" },
      { key: "vendor-auth", label: "👨‍🌾 Vendor Access", url: "vendor-auth.html" },
      { key: "enquiries", label: "📩 Enquiries", url: "enquiries.html" },
      { key: "sales", label: "📊 Sales Dashboard", url: "sales-dashboard.html" }
    );
  } else if (user.role === "vendor") {
    navLinks.push(
      { key: "vendor-dashboard", label: "📋 Vendor Dashboard", url: "vendor-dashboard.html" },
      { key: "enquiries", label: "📩 Customer Enquiries", url: "enquiries.html" },
      { key: "sales", label: "📊 Sales Dashboard", url: "sales-dashboard.html" }
    );
  } else if (user.role === "customer") {
    navLinks.push(
      { key: "customer-dashboard", label: "👤 Customer Dashboard", url: "customer-dashboard.html" },
      { key: "enquiries", label: "📩 My Enquiries", url: "enquiries.html" },
      { key: "sales", label: "📊 Market Overview", url: "sales-dashboard.html" }
    );
  }

  const linksHTML = navLinks.map(l =>
    `<a href="${l.url}" class="${l.key === activePageKey ? 'active' : ''}">${l.label}</a>`
  ).join("");

  container.innerHTML = `
    <header>
      <h1>🌱 Local Veggies</h1>
      <p>Fresh Produce Direct from Local Vendors & Farmers</p>
    </header>
    ${authBarHTML}
    <nav>
      ${linksHTML}
    </nav>
  `;

  applyPageTranslations(getLanguage());
}

// ==========================================
// PASSWORD VISIBILITY TOGGLE (OPEN / CLOSE)
// ==========================================
const EYE_OPEN_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
const EYE_CLOSED_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A10.94 10.94 0 0 1 12 5c7 0 11 7 11 7a21.8 21.8 0 0 1-2.16 3.19"></path><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';

function attachPasswordToggles() {
  document.querySelectorAll('input[type="password"]').forEach(input => {
    if (input.dataset.pwToggleAttached === "true") return;
    input.dataset.pwToggleAttached = "true";

    const wrapper = document.createElement("div");
    wrapper.style.cssText = "position:relative; display:flex; align-items:center; width:100%;";
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);
    input.style.paddingRight = "40px";
    input.style.width = "100%";

    const btn = document.createElement("button");
    btn.type = "button";
    const initLabel = getLanguage() === "kn" ? "ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ" : "Show password";
    btn.setAttribute("aria-label", initLabel);
    btn.setAttribute("title", initLabel);
    btn.style.cssText = "position:absolute; right:8px; top:50%; transform:translateY(-50%); background:transparent !important; border:none; padding:4px; margin:0; cursor:pointer; color:var(--text-muted); display:inline-flex; align-items:center; justify-content:center; width:auto; box-shadow:none;";
    btn.innerHTML = EYE_OPEN_SVG;

    btn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      const isKn = getLanguage() === "kn";
      const label = isKn
        ? (show ? "ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ" : "ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ")
        : (show ? "Hide password" : "Show password");
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.innerHTML = show ? EYE_CLOSED_SVG : EYE_OPEN_SVG;
      input.focus();
    });

    wrapper.appendChild(btn);
  });
}

// ==========================================
// FORGOT PASSWORD HELPER (BELOW LOGIN)
// ==========================================
function attachForgotPassword({ loginFormId, submitBtnSelector, emailId, passwordId, getRole, showAlert }) {
  const loginForm = document.getElementById(loginFormId);
  if (!loginForm || document.getElementById(loginFormId + "_forgotLink")) return;

  const anchor = loginForm.querySelector(submitBtnSelector || 'button[type="submit"]');
  if (!anchor) return;

  const linkWrap = document.createElement("div");
  linkWrap.style.cssText = "text-align:center; margin-top:8px;";
  const link = document.createElement("button");
  link.id = loginFormId + "_forgotLink";
  link.type = "button";
  link.style.cssText = "background:transparent !important; border:none; padding:2px 6px; margin:0; color:var(--primary); font-size:13px; font-weight:bold; cursor:pointer; text-decoration:underline; box-shadow:none; width:auto;";
  link.textContent = "Forgot Password?";
  linkWrap.appendChild(link);
  anchor.insertAdjacentElement("afterend", linkWrap);

  const panel = document.createElement("div");
  panel.id = loginFormId + "_resetPanel";
  panel.style.cssText = "display:none; margin-top:12px; padding:14px; border:1px solid var(--border-card); border-radius:8px; background:#fbfdfa;";
  panel.innerHTML = `
    <h4 style="margin:0 0 4px 0; color:var(--primary);">Reset Password</h4>
    <p style="margin:0 0 10px 0; font-size:12px; color:var(--text-muted);">Enter your registered email and choose a new password.</p>
    <div class="form-group">
      <label>Email Address *</label>
      <input type="email" id="${loginFormId}_resetEmail" placeholder="name@example.com">
    </div>
    <div class="form-group">
      <label>New Password *</label>
      <input type="password" id="${loginFormId}_resetNewPass" placeholder="At least 4 characters">
    </div>
    <div class="form-group">
      <label>Confirm New Password *</label>
      <input type="password" id="${loginFormId}_resetConfirmPass" placeholder="Re-enter password">
    </div>
    <div style="display:flex; gap:8px;">
      <button type="button" class="btn btn-sm" style="flex:1;" id="${loginFormId}_resetSubmitBtn">Reset Password</button>
      <button type="button" class="btn btn-sm btn-secondary" id="${loginFormId}_resetCancelBtn">Back to Log In</button>
    </div>
  `;
  loginForm.insertAdjacentElement("afterend", panel);

  attachPasswordToggles();

  const togglePanel = open => {
    if (open) {
      const loginEmailVal = (document.getElementById(emailId)?.value || "").trim();
      const resetEmailInput = document.getElementById(loginFormId + "_resetEmail");
      if (resetEmailInput && loginEmailVal) resetEmailInput.value = loginEmailVal;
      document.getElementById(loginFormId + "_resetNewPass").value = "";
      document.getElementById(loginFormId + "_resetConfirmPass").value = "";
      loginForm.style.display = "none";
      panel.style.display = "block";
      if (getLanguage() === "kn") applyPageTranslations("kn");
      resetEmailInput?.focus();
    } else {
      panel.style.display = "none";
      loginForm.style.display = "block";
    }
  };

  link.addEventListener("click", () => togglePanel(true));
  document.getElementById(loginFormId + "_resetCancelBtn").addEventListener("click", () => togglePanel(false));

  document.getElementById(loginFormId + "_resetSubmitBtn").addEventListener("click", async () => {
    const email = (document.getElementById(loginFormId + "_resetEmail").value || "").trim();
    const newPassword = document.getElementById(loginFormId + "_resetNewPass").value;
    const confirmPassword = document.getElementById(loginFormId + "_resetConfirmPass").value;
    const role = typeof getRole === "function" ? getRole() : "vendor";

    if (!email || !newPassword) {
      showAlert?.("Email and new password are required.", "error");
      return;
    }
    if (newPassword.length < 4) {
      showAlert?.("Password must be at least 4 characters long.", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      showAlert?.("Passwords do not match.", "error");
      return;
    }

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword, role })
      });
      const data = await res.json();
      if (!res.ok) {
        showAlert?.(data.error || "Unable to reset password.", "error");
        return;
      }
      const loginEmailEl = document.getElementById(emailId);
      const loginPassEl = document.getElementById(passwordId);
      if (loginEmailEl) loginEmailEl.value = email;
      if (loginPassEl) loginPassEl.value = "";
      togglePanel(false);
      showAlert?.(data.message || "Password updated successfully! You can now log in.", "success");
      loginPassEl?.focus();
    } catch (err) {
      showAlert?.("Unable to connect to server.", "error");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  attachPasswordToggles();
  applyPageTranslations(getLanguage());
});
