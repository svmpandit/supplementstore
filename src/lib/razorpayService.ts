import { siteConfig } from "@/config/site";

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

function openMockRazorpayCheckout(options: {
  amount: number;
  name: string;
  email: string;
  phone: string;
  onSuccess: (response: RazorpayResponse) => void;
  onDismiss?: () => void;
}) {
  // Create overlay with backdrop blur
  const overlay = document.createElement("div");
  overlay.id = "razorpay-mock-modal";
  overlay.className = "fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 transition-opacity duration-300 opacity-0";

  // Create modal container
  const modal = document.createElement("div");
  modal.className = "bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col transition-all duration-300 transform scale-95 opacity-0";

  // Modal HTML content
  modal.innerHTML = `
    <!-- Header -->
    <div class="bg-[#1c2434] text-white p-6 relative">
      <div class="flex items-center gap-3">
        <div class="h-10 w-10 bg-[${siteConfig.razorpay.color}] rounded-xl flex items-center justify-center font-black text-lg text-white shadow-md">
          ${siteConfig.shortName.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase()}
        </div>
        <div>
          <h3 class="font-extrabold text-base tracking-tight">${siteConfig.name}</h3>
          <p class="text-xs text-gray-400 font-medium">Razorpay Secure Sandbox</p>
        </div>
      </div>
      <button id="rzp-mock-close" class="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors cursor-pointer p-1 rounded-lg hover:bg-white/10">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Content -->
    <div class="p-6 space-y-6">
      <!-- Order details -->
      <div class="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
        <div>
          <span class="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">AMOUNT TO PAY</span>
          <span class="text-2xl font-black text-gray-800">₹${options.amount.toFixed(2)}</span>
        </div>
        <div class="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider border border-blue-100 animate-pulse">
          Test Mode
        </div>
      </div>

      <!-- Prefill info -->
      <div class="space-y-3">
        <h4 class="text-xs font-black text-gray-400 uppercase tracking-wider">Prefilled Billing Info</h4>
        <div class="space-y-1 text-sm bg-gray-50/50 p-3 rounded-2xl border border-gray-100/50">
          <div class="flex justify-between py-1.5 border-b border-gray-100 last:border-b-0">
            <span class="text-gray-500 font-medium">Customer Name</span>
            <span class="text-gray-800 font-bold">${options.name}</span>
          </div>
          <div class="flex justify-between py-1.5 border-b border-gray-100 last:border-b-0">
            <span class="text-gray-500 font-medium">Email Address</span>
            <span class="text-gray-800 font-bold">${options.email}</span>
          </div>
          <div class="flex justify-between py-1.5 border-b border-gray-100 last:border-b-0">
            <span class="text-gray-500 font-medium">Contact Number</span>
            <span class="text-gray-800 font-bold">${options.phone}</span>
          </div>
        </div>
      </div>

      <!-- Warning info -->
      <div class="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3 text-amber-800">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <div class="text-xs leading-relaxed">
          <p class="font-bold">Sandbox Payment Simulation</p>
          <p class="mt-0.5 opacity-90">No real money will be charged. This simulates a payment through Razorpay's checkout interface for testing purposes.</p>
        </div>
      </div>
    </div>

    <!-- Footer Actions -->
    <div class="p-6 bg-gray-50 border-t border-gray-100 flex flex-col gap-2.5">
      <button id="rzp-mock-success" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 px-4 rounded-2xl font-black text-sm transition-all shadow-md shadow-emerald-100 hover:shadow-emerald-200 cursor-pointer">
        Simulate Successful Payment
      </button>
      <button id="rzp-mock-fail" class="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 py-3.5 px-4 rounded-2xl font-bold text-sm transition-all cursor-pointer">
        Simulate Payment Failure
      </button>
    </div>
  `;

  document.body.appendChild(overlay);
  overlay.appendChild(modal);

  // Trigger animations in next frame
  requestAnimationFrame(() => {
    overlay.classList.remove("opacity-0");
    modal.classList.remove("scale-95", "opacity-0");
    modal.classList.add("scale-100", "opacity-100");
  });

  // Clean up function
  const cleanup = (callback?: () => void) => {
    overlay.classList.add("opacity-0");
    modal.classList.remove("scale-100", "opacity-100");
    modal.classList.add("scale-95", "opacity-0");
    
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        document.body.removeChild(overlay);
      }
      if (callback) callback();
    }, 300);
  };

  // Event Listeners
  document.getElementById("rzp-mock-close")?.addEventListener("click", () => {
    cleanup(options.onDismiss);
  });

  document.getElementById("rzp-mock-fail")?.addEventListener("click", () => {
    cleanup(() => {
      alert("Payment failed / cancelled by the user.");
      if (options.onDismiss) options.onDismiss();
    });
  });

  document.getElementById("rzp-mock-success")?.addEventListener("click", () => {
    cleanup(() => {
      const mockPaymentId = `pay_mock_${Math.random().toString(36).substring(2, 11)}${Date.now().toString().slice(-4)}`;
      options.onSuccess({
        razorpay_payment_id: mockPaymentId,
        razorpay_order_id: `order_mock_${Math.random().toString(36).substring(2, 9)}`,
        razorpay_signature: `sig_mock_${Math.random().toString(36).substring(2, 15)}`,
      });
    });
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
  const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_mockkey12345";
  
  // If the key is the mock key from development template, use the simulator
  if (key === "rzp_test_mockkey12345" || key.startsWith("rzp_test_mock")) {
    openMockRazorpayCheckout(options);
    return;
  }

  const isLoaded = await loadRazorpayScript();
  if (!isLoaded) {
    alert("Failed to load Razorpay payment gateway. Please check your internet connection.");
    return;
  }
  
  const razorpayOptions = {
    key: key,
    amount: options.amount * 100, // Razorpay takes amount in paise
    currency: "INR",
    name: siteConfig.name,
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
      color: siteConfig.razorpay.color, // Signature Brand Red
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
