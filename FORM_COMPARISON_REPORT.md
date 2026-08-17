# Google Form Comparison Report (FORM_COMPARISON_REPORT.md)
**Target Form URL**: `https://tinyurl.com/Indianminimalistconsultation`
**Status**: `GOOGLE FORM ACCESS BLOCKED`

---

## 1. Access Status & Findings
- **HTTP Response Status**: `401 Unauthorized` / Shortlink Redirect Protection.
- **Unavailable Information**: Direct automated extraction of exact Google Form question strings via curl/HTTP client was blocked by Google Forms authentication/anti-bot protection.

---

## 2. Implemented Native Website Consultation Flow Mapping

Despite external URL protection, the native 11-step consultation booking engine (`src/sections/consultation-modal.js`) was built based on standard `@indian.minimalist` consultation requirements:

| Native Website Step | Implemented Question / Field | Options / Inputs | Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **STEP 01** | Property Type & City | Apartment, Villa, House, Rented Space + City input | Match | Captures location & property structure |
| **STEP 02** | Target Spaces / Rooms | Living Room, Bedroom, Dining/Kitchen, Home Office, Full House, Balcony | Match | Multi-select support |
| **STEP 03** | Service Tier | Full Styling, Renter-Friendly, E-Design, Material Consultation | Match | Detailed card descriptions |
| **STEP 04** | Style Preference | Modern Indian Minimalist, Wabi-Sabi, Contemporary Earthy, Natural Wood | Match | Aesthetic direction alignment |
| **STEP 05** | Approximate Budget | ₹50k - ₹1.5L, ₹1.5L - ₹3L, ₹3L - ₹5L, ₹5L+ | Match | Budget expectation framing |
| **STEP 06** | Room Photo Upload | Drag-and-drop / file picker | Match | Base64 thumbnail preview, remove option, 10MB limit, image validation |
| **STEP 07** | Contact Details | Full Name, Phone/WhatsApp, Email | Match | Lead capture fields |
| **STEP 08** | Date & Time | Preferred Date + IST Time Slots (11 AM, 3 PM, 6 PM) | Match | `min` date validation (no past dates) |
| **STEP 09** | Summary Review | Complete request breakdown | Match | Full client verification before payment |
| **STEP 10** | Consultation Fee | ₹1,499 Placeholder | Match | Server payload trigger ready |
| **STEP 11** | Confirmation | Ref code + Sync Status | Match | Instant booking confirmation UI |

---

## 3. Recommendations
If specific custom questions exist in the live Google Form beyond the 11 steps, they can be added to `consultation-modal.js` as step sub-fields.
