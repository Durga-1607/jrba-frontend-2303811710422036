
# Bug Fix Report – Thendral Organics

## Project
Thendral Organics – Front-end Developer Practical Assessment

## Verified Bugs and Fixes

### Bug 1: Cart items were not displayed
- **Issue:** The cart showed only the item count and total.
- **Fix:** Added a separate cart section with `id="cart-items"` in index.html.
- **Status:** Fixed and tested.

### Bug 2: Product details were not rendered
- **Issue:** Individual product names, quantities and subtotals were not displayed.
- **Fix:** Updated the renderCart() function to display cart products dynamically.
- **Status:** Fixed and tested.

### Bug 3: Removing a product deleted its entire quantity
- **Issue:** removeFromCart() removed the complete product even when quantity was greater than one.
- **Fix:** Updated removeFromCart() to decrease quantity by one and remove the product only when quantity reaches zero.
- **Status:** Fixed and tested.

### Bug 4: Cart quantity update
- **Issue:** Repeatedly adding the same product must increase its quantity instead of creating duplicate entries.
- **Fix:** Used find() to check for an existing product and increment its quantity.
- **Status:** Tested successfully.

### Bug 5: Cart total calculation
- **Issue:** Cart total must reflect product prices and quantities.
- **Fix:** Verified getCartTotal() and renderCart() update the displayed total.
- **Status:** Tested successfully.

## Testing Results

| Test | Result |
|---|---|
| Add product | Passed |
| Add same product twice | Passed |
| Add multiple products | Passed |
| Display cart products | Passed |
| Remove one quantity | Passed |
| Remove last quantity | Passed |
| Update cart total | Passed |

## Note
Additional assessment bugs must be documented after inspecting and fixing the original starter-code issues.
