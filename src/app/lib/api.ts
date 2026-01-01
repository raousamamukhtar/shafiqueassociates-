import toast from "react-hot-toast";

export const sendContactForm = async (data: any) => {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });

    const result = await res.json();

    if (!res.ok) {
      // Handle duplicate submission error specifically
      if (res.status === 409 && result.code === 'DUPLICATE_SUBMISSION') {
        toast.error(result.message || "You have an existing unread inquiry. Please wait until it's reviewed.", {
          duration: 6000,
        });
      } else {
        toast.error(result.message || "Failed to send message", {
          duration: 5000,
        });
      }
      throw new Error(result.message || "Failed to send message");
    }

    toast.success("✅ Your message has been sent successfully! We'll get back to you soon.", {
      duration: 5000,
      icon: '🎉',
    });
    return result;
  } catch (error: any) {
    console.error("Error sending contact form:", error);
    // Only show toast if it wasn't already shown above
    if (!error.message || !error.message.includes("existing unread")) {
      toast.error(error.message || "Failed to send message. Please try again.");
    }
    throw error;
  }
};