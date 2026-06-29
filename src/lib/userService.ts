import { isFirebaseConfigured, auth, firestore } from "./firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { User, Address } from "@/types/user";
import { siteConfig } from "@/config/site";

// Local storage session key
const SESSION_KEY = `${siteConfig.shortName.toLowerCase().replace(/\s+/g, "_")}_user_session`;
const USERS_LIST_KEY = `${siteConfig.shortName.toLowerCase().replace(/\s+/g, "_")}_users_list`;

const getLocalUsers = (): User[] => {
  if (typeof window === "undefined") return [];
  const local = localStorage.getItem(USERS_LIST_KEY);
  return local ? JSON.parse(local) : [];
};

const saveLocalUsers = (users: User[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));
  }
};

export async function registerUser(email: string, password: string, name: string, phone: string): Promise<User> {
  if (!isFirebaseConfigured) {
    const users = getLocalUsers();
    if (users.some(u => u.email === email)) {
      throw new Error("Email already registered");
    }
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      phone,
      addresses: [],
      role: email.includes("admin") ? "admin" : "customer"
    };
    users.push(newUser);
    saveLocalUsers(users);
    
    // Save to session
    if (typeof window !== "undefined") {
      localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    }
    return newUser;
  }
  
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const uid = userCredential.user.uid;
  
  const newUser: User = {
    id: uid,
    email,
    name,
    phone,
    addresses: [],
    role: email.includes("admin") ? "admin" : "customer"
  };
  
  await setDoc(doc(firestore, "users", uid), newUser);
  
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
  }
  
  return newUser;
}

export async function loginUser(email: string, password: string): Promise<User> {
  if (!isFirebaseConfigured) {
    const users = getLocalUsers();
    
    // Hardcode a default admin and default customer for easy demo
    const defaultUsers: User[] = [
      {
        id: "admin-default",
        email: "admin@supplementzone.in",
        name: "Store Administrator",
        phone: "9175405599",
        addresses: [],
        role: "admin"
      },
      {
        id: "customer-default",
        email: "john@example.com",
        name: "John Doe",
        phone: "9876543210",
        addresses: [
          {
            type: "home",
            street: "Flat 402, Rohini Apartment, Gangapur Road",
            city: siteConfig.city,
            state: "Maharashtra",
            pincode: siteConfig.stateAddress.split("- ")[1] || "422001",
            landmark: "Near Saraswat Bank"
          }
        ],
        role: "customer"
      }
    ];
    
    const allUsers = [...defaultUsers, ...users];
    const user = allUsers.find(u => u.email === email);
    
    if (!user) {
      const defaultAdminEmail = `admin@${siteConfig.emails[0].split("@")[1]}`;
      throw new Error(`User not found. Try john@example.com or ${defaultAdminEmail}`);
    }
    
    // In demo mode we don't check password complexity, but let's check it's length
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters");
    }
    
    if (typeof window !== "undefined") {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }
    return user;
  }
  
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const uid = userCredential.user.uid;
  const docRef = doc(firestore, "users", uid);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    const user = docSnap.data() as User;
    if (typeof window !== "undefined") {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }
    return user;
  } else {
    throw new Error("User data not found in database.");
  }
}

export async function logoutUser(): Promise<void> {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
  if (isFirebaseConfigured) {
    await signOut(auth);
  }
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
}

export async function updateUserAddresses(userId: string, addresses: Address[]): Promise<void> {
  if (!isFirebaseConfigured) {
    const session = getCurrentUser();
    if (session && session.id === userId) {
      session.addresses = addresses;
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
    const users = getLocalUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx !== -1) {
      users[idx].addresses = addresses;
      saveLocalUsers(users);
    }
    return;
  }
  
  await setDoc(doc(firestore, "users", userId), { addresses }, { merge: true });
  // Update local session
  const session = getCurrentUser();
  if (session && session.id === userId) {
    session.addresses = addresses;
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}
