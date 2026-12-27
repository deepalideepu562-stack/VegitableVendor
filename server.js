const express = require("express");
const path = require("path");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { isSupabaseConfigured, assertSupabaseConfigured } = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ==========================================
// DATABASE ROW MAPPERS (snake_case -> camelCase)
// ==========================================

function escapeLike(value) {
    return String(value).replace(/[\\%_]/g, "\\$&");
}

const VALID_UNITS = ["kg", "bunch", "piece", "dozen", "pack", "250g", "500g"];
const unitColumnState = {
    products: true,
    order_items: true
};

function normalizeUnit(value) {
    const raw = String(value || "").trim().toLowerCase();
    if (!raw) return "kg";
    if (["bunch", "kattu", "katu", "cut to", "cut", "bundle", "ಕಟ್ಟು"].includes(raw)) return "bunch";
    if (["piece", "pieces", "pc", "pcs", "each", "ಪೀಸ್", "ಒಂದು"].includes(raw)) return "piece";
    if (["dozen", "doz", "ಡಜನ್"].includes(raw)) return "dozen";
    if (["pack", "packet", "bag", "ಪ್ಯಾಕ್"].includes(raw)) return "pack";
    if (["250g", "250 g", "250gm", "quarter", "ಕಾಲು"].includes(raw)) return "250g";
    if (["500g", "500 g", "500gm", "half kg", "ಅರ್ಧ"].includes(raw)) return "500g";
    if (["kg", "kgs", "kilo", "kilogram", "ಕೆಜಿ"].includes(raw)) return "kg";
    return VALID_UNITS.includes(raw) ? raw : "kg";
}

function isMissingUnitColumnError(error) {
    if (!error) return false;
    const msg = `${error.message || ""} ${error.details || ""}`.toLowerCase();
    return msg.includes("unit") && (msg.includes("column") || msg.includes("schema cache"));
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

function inferDefaultUnit(name, category) {
    const rawName = String(name || "").trim().toLowerCase();
    const rawCat = String(category || "").trim().toLowerCase();
    if (rawName && LEAFY_BUNCH_KEYWORDS.some(kw => rawName.includes(kw))) {
        return "bunch";
    }
    if (rawCat === "leafy greens" && !HEAD_VEG_KEYWORDS.some(kw => rawName.includes(kw))) {
        return "bunch";
    }
    return "kg";
}

function resolveProductUnit(row) {
    if (row && row.unit !== undefined && row.unit !== null && String(row.unit).trim() !== "") {
        return normalizeUnit(row.unit);
    }
    return inferDefaultUnit(row?.name, row?.category);
}

function mapProduct(row) {
    return {
        id: Number(row.id),
        name: row.name,
        price: Number(row.price),
        qty: Number(row.qty),
        vendor: row.vendor,
        sold: Number(row.sold || 0),
        category: row.category || "Vegetables",
        image: row.image || "",
        unit: resolveProductUnit(row),
        addedDate: row.added_date || new Date(Number(row.id) || Date.now()).toISOString(),
        expiryDate: row.expiry_date || null
    };
}

function mapEnquiry(row) {
    return {
        id: Number(row.id),
        name: row.name,
        product: row.product,
        vendor: row.vendor,
        qty: Number(row.qty),
        message: row.message || "",
        status: row.status || "Pending",
        reply: row.reply || "",
        replyDate: row.reply_date || null,
        date: row.date || new Date().toISOString()
    };
}

function mapOrderItem(row) {
    return {
        productId: row.product_id !== null && row.product_id !== undefined ? Number(row.product_id) : null,
        name: row.name,
        price: Number(row.price),
        qty: Number(row.qty),
        vendor: row.vendor,
        category: row.category || "Vegetables",
        image: row.image || "",
        unit: normalizeUnit(row.unit),
        itemTotal: Number(row.item_total)
    };
}

function mapOrder(row) {
    const items = Array.isArray(row.order_items)
        ? row.order_items.map(mapOrderItem)
        : Array.isArray(row.items)
        ? row.items
        : [];

    return {
        id: Number(row.id),
        orderNumber: row.order_number,
        customerName: row.customer_name,
        customerEmail: row.customer_email || "",
        customerPhone: row.customer_phone || "",
        fulfillmentType: row.fulfillment_type,
        deliveryAddress: row.delivery_address,
        items,
        itemsSubtotal: Number(row.items_subtotal),
        deliveryFee: Number(row.delivery_fee || 0),
        totalAmount: Number(row.total_amount),
        status: row.status,
        notes: row.notes || "",
        createdAt: row.created_at
    };
}

function mapSafeUser(row) {
    return {
        id: Number(row.id),
        role: row.role,
        name: row.name,
        email: row.email,
        shopName: row.shop_name || undefined,
        phone: row.phone || ""
    };
}

function handleSupabaseError(error) {
    const err = new Error(error.message || "Database error.");
    err.status = 500;
    return err;
}

// Backend Health Check
app.get("/api/health", (req, res) => {
    res.json({
        message: "Local Veggies backend is running",
        database: isSupabaseConfigured ? "supabase" : "unconfigured"
    });
});

// ==========================================
// AUTHENTICATION ENDPOINTS (BCRYPT)
// ==========================================

// Register Customer or Vendor
app.post("/api/auth/register", async (req, res) => {
    const { role, name, email, password, shopName, phone } = req.body;

    if (!role || !["customer", "vendor"].includes(role)) {
        return res.status(400).json({ error: "Invalid role. Role must be 'customer' or 'vendor'." });
    }

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Name, email, and password are required." });
    }

    if (String(password).length < 4) {
        return res.status(400).json({ error: "Password must be at least 4 characters long." });
    }

    const supabase = assertSupabaseConfigured();
    const normalizedEmail = String(email).trim().toLowerCase();
    const finalShopName = role === "vendor" ? (shopName ? String(shopName).trim() : String(name).trim()) : null;

    const { data: existingUser, error: lookupError } = await supabase
        .from("users")
        .select("id")
        .ilike("email", escapeLike(normalizedEmail))
        .maybeSingle();

    if (lookupError) throw handleSupabaseError(lookupError);
    if (existingUser) {
        return res.status(400).json({ error: "An account with this email already exists. Please log in." });
    }

    const hashedPassword = bcrypt.hashSync(String(password), 10);

    const { data: created, error: insertError } = await supabase
        .from("users")
        .insert({
            role,
            name: String(name).trim(),
            email: normalizedEmail,
            password: hashedPassword,
            phone: String(phone || "").trim(),
            shop_name: finalShopName
        })
        .select("id, role, name, email, shop_name, phone")
        .single();

    if (insertError) {
        if (insertError.code === "23505") {
            return res.status(400).json({ error: "An account with this email already exists. Please log in." });
        }
        throw handleSupabaseError(insertError);
    }

    res.status(201).json({
        message: `${role === "vendor" ? "Vendor" : "Customer"} registered successfully!`,
        user: mapSafeUser(created)
    });
});

// Login for Customer or Vendor
app.post("/api/auth/login", async (req, res) => {
    const { email, password, role } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required." });
    }

    const supabase = assertSupabaseConfigured();
    const normalizedEmail = String(email).trim().toLowerCase();

    const { data: user, error: lookupError } = await supabase
        .from("users")
        .select("id, role, name, email, password, shop_name, phone")
        .ilike("email", escapeLike(normalizedEmail))
        .maybeSingle();

    if (lookupError) throw handleSupabaseError(lookupError);
    if (!user) {
        return res.status(401).json({ error: "Invalid email or password." });
    }

    let isMatch = false;
    try {
        if (user.password.startsWith("$2a$") || user.password.startsWith("$2b$")) {
            isMatch = bcrypt.compareSync(String(password), user.password);
        } else {
            const sha256 = crypto.createHash("sha256").update(String(password)).digest("hex");
            if (user.password === sha256 || user.password === password) {
                isMatch = true;
                const upgradedHash = bcrypt.hashSync(String(password), 10);
                await supabase
                    .from("users")
                    .update({ password: upgradedHash })
                    .eq("id", user.id);
            }
        }
    } catch (e) {
        isMatch = false;
    }

    if (!isMatch) {
        return res.status(401).json({ error: "Invalid email or password." });
    }

    if (role && user.role !== role) {
        const targetPortal = user.role === "vendor" ? "Vendor Portal" : "Customer Portal";
        return res.status(403).json({
            error: `This account is registered as a ${user.role}. Please log in via the ${targetPortal}.`
        });
    }

    res.json({
        message: "Login successful!",
        user: mapSafeUser(user)
    });
});

// Reset password (strictly scoped by role)
app.post("/api/auth/reset-password", async (req, res) => {
    const { email, newPassword, role } = req.body;

    if (!email || !newPassword) {
        return res.status(400).json({ error: "Email and new password are required." });
    }

    if (String(newPassword).length < 4) {
        return res.status(400).json({ error: "Password must be at least 4 characters long." });
    }

    if (!role || !["customer", "vendor"].includes(role)) {
        return res.status(400).json({ error: "Invalid role. Role must be 'customer' or 'vendor'." });
    }

    const supabase = assertSupabaseConfigured();
    const normalizedEmail = String(email).trim().toLowerCase();

    const { data: user, error: lookupError } = await supabase
        .from("users")
        .select("id, role, email")
        .ilike("email", escapeLike(normalizedEmail))
        .maybeSingle();

    if (lookupError) throw handleSupabaseError(lookupError);
    if (!user) {
        return res.status(404).json({ error: "No account found with this email." });
    }

    if (user.role !== role) {
        const targetPortal = user.role === "vendor" ? "Vendor Portal" : "Customer Portal";
        return res.status(403).json({
            error: `This account is registered as a ${user.role}. Please reset password via the ${targetPortal}.`
        });
    }

    const hashedPassword = bcrypt.hashSync(String(newPassword), 10);
    const { error: updateError } = await supabase
        .from("users")
        .update({ password: hashedPassword })
        .eq("id", user.id);

    if (updateError) throw handleSupabaseError(updateError);

    res.json({ message: "Password updated successfully! You can now log in." });
});

// ==========================================
// PRODUCT & UNSOLD / EXPIRY ALERT ENDPOINTS
// ==========================================

// Get and search vegetables (supports ?search=, ?vendor=, ?category=)
app.get("/api/products", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const search = String(req.query.search || "").trim().toLowerCase();
    const vendor = String(req.query.vendor || "").trim();
    const category = String(req.query.category || "").trim();

    let query = supabase.from("products").select("*").order("id", { ascending: true });

    if (vendor) {
        query = query.ilike("vendor", escapeLike(vendor));
    }

    if (category && category.toLowerCase() !== "all") {
        query = query.ilike("category", escapeLike(category));
    }

    const { data, error } = await query;
    if (error) throw handleSupabaseError(error);

    let products = (data || []).map(mapProduct);

    if (search) {
        products = products.filter(
            product =>
                product.name.toLowerCase().includes(search) ||
                product.vendor.toLowerCase().includes(search) ||
                (product.category || "").toLowerCase().includes(search)
        );
    }

    res.json(products);
});

// Unsold & Expiry Alert Endpoint
app.get("/api/products/alerts", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const vendor = String(req.query.vendor || "").trim();
    const now = new Date();

    let query = supabase.from("products").select("*");
    if (vendor) {
        query = query.ilike("vendor", escapeLike(vendor));
    }

    const { data, error } = await query;
    if (error) throw handleSupabaseError(error);

    const products = (data || []).map(mapProduct);
    const alerts = [];

    for (const p of products) {
        const added = p.addedDate ? new Date(p.addedDate) : new Date(p.id);
        const daysUnsold = Math.floor((now - added) / (1000 * 60 * 60 * 24));

        // 1. Unsold Alert: listed >= 2 days ago and still has stock remaining
        if (daysUnsold >= 2 && p.qty > 0) {
            alerts.push({
                type: "unsold",
                severity: daysUnsold >= 4 ? "danger" : "warning",
                productId: p.id,
                productName: p.name,
                vendor: p.vendor,
                daysUnsold,
                availableQty: p.qty,
                soldQty: p.sold || 0,
                price: p.price,
                category: p.category || "Vegetables",
                image: p.image || "",
                unit: p.unit || "kg",
                addedDate: added.toISOString(),
                message: `${p.name} has remained unsold for ${daysUnsold} day${daysUnsold === 1 ? "" : "s"} (${p.qty} ${p.unit || "kg"} remaining).`
            });
        }

        // 2. Expiry Alerts (if expiryDate entered and stock > 0)
        if (p.expiryDate && p.qty > 0) {
            const expiry = new Date(p.expiryDate + "T23:59:59");
            const diffHours = (expiry - now) / (1000 * 60 * 60);
            const diffDays = Math.ceil(diffHours / 24);

            if (diffHours < 0) {
                alerts.push({
                    type: "expired",
                    severity: "danger",
                    productId: p.id,
                    productName: p.name,
                    vendor: p.vendor,
                    expiryDate: p.expiryDate,
                    availableQty: p.qty,
                    price: p.price,
                    category: p.category || "Vegetables",
                    image: p.image || "",
                    unit: p.unit || "kg",
                    message: `${p.name} has passed its expiry date (${p.expiryDate}) with ${p.qty} ${p.unit || "kg"} remaining!`
                });
            } else if (diffDays <= 2) {
                alerts.push({
                    type: "expiring_soon",
                    severity: "warning",
                    productId: p.id,
                    productName: p.name,
                    vendor: p.vendor,
                    daysUntilExpiry: diffDays,
                    expiryDate: p.expiryDate,
                    availableQty: p.qty,
                    price: p.price,
                    category: p.category || "Vegetables",
                    image: p.image || "",
                    unit: p.unit || "kg",
                    message: `${p.name} is expiring soon (${diffDays === 0 ? "today" : "in " + diffDays + " day(s)"} on ${p.expiryDate}).`
                });
            }
        }
    }

    res.json(alerts);
});

// Add a new vegetable
app.post("/api/products", async (req, res) => {
    const { name, price, qty, vendor, expiryDate, addedDate, category, image, unit } = req.body;

    if (
        !name ||
        !vendor ||
        price === undefined ||
        qty === undefined ||
        !Number.isFinite(Number(price)) ||
        !Number.isFinite(Number(qty)) ||
        Number(price) < 0 ||
        Number(qty) < 0
    ) {
        return res.status(400).json({
            error: "Enter a valid vegetable name, vendor, price, and quantity."
        });
    }

    const supabase = assertSupabaseConfigured();
    const finalCategory = category ? String(category).trim() : "Vegetables";
    const normalizedUnit = unit ? normalizeUnit(unit) : inferDefaultUnit(name, finalCategory);
    const payload = {
        name: String(name).trim(),
        price: Number(price),
        qty: Number(qty),
        vendor: String(vendor).trim(),
        sold: 0,
        category: finalCategory,
        image: image ? String(image).trim() : "",
        added_date: addedDate ? new Date(addedDate).toISOString() : new Date().toISOString(),
        expiry_date: expiryDate ? String(expiryDate).trim() : null
    };
    if (unitColumnState.products) payload.unit = normalizedUnit;

    let { data, error } = await supabase
        .from("products")
        .insert(payload)
        .select("*")
        .single();

    if (error && isMissingUnitColumnError(error) && unitColumnState.products) {
        unitColumnState.products = false;
        console.warn("Note: 'products.unit' column not found in Supabase yet. Run ALTER TABLE from supabase/schema.sql to persist units.");
        delete payload.unit;
        ({ data, error } = await supabase
            .from("products")
            .insert(payload)
            .select("*")
            .single());
    }

    if (error) throw handleSupabaseError(error);
    res.status(201).json(mapProduct(data));
});

// Update vegetable information (name, price, qty, category, image, expiryDate, sold)
app.put("/api/products/:id", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const productId = Number(req.params.id);

    const { data: existing, error: lookupError } = await supabase
        .from("products")
        .select("*")
        .eq("id", productId)
        .maybeSingle();

    if (lookupError) throw handleSupabaseError(lookupError);
    if (!existing) {
        return res.status(404).json({ error: "Vegetable not found." });
    }

    // Ownership check: Ensure requesting vendor owns this vegetable
    const requestingVendor = String(req.body.vendorAuth || req.query.vendor || "").trim().toLowerCase();
    if (requestingVendor && existing.vendor.toLowerCase() !== requestingVendor) {
        return res.status(403).json({
            error: "Access denied: You can only edit your own vegetables."
        });
    }

    const { name, price, qty, sold, expiryDate, addedDate, category, image, unit } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = String(name).trim();
    if (category !== undefined) updates.category = String(category).trim();
    if (image !== undefined) updates.image = String(image).trim();
    if (unit !== undefined && unitColumnState.products) updates.unit = normalizeUnit(unit);
    if (expiryDate !== undefined) updates.expiry_date = expiryDate ? String(expiryDate).trim() : null;
    if (addedDate !== undefined) updates.added_date = new Date(addedDate).toISOString();

    if (price !== undefined) {
        const val = Number(price);
        if (!Number.isFinite(val) || val < 0) {
            return res.status(400).json({ error: "Price must be a non-negative number." });
        }
        updates.price = val;
    }

    if (qty !== undefined) {
        const val = Number(qty);
        if (!Number.isFinite(val) || val < 0) {
            return res.status(400).json({ error: "Quantity must be a non-negative number." });
        }
        updates.qty = val;
    }

    if (sold !== undefined) {
        const val = Number(sold);
        if (!Number.isFinite(val) || val < 0) {
            return res.status(400).json({ error: "Sold must be a non-negative number." });
        }
        updates.sold = val;
    }

    if (Object.keys(updates).length === 0) {
        return res.json({ message: "Vegetable updated successfully!", product: mapProduct(existing) });
    }

    let { data: updated, error: updateError } = await supabase
        .from("products")
        .update(updates)
        .eq("id", productId)
        .select("*")
        .single();

    if (updateError && isMissingUnitColumnError(updateError) && unitColumnState.products) {
        unitColumnState.products = false;
        console.warn("Note: 'products.unit' column not found in Supabase yet. Run ALTER TABLE from supabase/schema.sql to persist units.");
        delete updates.unit;
        if (Object.keys(updates).length === 0) {
            return res.json({ message: "Vegetable updated successfully!", product: mapProduct(existing) });
        }
        ({ data: updated, error: updateError } = await supabase
            .from("products")
            .update(updates)
            .eq("id", productId)
            .select("*")
            .single());
    }

    if (updateError) throw handleSupabaseError(updateError);
    res.json({ message: "Vegetable updated successfully!", product: mapProduct(updated) });
});

// Mark vegetable as sold (deducts from qty and increments sold)
app.post("/api/products/:id/mark-sold", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const productId = Number(req.params.id);

    const { data: existing, error: lookupError } = await supabase
        .from("products")
        .select("*")
        .eq("id", productId)
        .maybeSingle();

    if (lookupError) throw handleSupabaseError(lookupError);
    if (!existing) {
        return res.status(404).json({ error: "Vegetable not found." });
    }

    const requestingVendor = String(req.body.vendorAuth || req.query.vendor || "").trim().toLowerCase();
    if (requestingVendor && existing.vendor.toLowerCase() !== requestingVendor) {
        return res.status(403).json({ error: "Access denied: You can only update your own vegetables." });
    }

    const currentQty = Number(existing.qty);
    const currentSold = Number(existing.sold || 0);
    const sellQty = req.body.soldAmount !== undefined ? Number(req.body.soldAmount) : currentQty;

    if (!Number.isFinite(sellQty) || sellQty <= 0) {
        return res.status(400).json({ error: "Please enter a valid sold quantity greater than 0." });
    }

    const prodUnit = resolveProductUnit(existing);
    const newQty = Math.max(0, currentQty - sellQty);
    const newSold = currentSold + sellQty;

    const { data: updated, error: updateError } = await supabase
        .from("products")
        .update({
            qty: newQty,
            sold: newSold
        })
        .eq("id", productId)
        .select("*")
        .maybeSingle();

    if (updateError) throw handleSupabaseError(updateError);
    if (!updated) {
        return res.status(409).json({
            error: "Stock changed while updating. Please refresh and try again."
        });
    }

    res.json({
        message: `Successfully marked ${sellQty} ${prodUnit} of ${updated.name} as sold!`,
        product: mapProduct(updated)
    });
});

// Delete a vegetable
app.delete("/api/products/:id", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const productId = Number(req.params.id);

    const { data: existing, error: lookupError } = await supabase
        .from("products")
        .select("id, vendor")
        .eq("id", productId)
        .maybeSingle();

    if (lookupError) throw handleSupabaseError(lookupError);
    if (!existing) {
        return res.status(404).json({ error: "Vegetable not found." });
    }

    const requestingVendor = String(req.body.vendorAuth || req.query.vendor || "").trim().toLowerCase();
    if (requestingVendor && existing.vendor.toLowerCase() !== requestingVendor) {
        return res.status(403).json({
            error: "Access denied: You can only delete your own vegetables."
        });
    }

    const { error: deleteError } = await supabase
        .from("products")
        .delete()
        .eq("id", productId);

    if (deleteError) throw handleSupabaseError(deleteError);
    res.json({ message: "Vegetable deleted successfully." });
});

// ==========================================
// ENQUIRY ENDPOINTS
// ==========================================

// View customer enquiries (strictly scoped by ?vendor= or ?customer=)
app.get("/api/enquiries", async (req, res) => {
    const vendorFilter = String(req.query.vendor || "").trim();
    const customerFilter = String(req.query.customer || "").trim();

    if (!vendorFilter && !customerFilter) {
        // Protect privacy if neither role identifier is provided
        return res.json([]);
    }

    const supabase = assertSupabaseConfigured();
    let query = supabase.from("enquiries").select("*").order("date", { ascending: false });

    if (vendorFilter) {
        query = query.ilike("vendor", escapeLike(vendorFilter));
    } else if (customerFilter) {
        query = query.ilike("name", escapeLike(customerFilter));
    }

    const { data, error } = await query;
    if (error) throw handleSupabaseError(error);

    res.json((data || []).map(mapEnquiry));
});

// Update enquiry status (Accept or Reject)
app.put("/api/enquiries/:id/status", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const enquiryId = Number(req.params.id);

    const { data: existing, error: lookupError } = await supabase
        .from("enquiries")
        .select("*")
        .eq("id", enquiryId)
        .maybeSingle();

    if (lookupError) throw handleSupabaseError(lookupError);
    if (!existing) {
        return res.status(404).json({ error: "Enquiry not found." });
    }

    const { status, vendorAuth } = req.body;
    const allowedStatuses = ["Accepted", "Rejected", "Pending"];

    if (!status || !allowedStatuses.includes(status)) {
        return res.status(400).json({ error: "Invalid status. Must be 'Accepted' or 'Rejected'." });
    }

    const requestingVendor = String(vendorAuth || req.query.vendor || "").trim().toLowerCase();
    if (requestingVendor && existing.vendor.toLowerCase() !== requestingVendor) {
        return res.status(403).json({
            error: "Access denied: You can only update enquiries sent to your own shop."
        });
    }

    const { data: updated, error: updateError } = await supabase
        .from("enquiries")
        .update({ status })
        .eq("id", enquiryId)
        .select("*")
        .single();

    if (updateError) throw handleSupabaseError(updateError);
    res.json({
        message: `Enquiry has been ${status.toLowerCase()}!`,
        enquiry: mapEnquiry(updated)
    });
});

// Reply to customer enquiry with a message (and optional status update)
app.put("/api/enquiries/:id/reply", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const enquiryId = Number(req.params.id);

    const { data: existing, error: lookupError } = await supabase
        .from("enquiries")
        .select("*")
        .eq("id", enquiryId)
        .maybeSingle();

    if (lookupError) throw handleSupabaseError(lookupError);
    if (!existing) {
        return res.status(404).json({ error: "Enquiry not found." });
    }

    const { reply, status, vendorAuth } = req.body;
    const requestingVendor = String(vendorAuth || req.query.vendor || "").trim().toLowerCase();
    if (requestingVendor && existing.vendor.toLowerCase() !== requestingVendor) {
        return res.status(403).json({
            error: "Access denied: You can only reply to enquiries sent to your own shop."
        });
    }

    const updates = {};
    if (reply !== undefined) {
        updates.reply = String(reply).trim();
        updates.reply_date = new Date().toISOString();
    }

    if (status && ["Accepted", "Rejected", "Pending"].includes(status)) {
        updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
        return res.json({
            message: "Reply sent to customer successfully!",
            enquiry: mapEnquiry(existing)
        });
    }

    const { data: updated, error: updateError } = await supabase
        .from("enquiries")
        .update(updates)
        .eq("id", enquiryId)
        .select("*")
        .single();

    if (updateError) throw handleSupabaseError(updateError);
    res.json({
        message: "Reply sent to customer successfully!",
        enquiry: mapEnquiry(updated)
    });
});

// Add a customer enquiry
app.post("/api/enquiries", async (req, res) => {
    const { name, product, vendor, qty, message } = req.body;

    if (
        !name || !product || !vendor ||
        !Number.isInteger(Number(qty)) ||
        Number(qty) < 1
    ) {
        return res.status(400).json({
            error: "Enter valid customer name, product, vendor, and quantity."
        });
    }

    const supabase = assertSupabaseConfigured();

    const { data, error } = await supabase
        .from("enquiries")
        .insert({
            name: String(name).trim(),
            product: String(product).trim(),
            vendor: String(vendor).trim(),
            qty: Number(qty),
            message: String(message || ""),
            status: "Pending",
            reply: "",
            reply_date: null,
            date: new Date().toISOString()
        })
        .select("*")
        .single();

    if (error) throw handleSupabaseError(error);
    res.status(201).json(mapEnquiry(data));
});

// ==========================================
// VENDOR SHOP PROFILES & GOOGLE MAPS ENDPOINTS
// ==========================================

// Get all vendor shops with address, hours, maps links & product summary
app.get("/api/vendors", async (req, res) => {
    const supabase = assertSupabaseConfigured();

    const [
        { data: vendorUsers, error: userError },
        { data: productRows, error: productError }
    ] = await Promise.all([
        supabase
            .from("users")
            .select("id, name, email, phone, shop_name, address, opening_hours, maps_query")
            .eq("role", "vendor"),
        supabase.from("products").select("vendor")
    ]);

    if (userError) throw handleSupabaseError(userError);
    if (productError) throw handleSupabaseError(productError);

    const products = productRows || [];
    const vendorMap = new Map();

    for (const u of vendorUsers || []) {
        const shop = u.shop_name || u.name;
        const address = u.address || "Shop #12, Daily Veggie Market, Main Road";
        const openingHours = u.opening_hours || "6:30 AM – 8:30 PM (Daily)";
        const mapsQuery = u.maps_query || `${shop} ${address}`;
        const vendorKey = shop.toLowerCase();

        vendorMap.set(vendorKey, {
            id: Number(u.id),
            shopName: shop,
            ownerName: u.name,
            phone: u.phone || "Contact at stall",
            email: u.email,
            address,
            openingHours,
            mapsQuery,
            mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
            productsCount: products.filter(p => (p.vendor || "").toLowerCase() === vendorKey).length
        });
    }

    for (const p of products) {
        if (!p.vendor) continue;
        const vKey = p.vendor.toLowerCase();
        if (!vendorMap.has(vKey)) {
            const address = "Daily Farmers Market, Vegetable Section";
            const openingHours = "7:00 AM – 8:00 PM (Daily)";
            const mapsQuery = `${p.vendor} Vegetable Market`;
            vendorMap.set(vKey, {
                id: Date.now() + Math.random(),
                shopName: p.vendor,
                ownerName: p.vendor,
                phone: "Available at stall",
                email: "",
                address,
                openingHours,
                mapsQuery,
                mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
                productsCount: products.filter(item => (item.vendor || "").toLowerCase() === vKey).length
            });
        }
    }

    res.json(Array.from(vendorMap.values()));
});

// Get single vendor shop profile and all vegetables they sell
app.get("/api/vendors/:name", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const targetName = decodeURIComponent(req.params.name).trim().toLowerCase();

    const [
        { data: vendorUsers, error: userError },
        { data: productRows, error: productError }
    ] = await Promise.all([
        supabase
            .from("users")
            .select("id, name, email, phone, shop_name, address, opening_hours, maps_query")
            .eq("role", "vendor"),
        supabase.from("products").select("*").ilike("vendor", escapeLike(targetName))
    ]);

    if (userError) throw handleSupabaseError(userError);
    if (productError) throw handleSupabaseError(productError);

    const vendorUser = (vendorUsers || []).find(
        u =>
            (u.shop_name && u.shop_name.toLowerCase() === targetName) ||
            u.name.toLowerCase() === targetName
    );

    const products = (productRows || []).map(mapProduct);
    const shopName = vendorUser?.shop_name || (products.length > 0 ? products[0].vendor : req.params.name);
    const address = vendorUser?.address || "Main Street Farmers Produce Bazaar";
    const openingHours = vendorUser?.opening_hours || "6:30 AM – 8:30 PM (Daily)";
    const mapsQuery = vendorUser?.maps_query || `${shopName} ${address}`;

    res.json({
        shopName,
        ownerName: vendorUser ? vendorUser.name : shopName,
        phone: vendorUser?.phone || "Available at Stall",
        email: vendorUser?.email || "",
        address,
        openingHours,
        mapsQuery,
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
        products
    });
});

// Update vendor shop profile (address, opening hours, phone, maps query)
app.put("/api/vendors/:name", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const targetName = decodeURIComponent(req.params.name).trim().toLowerCase();
    const { address, openingHours, phone, mapsQuery, vendorAuth, vendorEmail } = req.body;

    const { data: vendorUsers, error: userError } = await supabase
        .from("users")
        .select("id, name, email, phone, shop_name, address, opening_hours, maps_query")
        .eq("role", "vendor");

    if (userError) throw handleSupabaseError(userError);

    const vendorUser = (vendorUsers || []).find(
        u =>
            (u.shop_name && u.shop_name.toLowerCase() === targetName) ||
            u.name.toLowerCase() === targetName
    );

    if (!vendorUser) {
        return res.status(404).json({ error: "Vendor account not found for this shop." });
    }

    const reqVendor = String(vendorAuth || "").trim().toLowerCase();
    const reqEmail = String(vendorEmail || "").trim().toLowerCase();
    const ownerShop = String(vendorUser.shop_name || "").trim().toLowerCase();
    const ownerName = String(vendorUser.name || "").trim().toLowerCase();
    const ownerEmail = String(vendorUser.email || "").trim().toLowerCase();

    const isOwner =
        (reqEmail && reqEmail === ownerEmail) ||
        (reqVendor && (reqVendor === ownerShop || reqVendor === ownerName));

    if (!isOwner) {
        return res.status(403).json({
            error: "Access denied: Only this shop's vendor account can edit shop details."
        });
    }

    const finalAddress = address !== undefined ? String(address).trim() : (vendorUser.address || "");
    const finalHours = openingHours !== undefined ? String(openingHours).trim() : (vendorUser.opening_hours || "");
    const finalPhone = phone !== undefined ? String(phone).trim() : (vendorUser.phone || "");
    const shopName = vendorUser.shop_name || vendorUser.name;
    const finalMapsQuery =
        mapsQuery !== undefined && String(mapsQuery).trim()
            ? String(mapsQuery).trim()
            : `${shopName} ${finalAddress}`.trim();

    const { data: updated, error: updateError } = await supabase
        .from("users")
        .update({
            address: finalAddress,
            opening_hours: finalHours,
            phone: finalPhone,
            maps_query: finalMapsQuery
        })
        .eq("id", vendorUser.id)
        .select("id, name, email, phone, shop_name, address, opening_hours, maps_query")
        .single();

    if (updateError) throw handleSupabaseError(updateError);

    const updatedShopName = updated.shop_name || updated.name;
    const updatedMapsQuery = updated.maps_query || `${updatedShopName} ${updated.address || ""}`.trim();

    res.json({
        message: "Shop details updated successfully!",
        shop: {
            shopName: updatedShopName,
            ownerName: updated.name,
            phone: updated.phone || "Available at Stall",
            email: updated.email,
            address: updated.address || "Main Street Farmers Produce Bazaar",
            openingHours: updated.opening_hours || "6:30 AM – 8:30 PM (Daily)",
            mapsQuery: updatedMapsQuery,
            mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(updatedMapsQuery)}`
        }
    });
});

// ==========================================
// CUSTOMER ORDERS & FULFILLMENT ENDPOINTS
// ==========================================

// Get customer orders (filtered by ?customer= or ?vendor=)
app.get("/api/orders", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const customer = String(req.query.customer || "").trim().toLowerCase();
    const vendor = String(req.query.vendor || "").trim().toLowerCase();

    const { data, error } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .order("created_at", { ascending: false });

    if (error) throw handleSupabaseError(error);

    let orders = (data || []).map(mapOrder);

    if (customer) {
        orders = orders.filter(
            o =>
                (o.customerEmail && o.customerEmail.toLowerCase() === customer) ||
                (o.customerName && o.customerName.toLowerCase() === customer)
        );
    } else if (vendor) {
        orders = orders.filter(
            o => Array.isArray(o.items) && o.items.some(item => (item.vendor || "").toLowerCase() === vendor)
        );
    }

    res.json(orders);
});

// Place a new customer order (supports Shop Pickup or Home Delivery)
app.post("/api/orders", async (req, res) => {
    const { customerName, customerEmail, customerPhone, fulfillmentType, deliveryAddress, items, notes } = req.body;

    if (!customerName || !items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Customer name and at least one item are required." });
    }

    const isDelivery = fulfillmentType === "Home Delivery";
    if (isDelivery && (!deliveryAddress || !String(deliveryAddress).trim())) {
        return res.status(400).json({ error: "Please enter your delivery address for Home Delivery." });
    }

    const supabase = assertSupabaseConfigured();
    const requestedIds = [...new Set(items.map(item => Number(item.productId)))];

    const { data: productRows, error: fetchError } = await supabase
        .from("products")
        .select("*")
        .in("id", requestedIds);

    if (fetchError) throw handleSupabaseError(fetchError);
    const productById = new Map((productRows || []).map(row => [Number(row.id), row]));

    const orderItems = [];
    let itemsSubtotal = 0;

    for (const reqItem of items) {
        const productId = Number(reqItem.productId);
        const product = productById.get(productId);
        if (!product) {
            return res.status(404).json({ error: `Vegetable #${reqItem.productId} was not found.` });
        }

        const qtyToBuy = Number(reqItem.qty);
        if (!Number.isFinite(qtyToBuy) || qtyToBuy <= 0) {
            return res.status(400).json({ error: `Please enter a valid quantity for ${product.name}.` });
        }

        const availableQty = Number(product.qty);
        const prodUnit = resolveProductUnit(product);
        if (availableQty < qtyToBuy) {
            return res.status(400).json({
                error: `Not enough stock for ${product.name}. Available: ${availableQty} ${prodUnit}, requested: ${qtyToBuy} ${prodUnit}.`
            });
        }

        const price = Number(product.price);
        const itemTotal = price * qtyToBuy;
        itemsSubtotal += itemTotal;

        orderItems.push({
            productId,
            name: product.name,
            price,
            qty: qtyToBuy,
            vendor: product.vendor,
            category: product.category || "Vegetables",
            image: product.image || "",
            unit: prodUnit,
            itemTotal
        });
    }

    // ₹30 delivery fee, or free delivery on orders >= ₹200
    const deliveryFee = isDelivery ? (itemsSubtotal >= 200 ? 0 : 30) : 0;
    const totalAmount = itemsSubtotal + deliveryFee;

    // Deduct stock conditionally and roll back on conflict/failure
    const deducted = [];
    try {
        for (const item of orderItems) {
            const current = productById.get(item.productId);
            const newQty = Number(current.qty) - item.qty;
            const newSold = Number(current.sold || 0) + item.qty;

            const { data: updated, error: updateError } = await supabase
                .from("products")
                .update({ qty: newQty, sold: newSold })
                .eq("id", item.productId)
                .gte("qty", item.qty)
                .select("*")
                .maybeSingle();

            if (updateError) throw handleSupabaseError(updateError);
            if (!updated) {
                const conflictErr = new Error(
                    `Not enough stock for ${item.name}. Please refresh your cart and try again.`
                );
                conflictErr.status = 409;
                throw conflictErr;
            }

            deducted.push({
                id: item.productId,
                prevQty: Number(current.qty),
                prevSold: Number(current.sold || 0)
            });
            productById.set(item.productId, updated);
        }

        const orderNumber = "LV-" + Math.floor(100000 + Math.random() * 900000);
        const { data: createdOrder, error: orderError } = await supabase
            .from("orders")
            .insert({
                order_number: orderNumber,
                customer_name: String(customerName).trim(),
                customer_email: customerEmail ? String(customerEmail).trim().toLowerCase() : "",
                customer_phone: String(customerPhone || "").trim(),
                fulfillment_type: isDelivery ? "Home Delivery" : "Shop Pickup",
                delivery_address: isDelivery
                    ? String(deliveryAddress).trim()
                    : "Shop Pickup Counter (Collect at vendor stall)",
                items_subtotal: itemsSubtotal,
                delivery_fee: deliveryFee,
                total_amount: totalAmount,
                status: "Confirmed",
                notes: String(notes || "").trim()
            })
            .select("*")
            .single();

        if (orderError) throw handleSupabaseError(orderError);

        const itemRows = orderItems.map(item => {
            const row = {
                order_id: createdOrder.id,
                product_id: item.productId,
                name: item.name,
                price: item.price,
                qty: item.qty,
                vendor: item.vendor,
                category: item.category,
                image: item.image,
                item_total: item.itemTotal
            };
            if (unitColumnState.order_items) row.unit = normalizeUnit(item.unit);
            return row;
        });

        let { data: createdItems, error: itemsError } = await supabase
            .from("order_items")
            .insert(itemRows)
            .select("*");

        if (itemsError && isMissingUnitColumnError(itemsError) && unitColumnState.order_items) {
            unitColumnState.order_items = false;
            console.warn("Note: 'order_items.unit' column not found in Supabase yet. Run ALTER TABLE from supabase/schema.sql to persist order item units.");
            const fallbackRows = itemRows.map(({ unit, ...rest }) => rest);
            ({ data: createdItems, error: itemsError } = await supabase
                .from("order_items")
                .insert(fallbackRows)
                .select("*"));
        }

        if (itemsError) {
            await supabase.from("orders").delete().eq("id", createdOrder.id);
            throw handleSupabaseError(itemsError);
        }

        res.status(201).json({
            message: "Order placed successfully!",
            order: mapOrder({ ...createdOrder, order_items: createdItems || itemRows })
        });
    } catch (err) {
        for (const prev of deducted) {
            await supabase
                .from("products")
                .update({ qty: prev.prevQty, sold: prev.prevSold })
                .eq("id", prev.id);
        }
        throw err;
    }
});

// Update order status
app.put("/api/orders/:id/status", async (req, res) => {
    const supabase = assertSupabaseConfigured();
    const idParam = String(req.params.id);
    const numericId = Number(idParam);
    const isNumeric = Number.isInteger(numericId) && idParam.trim() === String(numericId);

    let lookup = supabase.from("orders").select("id, order_number");
    lookup = isNumeric ? lookup.eq("id", numericId) : lookup.eq("order_number", idParam);

    const { data: existing, error: lookupError } = await lookup.maybeSingle();
    if (lookupError) throw handleSupabaseError(lookupError);
    if (!existing) {
        return res.status(404).json({ error: "Order not found." });
    }

    const { status } = req.body;
    const allowed = ["Placed", "Confirmed", "Ready for Pickup", "Out for Delivery", "Delivered", "Cancelled"];
    if (!status || !allowed.includes(status)) {
        return res.status(400).json({ error: "Invalid status value." });
    }

    const { data: updated, error: updateError } = await supabase
        .from("orders")
        .update({ status })
        .eq("id", existing.id)
        .select("*, order_items(*)")
        .single();

    if (updateError) throw handleSupabaseError(updateError);
    res.json({ message: `Order status updated to ${status}.`, order: mapOrder(updated) });
});

// Central error handler (Express 5 forwards async errors here automatically)
app.use((err, req, res, next) => {
    console.error("API error:", err.message);
    res.status(err.status || 500).json({
        error: err.message || "Internal server error."
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Local Veggies running at http://localhost:${PORT}`);
    if (!isSupabaseConfigured) {
        console.warn(
            "Warning: Supabase is not configured yet. Add your Project URL and Publishable Key in database.js or .env."
        );
    }
});
