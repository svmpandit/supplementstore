export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    
    // If already loaded, return true
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function openRazorpayCheckout(options: {
  amount: number; // in INR (not paise, we multiply inside)
  name: string;
  email: string;
  phone: string;
  onSuccess: (response: RazorpayResponse) => void;
  onDismiss?: () => void;
}) {
  const isLoaded = await loadRazorpayScript();
  if (!isLoaded) {
    alert("Failed to load Razorpay payment gateway. Please check your internet connection.");
    return;
  }
  
  const razorpayOptions = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_mockkey12345",
    amount: options.amount * 100, // Razorpay takes amount in paise
    currency: "INR",
    name: "Supplement Zone",
    description: "Order Payment",
    image: "/logo.png",
    handler: function (response: any) {
      options.onSuccess({
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_signature: response.razorpay_signature,
      });
    },
    prefill: {
      name: options.name,
      email: options.email,
      contact: options.phone,
    },
    theme: {
      color: "#e50014", // Signature Shree Supplement Zone Red
    },
    modal: {
      ondismiss: function () {
        if (options.onDismiss) options.onDismiss();
      }
    }
  };
  
  const rzp = new (window as any).Razorpay(razorpayOptions);
  rzp.open();
}
