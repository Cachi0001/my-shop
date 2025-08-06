const { supabaseAdmin } = require("../config/database.config");
const { generateSlug, calculateCustomerPrice, calculatePlatformCommission } = require("../utils/helpers");

const createProduct = async (adminId, productData) => {
  try {
    const slug = generateSlug(productData.name);
    const customerPrice = calculateCustomerPrice(productData.admin_price);
    const platformCommission = calculatePlatformCommission(customerPrice, productData.admin_price);

    const newProduct = {
      admin_id: adminId,
      name: productData.name,
      slug: slug,
      description: productData.description,
      category_id: productData.category_id,
      admin_price: productData.admin_price,
      customer_price: customerPrice,
      stock_quantity: productData.stock_quantity,
      attributes: productData.attributes || {},
      images: productData.images || [],
      model_3d_url: productData.model_3d_url || null,
    };

    const { data: product, error } = await supabaseAdmin
      .from("products")
      .insert(newProduct)
      .select()
      .single();

    if (error) throw error;
    return product;
  } catch (error) {
    throw new Error(`Failed to create product: ${error.message}`);
  }
};

const getProductById = async (productId) => {
  try {
    const { data: product, error } = await supabaseAdmin
      .from("products")
      .select(`
        *,
        categories(name, slug),
        admins(business_name)
      `)
      .eq("id", productId)
      .single();

    if (error) throw error;
    return product;
  } catch (error) {
    throw new Error(`Failed to get product: ${error.message}`);
  }
};

const getProducts = async (filters, page = 1, limit = 10) => {
  try {
    const offset = (page - 1) * limit;
    let query = supabaseAdmin.from("products").select(`
      *,
      categories(name, slug),
      admins(business_name)
    `, { count: "exact" });

    if (filters.admin_id) {
      query = query.eq("admin_id", filters.admin_id);
    }
    if (filters.category_id) {
      query = query.eq("category_id", filters.category_id);
    }
    if (filters.search) {
      query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
    }

    const { data: products, error, count } = await query
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return { products, count };
  } catch (error) {
    throw new Error(`Failed to get products: ${error.message}`);
  }
};

const updateProduct = async (productId, adminId, updateData) => {
  try {
    const { data: existingProduct, error: fetchError } = await supabaseAdmin
      .from("products")
      .select("admin_id, admin_price")
      .eq("id", productId)
      .single();

    if (fetchError || !existingProduct) throw new Error("Product not found or unauthorized");
    if (existingProduct.admin_id !== adminId) throw new Error("Unauthorized to update this product");

    if (updateData.name) {
      updateData.slug = generateSlug(updateData.name);
    }

    if (updateData.admin_price && updateData.admin_price !== existingProduct.admin_price) {
      updateData.customer_price = calculateCustomerPrice(updateData.admin_price);
    }

    const { data: product, error } = await supabaseAdmin
      .from("products")
      .update(updateData)
      .eq("id", productId)
      .select()
      .single();

    if (error) throw error;
    return product;
  } catch (error) {
    throw new Error(`Failed to update product: ${error.message}`);
  }
};

const deleteProduct = async (productId, adminId) => {
  try {
    const { data: existingProduct, error: fetchError } = await supabaseAdmin
      .from("products")
      .select("admin_id")
      .eq("id", productId)
      .single();

    if (fetchError || !existingProduct) throw new Error("Product not found or unauthorized");
    if (existingProduct.admin_id !== adminId) throw new Error("Unauthorized to delete this product");

    const { error } = await supabaseAdmin
      .from("products")
      .delete()
      .eq("id", productId);

    if (error) throw error;
    return { message: "Product deleted successfully" };
  } catch (error) {
    throw new Error(`Failed to delete product: ${error.message}`);
  }
};

module.exports = {
  createProduct,
  getProductById,
  getProducts,
  updateProduct,
  deleteProduct,
};

