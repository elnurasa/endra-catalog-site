/* ==============================================
   ENDRA - Supabase Integration Layer
   Database, Auth, Storage
   ============================================== */

// ─── Configuration ───
// REPLACE THESE WITH YOUR SUPABASE PROJECT CREDENTIALS
const SUPABASE_URL = 'https://wnndysvrifhdvqgjqfkl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_sPUlUIQ6sMQg1NbU8Sheyg_DfJr5qBt';

// ─── Initialize Supabase Client ───
let supabaseClient = null;

function initSupabase() {
  if (!SUPABASE_URL || SUPABASE_URL === 'YOUR_SUPABASE_URL') {
    console.warn('Supabase not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in js/supabase.js');
    return null;
  }
  if (!supabaseClient) {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true }
    });
  }
  return supabaseClient;
}

function getSupabase() {
  if (!supabaseClient) return initSupabase();
  return supabaseClient;
}

// ─── Check if Supabase is properly configured ───
function isSupabaseReady() {
  return SUPABASE_URL && SUPABASE_URL !== 'YOUR_SUPABASE_URL' &&
         SUPABASE_ANON_KEY && SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY';
}

// ─── Auth Functions ───
async function adminSignIn(email, password) {
  const sb = getSupabase();
  if (!sb) return { error: { message: 'Supabase not configured' } };
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  return { data, error };
}

async function adminSignOut() {
  const sb = getSupabase();
  if (!sb) return { error: { message: 'Supabase not configured' } };
  const { error } = await sb.auth.signOut();
  return { error };
}

async function getCurrentUser() {
  const sb = getSupabase();
  if (!sb) return { data: { user: null } };
  const { data, error } = await sb.auth.getUser();
  return { data, error };
}

async function getSession() {
  const sb = getSupabase();
  if (!sb) return { data: { session: null } };
  const { data, error } = await sb.auth.getSession();
  return { data, error };
}

// ─── On Auth State Change ───
function onAuthStateChange(callback) {
  const sb = getSupabase();
  if (!sb) return null;
  return sb.auth.onAuthStateChange(callback);
}

// ─── Product CRUD ───

// Fetch all products
async function fetchProducts(category) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: { message: 'Supabase not configured' } };

  let query = sb.from('products').select('*').order('created_at', { ascending: false });
  if (category && category !== 'all') {
    query = query.eq('category', category);
  }
  const { data, error } = await query;
  return { data, error };
}

// Fetch single product
async function fetchProduct(id) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await sb.from('products').select('*').eq('id', id).single();
  return { data, error };
}

// Add product
async function createProduct(product) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await sb.from('products').insert([product]).select();
  return { data, error };
}

// Update product
async function updateProduct(id, product) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await sb.from('products').update(product).eq('id', id).select();
  return { data, error };
}

// Delete product
async function deleteProduct(id) {
  const sb = getSupabase();
  if (!sb) return { error: { message: 'Supabase not configured' } };
  // First delete the image from storage if it's a Supabase URL
  const { data: product } = await sb.from('products').select('image').eq('id', id).single();
  if (product && product.image && product.image.includes(sb.supabaseUrl)) {
    const path = product.image.split('/products/')[1];
    if (path) await sb.storage.from('products').remove([path]);
  }
  const { error } = await sb.from('products').delete().eq('id', id);
  return { error };
}

// ─── Image Upload ───
async function uploadProductImage(file) {
  const sb = getSupabase();
  if (!sb) return { data: null, error: { message: 'Supabase not configured' } };

  const ext = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 10)}.${ext}`;

  const { data, error } = await sb.storage.from('products').upload(fileName, file, {
    cacheControl: '3600',
    upsert: false
  });

  if (error) return { data: null, error };

  // Get public URL
  const { data: urlData } = sb.storage.from('products').getPublicUrl(fileName);
  return { data: { path: fileName, url: urlData.publicUrl }, error: null };
}

async function deleteProductImage(path) {
  const sb = getSupabase();
  if (!sb) return { error: { message: 'Supabase not configured' } };
  const { error } = await sb.storage.from('products').remove([path]);
  return { error };
}

// ─── Fallback to localStorage when Supabase is not configured ───
function getFallbackProducts() {
  const stored = localStorage.getItem('endra_products');
  if (stored) return JSON.parse(stored);
  return DEFAULT_PRODUCTS || [];
}

function saveFallbackProducts(products) {
  localStorage.setItem('endra_products', JSON.stringify(products));
}

// ─── Unified Product API (Supabase first, fallback to localStorage) ───
async function getAllProducts(category) {
  if (isSupabaseReady()) {
    const { data, error } = await fetchProducts(category);
    if (!error && data) return data;
  }
  const products = getFallbackProducts();
  if (category && category !== 'all') {
    return products.filter(p => p.category === category);
  }
  return products;
}

async function getProductById(id) {
  if (isSupabaseReady()) {
    const { data, error } = await fetchProduct(id);
    if (!error && data) return data;
  }
  const products = getFallbackProducts();
  return products.find(p => p.id == id) || null;
}

async function addProduct(product, imageFile) {
  // Upload image first if provided
  if (imageFile && isSupabaseReady()) {
    const { data: uploadData, error: uploadError } = await uploadProductImage(imageFile);
    if (!uploadError && uploadData) {
      product.image = uploadData.url;
    }
  }

  if (isSupabaseReady()) {
    const { data, error } = await createProduct(product);
    if (!error && data) return data[0];
  }

  // Fallback: localStorage
  const products = getFallbackProducts();
  product.id = Date.now();
  products.push(product);
  saveFallbackProducts(products);
  return product;
}

async function editProduct(id, updates, imageFile) {
  // Upload new image if provided
  if (imageFile && isSupabaseReady()) {
    const { data: uploadData, error: uploadError } = await uploadProductImage(imageFile);
    if (!uploadError && uploadData) {
      updates.image = uploadData.url;
    }
  }

  if (isSupabaseReady()) {
    const { data, error } = await updateProduct(id, updates);
    if (!error && data) return data[0];
  }

  // Fallback
  const products = getFallbackProducts();
  const idx = products.findIndex(p => p.id == id);
  if (idx >= 0) { products[idx] = { ...products[idx], ...updates }; saveFallbackProducts(products); return products[idx]; }
  return null;
}

async function removeProduct(id) {
  if (isSupabaseReady()) {
    const { error } = await deleteProduct(id);
    if (!error) return true;
  }
  // Fallback
  const products = getFallbackProducts().filter(p => p.id != id);
  saveFallbackProducts(products);
  return true;
}

// ─── Initialize on page load ───
initSupabase();
