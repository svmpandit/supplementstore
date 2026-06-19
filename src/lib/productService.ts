import { isFirebaseConfigured, firestore } from "./firebase";
import { collection, doc, addDoc, getDoc, getDocs, updateDoc, deleteDoc, query, where, orderBy, Timestamp } from "firebase/firestore";
import { Product, Category } from "@/types/product";
import { MOCK_PRODUCTS } from "./mockData";

// Helper to get products from localStorage for Mock Mode
const getLocalProducts = (): Product[] => {
  if (typeof window === "undefined") return MOCK_PRODUCTS;
  const local = localStorage.getItem("supplement_zone_products");
  if (!local) {
    localStorage.setItem("supplement_zone_products", JSON.stringify(MOCK_PRODUCTS));
    return MOCK_PRODUCTS;
  }
  return JSON.parse(local);
};

const saveLocalProducts = (products: Product[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("supplement_zone_products", JSON.stringify(products));
  }
};

export async function getAllProducts(): Promise<Product[]> {
  if (!isFirebaseConfigured) {
    return getLocalProducts();
  }
  try {
    const productsSnapshot = await getDocs(collection(firestore, "products"));
    if (productsSnapshot.empty) {
      // Seed initial products to Firestore if empty
      for (const prod of MOCK_PRODUCTS) {
        await createProduct(prod);
      }
      return MOCK_PRODUCTS;
    }
    return productsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Product[];
  } catch (error) {
    console.error("Firebase read error, falling back to local storage", error);
    return getLocalProducts();
  }
}

export async function getProductsByCategory(category: Category): Promise<Product[]> {
  if (!isFirebaseConfigured) {
    return getLocalProducts().filter(p => p.category === category);
  }
  try {
    const q = query(
      collection(firestore, "products"),
      where("category", "==", category),
      orderBy("createdAt", "desc")
    );
    const productsSnapshot = await getDocs(q);
    return productsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];
  } catch (error) {
    console.error("Firebase read error, falling back to local storage", error);
    return getLocalProducts().filter(p => p.category === category);
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!isFirebaseConfigured) {
    const prod = getLocalProducts().find(p => p.id === id);
    return prod || null;
  }
  try {
    const docRef = doc(firestore, "products", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Product;
    }
    return null;
  } catch (error) {
    console.error("Firebase read error, falling back to local storage", error);
    return getLocalProducts().find(p => p.id === id) || null;
  }
}

export async function createProduct(product: Partial<Product>): Promise<string> {
  if (!isFirebaseConfigured) {
    const products = getLocalProducts();
    const newId = `product-${Date.now()}`;
    const newProduct: Product = {
      id: newId,
      name: product.name || "Unnamed Product",
      price: product.price || 0,
      salePrice: product.salePrice,
      image: product.image || "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop",
      description: product.description || "",
      category: product.category || "Protein",
      onSale: product.onSale || false,
      rating: 4.5,
      reviewCount: 0,
      stock: product.stock || 10,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    products.push(newProduct);
    saveLocalProducts(products);
    return newId;
  }
  
  const docRef = await addDoc(collection(firestore, "products"), {
    ...product,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now()
  });
  return docRef.id;
}

export async function updateProduct(id: string, product: Partial<Product>): Promise<void> {
  if (!isFirebaseConfigured) {
    const products = getLocalProducts();
    const idx = products.findIndex(p => p.id === id);
    if (idx !== -1) {
      products[idx] = {
        ...products[idx],
        ...product,
        updatedAt: new Date().toISOString()
      };
      saveLocalProducts(products);
    }
    return;
  }
  
  await updateDoc(doc(firestore, "products", id), {
    ...product,
    updatedAt: Timestamp.now()
  });
}

export async function deleteProduct(id: string): Promise<void> {
  if (!isFirebaseConfigured) {
    const products = getLocalProducts();
    const filtered = products.filter(p => p.id !== id);
    saveLocalProducts(filtered);
    return;
  }
  
  await deleteDoc(doc(firestore, "products", id));
}
