import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlantCatalog } from './components/PlantCatalog';
import { CustomerStories } from './components/CustomerStories';
import { GardenBedPlanner } from './components/GardenBedPlanner';
import { SeasonalAlmanac } from './components/SeasonalAlmanac';
import { PlantClinic } from './components/PlantClinic';
import { ConservatoryBooking } from './components/ConservatoryBooking';
import { Footer } from './components/Footer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { AuthModal, UserProfile } from './components/AuthModal';
import { NotificationCenter, DispatchNotification } from './components/NotificationCenter';
import { GmailHubModal } from './components/GmailHubModal';
import { OrderReplyToast, OrderReplyBannerData } from './components/OrderReplyToast';
import { Plant, PLANTS_DATA } from './data/plants';
import { X, Tag } from 'lucide-react';

import { initAuth } from './services/gmail';

const NOTIFICATIONS_STORAGE_KEY = 'pgs_notifications_v3';

const INITIAL_NOTIFICATIONS: DispatchNotification[] = [
  {
    id: 'disp-sms-01',
    type: 'sms',
    channel: 'sms_reply',
    recipient: '+91 8320406768',
    sender: 'The Paradise Garden Service (Surat Hub)',
    timestamp: 'Today at 10:15 AM',
    title: 'SMS Alert: Account & Sanctuary Pass Active',
    status: 'Delivered',
    content: `[The Paradise Garden Service - Surat]
Namaste Punam,
Your botanical member profile is verified for 2026.
• Primary Contact: 8320406768
• Registered Email: majumderp937@gmail.com
• Regional Hub: Mani Nagar, Pandesara, Surat
Explore our heirloom specimens and raised bed designs anytime!
Helpline: +91 8320406768`,
  },
  {
    id: 'disp-email-01',
    type: 'email',
    channel: 'system',
    recipient: 'majumderp937@gmail.com',
    sender: 'care@paradisegarden.in',
    timestamp: 'Today at 10:14 AM',
    subject: 'Welcome to The Paradise Garden Service (Surat Chapter - 2026)',
    title: 'Official Welcome & Verification Receipt',
    status: 'Delivered',
    content: `Dear Punam (Sanctuary Member),

Thank you for choosing The Paradise Garden Service. Your account has been provisioned with full botanical privileges for 2026.

MEMBER PROFILE OVERVIEW:
------------------------------------------
• Lead Horticulturist: Punam
• Cellular SMS: +91 8320406768
• Dispatched Email: majumderp937@gmail.com
• Registered Station: Mani Nagar, Pandesara, Surat, Gujarat 394221
• Currency: Indian Rupees (₹ INR)
• Welcome Code: PARADISE2026 (10% Off First Bag)

Warm regards,
The Paradise Garden Service Team
Mani Nagar, Pandesara, Surat, Gujarat`,
  },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [cart, setCart] = useState<CartItem[]>([
    { plant: PLANTS_DATA[2], quantity: 1 } // Pre-load 1 Royal Fragrant Mogra so bag is ready to test
  ]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false);
  const [isGmailHubOpen, setIsGmailHubOpen] = useState<boolean>(false);
  const [showPromoBanner, setShowPromoBanner] = useState<boolean>(true);
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [orderReplyBanner, setOrderReplyBanner] = useState<OrderReplyBannerData | null>(null);

  const [isGmailConnected, setIsGmailConnected] = useState<boolean>(false);

  const [gmailPrefill, setGmailPrefill] = useState<{ recipient?: string; subject?: string; body?: string }>({
    recipient: 'majumderp937@gmail.com',
    subject: 'Order & Botanical Sanctuary Update - The Paradise Garden Service',
    body: '',
  });
  const [favorites, setFavorites] = useState<string[]>(['krishna-tulsi', 'mogra-jasmine']);

  const [user, setUser] = useState<UserProfile>({
    name: 'Punam',
    phone: '8320406768',
    address: 'Mani Nagar, Pandesara, Surat',
    city: 'Surat',
    state: 'Gujarat',
    email: 'majumderp937@gmail.com',
    memberSinceYear: 2026,
    membershipTier: 'The Paradise Garden Society Fellow (2026)',
    isLoggedIn: true,
  });

  useEffect(() => {
    const unsubscribe = initAuth(
      () => setIsGmailConnected(true),
      () => setIsGmailConnected(false)
    );
    return () => unsubscribe();
  }, []);

  const [notifications, setNotifications] = useState<DispatchNotification[]>(() => {
    try {
      const saved = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to initial seed
    }
    return INITIAL_NOTIFICATIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications.slice(0, 50)));
    } catch {
      // Ignore storage quota issues
    }
  }, [notifications]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (plant: Plant) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.plant.id === plant.id);
      if (existing) {
        return prev.map((item) =>
          item.plant.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { plant, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (plantId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(plantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.plant.id === plantId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (plantId: string) => {
    setCart((prev) => prev.filter((item) => item.plant.id !== plantId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleFavorite = (plantId: string) => {
    setFavorites((prev) =>
      prev.includes(plantId) ? prev.filter((id) => id !== plantId) : [...prev, plantId]
    );
  };

  const handleLogin = (credentials: { name?: string; phone: string; address?: string }) => {
    setUser((prev) => ({
      ...prev,
      name: credentials.name || prev.name,
      phone: credentials.phone || prev.phone,
      address: credentials.address || prev.address,
      isLoggedIn: true,
    }));
  };

  const handleLogout = () => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
  };

  const handleUpdateUser = (updated: Partial<UserProfile>) => {
    setUser((prev) => ({
      ...prev,
      ...updated,
    }));
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyWelcomePromo = () => {
    setPromoApplied(true);
    setIsCartOpen(true);
  };

  // Order Confirmation & Automatic Customer Reply Dispatch
  const handleOrderPlaced = (order: {
    orderId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    customerAddress: string;
    items: string[];
    total: number;
    discount: number;
    fulfillment: string;
    date: string;
  }) => {
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const customerReplyText = `Namaste ${order.customerName}! Thank you for ordering from The Paradise Garden Service. Your order ${order.orderId} (₹${order.total.toLocaleString('en-IN')}) is confirmed for ${order.fulfillment} on ${order.date}. Punam (+91 8320406768) and our Surat nursery team are carefully preparing your organic specimens.`;

    const newSMSReply: DispatchNotification = {
      id: `disp-sms-${Date.now()}`,
      type: 'sms',
      channel: 'order_reply',
      orderId: order.orderId,
      recipient: `+91 ${order.customerPhone}`,
      sender: 'The Paradise Garden Service (Auto-Reply)',
      timestamp: `Today at ${timeString}`,
      title: `Customer Order Reply Sent · ${order.orderId}`,
      status: 'Delivered',
      content: `${customerReplyText}

ITEMS: ${order.items.join(', ')}
ADDRESS: ${order.customerAddress}${order.discount > 0 ? `\nSAVED: ₹${order.discount.toLocaleString('en-IN')} (PARADISE2026)` : ''}`,
    };

    const newEmailReply: DispatchNotification = {
      id: `disp-email-${Date.now() + 1}`,
      type: 'email',
      channel: 'order_reply',
      orderId: order.orderId,
      recipient: order.customerEmail || 'majumderp937@gmail.com',
      sender: 'orders@paradisegarden.in',
      timestamp: `Today at ${timeString}`,
      subject: `Order Confirmed & Care Reply [${order.orderId}] - The Paradise Garden Service`,
      title: `Customer Reply Email Logged · ${order.orderId}`,
      status: 'Delivered',
      content: `${customerReplyText}

ORDER RECEIPT SUMMARY:
------------------------------------------
• Reference: ${order.orderId}
• Items: ${order.items.join(', ')}
• Fulfillment: ${order.fulfillment} (${order.date})
• Destination: ${order.customerAddress}${order.discount > 0 ? `\n• Welcome Discount (PARADISE2026): -₹${order.discount.toLocaleString('en-IN')}` : ''}
• Total Paid: ₹${order.total.toLocaleString('en-IN')}

Every plant ships with a 14-Day Healthy Root Guarantee and our Surat botanist helpline (+91 8320406768).`,
    };

    setNotifications((prev) => [newSMSReply, newEmailReply, ...prev]);

    // Trigger instant floating Customer Reply Notification Banner
    setOrderReplyBanner({
      orderId: order.orderId,
      customerName: order.customerName,
      customerPhone: order.customerPhone,
      customerEmail: order.customerEmail,
      total: order.total,
      fulfillment: order.fulfillment,
      date: order.date,
      replyMessage: customerReplyText,
    });

    // Pre-seed Gmail prefill for instant 1-click real Gmail reply if needed
    setGmailPrefill({
      recipient: order.customerEmail || 'majumderp937@gmail.com',
      subject: `Order Reply & Receipt [${order.orderId}] - The Paradise Garden Service`,
      body: newEmailReply.content,
    });
  };

  const handleBookingConfirmed = (booking: {
    passCode: string;
    eventTitle: string;
    date: string;
    time: string;
    attendees: number;
    total: number;
    name: string;
    phone: string;
    email: string;
  }) => {
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const guestPhone = booking.phone || '8320406768';
    const replyMessage = `Namaste ${booking.name}! Your Conservatory Pass ${booking.passCode} for "${booking.eventTitle}" (${booking.attendees} guests) is confirmed for ${booking.date} at ${booking.time}. We look forward to welcoming you at Mani Nagar, Pandesara, Surat.`;

    const newSMS: DispatchNotification = {
      id: `disp-sms-booking-${Date.now()}`,
      type: 'sms',
      channel: 'order_reply',
      orderId: booking.passCode,
      recipient: `+91 ${guestPhone}`,
      sender: 'The Paradise Garden Service (Pass Reply)',
      timestamp: `Today at ${timeString}`,
      title: `Conservatory Pass Reply · ${booking.passCode}`,
      status: 'Delivered',
      content: `${replyMessage}\nTotal Fee: ₹${booking.total.toLocaleString('en-IN')}\nHelpline: +91 8320406768`,
    };

    const newEmail: DispatchNotification = {
      id: `disp-email-booking-${Date.now() + 1}`,
      type: 'email',
      channel: 'order_reply',
      orderId: booking.passCode,
      recipient: booking.email || 'majumderp937@gmail.com',
      sender: 'workshops@paradisegarden.in',
      timestamp: `Today at ${timeString}`,
      subject: `Your Conservatory Access Pass: ${booking.passCode} - ${booking.eventTitle}`,
      title: `Conservatory Pass Reply (${booking.passCode})`,
      status: 'Delivered',
      content: `${replyMessage}

RESERVATION DETAILS:
------------------------------------------
Pass Reference: ${booking.passCode}
Workshop: ${booking.eventTitle}
Date & Time: ${booking.date} at ${booking.time}
Attendees: ${booking.attendees} participants
Mobile Helpline: +91 ${guestPhone}
Total Fee: ₹${booking.total.toLocaleString('en-IN')}

Location: Victorian Glasshouse Pavilion, The Paradise Garden Service, Mani Nagar, Pandesara, Surat.`,
    };

    setNotifications((prev) => [newSMS, newEmail, ...prev]);

    setOrderReplyBanner({
      orderId: booking.passCode,
      customerName: booking.name,
      customerPhone: guestPhone,
      customerEmail: booking.email || 'majumderp937@gmail.com',
      total: booking.total,
      fulfillment: booking.eventTitle,
      date: `${booking.date} · ${booking.time}`,
      replyMessage,
    });

    setGmailPrefill({
      recipient: booking.email || 'majumderp937@gmail.com',
      subject: `Conservatory Pass Reply: ${booking.passCode}`,
      body: newEmail.content,
    });
  };

  const handleResendSMS = () => {
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const freshSMS: DispatchNotification = {
      id: `disp-sms-manual-${Date.now()}`,
      type: 'sms',
      channel: 'sms_reply',
      recipient: '+91 8320406768',
      sender: 'The Paradise Garden Service',
      timestamp: `Today at ${timeString}`,
      title: 'Test Customer SMS Reply Dispatched',
      status: 'Delivered',
      content: `[The Paradise Garden Service - ${timeString}]
Namaste Punam,
Your instant customer order reply test was delivered to +91 8320406768.
Station: Mani Nagar, Pandesara, Surat (2026).`,
    };
    setNotifications((prev) => [freshSMS, ...prev]);
  };

  const handleResendEmail = () => {
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const freshEmail: DispatchNotification = {
      id: `disp-email-manual-${Date.now()}`,
      type: 'email',
      channel: 'order_reply',
      recipient: 'majumderp937@gmail.com',
      sender: 'care@paradisegarden.in',
      timestamp: `Today at ${timeString}`,
      subject: `Order & Sanctuary Status Reply (${timeString})`,
      title: 'Logged Email Reply Notification',
      status: 'Delivered',
      content: `Namaste Punam,

This confirmation reply is logged for majumderp937@gmail.com (+91 8320406768) at ${timeString}.
Connect your Google account in the Gmail Hub to transmit live emails via the Gmail API directly to your inbox.`,
    };
    setNotifications((prev) => [freshEmail, ...prev]);
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    try {
      localStorage.removeItem(NOTIFICATIONS_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleOpenGmailHub = (params?: { recipient?: string; subject?: string; body?: string }) => {
    if (params) {
      setGmailPrefill({
        recipient: params.recipient || 'majumderp937@gmail.com',
        subject: params.subject || 'The Paradise Garden Service Update',
        body: params.body || '',
      });
    }
    setIsGmailHubOpen(true);
  };

  const handleEmailSentNotice = (details: {
    to: string;
    subject: string;
    body: string;
    id: string;
    threadId?: string;
    fromEmail?: string;
  }) => {
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newDispatch: DispatchNotification = {
      id: `disp-gmail-${Date.now()}`,
      type: 'email',
      channel: 'gmail_api',
      verifiedTransmission: true,
      gmailMessageId: details.id,
      gmailThreadId: details.threadId,
      recipient: details.to,
      sender: `${details.fromEmail || 'majumderp937@gmail.com'} (Gmail API)`,
      timestamp: `Today at ${timeString}`,
      subject: details.subject,
      title: `Verified Gmail API Transmission`,
      status: 'Verified Transmission',
      content: details.body,
    };
    setNotifications((prev) => [newDispatch, ...prev]);

    // Update active order banner if open
    setOrderReplyBanner((prev) =>
      prev
        ? {
            ...prev,
            gmailVerified: true,
            gmailMessageId: details.id,
          }
        : null
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1E2922] selection:bg-[#2D5A3F]/20 selection:text-[#13241B]">
      {/* Slim Dismissible Customer Privilege Banner (<= 38px) */}
      {showPromoBanner && (
        <div className="bg-[#1A3828] text-[#FAF9F6] text-xs py-2 px-4 border-b border-[#2D5A3F]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 mx-auto sm:mx-0 truncate">
              <Tag className="w-3.5 h-3.5 text-[#88C5A0] shrink-0" />
              <span className="truncate">
                2026 Surat Nursery Privilege: Apply code <strong className="font-mono text-[#A7F3D0]">PARADISE2026</strong> for 10% OFF + Free Courier at ₹999+
              </span>
              <button
                type="button"
                onClick={handleApplyWelcomePromo}
                className="ml-1 underline font-semibold text-[#A7F3D0] hover:text-white whitespace-nowrap shrink-0"
              >
                {promoApplied ? 'Code Applied ✓' : 'Apply Offer'}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowPromoBanner(false)}
              aria-label="Dismiss welcome banner"
              className="text-[#B5D8C3] hover:text-white shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Top Bar (§2 Top Bar Contract) */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        cartCount={totalCartCount}
        openCart={() => setIsCartOpen(true)}
        openBookingModal={() => scrollTo('booking-modal-anchor')}
        openAuthModal={() => setIsAuthModalOpen(true)}
        openNotifications={() => setIsNotificationOpen(true)}
        openGmailHub={() => handleOpenGmailHub()}
        notificationCount={notifications.length}
        userName={user.name}
        isLoggedIn={user.isLoggedIn}
        isGmailConnected={isGmailConnected}
      />

      <main className="flex-1">
        {/* 1. Hero Sanctuary Showcase */}
        <Hero
          onExplorePlants={() => scrollTo('collection')}
          onOpenPlanner={() => scrollTo('planner')}
        />

        {/* 2. Living Botanical Specimens & Heirloom Nursery Catalog */}
        <PlantCatalog
          onAddToCart={handleAddToCart}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        {/* 3. Customer Guarantees, Terrace Showcase & Surat Testimonials */}
        <CustomerStories
          onExplorePlants={() => scrollTo('collection')}
          onApplyWelcomeCode={handleApplyWelcomePromo}
        />

        {/* 4. Interactive Raised Bed & Companion Planting Planner */}
        <GardenBedPlanner />

        {/* 5. Seasonal Phenological Almanac & Care Checklist */}
        <SeasonalAlmanac />

        {/* 6. Diagnostic Plant Clinic & Foliage Troubleshooter */}
        <PlantClinic />

        {/* 7. Conservatory Tours & Rare Specimen Masterclasses */}
        <ConservatoryBooking
          isOpen={false}
          onClose={() => {}}
          defaultName={user.name}
          defaultPhone={user.phone}
          defaultEmail={user.email}
          onBookingConfirmed={handleBookingConfirmed}
          onOpenNotifications={() => setIsNotificationOpen(true)}
          onOpenGmailHub={handleOpenGmailHub}
        />
      </main>

      {/* Instant Customer Order Reply Toast */}
      <OrderReplyToast
        data={orderReplyBanner}
        onDismiss={() => setOrderReplyBanner(null)}
        onOpenNotifications={() => setIsNotificationOpen(true)}
        onOpenGmailHub={() => handleOpenGmailHub()}
      />

      {/* Slide-over Plant Bag / Order Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onAddPlant={handleAddToCart}
        onClearCart={handleClearCart}
        user={user}
        promoApplied={promoApplied}
        onTogglePromo={setPromoApplied}
        onOrderPlaced={handleOrderPlaced}
        onOpenNotifications={() => setIsNotificationOpen(true)}
        onOpenGmailHub={handleOpenGmailHub}
      />

      {/* Login / Botanical Member Portal Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        user={user}
        onUpdateUser={handleUpdateUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      {/* Interactive SMS, Order Reply & Verified Gmail Notification Center Drawer */}
      <NotificationCenter
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
        onResendSMS={handleResendSMS}
        onResendEmail={handleResendEmail}
        onClearNotifications={handleClearNotifications}
        onOpenGmailHub={() => handleOpenGmailHub()}
        onSendViaGmail={(item) => {
          setIsNotificationOpen(false);
          handleOpenGmailHub({
            recipient: item.recipient,
            subject: item.subject || item.title,
            body: item.content,
          });
        }}
      />

      {/* Official Google Workspace Gmail Hub Modal */}
      <GmailHubModal
        isOpen={isGmailHubOpen}
        onClose={() => setIsGmailHubOpen(false)}
        onEmailSentNotice={handleEmailSentNotice}
        onOpenNotifications={() => setIsNotificationOpen(true)}
        onConnectionChange={(connected) => setIsGmailConnected(connected)}
        defaultRecipient={gmailPrefill.recipient}
        defaultSubject={gmailPrefill.subject}
        defaultBody={gmailPrefill.body}
      />

      {/* Quiet Botanical Footer with Regional Office in Surat */}
      <Footer />
    </div>
  );
}
