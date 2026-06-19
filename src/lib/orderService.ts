import { isFirebaseConfigured, firestore } from "./firebase";
import { collection, doc, addDoc, getDoc, getDocs, updateDoc, query, where, orderBy, Timestamp } from "firebase/firestore";
import { Order } from "@/types/order";

const ORDERS_KEY = "supplement_zone_orders";

const getLocalOrders = (): Order[] => {
  if (typeof window === "undefined") return [];
  const local = localStorage.getItem(ORDERS_KEY);
  return local ? JSON.parse(local) : [];
};

const saveLocalOrders = (orders: Order[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
};

export async function createOrder(order: Omit<Order, "id">): Promise<string> {
  if (!isFirebaseConfigured) {
    const orders = getLocalOrders();
    const newId = `order-${Date.now()}`;
    const newOrder: Order = {
      id: newId,
      ...order,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    orders.push(newOrder);
    saveLocalOrders(orders);
    return newId;
  }
  
  const docRef = await addDoc(collection(firestore, "orders"), {
    ...order,
    created_at: Timestamp.now(),
    updated_at: Timestamp.now()
  });
  return docRef.id;
}

export async function getOrdersByUser(userId: string): Promise<Order[]> {
  if (!isFirebaseConfigured) {
    return getLocalOrders()
      .filter(o => o.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
  try {
    const q = query(
      collection(firestore, "orders"),
      where("user_id", "==", userId),
      orderBy("created_at", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Order[];
  } catch (error) {
    console.error("Firebase read error, falling back to local storage", error);
    return getLocalOrders()
      .filter(o => o.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
}

export async function getAllOrders(): Promise<Order[]> {
  if (!isFirebaseConfigured) {
    return getLocalOrders().sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
  try {
    const q = query(collection(firestore, "orders"), orderBy("created_at", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Order[];
  } catch (error) {
    console.error("Firebase read error, falling back to local storage", error);
    return getLocalOrders().sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
}

export async function updateOrderStatus(orderId: string, status: Order["order_status"]): Promise<void> {
  if (!isFirebaseConfigured) {
    const orders = getLocalOrders();
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx !== -1) {
      orders[idx].order_status = status;
      orders[idx].updated_at = new Date().toISOString();
      saveLocalOrders(orders);
    }
    return;
  }
  
  await updateDoc(doc(firestore, "orders", orderId), {
    order_status: status,
    updated_at: Timestamp.now()
  });
}
