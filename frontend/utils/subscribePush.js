import axios from "axios";

// helper: convert VAPID key
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export const subscribeUser = async () => {
  try {
    if (!("serviceWorker" in navigator)) {
      alert("Service Worker not supported");
      return;
    }

    const registration = await navigator.serviceWorker.ready;

    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        import.meta.env.VITE_VAPID_PUBLIC_KEY
      ),
    });

    await axios.post(
      `http://localhost:${import.meta.env.VITE_BACKEND_PORT}/api/subscribe`,
      subscription
    );

    alert("🔔 Push notifications enabled successfully");
  } catch (error) {
    console.error("Push subscription failed:", error);  
    alert("Failed to enable push notifications");
  }
};
